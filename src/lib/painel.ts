/**
 * Ligação com o painel Vanntis (botões "Área do cliente" e "Acesso do advogado").
 * Por padrão aponta para https://painel.vanntis.com.br. Para trocar, use no
 * .env.local:
 *   NEXT_PUBLIC_PAINEL_URL=https://outro-endereco.com.br   (ou "desligado" para esconder os botões)
 *   NEXT_PUBLIC_PAINEL_ESCRITORIO=<endereço do escritório no painel>  (opcional: mostra o logo/cores dela na tela de entrada)
 */
const PAINEL_PADRAO = "https://painel.vanntis.com.br";
const base = (process.env.NEXT_PUBLIC_PAINEL_URL?.trim() || PAINEL_PADRAO).replace(/\/+$/, "");
const escritorio = process.env.NEXT_PUBLIC_PAINEL_ESCRITORIO ?? "";
const sufixo = escritorio ? `?escritorio=${encodeURIComponent(escritorio)}` : "";

export const LINK_AREA_CLIENTE = /^https?:\/\//.test(base) ? `${base}/portal/entrar${sufixo}` : null;
export const LINK_ACESSO_ADVOGADO = /^https?:\/\//.test(base) ? `${base}/login${sufixo}` : null;
