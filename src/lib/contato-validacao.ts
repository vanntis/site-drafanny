import { z } from "zod";
import { ESCRITORIO } from "@/conteudo/site";
import { linkWhatsapp } from "@/lib/whatsapp";

/**
 * A parte pura do formulário de contato, sem depender do Next.js: dá para
 * testar com `npm test` sem servidor. A server action em
 * `src/app/contato/actions.ts` usa estas funções e só acrescenta o limite
 * por IP e o envio (e-mail/painel).
 */

/** Tempo mínimo entre abrir o formulário e enviar (anti-robô). */
export const TEMPO_MINIMO_MS = 3000;

export const schemaContato = z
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

export type DadosContato = z.infer<typeof schemaContato>;

/** Valida os campos; devolve os dados ou um mapa campo → mensagem de erro. */
export function validarContato(valores: Record<string, unknown>): { ok: true; dados: DadosContato } | { ok: false; erros: Record<string, string> } {
  const p = schemaContato.safeParse(valores);
  if (p.success) return { ok: true, dados: p.data };
  const erros: Record<string, string> = {};
  for (const i of p.error.issues) erros[String(i.path[0])] ??= i.message;
  return { ok: false, erros };
}

/**
 * Envio suspeito de robô: campo-isca preenchido ou envio rápido demais.
 * (A action finge que deu certo nesses casos, para não confirmar ao robô.)
 */
export function envioSuspeito({ website, t, agora = Date.now() }: { website: string; t: string; agora?: number }): boolean {
  if (website !== "") return true;
  const aberto = Number(t);
  if (!aberto || agora - aberto < TEMPO_MINIMO_MS) return true;
  return false;
}

/** Link do WhatsApp do escritório com um resumo do que a pessoa escreveu. */
export function mensagemWhatsapp(d: DadosContato) {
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
