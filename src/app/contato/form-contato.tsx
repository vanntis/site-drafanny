"use client";

import { Loader2 } from "lucide-react";
import { IconeWhatsapp } from "@/componentes/icones";
import Link from "next/link";
import { startTransition, useActionState, useEffect, useRef } from "react";
import { AREAS, ESCRITORIO } from "@/conteudo/site";
import { enviarContato, type EstadoContato } from "./actions";

const estiloCampo =
  "w-full rounded-none border-0 border-b border-campo bg-transparent px-0 text-[17px] text-texto outline-none transition-[border-color,box-shadow] placeholder:text-suave focus-visible:border-dourado focus-visible:shadow-[0_1px_0_0_var(--dourado)] focus-visible:outline-none aria-invalid:border-erro";

const CAMPOS = ["nome", "telefone", "email", "area", "resumo", "aceite"] as const;

function Rotulo({ htmlFor, opcional, children }: { htmlFor: string; opcional?: boolean; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="block text-[15px] font-medium text-texto">
      {children}
      {opcional && <span className="font-normal text-suave"> (opcional)</span>}
    </label>
  );
}

// role="alert": o leitor de tela anuncia o erro assim que ele aparece.
function Erro({ campo, texto }: { campo: string; texto?: string }) {
  return texto ? (
    <p id={`${campo}-erro`} role="alert" className="pt-1 text-[15px] text-erro">
      {texto}
    </p>
  ) : null;
}

export function FormContato() {
  const [estado, acao, pendente] = useActionState<EstadoContato, FormData>(enviarContato, {});
  const inicio = useRef(0);
  const formulario = useRef<HTMLFormElement>(null);
  const aviso = useRef<HTMLParagraphElement>(null);
  const resultado = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    inicio.current = performance.now();
  }, []);

  // Depois do envio, leva o foco e a tela até o que mudou: o resultado, o
  // primeiro campo com erro ou o aviso geral.
  useEffect(() => {
    const comErro = CAMPOS.find((c) => estado.erros?.[c]);
    const alvo = estado.situacao ? resultado.current : comErro ? formulario.current?.querySelector<HTMLElement>(`#${comErro}`) : estado.erro ? aviso.current : null;
    if (!alvo) return;
    const reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    alvo.focus({ preventScroll: true });
    alvo.scrollIntoView({ behavior: reduzMovimento ? "auto" : "smooth", block: "center" });
  }, [estado]);

  // Registrada a mensagem, abre o WhatsApp na mesma aba (não é bloqueado como
  // pop-up; no celular abre o aplicativo). O botão fica de reserva. Se nada foi
  // registrado, não abre sozinho: a pessoa precisa ler que ainda falta enviar.
  useEffect(() => {
    if (estado.situacao !== "recebida" || !estado.whatsapp) return;
    const t = setTimeout(() => window.location.assign(estado.whatsapp!), 1500);
    return () => clearTimeout(t);
  }, [estado]);

  const v = estado.valores ?? {};
  const e = estado.erros ?? {};
  const ligar = (campo: string, ajuda?: string) => ({
    "aria-invalid": e[campo] ? true : undefined,
    "aria-describedby": [e[campo] && `${campo}-erro`, ajuda].filter(Boolean).join(" ") || undefined,
  });

  if (estado.situacao) {
    const falta = estado.situacao === "falta-whatsapp";
    return (
      <div className="border-t border-fio pt-8">
        <h2 ref={resultado} tabIndex={-1} className="font-serif text-4xl outline-none">
          {falta ? "Falta um passo" : "Mensagem recebida."}
        </h2>
        <p className={`mt-3 max-w-md ${falta ? "text-texto" : "text-suave"}`}>
          {falta
            ? "Sua mensagem ainda não chegou à Dra. Fanny. Ela já está escrita no WhatsApp: abra e toque em enviar."
            : estado.whatsapp
              ? "Abrindo o WhatsApp para você conversar direto com a Dra. Fanny…"
              : "Ela será lida com atenção, e o retorno vem pelo contato informado."}
        </p>
        {estado.whatsapp && (
          <a
            href={estado.whatsapp}
            data-medicao="whatsapp-formulario"
            className="botao mt-6"
          >
            <IconeWhatsapp className="size-4" /> Abrir o WhatsApp
          </a>
        )}
        {falta && ESCRITORIO.email && (
          <p className="mt-5 text-sm text-suave">
            Sem WhatsApp? Escreva para{" "}
            <a href={`mailto:${ESCRITORIO.email}`} className="ligacao text-dourado">
              {ESCRITORIO.email}
            </a>
            .
          </p>
        )}
      </div>
    );
  }

  return (
    // Com JavaScript o envio passa pelo onSubmit, que não limpa os campos quando
    // há erro. Sem JavaScript, vale o action, e o formulário continua funcionando.
    <form
      ref={formulario}
      action={acao}
      onSubmit={(ev) => {
        ev.preventDefault();
        const fd = new FormData(ev.currentTarget);
        fd.set("decorrido", String(Math.round(performance.now() - inicio.current)));
        startTransition(() => acao(fd));
      }}
      className="space-y-8"
    >
      {/* Campo-isca: invisível para pessoas, robôs costumam preencher. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Site
          <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <div className="space-y-1">
        <Rotulo htmlFor="nome">Nome</Rotulo>
        <input id="nome" name="nome" required maxLength={120} {...ligar("nome")} autoComplete="name" defaultValue={v.nome} className={`h-12 ${estiloCampo}`} />
        <Erro campo="nome" texto={e.nome} />
      </div>
      <div className="space-y-3">
        <p id="contato-ajuda" className="text-sm text-suave">
          Preencha pelo menos um dos dois: telefone com DDD ou e-mail.
        </p>
        <div className="grid gap-8 sm:grid-cols-2">
          <div className="space-y-1">
            <Rotulo htmlFor="telefone">Telefone / WhatsApp</Rotulo>
            <input id="telefone" name="telefone" type="tel" maxLength={30} {...ligar("telefone", "contato-ajuda")} autoComplete="tel" defaultValue={v.telefone} className={`h-12 ${estiloCampo}`} />
            <Erro campo="telefone" texto={e.telefone} />
          </div>
          <div className="space-y-1">
            <Rotulo htmlFor="email">E-mail</Rotulo>
            <input id="email" name="email" type="email" maxLength={160} {...ligar("email", "contato-ajuda")} autoComplete="email" defaultValue={v.email} className={`h-12 ${estiloCampo}`} />
            <Erro campo="email" texto={e.email} />
          </div>
        </div>
      </div>
      <div className="space-y-1">
        <Rotulo htmlFor="area" opcional>Área</Rotulo>
        <select id="area" name="area" defaultValue={v.area ?? ""} className={`h-12 ${estiloCampo}`}>
          <option value="">Não sei / outra</option>
          {AREAS.map((a) => (
            <option key={a.titulo} value={a.titulo}>
              {a.titulo}
            </option>
          ))}
        </select>
      </div>
      <div className="space-y-1">
        <Rotulo htmlFor="resumo" opcional>Resumo do caso</Rotulo>
        <textarea id="resumo" name="resumo" rows={5} maxLength={2000} {...ligar("resumo")} defaultValue={v.resumo} placeholder="Conte, em poucas linhas, o que aconteceu." className={`min-h-28 py-3 leading-relaxed ${estiloCampo}`} />
        <Erro campo="resumo" texto={e.resumo} />
      </div>

      <label className="flex items-start gap-3 text-[15px] text-suave">
        <input id="aceite" type="checkbox" name="aceite" required defaultChecked={v.aceite === "on"} {...ligar("aceite")} className="mt-0.5 size-5 shrink-0 accent-[var(--dourado)]" />
        <span>
          Li e aceito a{" "}
          <Link href="/privacidade" target="_blank" className="ligacao text-dourado">
            política de privacidade
          </Link>
          . Meus dados serão usados só para o retorno deste contato.
        </span>
      </label>
      <Erro campo="aceite" texto={e.aceite} />

      {estado.erro && <p ref={aviso} tabIndex={-1} role="alert" className="border-l-2 border-erro pl-4 text-erro">{estado.erro}</p>}

      <button
        type="submit"
        disabled={pendente}
        className="botao w-full disabled:opacity-60 sm:w-auto"
      >
        {pendente && <Loader2 className="size-4 animate-spin" />}
        Enviar e falar no WhatsApp
      </button>
      <p className="text-[15px] text-suave">Ao enviar, você segue para o WhatsApp com a mensagem pronta.</p>
    </form>
  );
}
