import { useState, type MouseEvent } from "react";

export default function CatalogDownload() {
  const [failed, setFailed] = useState(false);

  async function download(event: MouseEvent<HTMLAnchorElement>) {
    // Na prévia, a resposta HTML do Vite contém módulos de desenvolvimento.
    // O download precisa conter a versão compilada, não essa resposta.
    if (!import.meta.env.DEV) return;
    event.preventDefault();
    setFailed(false);
    try {
      const { default: html } = await import("../site-pronto/index.html?raw");
      const url = URL.createObjectURL(new Blob([html], { type: "text/html;charset=utf-8" }));
      const link = document.createElement("a");
      link.href = url;
      link.download = "index.html";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      setFailed(true);
    }
  }

  return (
    <span>
      <a className="catalog-download" href="./index.html" download="index.html" onClick={download}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" /></svg>
        Baixar catálogo
      </a>
      {failed && <small className="download-error" role="status">Não foi possível baixar. Use o index.html da pasta principal do projeto.</small>}
    </span>
  );
}