import Image from "next/image";
import { Divisor, Paragrafos, Secao } from "@/componentes/blocos";
import { Icone } from "@/componentes/icones";
import { DIFERENCIAIS, ESCRITORIO, SOBRE } from "@/conteudo/site";
import { imagem } from "@/lib/imagens";
import { metaPagina, REGIAO } from "@/lib/seo";

export const metadata = metaPagina({
  titulo: `Sobre a ${ESCRITORIO.especialidade}`,
  descricao: `${ESCRITORIO.nomeCompleto}, ${ESCRITORIO.especialidade.toLowerCase()} no ${REGIAO}, ${ESCRITORIO.oab}. Atuação em todas as fases da persecução penal.`,
  caminho: "/sobre",
});

export default function Sobre() {
  const foto = imagem("sobre.webp", "sobre.jpg", "fanny.webp", "fanny.png", "fanny.jpg");
  return (
    <Secao className="py-20">
      <div className={`grid gap-14 ${foto ? "md:grid-cols-[1fr_0.8fr]" : ""}`}>
        <div className="max-w-2xl">
          <p className="text-xs tracking-[0.32em] text-dourado uppercase">Sobre a advogada</p>
          <h1 className="mt-4 text-5xl leading-tight">{ESCRITORIO.nomeCompleto}</h1>
          <p className="mt-2 text-suave">
            {ESCRITORIO.especialidade} · {ESCRITORIO.oab}
          </p>
          <div className="my-10">
            <Divisor />
          </div>
          <Paragrafos texto={SOBRE} />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2">
            {DIFERENCIAIS.map((d) => (
              <li key={d.titulo} className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-dourado/40">
                  <Icone nome={d.icone} className="size-4 text-dourado" />
                </span>
                {d.titulo}
              </li>
            ))}
          </ul>
        </div>
        {foto && (
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-borda">
            <Image src={foto} alt={ESCRITORIO.nomeCompleto} fill className="object-cover object-top" sizes="40vw" />
          </div>
        )}
      </div>
    </Secao>
  );
}
