# Shift Detailing Co. | Catálogo

O catálogo permite selecionar serviços de motos e carros, preencher os dados do cliente e abrir uma mensagem pronta para o WhatsApp **(41) 98463-3959**. O cliente confirma o envio no WhatsApp.

## Publicar no GitHub Pages

### Opção 1 — enviar só o `index.html` (mais simples)

**Você só precisa de um arquivo: `index.html`.** Use o da pasta principal deste projeto ou clique em **Baixar catálogo** no rodapé da prévia. O arquivo contém o catálogo completo, as imagens, as fontes e o formulário. Não depende de pasta extra, de servidor local ou do Node.js.

1. Abra a página inicial do seu repositório no GitHub, na aba **Code**. Use a branch em que deseja publicar (geralmente `main`).
2. Clique em **Add file > Upload files**. Envie **o arquivo** `index.html`, não uma pasta nem um ZIP. Confirme em **Commit changes**. O arquivo deve ficar visível na primeira lista da aba **Code**.
3. Em **Settings > Pages > Build and deployment**, selecione **Deploy from a branch**, a mesma branch do upload e **/ (root)**. Clique em **Save**.
4. Aguarde a publicação e volte a **Settings > Pages** para clicar em **Visit site**. Este é o link a compartilhar.

### Opção 2 — projeto completo com publicação automática

1. Envie o projeto para a raiz do repositório, incluindo `src/`, `public/`, `scripts/`, os arquivos de configuração e `.github/workflows/deploy.yml`. Não envie `node_modules/` nem `dist/`.
2. Em **Settings > Pages > Build and deployment**, escolha **GitHub Actions** como fonte. Esse passo é obrigatório: sem ele, o workflow não tem onde publicar.
3. Envie as alterações para `main` (ou `master`). A aba **Actions** compila e publica automaticamente. Também é possível executar o workflow manualmente, com **Run workflow**.
4. O site abre no endereço mostrado em **Settings > Pages**. O `index.html` fica na raiz do site, não em uma URL terminada em `/dist/`.

Use uma única fonte de publicação por vez (branch **ou** GitHub Actions).

### Domínio próprio shiftdetailing.com e HTTPS gratuito

1. Em **Settings > Pages > Custom domain**, digite `shiftdetailing.com` e clique em **Save**. Com a publicação por **GitHub Actions**, o GitHub não cria nem precisa de arquivo `CNAME`; na publicação por branch, ele cria esse arquivo sozinho.
2. No provedor do domínio (painel da EletricHost ou registrador), configure o DNS:

   | Registro | Nome | Valor |
   | --- | --- | --- |
   | `A` | `@` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
   | `AAAA` | `@` | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |
   | `CNAME` | `www` | `SEU-USUARIO.github.io` (sem o nome do repositório) |

3. Aguarde a propagação do DNS — pode levar até 24 horas. Enquanto isso, o site continua abrindo no endereço padrão do GitHub.
4. Quando o domínio responder, marque **Impor HTTPS (Enforce HTTPS)** em **Settings > Pages**. O certificado SSL do `shiftdetailing.com` é emitido e renovado gratuitamente pelo próprio GitHub.

O arquivo `.htaccess` do projeto é usado apenas em hospedagem Apache (como a EletricHost). No GitHub Pages ele não é aplicado: quem força o HTTPS é a opção **Impor HTTPS**. Os arquivos `robots.txt` e `sitemap.xml` apontam para `https://shiftdetailing.com/`; se você publicar somente no endereço `usuario.github.io/repositorio/`, ajuste o endereço nesses dois arquivos.

### Se aparecer “404 File not found”

- Confira o nome na aba **Code**: deve ser **`index.html`**, em minúsculas, não `Index.html`, `index.HTML` ou `index.html.txt`.
- Na publicação por branch, o arquivo deve estar na raiz da branch escolhida, não dentro de `site-pronto/`, `dist/`, `docs/` ou de outra pasta. Não escolha `/docs` se o arquivo está na raiz.
- Na publicação por **GitHub Actions**, confira em **Settings > Pages** se a fonte é **GitHub Actions** e se a execução na aba **Actions** terminou com sucesso.
- Use o endereço de **Visit site**. Para um repositório de projeto, o formato é `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`. Não acrescente `/site-pronto/`, `/dist/` ou `/Index.html`. Um link da aba **Code** não é o link do site.
- Se o domínio personalizado estiver configurado, o endereço padrão do GitHub redireciona para ele. Se o DNS ainda não estiver apontando, remova temporariamente o domínio em **Settings > Pages > Custom domain** para testar.

Referência: [Solução de erros 404 no GitHub Pages](https://docs.github.com/pt/pages/getting-started-with-github-pages/troubleshooting-404-errors-for-github-pages-sites) e [Gerenciando um domínio personalizado](https://docs.github.com/pt/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## Abrir no computador

Dê dois cliques no `index.html` da pasta principal. Você também pode mover esse arquivo sozinho para outra pasta e abri-lo lá. O catálogo funciona sem internet; abrir o WhatsApp requer conexão. O link **Baixar catálogo** salva apenas o catálogo, nunca os dados preenchidos pelo cliente.

## Editar o catálogo

Instale o Node.js 22 LTS e, no terminal aberto dentro da pasta do projeto, execute:

```bash
npm ci
npm run dev
```

Abra o endereço local mostrado no terminal. Os serviços, os preços e o número de WhatsApp ficam em `src/App.tsx`. As imagens ficam em `src/assets/`.

Depois de editar, atualize as versões prontas:

```bash
node atualizar-site.mjs
```

O comando incorpora a nova compilação no `index.html` da raiz e atualiza `site-pronto/index.html` e a pasta `publicar-shiftdetailing/`. No modo de desenvolvimento, o Vite continua usando `src/main.tsx`. Para atualizar uma publicação por branch, faça um novo upload do `index.html` atualizado; na publicação por GitHub Actions, basta um novo commit.

## Alternativa: EletricHost (shiftdetailing.com)

A pasta `publicar-shiftdetailing/` tem tudo o que vai para hospedagem Apache: `index.html`, `.htaccess` (leva o acesso para HTTPS), `robots.txt` e `sitemap.xml`. O `shiftdetailing.com.zip` reúne os mesmos arquivos.

1. No painel da EletricHost, abra o **Gerenciador de Arquivos** (ou use FTP).
2. Acesse a pasta `public_html` e envie os arquivos da pasta `publicar-shiftdetailing/`. Se enviar o ZIP, use **Extrair** dentro da `public_html`. O `index.html` deve ficar na própria `public_html`.
3. Ative o HTTPS em **Segurança > SSL/TLS Status**: marque `shiftdetailing.com` e clique em **Run AutoSSL** (certificado Let's Encrypt, gratuito e renovado automaticamente).

O certificado precisa ser emitido pela hospedagem ou pelo GitHub: ele prova que o domínio é seu e não pode ser criado dentro deste projeto. Se a emissão falhar na EletricHost, confirme os registros DNS, renomeie temporariamente o `.htaccess`, execute **Run AutoSSL** de novo e restaure o arquivo. Se o site responder erro 500 após o upload, apague o `.htaccess` e crie o redirecionamento em **Domains > Redirects**.

## Créditos das imagens

As imagens ilustrativas são do Pexels: [Andrea Prochilo](https://www.pexels.com/photo/red-sport-motorcycle-in-dark-garage-34421457/), [Luis Becerra](https://www.pexels.com/photo/a-black-motorcycle-on-the-road-12993739/), [UMİT OKKAN](https://www.pexels.com/photo/close-up-of-motorcycle-engine-with-black-and-yellow-design-39570986/), [Johanna](https://www.pexels.com/photo/close-up-of-black-motorcycle-with-gloved-hand-36552347/), [Wolf Art](https://www.pexels.com/photo/close-up-shot-of-a-black-motorcycle-10392253/), [Anastasia Shuraeva](https://www.pexels.com/photo/a-person-in-blue-denim-jeans-and-black-sneakers-9607379/) e [Ishan Kulshrestha](https://www.pexels.com/photo/a-black-aston-martin-in-a-parking-lot-6952776/). As fontes são Barlow Condensed e DM Sans, disponíveis no Google Fonts.
