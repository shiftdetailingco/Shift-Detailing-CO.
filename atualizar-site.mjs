import { execSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { lerPublicacao } from "./scripts/verificar-pages.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const index = join(root, "index.html");
const start = "/* CATALOGO_COMPILADO_INICIO */";
const end = "/* CATALOGO_COMPILADO_FIM */";

try {
  const source = readFileSync(index, "utf8");
  const startAt = source.indexOf(start);
  const endAt = source.indexOf(end);
  if (startAt < 0 || endAt < startAt + start.length) {
    throw new Error("Use o index.html da raiz do projeto para atualizar a versão editável.");
  }

  execSync("npm run build -- --base=./", { cwd: root, stdio: "inherit" });
  const output = join(root, "dist", "index.html");
  const { script, css } = lerPublicacao(output);

  // O Vite elimina este ramo ao compilar. Fora dele, não há servidor para carregar src/main.tsx.
  const offline = [
    "{ const style = document.createElement('style');",
    `style.textContent = ${JSON.stringify(css).replaceAll("<", "\\u003c")};`,
    "document.head.appendChild(style); }",
    script,
  ].join("\n");
  const ready = source.slice(0, startAt + start.length) + "\n" + offline + "\n" + source.slice(endAt);
  writeFileSync(index + ".tmp", ready, "utf8");
  renameSync(index + ".tmp", index);

  // Cópia para abrir com duplo clique e pacote pronto para a hospedagem.
  mkdirSync(join(root, "site-pronto"), { recursive: true });
  copyFileSync(output, join(root, "site-pronto", "index.html"));

  const upload = join(root, "publicar-shiftdetailing");
  mkdirSync(upload, { recursive: true });
  copyFileSync(output, join(upload, "index.html"));
  for (const file of [".htaccess", "robots.txt", "sitemap.xml", ".nojekyll"]) {
    const from = join(root, "public", file);
    if (existsSync(from)) copyFileSync(from, join(upload, file));
  }

  const zip = join(root, "shiftdetailing.com.zip");
  rmSync(zip, { force: true });
  try {
    execSync(`zip -X -r "${zip}" index.html .htaccess robots.txt sitemap.xml`, { cwd: upload, stdio: "pipe" });
    console.log("\nPacote pronto: shiftdetailing.com.zip (extraia dentro da public_html).");
  } catch {
    console.log("\nPacote .zip não gerado. Envie os arquivos da pasta publicar-shiftdetailing/.");
  }
  console.log("Catálogo atualizado. Para GitHub Pages, envie apenas o index.html da raiz.");
} catch (error) {
  console.error("\nNão foi possível atualizar o catálogo:", error.message);
  process.exitCode = 1;
}
