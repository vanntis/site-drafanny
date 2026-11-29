# Site · Fanny Oliveira, Advogada Criminalista

Site sob medida, **independente do painel**. Funciona sozinho; se o escritório assinar o
painel, o formulário de contato também envia para lá.

- Textos: todos em `src/conteudo/site.ts` (início, áreas, sobre, blog, política de privacidade, WhatsApp).
- Cores e visual: `src/app/globals.css` e os componentes em `src/componentes/`.
- Antes de publicar: `npm run checar-textos` (regras de publicidade da OAB) e `npm run build`.

## Formulário de contato

1. **E-mail** (sempre): defina `RESEND_API_KEY` e `EMAIL_DESTINO` no `.env.local`.
2. **Painel** (só com assinatura): no painel admin, em "Integração com o site", gere a chave e
   copie `PAINEL_URL` e `PAINEL_CHAVE`. Se a assinatura for suspensa, o painel recusa e o
   e-mail continua chegando normalmente.

Proteções: campo-isca, tempo mínimo de envio, limite por IP e aceite obrigatório da política de privacidade.

## Rodar

```powershell
npm run dev
```

Abre em http://localhost:3001 (o painel usa a porta 3000).
