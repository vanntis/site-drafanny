# Medição de cliques no WhatsApp

## O que existe hoje

- **Número confirmado:** o WhatsApp do site é o de `src/conteudo/site.ts`
  (`ESCRITORIO.whatsapp = 61985554267`, exibido como `(61) 98555-4267`).
  Os links são montados por `linkWhatsapp()` em `src/lib/whatsapp.ts`
  (`https://wa.me/5561985554267?text=...`).
- **Sem analytics instalado:** não há Google Analytics nem outro provedor
  no site. O beacon do Cloudflare Web Analytics também não está incluído
  no layout — a CSP em `next.config.ts` só o *permitiria*
  (`static.cloudflareinsights.com`). Ou seja: hoje ninguém conta quantos
  cliques no WhatsApp o site gera.

## O que este PR faz

- Todos os botões/links de WhatsApp ganharam `data-medicao`:

  | Origem | Onde |
  | --- | --- |
  | `whatsapp-flutuante` | botão flutuante "Fale no WhatsApp" (`moldura.tsx`) |
  | `whatsapp-cabecalho` | número no cabeçalho (`moldura.tsx`) |
  | `whatsapp-menu` | botão do menu mobile (`menu.tsx`) |
  | `whatsapp-inicio` | CTA do herói (`page.tsx`) |
  | `whatsapp-final` | CTA da chamada final (`page.tsx`) |
  | `whatsapp-formulario` | link "Abrir o WhatsApp" após enviar o formulário (`form-contato.tsx`) |
  | `whatsapp-contato` | número no topo da página de contato (`contato/page.tsx`) |
  | `whatsapp-area-topo` | botão após o título da área, no celular (`areas/[slug]/page.tsx`) |
  | `whatsapp-area` | quadro "Precisa de orientação?" da área (`areas/[slug]/page.tsx`) |
  | `whatsapp-sobre` | botão no fim da página da advogada (`sobre/page.tsx`) |
  | `whatsapp-404` | página não encontrada (`not-found.tsx`) |

- `src/lib/medicao.ts` (`registrarCliqueWhatsApp`): emite cada clique como
  evento DOM `site:whatsapp-clique` no `window` e, se existir um `gtag`
  (GA4 instalado depois), como evento `whatsapp_clique`.
- `src/componentes/medicao.tsx` (`<MedicaoCliques />`, montado no
  `Moldura`): um único ouvinte de clique que lê o `data-medicao`.
  Não muda o comportamento dos links e não envia nada para fora.

## Privacidade e CSP

- Nenhum dado pessoal é enviado: só a origem do clique.
- Não usa cookies nem scripts de terceiros; não foi preciso tocar na CSP
  (o ouvinte é código React comum, sem `onClick` inline em HTML).

## Decisão pendente — o que falta para de fato contar os cliques

Escolher **um** provedor (fala com o Vanntis antes de ligar qualquer um):

1. **Cloudflare Web Analytics (recomendado para este site):** gratuito,
   sem cookies, sem banner de consentimento. Basta ativar em
   Cloudflare → Analytics & Logs → Web Analytics para o domínio
   `fannyoliveiradv.com.br`; o beacon entra sozinho. Depois, os eventos
   `site:whatsapp-clique` podem ser lidos por um pequeno snippet que
   escuta o evento e chama o beacon — ou troca-se a emissão por eventos
   personalizados do Web Analytics quando ele estiver ativo.
2. **Google Analytics 4:** exige script do `googletagmanager.com`, ajuste
   da CSP (`script-src` e `connect-src`) e avaliação de LGPD/consentimento.
   Se for essa a escolha, o `gtag` já é chamado por `registrarCliqueWhatsApp`
   — bastaria incluir o script do GA4.

Enquanto nenhum provedor estiver ligado, dá para conferir os eventos no
navegador (DevTools → Console):

```js
window.addEventListener("site:whatsapp-clique", (e) => console.log(e.detail));
```
