import Image from "next/image";
import Link from "next/link";
import { Divisor, Paragrafos, Secao } from "@/componentes/blocos";
import { IconeWhatsapp } from "@/componentes/icones";
import { ADVOGADA, ESCRITORIO } from "@/conteudo/site";
import { imagem } from "@/lib/imagens";
import { metaPagina, REGIAO } from "@/lib/seo";
import { linkWhatsapp } from "@/lib/whatsapp";

export const metadata = metaPagina({
  titulo: `Sobre a ${ESCRITORIO.especialidade}`,
  descricao: `${ESCRITORIO.nomeCompleto}, ${ESCRITORIO.especialidade.toLowerCase()} no ${REGIAO}, ${ESCRITORIO.oab}. Formação acadêmica, atuação na OAB e compromisso profissional.`,
  caminho: "/sobre",
});

export default function Sobre() {
  const foto = imagem("sobre.webp", "sobre.jpg", "fanny.webp", "fanny.png", "fanny.jpg");
  const whatsapp = linkWhatsapp(ESCRITORIO.whatsapp, "Olá! Vim pelo site e gostaria de falar com a Dra. Fanny.");
  const { apresentacao, formacao, institucional, compromisso, frase } = ADVOGADA;
  return (
    <Secao className="py-16 sm:py-20">
      {/* No celular a foto vem logo depois do nome; no computador fica ao lado. */}
      <div className={`grid gap-y-10 ${foto ? "md:grid-cols-[1fr_0.8fr] md:grid-rows-[auto_1fr] md:gap-x-14" : ""}`}>
        <div className="max-w-2xl">
          <p className="text-xs tracking-[0.32em] text-dourado uppercase">A Advogada</p>
          <h1 className="mt-4 text-4xl leading-tight sm:text-5xl">{ESCRITORIO.nomeCompleto}</h1>
          <p className="mt-3 text-suave">Advogada | {ESCRITORIO.oab}</p>
        </div>
        {foto && (
          <div className="relative aspect-[4/5] w-full max-w-md self-start overflow-hidden rounded-2xl border border-borda md:col-start-2 md:row-span-2 md:row-start-1 md:max-w-none">
            <Image src={foto} alt={ESCRITORIO.nomeCompleto} fill className="object-cover object-top" sizes="(min-width: 768px) 40vw, 92vw" />
          </div>
        )}
        <div className="max-w-2xl">
          <div className="mb-10">
            <Divisor />
          </div>
          <Paragrafos texto={apresentacao} />
        </div>
      </div>

      {/* Título de um lado, conteúdo do outro, separados por fios (sem caixas). */}
      <div className="mt-16 sm:mt-20">
        <Bloco titulo={formacao.titulo}>
          <p className="leading-relaxed text-texto/85">{formacao.introducao}</p>
          <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
            {formacao.areas.map((area) => (
              <li key={area} className="border-b border-borda py-3 font-serif text-xl">
                {area}
              </li>
            ))}
          </ul>
        </Bloco>

        <Bloco titulo={institucional.titulo}>
          <p className="leading-relaxed text-texto/85">{institucional.introducao}</p>
          <ul className="mt-6 divide-y divide-borda">
            {institucional.comissoes.map((c) => (
              <li key={c.funcao} className="py-4">
                <p className="font-serif text-xl">{c.funcao}</p>
                <p className="mt-1 text-sm text-suave">{c.onde}</p>
              </li>
            ))}
          </ul>
        </Bloco>

        <Bloco titulo={compromisso.titulo}>
          <Paragrafos texto={compromisso.texto} />
        </Bloco>
      </div>

      <div className="border-t border-borda pt-14 text-center">
        <blockquote className="mx-auto max-w-3xl font-serif text-2xl leading-snug italic sm:text-3xl">“{frase}”</blockquote>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          {whatsapp && (
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" data-medicao="whatsapp-sobre" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-dourado px-6 text-sm font-medium text-sobre-dourado transition-colors hover:bg-dourado/90">
              <IconeWhatsapp className="size-4" /> Falar no WhatsApp
            </a>
          )}
          <Link href="/areas" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-dourado/60 px-6 text-sm transition-colors hover:border-dourado">
            Ver as áreas de atuação
          </Link>
        </div>
      </div>
    </Secao>
  );
}

function Bloco({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-6 border-t border-borda py-12 md:grid-cols-[16rem_1fr] md:gap-12">
      <h2 className="text-3xl leading-tight text-dourado">{titulo}</h2>
      <div>{children}</div>
    </section>
  );
}
