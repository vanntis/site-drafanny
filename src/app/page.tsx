import Image from "next/image";
import Link from "next/link";
import { Secao } from "@/componentes/blocos";
import { Conversa } from "@/componentes/conversa";
import { FioDePe } from "@/componentes/fio";
import { IconeWhatsapp } from "@/componentes/icones";
import { ESCRITORIO, INICIO, PRIMEIRAS_HORAS, QUEM_ATENDE } from "@/conteudo/site";
import { imagem } from "@/lib/imagens";
import { linkWhatsapp } from "@/lib/whatsapp";

export default function Inicio() {
  const retrato = imagem("fanny.webp", "fanny.png", "fanny.jpg");
  const whatsapp = linkWhatsapp(ESCRITORIO.whatsapp, "Olá! Vim pelo site e gostaria de falar com a Dra. Fanny.");

  return (
    <>
      {/* Abertura: a pessoa primeiro. No celular o rosto vem antes do nome.
          A altura da foto segue a largura: assim o rosto aparece inteiro em qualquer tela. */}
      <section className="escuro overflow-hidden">
        <div className="mx-auto grid w-full max-w-6xl sm:grid-cols-[minmax(0,1fr)_15rem] sm:gap-8 sm:px-6 md:grid-cols-[minmax(0,1fr)_18rem] md:gap-10 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-16">
          {retrato && (
            <div className="relative aspect-[20/19] w-full sm:order-2 sm:aspect-auto sm:min-h-[30rem] md:min-h-[32rem] lg:min-h-[36rem]">
              <Image src={retrato} alt={ESCRITORIO.nomeCompleto} fill priority className="object-cover object-[60%_0%]" sizes="(min-width: 640px) 24rem, 100vw" />
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-fundo to-transparent sm:hidden" />
            </div>
          )}
          <div className="relative -mt-10 px-5 pb-12 sm:mt-0 sm:flex sm:flex-col sm:justify-center sm:px-0 sm:py-12">
            <h1>
              <span className="block text-[clamp(3.25rem,15vw,4.5rem)] leading-[0.95] sm:text-[4rem] md:text-[4.25rem] lg:text-[5.25rem] xl:text-[6.25rem]">{ESCRITORIO.nome}</span>
              <span className="mt-3 block text-2xl text-dourado sm:text-3xl">
                {ESCRITORIO.especialidade} no {ESCRITORIO.regiao}
              </span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-texto/90 lg:mt-8">{INICIO.chamada}</p>
            <div className="mt-7 flex flex-col items-start gap-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-9 lg:mt-9">
              {whatsapp && (
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" data-medicao="whatsapp-inicio" className="botao max-sm:w-full">
                  <IconeWhatsapp className="size-5" /> Falar no WhatsApp
                </a>
              )}
              <a href="#momento" className="ligacao py-1">
                Entenda o que acontece agora
              </a>
            </div>
            <p className="mt-9 text-[15px] text-suave lg:mt-14">
              {ESCRITORIO.oab} · {ESCRITORIO.horario}
            </p>
          </div>
        </div>
      </section>

      <Secao id="momento" className="scroll-mt-20 pt-16 pb-14 sm:pt-24 sm:pb-20">
        <h2 className="text-4xl sm:text-5xl">{INICIO.momento}</h2>
        <p className="mt-4 max-w-2xl text-suave">{INICIO.momentoAjuda}</p>
        <div className="mt-10">
          <FioDePe modo="situacao" />
        </div>
      </Secao>

      <Secao>
        <div className="border-t border-borda pt-16 pb-16 sm:pt-20 sm:pb-24">
          <h2 className="max-w-4xl text-4xl sm:text-5xl">{PRIMEIRAS_HORAS.titulo}</h2>
          <dl className="mt-12 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {PRIMEIRAS_HORAS.passos.map((p) => (
              <div key={p.titulo}>
                <dt className="font-serif text-[1.7rem] leading-tight font-medium">{p.titulo}</dt>
                <dd className="mt-2 max-w-md text-suave">{p.texto}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Secao>

      <Secao>
        <div className="grid gap-10 border-t border-borda pt-16 pb-20 sm:pt-20 sm:pb-28 md:grid-cols-[17rem_minmax(0,1fr)] md:gap-16">
          <div>
            <h2 className="text-4xl sm:text-5xl">Quem atende</h2>
            <p className="mt-5">{ESCRITORIO.nomeCompleto}</p>
            <Link href="/sobre" className="ligacao mt-6 inline-block py-1 text-dourado">
              Conheça a trajetória
            </Link>
          </div>
          <dl className="divide-y divide-borda">
            {QUEM_ATENDE.map((q) => (
              <div key={q.titulo} className="grid gap-x-10 gap-y-1 py-6 first:pt-0 last:pb-0 sm:grid-cols-[12rem_minmax(0,1fr)]">
                <dt className="font-serif text-2xl leading-8 font-medium">{q.titulo}</dt>
                <dd className="sm:pt-0.5">{q.texto}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Secao>

      <Conversa whatsapp={whatsapp} medicao="whatsapp-final" />
    </>
  );
}
