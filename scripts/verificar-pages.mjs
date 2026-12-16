import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

export function lerPublicacao(path) {
  const html = readFileSync(path, "utf8");
  const script = html.match(/<script type="module"(?: crossorigin)?>([\s\S]+?)<\/script>/)?.[1];
  const css = html.match(/<style\b[^>]*>([\s\S]+?)<\/style>/i)?.[1];
  if (!script || !css || !html.includes('id="root"')) {
    throw new Error(`O arquivo ${path} não contém o catálogo compilado.`);
  }
  const markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  if (/<script\b[^>]*\bsrc=|<link\b[^>]*rel="stylesheet"/i.test(html) ||
      /href=["'][^"']*site-pronto\/|http-equiv=["']refresh/i.test(markup) ||
      /window\.location\.replace\(/.test(script)) {
    throw new Error("A página publicada não pode depender de outro HTML, script ou folha de estilo.");
  }
  for (const match of css.matchAll(/url\(\s*["']?([^)'"\s]+)/g)) {
    if (!match[1].startsWith("data:") && !match[1].startsWith("#")) {
      throw new Error(`Recurso não incorporado no catálogo: ${match[1]}`);
    }
  }
  return { script, css };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  lerPublicacao(resolve("dist/index.html"));
  console.log("Verificado: dist/index.html é independente e está na raiz do artefato de publicação.");
}