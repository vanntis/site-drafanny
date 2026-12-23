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
 * Classifica o envio antes de tudo:
 *  - "robo": o campo-isca veio preenchido (a action finge que deu certo);
 *  - "rapido": enviado antes do tempo mínimo (a action pede para enviar de novo).
 * `decorrido` é o tempo medido no próprio navegador, em ms, e não uma data:
 * relógio errado no celular não atrapalha. Sem esse valor (página sem
 * JavaScript), a mensagem segue, porque pode ser uma pessoa.
 */
export function classificarEnvio({ website, decorrido }: { website: string; decorrido: string }): "robo" | "rapido" | "ok" {
  if (website !== "") return "robo";
  if (decorrido !== "" && Number(decorrido) < TEMPO_MINIMO_MS) return "rapido";
  return "ok";
}

export type Canal = "ok" | "falhou" | "desligado";
export type Resultado = { situacao: "recebida" | "falta-whatsapp" | "falhou"; whatsapp?: string };

/**
 * O que dizer à pessoa depois de tentar registrar. Só é "recebida" quando o
 * e-mail ou o painel confirmou; sem isso, a mensagem só chega pelo WhatsApp.
 */
export function resultadoEnvio(email: Canal, painel: Canal, d: DadosContato): Resultado {
  const registrada = email === "ok" || painel === "ok";
  const whatsapp = mensagemWhatsapp(d, registrada) ?? undefined;
  if (registrada) return { situacao: "recebida", whatsapp };
  return { situacao: whatsapp ? "falta-whatsapp" : "falhou", whatsapp };
}

/** Link do WhatsApp do escritório com um resumo do que a pessoa escreveu. */
export function mensagemWhatsapp(d: DadosContato, registrada = true) {
  const resumo = d.resumo.length > 400 ? `${d.resumo.slice(0, 400).trimEnd()}…` : d.resumo;
  const texto = [
    `Olá, Dra. ${ESCRITORIO.nome.split(" ")[0]}! Sou ${d.nome} e ${registrada ? "acabei de enviar meu contato pelo site" : "vim pelo site"}.`,
    d.area ? `Assunto: ${d.area}.` : "",
    resumo ? `Resumo: ${resumo}` : "",
  ]
    .filter(Boolean)
    .join("\n");
  return linkWhatsapp(ESCRITORIO.whatsapp, texto);
}
