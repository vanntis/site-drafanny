# Publicar o site da Dra. Fanny

**O site é publicado pelo GitHub.** Quando uma mudança entra na versão principal (`main`) do
repositório `vanntis/site-drafanny`, o Cloudflare monta o site e põe no ar sozinho, em poucos minutos.

**Não rode `npm run deploy` no computador.** As pastas antigas (`site`, `site-fanny` e
`site-modelo`) têm o mesmo nome de projeto no Cloudflare: publicar de uma delas troca o site
no ar pela versão velha.

## 1. Antes de publicar uma mudança

Na pasta deste repositório:

```powershell
npm run checar-textos
```

```powershell
npm test
```

```powershell
npm run build
```

Os três precisam terminar sem erro. Para ver o site no computador, rode `npm run dev` e abra
http://localhost:3001.

## 2. Publicar

1. Envie a mudança em um ramo separado e abra um pull request no GitHub.
2. Confira e junte à `main` (**Merge**).
3. No Cloudflare, em **Workers & Pages** > **site-fanny-oliveira** > **Deployments**, espere
   a publicação terminar e abra https://fannyoliveiradv.com.br para conferir.

Se algo sair errado, na mesma tela é possível voltar para a publicação anterior (**Rollback**).

## 3. Chaves do formulário

As chaves ficam **só no Cloudflare**. O arquivo `.env.local` serve para testar no computador e
nunca vai para o GitHub nem para o site no ar.

Em **Workers & Pages** > **site-fanny-oliveira** > **Settings** > **Variables and Secrets**,
confira se existem, todas com o tipo **Secret** (as de tipo texto ficam legíveis para quem entra na conta):

| Nome | Para que serve |
| --- | --- |
| `RESEND_API_KEY` | Enviar o e-mail de aviso |
| `EMAIL_DESTINO` | E-mail que recebe os contatos |
| `EMAIL_REMETENTE` | Remetente, com o domínio verificado no Resend |
| `PAINEL_CHAVE` | Registrar o contato no painel Vanntis |
| `IP_SAL` | Texto aleatório longo que embaralha o IP do visitante |

Sem `RESEND_API_KEY` e `EMAIL_DESTINO`, ou sem `PAINEL_CHAVE`, **nenhum contato é registrado**.
Nesse caso, o site avisa a pessoa de que falta enviar a mensagem pelo WhatsApp.

A `PAINEL_CHAVE` sai do painel (painel.vanntis.com.br): entre como administrador, abra o
escritório da Dra. Fanny e, em **Integração com o site**, clique em **Gerar nova chave**. Não
mande essa chave para ninguém.

**Para testar:** envie uma mensagem pelo formulário do site no ar. Ela deve chegar no e-mail e
em **Contatos** no painel. Se não chegar, o motivo aparece no Cloudflare, em **Logs**, nas
linhas que começam com `[contato]`.

## 4. Domínio

Em **Settings** > **Domains & Routes** devem estar `fannyoliveiradv.com.br` e
`www.fannyoliveiradv.com.br`, os dois como **Custom domain**. Os endereços `workers.dev` ficam
desligados pelo `wrangler.jsonc`.

No domínio, em **SSL/TLS** > **Edge Certificates**, deixe **Always Use HTTPS** ligado.

## 5. Google

Em https://search.google.com/search-console, com o domínio já confirmado, abra **Sitemaps**,
digite `sitemap.xml` e clique em **Enviar**.
