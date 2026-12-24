import Link from "next/link";
import { notFound } from "next/navigation";
import { Abertura, Bloco, Paragrafos, Secao } from "@/componentes/blocos";
import { Conversa } from "@/componentes/conversa";
import { FioDeitado } from "@/componentes/fio";
import { IconeWhatsapp } from "@/componentes/icones";
import { type Area, AREAS, areaPorSlug, ESCRITORIO } from "@/conteudo/site";
import { lugarNoFio } from "@/lib/fases";
import { metaPagina, REGIAO, SITE } from "@/lib/seo";
import { linkWhatsapp } from "@/lib/whatsapp";

export const dynamicParams = false;

export function generateStaticParams() {
  return AREAS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/areas/[slug]">) {
  const area = areaPorSlug((await params).slug);
  if (!area) return {};
  return metaPagina({ titulo: `${area.tituloGoogle ?? area.titulo} no ${REGIAO}`, descricao: area.descricao, caminho: `/areas/${area.slug}` });
}

export default async function PaginaArea({ params }: PageProps<"/areas/[slug]">) {
  const area = areaPorSlug((await params).slug);
  if (!area) notFound();
  const whatsapp = linkWhatsapp(ESCRITORIO.whatsapp, `Olá! Vim pelo site e preciso de orientação sobre ${area.assunto ?? area.titulo.toLowerCase()}.`);
  // Trilha de navegação para o Google (Início › Áreas › esta área).
  const trilha = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Áreas de atuação", item: `${SITE}/areas` },
      { "@type": "ListItem", position: 3, name: area.titulo, item: `${SITE}/areas/${area.slug}` },
    ],
  };

  const { anterior, proxima } = lugarNoFio(area);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(trilha) }} />
      <Abertura titulo={area.titulo}>
        <p className="mt-6 max-w-2xl text-lg text-texto/90">{area.texto}</p>
        <div className="mt-8 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-9">
          {whatsapp && (
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" data-medicao="whatsapp-area" className="botao max-sm:w-full">
              <IconeWhatsapp className="size-5" /> Falar no WhatsApp
            </a>
          )}
          <Link href="/contato" className="ligacao py-1">
            Prefiro escrever pelo formulário
          </Link>
        </div>
        <FioDeitado area={area} />
      </Abertura>

      <Secao className="pt-14 sm:pt-20">
        <Bloco titulo="O que acontece" primeiro>
          <Paragrafos texto={area.conteudo} />
        </Bloco>
        <Bloco titulo="Como a Dra. Fanny atua">
          <ul className="-mt-3 divide-y divide-borda">
            {area.atuacao.map((item) => (
              <li key={item} className="py-3.5">
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-10 text-[15px] text-suave">
            Este texto é informativo. Cada caso tem particularidades e precisa ser analisado individualmente. {ESCRITORIO.especialidade}, {ESCRITORIO.oab}.
          </p>
        </Bloco>

        <nav aria-label="Outras áreas" className="flex flex-col gap-8 border-t border-borda py-14 sm:flex-row sm:justify-between">
          {anterior && <Passagem rotulo={typeof area.lugar === "object" ? "Faz parte de" : "Antes"} area={anterior} />}
          {proxima && <Passagem rotulo="Depois" area={proxima} />}
          <Link href="/areas" className="ligacao self-start py-1 text-dourado sm:self-end">
            Ver todas as áreas
          </Link>
        </nav>
      </Secao>
      <Conversa whatsapp={whatsapp} medicao="whatsapp-area-final" />
    </>
  );
}

function Passagem({ rotulo, area }: { rotulo: string; area: Area }) {
  return (
    <Link href={`/areas/${area.slug}`} className="group block">
      <span className="block text-[15px] text-suave">{rotulo}</span>
      <span className="mt-1 block font-serif text-[1.7rem] leading-tight font-medium underline decoration-transparent decoration-1 underline-offset-8 transition-colors group-hover:decoration-fio">{area.titulo}</span>
    </Link>
  );
}
