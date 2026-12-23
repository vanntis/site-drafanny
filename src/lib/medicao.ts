/**
 * Medição de cliques no WhatsApp.
 *
 * Hoje o site NÃO tem provedor de analytics instalado (não há Google
 * Analytics, e o beacon do Cloudflare Web Analytics não está incluído no
 * layout — a CSP só o permitiria, em `next.config.ts`). Por isso este
 * módulo não envia nada para fora: ele emite o clique como um evento DOM
 * (`site:whatsapp-clique`, com a origem no `detail`) e, se um `gtag`
 * existir na página (GA4 instalado depois), também como evento
 * `whatsapp_clique`. Nenhum dado pessoal é enviado — só a origem do clique.
 *
 * Decisão pendente (ver docs/medicao-whatsapp.md): qual provedor ligar —
 * Cloudflare Web Analytics (gratuito, sem cookies) ou GA4.
 */
export type OrigemWhatsapp =
  | "whatsapp-flutuante"
  | "whatsapp-cabecalho"
  | "whatsapp-menu"
  | "whatsapp-inicio"
  | "whatsapp-final"
  | "whatsapp-formulario"
  | "whatsapp-contato"
  | "whatsapp-area"
  | "whatsapp-area-topo"
  | "whatsapp-sobre"
  | "whatsapp-404";

export function registrarCliqueWhatsApp(origem: OrigemWhatsapp) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("site:whatsapp-clique", { detail: { origem } }));
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtag === "function") {
    gtag("event", "whatsapp_clique", { origem });
  }
}
