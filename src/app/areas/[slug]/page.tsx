import { ArrowLeft, Check, ChevronRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Divisor, Paragrafos, Secao } from "@/componentes/blocos";
import { Icone, IconeWhatsapp } from "@/componentes/icones";
import { AREAS, areaPorSlug, ESCRITORIO } from "@/conteudo/site";
import { metaPagina, SITE } from "@/lib/seo";
import { linkWhatsapp } from "@/lib/whatsapp";

export const dynamicParams = false;

export function generateStaticParams() {
  return AREAS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/areas/[slug]">) {
  const area = areaPorSlug((await params).slug);
  if (!area) return {};
  return metaPagina({ titulo: `${area.titulo} no Guará e no DF`, descricao: area.descricao, caminho: `/areas/${area.slug}` });
}

export default async function PaginaArea({ params }: PageProps<"/areas/[slug]">) {
  const area = areaPorSlug((await params).slug);
  if (!area) notFound();
  const outras = AREAS.filter((a) => a.slug !== area.slug);
  const whatsapp = linkWhatsapp(ESCRITORIO.whatsapp, `Olá! Vim pelo site e preciso de orientação sobre ${area.titulo.toLowerCase()}.`);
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

  return (
    <Secao className="py-16 sm:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(trilha) }} />
      <Link href="/areas" className="inline-flex items-center gap-1.5 text-xs tracking-[0.25em] text-dourado uppercase hover:underline">
        <ArrowLeft className="size-3.5" /> Áreas de atuação
      </Link>

      <div className="mt-8 grid gap-14 lg:grid-cols-[1fr_20rem]">
        <article className="max-w-2xl">
          <Icone nome={area.icone} className="size-10 text-dourado" />
          <h1 className="mt-6 text-5xl leading-tight">{area.titulo}</h1>
          <p className="mt-3 text-suave">
            {ESCRITORIO.especialidade} · {ESCRITORIO.oab} · {ESCRITORIO.bairro}/{ESCRITORIO.uf}
          </p>
          {/* No celular o quadro de contato fica no fim do texto: quem tem pressa encontra o botão aqui. */}
          {whatsapp && (
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" data-medicao="whatsapp-area-topo" className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-dourado px-6 text-sm font-medium text-sobre-dourado transition-colors hover:bg-dourado/90 lg:hidden">
              <IconeWhatsapp className="size-4" /> Falar no WhatsApp
            </a>
          )}
          <div className="my-10">
            <Divisor />
          </div>
          <Paragrafos texto={area.conteudo} />

          <h2 className="mt-14 text-3xl">Como a Dra. Fanny atua</h2>
          <ul className="mt-6 space-y-4">
            {area.atuacao.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed text-texto/85">
                <Check className="mt-1 size-4 shrink-0 text-dourado" aria-hidden />
                {item}
              </li>
            ))}
          </ul>

          <p className="mt-12 text-sm leading-relaxed text-suave">
            Este texto é informativo. Cada caso tem particularidades e precisa ser analisado individualmente.
          </p>
        </article>

        <aside className="space-y-8 lg:pt-16">
          <div className="rounded-2xl border border-dourado/30 bg-dourado/5 p-6">
            <p className="font-serif text-2xl">Precisa de orientação?</p>
            <p className="mt-2 text-sm leading-relaxed text-suave">{ESCRITORIO.horario}. As informações são tratadas com sigilo profissional.</p>
            <div className="mt-6 flex flex-col gap-3">
              {whatsapp && (
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-medicao="whatsapp-area"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-dourado px-5 text-sm font-medium text-sobre-dourado transition-colors hover:bg-dourado/90"
                >
                  <IconeWhatsapp className="size-4" /> Falar no WhatsApp
                </a>
              )}
              <Link href="/contato" className="inline-flex h-12 items-center justify-center rounded-xl border border-dourado/60 px-5 text-sm transition-colors hover:border-dourado">
                Enviar mensagem
              </Link>
            </div>
          </div>

          <nav aria-label="Outras áreas">
            <p className="text-xs tracking-[0.25em] text-suave uppercase">Outras áreas</p>
            <ul className="mt-4 divide-y divide-borda border-y border-borda">
              {outras.map((a) => (
                <li key={a.slug}>
                  <Link href={`/areas/${a.slug}`} className="group flex items-center justify-between py-3 text-sm transition-colors hover:text-dourado">
                    {a.titulo} <ChevronRight className="size-4 text-suave group-hover:text-dourado" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>
    </Secao>
  );
}
