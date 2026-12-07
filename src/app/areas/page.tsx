import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { Secao } from "@/componentes/blocos";
import { Icone } from "@/componentes/icones";
import { AREAS, ESCRITORIO } from "@/conteudo/site";
import { metaPagina, REGIAO } from "@/lib/seo";

export const metadata = metaPagina({
  titulo: `Áreas de atuação em Direito Criminal no ${REGIAO}`,
  descricao: `${ESCRITORIO.especialidade} no ${REGIAO}: prisão em flagrante, audiência de custódia, inquérito, processos criminais, Tribunal do Júri, tornozeleira e execução penal.`,
  caminho: "/areas",
});

export default function Areas() {
  return (
    <Secao className="py-20">
      <p className="text-xs tracking-[0.32em] text-dourado uppercase">Direito Criminal</p>
      <h1 className="mt-4 text-5xl">Áreas de atuação</h1>
      <div className="mt-12 divide-y divide-borda border-y border-borda">
        {AREAS.map((a) => (
          <Link
            key={a.slug}
            href={`/areas/${a.slug}`}
            className="group grid gap-4 py-10 transition-colors sm:grid-cols-[3rem_16rem_1fr_auto] sm:items-start"
          >
            <Icone nome={a.icone} className="size-8 text-dourado" />
            <h2 className="font-serif text-2xl transition-colors group-hover:text-dourado">{a.titulo}</h2>
            <p className="leading-relaxed text-texto/85">{a.texto}</p>
            <span className="inline-flex items-center gap-1 text-sm text-dourado sm:pt-1">
              Saiba mais <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </div>
    </Secao>
  );
}
