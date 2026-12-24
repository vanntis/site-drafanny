import Image from "next/image";
import { Bloco, Paragrafos, Secao } from "@/componentes/blocos";
import { Conversa } from "@/componentes/conversa";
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
  // As mesmas sete áreas que ela enviou, com as criminais primeiro.
  const criminal = formacao.areas.filter((a) => /Criminal|Penal/.test(a));
  const demais = formacao.areas.filter((a) => !criminal.includes(a));
  return (
    <>
      <div className="escuro overflow-hidden">
        <div className={`mx-auto grid w-full max-w-6xl sm:px-6 ${foto ? "sm:grid-cols-[15rem_minmax(0,1fr)] sm:gap-8 md:grid-cols-[18rem_minmax(0,1fr)] md:gap-10 lg:grid-cols-[24rem_minmax(0,1fr)] lg:gap-16" : ""}`}>
          <div className="px-5 pt-12 pb-8 sm:order-2 sm:self-end sm:px-0 sm:pb-12">
            <h1 className="text-[2.75rem] lg:text-6xl">{ESCRITORIO.nomeCompleto}</h1>
            <p className="mt-5 text-lg text-dourado">
              {ESCRITORIO.especialidade}, {ESCRITORIO.oab}
            </p>
          </div>
          {foto && (
            <div className="relative aspect-[20/21] w-full sm:aspect-auto sm:h-[30rem] md:h-[32rem] lg:h-[36rem]">
              <Image src={foto} alt="" fill priority className="object-cover object-[60%_0%]" sizes="(min-width: 640px) 24rem, 100vw" />
            </div>
          )}
        </div>
      </div>

      <Secao className="pt-14 sm:pt-20">
        <div className="justificado max-w-3xl pb-14 text-lg">
          <Paragrafos texto={apresentacao} />
        </div>

        <Bloco titulo={formacao.titulo}>
          <p className="justificado">{formacao.introducao}</p>
          <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {[criminal, demais].map((lista) => (
              <ul key={lista[0]} className="space-y-2 border-l border-fio pl-5">
                {lista.map((a) => (
                  <li key={a} className="font-serif text-2xl leading-snug font-medium">
                    {a}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </Bloco>

        <Bloco titulo={institucional.titulo}>
          <p className="justificado">{institucional.introducao}</p>
          <ul className="mt-6 divide-y divide-borda">
            {institucional.comissoes.map((c) => (
              <li key={c.funcao} className="py-4">
                <p className="font-serif text-2xl leading-snug font-medium">{c.funcao}</p>
                <p className="mt-1 text-[15px] text-suave">{c.onde}</p>
              </li>
            ))}
          </ul>
        </Bloco>

        <Bloco titulo={compromisso.titulo}>
          <div className="justificado">
            <Paragrafos texto={compromisso.texto} />
          </div>
        </Bloco>
      </Secao>

      {/* A frase dela é o momento forte da página, e abre o caminho para falar. */}
      <div className="escuro">
        <Secao className="pt-16 sm:pt-24">
          <blockquote className="max-w-4xl font-serif text-[2rem] leading-tight font-medium text-balance sm:text-5xl">“{frase}”</blockquote>
        </Secao>
      </div>
      <Conversa whatsapp={whatsapp} medicao="whatsapp-sobre" />
    </>
  );
}
