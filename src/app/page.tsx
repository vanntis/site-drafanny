import { ArrowRight, ChevronRight, Clock, Landmark } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Secao } from "@/componentes/blocos";
import { Icone, IconeWhatsapp } from "@/componentes/icones";
import { Monograma } from "@/componentes/moldura";
import { AREAS, DIFERENCIAIS, ESCRITORIO, INICIO, SOBRE_RESUMO } from "@/conteudo/site";
import { imagem } from "@/lib/imagens";
import { linkWhatsapp } from "@/lib/whatsapp";

function Titulo({ sobre, children }: { sobre?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-5">
      <div className="hidden h-px flex-1 bg-gradient-to-r from-transparent to-dourado/50 sm:block" />
      <h2 className="text-center text-3xl sm:text-4xl">
        {children}
        {sobre && <span className="text-dourado"> {sobre}</span>}
      </h2>
      <div className="hidden h-px flex-1 bg-gradient-to-l from-transparent to-dourado/50 sm:block" />
    </div>
  );
}

export default function Inicio() {
  const retrato = imagem("fanny.webp", "fanny.png", "fanny.jpg");
  const fundo = imagem("fundo.webp", "fundo.jpg");
  const logo = imagem("logo.webp", "logo.png");
  const notebook = imagem("notebook.webp", "notebook.jpg");
  const whatsapp = linkWhatsapp(ESCRITORIO.whatsapp, "Olá! Vim pelo site e gostaria de falar com a Dra. Fanny.");

  return (
    <>
      {/* ---------------- Apresentação ---------------- */}
      <section className="relative overflow-hidden">
        {fundo && (
          <div aria-hidden className="absolute inset-y-0 right-0 w-full [mask-image:linear-gradient(to_right,transparent,black_40%)] md:w-3/4">
            {/* A foto original tem fundo cinza claro: escurecida e aquecida para virar parte do carvão. */}
            <Image
              src={fundo}
              alt=""
              fill
              priority
              className="object-cover object-[70%_30%] opacity-80 [filter:brightness(0.38)_contrast(1.3)_sepia(0.35)_saturate(0.9)]"
              sizes="75vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-fundo via-fundo/80 to-fundo/10" />
            <div className="absolute inset-0 bg-gradient-to-t from-fundo via-transparent to-fundo/60" />
          </div>
        )}
        <div className="relative mx-auto grid w-full max-w-6xl items-end gap-10 px-4 pt-8 sm:px-6 md:grid-cols-[0.85fr_1.15fr] md:pt-16">
          {/* Foto */}
          <div className="relative order-2 mx-auto aspect-[3/5] w-full max-w-[15rem] sm:max-w-sm md:order-1 md:max-w-md">
            {retrato ? (
              <div className="absolute inset-0 overflow-hidden rounded-t-[10rem] border border-b-0 border-dourado/30 [mask-image:linear-gradient(to_bottom,black_70%,transparent)]">
                <Image src={retrato} alt={ESCRITORIO.nomeCompleto} fill priority className="object-cover object-[50%_0%] [filter:brightness(0.92)_contrast(1.05)]" sizes="(min-width: 768px) 40vw, 90vw" />
                {/* Escurece levemente as bordas para o fundo do tribunal não competir com ela. */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_55%_35%,transparent_45%,rgb(21_21_21/0.55)_100%)]" />
              </div>
            ) : (
              <div className="flex h-full flex-col items-center justify-center rounded-t-[10rem] border border-b-0 border-dourado/25 bg-gradient-to-b from-cartao to-transparent">
                <Monograma grande />
                <p className="mt-8 text-xs tracking-[0.2em] text-suave uppercase">Foto da Dra. Fanny</p>
              </div>
            )}
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-fundo to-transparent" />
          </div>

          {/* Texto */}
          <div className="order-1 text-center md:order-2 md:pb-24">
            {logo ? (
              // O logo já traz o nome e "Advogada": ele é o título da página.
              <h1 className="flex justify-center">
                <Image src={logo} alt={`${ESCRITORIO.nome}, ${ESCRITORIO.especialidade}`} width={900} height={502} priority className="h-auto w-full max-w-[17rem] sm:max-w-md" />
                <span className="sr-only"> no {ESCRITORIO.bairro}/{ESCRITORIO.uf}</span>
              </h1>
            ) : (
              <>
                <div className="flex justify-center">
                  <Monograma grande />
                </div>
                <h1 className="mt-8 font-serif text-5xl tracking-wide sm:text-6xl">{ESCRITORIO.nome.toUpperCase()}</h1>
                <div className="mt-3 flex items-center justify-center gap-4">
                  <span className="h-px w-10 bg-dourado/60" />
                  <span className="text-xs tracking-[0.42em] text-dourado uppercase sm:text-sm">{ESCRITORIO.especialidade}</span>
                  <span className="h-px w-10 bg-dourado/60" />
                </div>
              </>
            )}
            <p className="mx-auto mt-6 max-w-lg font-serif text-xl leading-snug text-texto/90 italic sm:mt-8 sm:text-2xl">{INICIO.chamada}</p>

            <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:mt-10 sm:flex-row sm:items-stretch">
              <span className="inline-flex items-center gap-2 rounded-xl border border-dourado/40 bg-dourado/5 px-4 py-2 text-xs whitespace-nowrap sm:py-3 sm:text-sm text-dourado">
                <Clock className="size-4" /> {INICIO.selo}
              </span>
              <span className="hidden max-w-xs items-center gap-3 text-left text-xs leading-relaxed text-suave sm:inline-flex sm:border-l sm:border-borda sm:pl-4">
                <Landmark className="size-5 shrink-0 text-dourado" strokeWidth={1.4} />
                Atuação em delegacia, audiência de custódia, inquérito, processo e Tribunal do Júri.
              </span>
            </div>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:mt-10 sm:flex-row sm:flex-wrap">
              {whatsapp && (
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-medicao="whatsapp-inicio"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-dourado px-6 text-sm font-medium tracking-wide text-sobre-dourado transition-colors hover:bg-dourado/90"
                >
                  <IconeWhatsapp className="size-4" /> Falar no WhatsApp
                </a>
              )}
              <Link href="/contato" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-borda px-6 text-sm transition-colors hover:border-dourado/50">
                Enviar mensagem <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
        <div aria-hidden className="relative h-px w-full bg-gradient-to-r from-transparent via-dourado/60 to-transparent" />
      </section>

      {/* ---------------- Áreas de atuação ---------------- */}
      <section className="faixa">
        <Secao className="py-20">
          <Titulo sobre="no Direito Criminal">Áreas de Atuação</Titulo>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AREAS.map((a) => (
              <Link key={a.slug} href={`/areas/${a.slug}`} className="group rounded-2xl border border-borda bg-cartao/70 p-6 transition-colors hover:border-dourado/40">
                <Icone nome={a.icone} className="size-8 text-dourado" />
                <h3 className="mt-5 font-serif text-xl transition-colors group-hover:text-dourado">{a.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-suave">{a.texto}</p>
              </Link>
            ))}
            <Link href="/contato" className="flex flex-col justify-between rounded-2xl border border-dourado/30 bg-dourado/5 p-6 transition-colors hover:border-dourado/60">
              <p className="font-serif text-xl text-dourado">Não encontrou o seu caso?</p>
              <span className="mt-6 inline-flex items-center gap-1 text-sm">
                Conte o que aconteceu <ChevronRight className="size-4" />
              </span>
            </Link>
          </div>
        </Secao>
      </section>

      {/* ---------------- Sobre a advogada ---------------- */}
      <Secao className="py-20">
        <div className="grid gap-12 md:grid-cols-[1fr_auto_1fr] md:items-center">
          <div>
            <h2 className="text-4xl text-dourado">Sobre a Advogada</h2>
            <p className="mt-6 font-serif text-xl">{ESCRITORIO.nomeCompleto}</p>
            <p className="text-sm tracking-wide text-suave">{ESCRITORIO.oab}</p>
            <p className="mt-5 max-w-md leading-relaxed text-texto/85">{SOBRE_RESUMO}</p>
            <Link
              href="/sobre"
              className="mt-8 inline-flex h-11 items-center gap-2 rounded-full border border-dourado/50 px-6 text-sm text-dourado transition-colors hover:bg-dourado hover:text-sobre-dourado"
            >
              Conheça a trajetória <ChevronRight className="size-4" />
            </Link>
          </div>
          <div aria-hidden className="hidden h-56 w-px bg-gradient-to-b from-transparent via-dourado/50 to-transparent md:block" />
          <ul className="space-y-6">
            {DIFERENCIAIS.map((d) => (
              <li key={d.titulo} className="flex items-center gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-dourado/40">
                  <Icone nome={d.icone} className="size-5 text-dourado" />
                </span>
                <span className="text-lg">{d.titulo}</span>
              </li>
            ))}
          </ul>
        </div>
      </Secao>

      {/* ---------------- Chamada final ---------------- */}
      <section className="relative overflow-hidden border-t border-borda/60">
        {notebook && (
          <div aria-hidden className="absolute inset-0">
            {/* Escurecida e levemente desfocada: dá clima sem que a tela do notebook chame atenção. */}
            <Image src={notebook} alt="" fill className="scale-105 object-cover object-[30%_60%] [filter:blur(6px)_brightness(0.28)_saturate(0.7)]" sizes="100vw" />
            <div className="absolute inset-0 bg-gradient-to-b from-fundo/70 via-fundo/30 to-fundo/80" />
          </div>
        )}
        <Secao className="relative flex flex-col items-center gap-6 py-24 text-center">
          <p className="font-serif text-3xl">Precisa de orientação sobre um caso criminal?</p>
          <p className="max-w-lg text-suave">Conte o que aconteceu. As informações são tratadas com sigilo profissional.</p>
          <div className="flex flex-wrap justify-center gap-3">
            {whatsapp && (
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" data-medicao="whatsapp-final" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-dourado px-6 text-sm font-medium text-sobre-dourado transition-colors hover:bg-dourado/90">
                <IconeWhatsapp className="size-4" /> {ESCRITORIO.whatsappExibicao}
              </a>
            )}
            <Link href="/contato" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-borda px-6 text-sm transition-colors hover:border-dourado/50">
              Formulário de contato
            </Link>
          </div>
        </Secao>
      </section>
    </>
  );
}
