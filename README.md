# Shift Detailing Co. | Catálogo

Catálogo de serviços com seleção de itens, formulário do cliente e envio da mensagem para o WhatsApp **(41) 98463-3959**.

O arquivo **`index.html` na raiz deste projeto já é o site completo**, pronto para publicar. Ele não depende do Vite, de `dist/` ou de outras pastas: imagens e fontes estão incluídas no próprio arquivo.

## Recebeu “404 – File not found” no GitHub Pages?

Confira estes pontos, na ordem:

1. **O arquivo precisa estar na raiz do repositório.** O `index.html` deve aparecer na primeira página do repositório, ao lado de `README.md`. Se ele estiver dentro de uma pasta (`site-pronto`, `dist`, `public` etc.), o GitHub Pages não o encontra na URL principal.
2. **Confirme a pasta e a branch.** Em **Settings → Pages → Build and deployment**, selecione **Deploy from a branch**, escolha a branch em que o `index.html` está (`main` ou `master`) e a pasta **`/ (root)`**. Clique em **Save**.
3. **O `index.html` precisa estar realmente enviado (commit) ao GitHub**, e não apenas salvo no computador. Confirme que ele aparece na página inicial do repositório.
4. **O repositório precisa ser público** para usar o GitHub Pages no plano gratuito.
5. **Aguarde de 1 a 3 minutos.** O endereço e o status aparecem na mesma tela de **Settings → Pages**.
6. **Use o endereço exato**, normalmente `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`. Maiúsculas, minúsculas e acentos no nome do repositório importam.
7. Se antes você selecionou **GitHub Actions** como origem, use o fluxo da seção “Publicação automática” abaixo ou volte para **Deploy from a branch**.
8. Se aparecer a página 404 do GitHub, ela é do próprio GitHub e significa que nenhum `index.html` foi encontrado naquela URL. Não é um erro do catálogo.

## Publicar a versão pronta pelo navegador (mais simples)

1. Crie um repositório **público** no GitHub.
2. Envie o arquivo **`index.html`** (não uma pasta) para a raiz do repositório.
3. Vá em **Settings → Pages**.
4. Selecione **Deploy from a branch**, escolha a branch em que o arquivo foi enviado, pasta **`/ (root)`**, e clique em **Save**.
5. Abra `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/` após a publicação aparecer na tela de configuração.

Para atualizar depois de editar o catálogo, envie novamente o `index.html` atualizado.

## Abrir no computador

Clique duas vezes no **`index.html`** da raiz do projeto. Ele abre o catálogo completo no navegador, sem instalar nada. É necessário ter internet apenas para abrir o WhatsApp.

## Editar o catálogo

Requisito: Node.js 22 LTS. No terminal, dentro da pasta do projeto:

```bash
npm ci
npm run dev
```

- `http://localhost:5173/` mostra a versão pronta.
- `http://localhost:5173/dev.html` mostra a versão editável com atualização automática.

Os serviços, preços e o número de WhatsApp ficam em `src/App.tsx`. As imagens estão em `src/assets/`.

Depois de editar, atualize o arquivo que você publica:

```bash
node atualizar-site.mjs
```

Isso gera novamente `index.html` e `dist/index.html` a partir do código-fonte. Para apenas gerar a versão de produção, use `npm run build`.

## Publicação automática com o projeto completo

1. Envie o projeto para o GitHub (sem `node_modules/` e sem `dist/`).
2. Em **Settings → Pages → Build and deployment**, escolha **GitHub Actions** como origem.
3. O workflow `.github/workflows/deploy.yml` gera o catálogo e publica a pasta `dist/` em cada envio para `main` ou `master`. Também pode ser iniciado manualmente na aba **Actions**.
4. Acompanhe a execução em **Actions**. Se ela falhar, o site não é publicado e a URL pode permanecer com 404.

## Créditos

Imagens ilustrativas do [Pexels](https://www.pexels.com/). Fontes Barlow Condensed e DM Sans (Google Fonts), incluídas no arquivo final.
