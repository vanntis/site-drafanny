import type { Metadata } from "next";
import { Secao } from "@/componentes/blocos";
import { Icone } from "@/componentes/icones";
import { AREAS } from "@/conteudo/site";

export const metadata: Metadata = { title: "Áreas de atuação" };

export default function Areas() {
  return (
    <Secao className="py-20">
      <p className="text-xs tracking-[0.32em] text-dourado uppercase">Direito Criminal</p>
      <h1 className="mt-4 text-5xl">Áreas de atuação</h1>
      <div className="mt-12 divide-y divide-borda border-y border-borda">
        {AREAS.map((a) => (
          <div key={a.titulo} className="grid gap-4 py-10 sm:grid-cols-[3rem_16rem_1fr] sm:items-start">
            <Icone nome={a.icone} className="size-8 text-dourado" />
            <p className="font-serif text-2xl">{a.titulo}</p>
            <p className="leading-relaxed text-texto/85">{a.texto}</p>
          </div>
        ))}
      </div>
    </Secao>
  );
}
