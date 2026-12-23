"use server";

import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { ESCRITORIO } from "@/conteudo/site";
import { classificarEnvio, resultadoEnvio, validarContato, type Canal, type DadosContato, type Resultado } from "@/lib/contato-validacao";

export type EstadoContato = { situacao?: Exclude<Resultado["situacao"], "falhou">; whatsapp?: string; erro?: string; erros?: Record<string, string>; valores?: Record<string, string> };

// Limite simples por IP (3 por hora), guardado na memória do servidor. No
// Cloudflare essa memória é reiniciada com frequência, então o limite é só uma
// primeira barreira: o campo-isca e o tempo mínimo continuam valendo, e dá para
// criar uma regra de limite em Segurança > WAF no painel do Cloudflare.
// Quando o painel está ligado, ele aplica o próprio limite no banco também.
const envios = new Map<string, number[]>();
function passouDoLimite(ip: string) {
  const agora = Date.now();
  const recentes = (envios.get(ip) ?? []).filter((t) => agora - t < 3_600_000);
  if (recentes.length >= 3) return true;
  recentes.push(agora);
  envios.set(ip, recentes);
  return false;
}

/** Deixa a falha no log do Cloudflare. Só o canal e o motivo, nunca dados da pessoa. */
function registrarFalha(canal: string, motivo: string) {
  console.error(`[contato] ${canal}: ${motivo}`);
}

/** Canal 1: e-mail para a advogada (Resend). Funciona sem painel. */
async function enviarEmail(d: DadosContato): Promise<Canal> {
  const chave = process.env.RESEND_API_KEY;
  const para = process.env.EMAIL_DESTINO;
  if (!chave || !para) return "desligado";
  const texto = [
    `Nova mensagem pelo site de ${ESCRITORIO.nome}`,
    "",
    `Nome: ${d.nome}`,
    `Telefone: ${d.telefone || "-"}`,
    `E-mail: ${d.email || "-"}`,
    `Área: ${d.area || "-"}`,
    "",
    "Resumo:",
    d.resumo || "-",
    "",
    `A pessoa aceitou a política de privacidade em ${new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" })}.`,
  ].join("\n");
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${chave}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.EMAIL_REMETENTE ?? "Site <onboarding@resend.dev>",
        to: [para],
        reply_to: d.email || undefined,
        subject: `Novo contato pelo site: ${d.nome}`,
        text: texto,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) registrarFalha("e-mail", `HTTP ${r.status}`);
    return r.ok ? "ok" : "falhou";
  } catch (e) {
    registrarFalha("e-mail", e instanceof Error ? e.name : "erro");
    return "falhou";
  }
}

/**
 * Endereço que recebe os contatos no painel. Por padrão é o painel Vanntis;
 * PAINEL_URL pode trocar (aceita só o domínio ou o endereço completo).
 */
function enderecoPainel() {
  const base = (process.env.PAINEL_URL?.trim() || "https://painel.vanntis.com.br").replace(/\/+$/, "");
  if (!/^https:\/\//.test(base)) return null;
  return /\/api\/v1\/contatos$/.test(base) ? base : `${base}/api/v1/contatos`;
}

/** Canal 2 (opcional): painel do escritório. Liga sozinho quando PAINEL_CHAVE existe. */
async function enviarPainel(d: DadosContato, ipHash: string): Promise<Canal> {
  const url = enderecoPainel();
  const chave = process.env.PAINEL_CHAVE?.trim();
  if (!url || !chave) return "desligado";
  try {
    const r = await fetch(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${chave}`, "Content-Type": "application/json" },
      body: JSON.stringify({ nome: d.nome, telefone: d.telefone, email: d.email, area: d.area, resumo: d.resumo, aceite: true, ip_hash: ipHash }),
      signal: AbortSignal.timeout(8000),
    });
    // 402 = escritório sem assinatura do painel: tudo bem, o e-mail já foi.
    if (!r.ok && r.status !== 402) registrarFalha("painel", `HTTP ${r.status}`);
    return r.ok ? "ok" : "falhou";
  } catch (e) {
    registrarFalha("painel", e instanceof Error ? e.name : "erro");
    return "falhou";
  }
}

/**
 * Formulário de contato. Proteções contra spam: campo-isca invisível,
 * tempo mínimo de 3 s e limite por IP. O IP nunca é guardado nem enviado puro.
 * (Validação e mensagem do WhatsApp vivem em src/lib/contato-validacao.ts,
 * com testes em tests/contato.test.ts.)
 */
export async function enviarContato(_: EstadoContato, fd: FormData): Promise<EstadoContato> {
  const valores = Object.fromEntries(["nome", "telefone", "email", "area", "resumo", "aceite"].map((k) => [k, String(fd.get(k) ?? "")]));

  const envio = classificarEnvio({ website: String(fd.get("website") ?? ""), decorrido: String(fd.get("decorrido") ?? "") });
  // Robô (campo-isca preenchido): finge que deu certo.
  if (envio === "robo") return { situacao: "recebida" };
  if (envio === "rapido") return { erro: "Não conseguimos confirmar o envio. Toque em enviar de novo ou fale pelo WhatsApp.", valores };

  const p = validarContato(valores);
  if (!p.ok) return { erros: p.erros, valores };

  const h = await headers();
  // No Cloudflare, o IP real do visitante vem em "cf-connecting-ip".
  const ip = h.get("cf-connecting-ip") || h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "desconhecido";
  if (passouDoLimite(ip)) return { erro: "Recebemos vários envios seguidos. Tente mais tarde ou chame no WhatsApp.", valores };
  const ipHash = createHash("sha256").update(`${process.env.IP_SAL ?? "site"}:${ip}`).digest("hex");

  // Primeiro registra (painel e/ou e-mail); depois a pessoa segue para o WhatsApp.
  const [email, painel] = await Promise.all([enviarEmail(p.dados), enviarPainel(p.dados, ipHash)]);
  const { situacao, whatsapp } = resultadoEnvio(email, painel, p.dados);
  if (situacao !== "recebida") registrarFalha("nenhum canal registrou", `e-mail ${email}, painel ${painel}`);
  if (situacao !== "falhou") return { situacao, whatsapp };
  if (email === "desligado" && painel === "desligado") {
    return { erro: "O formulário ainda não está ativo. Por favor, fale pelo telefone.", valores };
  }
  return { erro: "Não foi possível enviar agora. Tente de novo em instantes.", valores };
}
