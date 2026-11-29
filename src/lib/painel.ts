/**
 * Ligação OPCIONAL com o painel (assinatura). Sem NEXT_PUBLIC_PAINEL_URL no
 * .env.local, os botões "Área do cliente" e "Acesso do advogado" somem e o
 * site continua funcionando normalmente.
 *   NEXT_PUBLIC_PAINEL_URL=https://painel.seudominio.com.br
 *   NEXT_PUBLIC_PAINEL_ESCRITORIO=<endereço do escritório no painel>  (opcional: mostra o logo/cores dela na tela de entrada)
 */
const base = (process.env.NEXT_PUBLIC_PAINEL_URL ?? "").replace(/\/+$/, "");
const escritorio = process.env.NEXT_PUBLIC_PAINEL_ESCRITORIO ?? "";
const sufixo = escritorio ? `?escritorio=${encodeURIComponent(escritorio)}` : "";

export const LINK_AREA_CLIENTE = /^https?:\/\//.test(base) ? `${base}/portal/entrar${sufixo}` : null;
export const LINK_ACESSO_ADVOGADO = /^https?:\/\//.test(base) ? `${base}/login${sufixo}` : null;
