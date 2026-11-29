# Publicar o site da Dra. Fanny no Cloudflare

Faça uma vez, na ordem. Todos os comandos são digitados no terminal aberto na pasta
`C:\Users\User\Desktop\Gestão advocacia\site-fanny`.

## 1. Instalar o que foi adicionado

```powershell
npm install
```

## 2. Entrar na sua conta do Cloudflare

```powershell
npx wrangler login
```

O navegador abre. Entre na sua conta do Cloudflare e clique em **Allow** (Permitir).

## 3. Conferir o formulário de contato

As chaves do formulário (as do e-mail, como `RESEND_API_KEY` e `EMAIL_DESTINO`) ficam no
arquivo `.env.local`. Na hora de publicar, elas vão junto, então o formulário já funciona
no Cloudflare. Se um dia precisar trocar uma chave, é só mudar o `.env.local` e publicar de novo.

## 4. Testar no seu computador como vai ficar no Cloudflare (opcional)

```powershell
npm run preview
```

Abra o endereço que aparecer (algo como http://localhost:8787). Para parar, aperte `Ctrl + C`.

## 5. Publicar

```powershell
npm run deploy
```

No final aparece um endereço terminado em `.workers.dev`. Abra para conferir.

## 6. Ligar o domínio fannyoliveiradv.com.br

1. O domínio precisa estar no Cloudflare. No painel do Cloudflare, clique em **Add a domain**,
   digite `fannyoliveiradv.com.br` e siga os passos. Ele vai pedir para trocar os
   "nameservers" na GoDaddy: copie os dois endereços que o Cloudflare mostrar e cole na
   GoDaddy, em Meus domínios > fannyoliveiradv.com.br > DNS > Nameservers. Pode levar algumas horas.
2. Depois, no painel do Cloudflare: **Workers & Pages** > **site-fanny-oliveira** >
   **Settings** > **Domains & Routes** > **Add** > **Custom domain**. Adicione
   `fannyoliveiradv.com.br` e também `www.fannyoliveiradv.com.br`.

## 7. Avisar o Google

1. Entre em https://search.google.com/search-console e adicione o domínio `fannyoliveiradv.com.br`
   (o Google mostra um código para colocar no DNS do Cloudflare).
2. No menu **Sitemaps**, digite `sitemap.xml` e clique em **Enviar**.

## 8. Ligar o formulário ao painel (contatos caem em "Contatos")

1. No painel (painel.vanntis.com.br), entre como administrador, abra o escritório da Dra. Fanny
   e, em **Integração com o site**, clique em **Gerar nova chave**. Copie a linha `PAINEL_CHAVE`.
   Não mande essa chave para ninguém.
2. No painel do Cloudflare: **Workers & Pages** > **site-fanny-oliveira** > **Settings** >
   **Variables and Secrets** > **Add**. Tipo: **Secret**. Nome: `PAINEL_CHAVE`. Valor: a chave.
   Clique em **Deploy** (ou **Save**).
3. Rode `npm run deploy` (passo 5) para o site novo ir ao ar.

Para testar: envie uma mensagem pelo formulário do site. Ela aparece em **Contatos** no painel
e o WhatsApp abre com a mensagem pronta.

## Sempre que mudar algo no site

Textos, imagens ou qualquer outra coisa: rode `npm run deploy` de novo. Uma imagem nova
colocada em `public\imagens` só aparece no site depois disso.
