import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "vite";

const root = dirname(fileURLToPath(import.meta.url));
const sourcePage = join(root, "dev.html");
const buildDir = join(root, "dist-source");

try {
  console.log("Gerando o catálogo a partir de dev.html...");
  await build({
    configFile: join(root, "vite.config.ts"),
    base: "./",
    logLevel: "warn",
    build: {
      outDir: "dist-source",
      emptyOutDir: true,
      rollupOptions: { input: sourcePage },
    },
  });

  const generatedPage = join(buildDir, "dev.html");
  if (!existsSync(generatedPage)) {
    throw new Error("A compilação não gerou dist-source/dev.html.");
  }

  const html = readFileSync(generatedPage, "utf8");
  if (!html.includes("Shift Detailing Co.")) {
    throw new Error("A página gerada não parece ser o catálogo.");
  }

  // A raiz publicada é o site completo, sem redirect e sem dependências externas.
  writeFileSync(join(root, "index.html"), html);
  mkdirSync(join(root, "dist"), { recursive: true });
  copyFileSync(join(root, "index.html"), join(root, "dist", "index.html"));
  rmSync(buildDir, { recursive: true, force: true });

  console.log("Pronto:");
  console.log("- index.html (publique este arquivo na raiz do repositório)");
  console.log("- dist/index.html (versão de produção para o GitHub Actions)");
} catch (error) {
  console.error("\nNão foi possível atualizar o site.");
  console.error(error instanceof Error ? error.message : error);
  console.error("Confira se executou 'npm ci' antes.");
  process.exitCode = 1;
}
