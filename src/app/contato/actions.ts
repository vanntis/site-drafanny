"use server";

import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { z } from "zod";
import { ESCRITORIO } from "@/conteudo/site";
import { linkWhatsapp } from "@/lib/whatsapp";

export type EstadoContato = { ok?: boolean; whatsapp?: string; erro?: string; erros?: Record<string, string>; valores?: Record<string, string> };

const schema = z
  .object({
    nome: z.string().trim().min(2, "Informe seu nome.").max(120),
    telefone: z.string().trim().max(30),
    email: z
      .string()
      .trim()
      .toLowerCase()
      .max(160)
      .refine((v) => v === "" || z.email().safeParse(v).success, "E-mail inválido."),
    area: z.string().trim().max(60),
    resumo: z.string().trim().max(2000, "Resuma em até 2.000 caracteres."),
    aceite: z.literal("on", { message: "É preciso aceitar a política de privacidade." }),
  })
  .refine((d) => d.telefone.replace(/\D/g, "").length >= 10 || d.email !== "", {
    path: ["telefone"],
    message: "Informe um telefone com DDD ou um e-mail para retorno.",
  });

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

type Dados = z.infer<typeof schema>;

/** Canal 1: e-mail para a advogada (Resend). Funciona sem painel. */
async function enviarEmail(d: Dados): Promise<"ok" | "falhou" | "desligado"> {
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
    return r.ok ? "ok" : "falhou";
  } catch {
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
async function enviarPainel(d: Dados, ipHash: string): Promise<"ok" | "falhou" | "desligado"> {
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
    return r.ok ? "ok" : "falhou";
  } catch {
    return "falhou";
  }
}

/** Link do WhatsApp do escritório com um resumo do que a pessoa escreveu. */
function mensagemWhatsapp(d: Dados) {
  const resumo = d.resumo.length > 400 ? `${d.resumo.slice(0, 400).trimEnd()}…` : d.resumo;
  const texto = [
    `Olá, Dra. ${ESCRITORIO.nome.split(" ")[0]}! Sou ${d.nome} e acabei de enviar meu contato pelo site.`,
    d.area ? `Assunto: ${d.area}.` : "",
    resumo ? `Resumo: ${resumo}` : "",
  ]
    .filter(Boolean)
    .join("\n");
  return linkWhatsapp(ESCRITORIO.whatsapp, texto);
}

/**
 * Formulário de contato. Proteções contra spam: campo-isca invisível,
 * tempo mínimo de 3 s e limite por IP. O IP nunca é guardado nem enviado puro.
 */
export async function enviarContato(_: EstadoContato, fd: FormData): Promise<EstadoContato> {
  const valores = Object.fromEntries(["nome", "telefone", "email", "area", "resumo", "t"].map((k) => [k, String(fd.get(k) ?? "")]));

  if (String(fd.get("website") ?? "") !== "") return { ok: true };
  const aberto = Number(valores.t);
  if (!aberto || Date.now() - aberto < 3000) return { ok: true };

  const p = schema.safeParse({ ...valores, aceite: fd.get("aceite") ?? undefined });
  if (!p.success) {
    const erros: Record<string, string> = {};
    for (const i of p.error.issues) erros[String(i.path[0])] ??= i.message;
    return { erros, valores };
  }

  const h = await headers();
  // No Cloudflare, o IP real do visitante vem em "cf-connecting-ip".
  const ip = h.get("cf-connecting-ip") || h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "desconhecido";
  if (passouDoLimite(ip)) return { erro: "Recebemos vários envios seguidos. Tente mais tarde ou chame no WhatsApp.", valores };
  const ipHash = createHash("sha256").update(`${process.env.IP_SAL ?? "site"}:${ip}`).digest("hex");

  // Primeiro registra (painel e/ou e-mail); depois a pessoa segue para o WhatsApp.
  const [email, painel] = await Promise.all([enviarEmail(p.data), enviarPainel(p.data, ipHash)]);
  const whatsapp = mensagemWhatsapp(p.data) ?? undefined;
  if (email === "ok" || painel === "ok") return { ok: true, whatsapp };
  if (whatsapp) return { ok: true, whatsapp }; // não registrou, mas o WhatsApp ainda leva a mensagem
  if (email === "desligado" && painel === "desligado") {
    return { erro: "O formulário ainda não está ativo. Por favor, fale pelo telefone.", valores };
  }
  return { erro: "Não foi possível enviar agora. Tente de novo em instantes.", valores };
}
