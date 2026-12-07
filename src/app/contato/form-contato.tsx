"use client";

import { Loader2 } from "lucide-react";
import { IconeWhatsapp } from "@/componentes/icones";
import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { AREAS } from "@/conteudo/site";
import { enviarContato, type EstadoContato } from "./actions";

const estiloCampo =
  "w-full rounded-xl border border-campo bg-cartao px-4 text-[15px] text-texto outline-none transition-colors placeholder:text-suave/60 focus-visible:border-dourado/70 focus-visible:ring-3 focus-visible:ring-dourado/15";

function Rotulo({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="text-xs tracking-wide text-suave uppercase">
      {children}
    </label>
  );
}

// role="alert": o leitor de tela anuncia o erro assim que ele aparece.
function Erro({ texto }: { texto?: string }) {
  return texto ? <p role="alert" className="text-xs text-erro">{texto}</p> : null;
}

export function FormContato() {
  const [estado, acao, pendente] = useActionState<EstadoContato, FormData>(enviarContato, {});
  const tempo = useRef<HTMLInputElement>(null);
  const sucesso = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (tempo.current && !tempo.current.value) tempo.current.value = String(Date.now());
  }, []);
  // Depois de registrar, leva a pessoa ao WhatsApp na mesma aba (não é bloqueado
  // como pop-up; no celular abre o aplicativo). O botão abaixo fica de reserva.
  useEffect(() => {
    if (!estado.ok) return;
    const reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    sucesso.current?.scrollIntoView({ behavior: reduzMovimento ? "auto" : "smooth", block: "center" });
    if (!estado.whatsapp) return;
    const t = setTimeout(() => window.location.assign(estado.whatsapp!), 1500);
    return () => clearTimeout(t);
  }, [estado.ok, estado.whatsapp]);
  const v = estado.valores ?? {};
  const e = estado.erros ?? {};

  if (estado.ok) {
    return (
      <div ref={sucesso} className="py-10 text-center">
        <p className="font-serif text-3xl">Mensagem recebida.</p>
        {estado.whatsapp ? (
          <>
            <p className="mt-3 text-sm text-suave">Abrindo o WhatsApp para você conversar direto com a Dra. Fanny…</p>
            <a
              href={estado.whatsapp}
              data-medicao="whatsapp-formulario"
              className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-dourado px-6 text-[15px] font-medium text-sobre-dourado transition-colors hover:bg-dourado/90"
            >
              <IconeWhatsapp className="size-4" /> Abrir o WhatsApp
            </a>
          </>
        ) : (
          <p className="mt-3 text-sm text-suave">Ela será lida com atenção, e o retorno vem pelo contato informado.</p>
        )}
      </div>
    );
  }

  return (
    <form action={acao} className="space-y-5">
      <input ref={tempo} type="hidden" name="t" defaultValue={v.t ?? ""} />
      {/* Campo-isca: invisível para pessoas, robôs costumam preencher. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Site
          <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <div className="space-y-2">
        <Rotulo htmlFor="nome">Nome</Rotulo>
        <input id="nome" name="nome" required autoComplete="name" defaultValue={v.nome} className={`h-11 ${estiloCampo}`} />
        <Erro texto={e.nome} />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Rotulo htmlFor="telefone">Telefone / WhatsApp</Rotulo>
          <input id="telefone" name="telefone" type="tel" autoComplete="tel" defaultValue={v.telefone} className={`h-11 ${estiloCampo}`} />
          <Erro texto={e.telefone} />
        </div>
        <div className="space-y-2">
          <Rotulo htmlFor="email">E-mail</Rotulo>
          <input id="email" name="email" type="email" autoComplete="email" defaultValue={v.email} className={`h-11 ${estiloCampo}`} />
          <Erro texto={e.email} />
        </div>
      </div>
      <div className="space-y-2">
        <Rotulo htmlFor="area">Área</Rotulo>
        <select id="area" name="area" defaultValue={v.area ?? ""} className={`h-11 ${estiloCampo}`}>
          <option value="">Não sei / outra</option>
          {AREAS.map((a) => (
            <option key={a.titulo} value={a.titulo}>
              {a.titulo}
            </option>
          ))}
        </select>
      </div>
      <div className="space-y-2">
        <Rotulo htmlFor="resumo">Resumo do caso</Rotulo>
        <textarea id="resumo" name="resumo" rows={5} maxLength={2000} defaultValue={v.resumo} placeholder="Conte, em poucas linhas, o que aconteceu." className={`min-h-28 py-3 leading-relaxed ${estiloCampo}`} />
        <Erro texto={e.resumo} />
      </div>

      <label className="flex items-start gap-3 text-sm text-suave">
        <input type="checkbox" name="aceite" required className="mt-0.5 size-4 accent-[var(--dourado)]" />
        <span>
          Li e aceito a{" "}
          <Link href="/privacidade" target="_blank" className="text-dourado underline-offset-4 hover:underline">
            política de privacidade
          </Link>
          . Meus dados serão usados só para o retorno deste contato.
        </span>
      </label>
      <Erro texto={e.aceite} />

      {estado.erro && <p role="alert" className="rounded-lg border border-erro/30 bg-erro/10 px-3 py-2 text-sm text-erro">{estado.erro}</p>}

      <button
        type="submit"
        disabled={pendente}
        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-dourado text-[15px] font-medium tracking-wide text-sobre-dourado transition-colors hover:bg-dourado/90 disabled:opacity-60"
      >
        {pendente && <Loader2 className="size-4 animate-spin" />}
        Enviar e falar no WhatsApp
      </button>
      <p className="text-center text-xs text-suave">Seu contato fica registrado e o WhatsApp abre em seguida, já com a mensagem pronta.</p>
    </form>
  );
}
