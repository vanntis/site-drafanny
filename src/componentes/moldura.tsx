import { Mail, MapPin, Scale, UserRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ESCRITORIO, POSTS, REDES } from "@/conteudo/site";
import { imagem } from "@/lib/imagens";
import { LINK_ACESSO_ADVOGADO, LINK_AREA_CLIENTE } from "@/lib/painel";
import { linkWhatsapp } from "@/lib/whatsapp";
import { CreditoVanntis } from "./credito-vanntis";
import { IconeRede, IconeWhatsapp } from "./icones";
import { MedicaoCliques } from "./medicao";
import { Menu, MenuCelular } from "./menu";

export function Monograma({ grande = false }: { grande?: boolean }) {
  return (
    <span className={`relative flex items-center justify-center rounded-full border border-dourado/60 ${grande ? "size-20" : "size-10"}`} aria-hidden>
      <span className={`font-serif tracking-[0.08em] text-dourado ${grande ? "text-3xl" : "text-base"}`}>FO</span>
      <span className={`absolute flex items-center justify-center rounded-full bg-fundo ${grande ? "-bottom-3 size-6" : "-bottom-2 size-4"}`}>
        <Scale className={`text-dourado ${grande ? "size-4" : "size-3"}`} strokeWidth={1.5} />
      </span>
    </span>
  );
}

export function Moldura({ children }: { children: React.ReactNode }) {
  const whatsapp = linkWhatsapp(ESCRITORIO.whatsapp, "Olá! Vim pelo site e gostaria de falar com a Dra. Fanny.");
  // Só o "FO" com a balança (o nome já aparece escrito ao lado).
  const marca = imagem("logo-marca.webp", "logo-marca.png");
  const itens = [
    { href: "/", rotulo: "Início" },
    { href: "/sobre", rotulo: "Sobre" },
    { href: "/areas", rotulo: "Atuação" },
    ...(POSTS.length ? [{ href: "/blog", rotulo: "Blog" }] : []),
    { href: "/contato", rotulo: "Contato" },
  ];
  const redes = (Object.entries(REDES) as [keyof typeof REDES, string][]).filter(([, url]) => url);

  return (
    <div className="flex min-h-dvh flex-1 flex-col">
      <MedicaoCliques />
      <a
        href="#conteudo"
        className="sr-only z-50 rounded-lg bg-dourado px-4 py-2 text-sm text-sobre-dourado focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Pular para o conteúdo
      </a>
      <header className="sticky top-0 z-30 border-b border-borda bg-fundo/80 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-x-8 gap-y-2 px-4 py-3 sm:px-6 md:flex-wrap md:py-4">
          <Link href="/" className="flex items-center gap-3">
            {marca ? <Image src={marca} alt="" width={168} height={128} className="h-10 w-auto md:h-11" priority /> : <Monograma />}
            <span className="leading-tight">
              <span className="block font-serif text-lg tracking-wide">{ESCRITORIO.nome.toUpperCase()}</span>
              <span className="block text-[10px] tracking-[0.28em] text-dourado uppercase">{ESCRITORIO.especialidade}</span>
            </span>
          </Link>
          <MenuCelular itens={itens} areaCliente={LINK_AREA_CLIENTE} whatsapp={whatsapp} whatsappExibicao={ESCRITORIO.whatsappExibicao} />
          <div className="hidden flex-wrap items-center gap-x-6 gap-y-2 md:flex">
            <Menu itens={itens} />
            {LINK_AREA_CLIENTE && (
              <a
                href={LINK_AREA_CLIENTE}
                className="inline-flex items-center gap-2 rounded-full border border-borda px-4 py-2 text-sm text-texto/90 transition-colors hover:border-dourado/50 hover:text-dourado"
              >
                <UserRound className="size-4" /> Área do cliente
              </a>
            )}
            {whatsapp && (
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                data-medicao="whatsapp-cabecalho"
                className="hidden items-center gap-2 rounded-full border border-dourado/50 px-4 py-2 text-sm text-dourado transition-colors hover:bg-dourado hover:text-sobre-dourado focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dourado md:inline-flex"
              >
                <IconeWhatsapp className="size-4" /> {ESCRITORIO.whatsappExibicao}
              </a>
            )}
          </div>
        </div>
      </header>

      <main id="conteudo" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>

      <footer className="faixa border-t border-borda">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-12 text-sm text-suave sm:px-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            {marca ? <Image src={marca} alt="" width={168} height={128} className="h-12 w-auto" /> : <Monograma />}
            <div className="leading-tight">
              <p className="font-serif text-lg text-texto">{ESCRITORIO.nome}</p>
              <p className="text-xs">
                {ESCRITORIO.especialidade} · {ESCRITORIO.oab}
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-2 md:items-center">
            <p className="flex items-center gap-2">
              <MapPin className="size-4 text-dourado" /> {ESCRITORIO.endereco}
            </p>
            {ESCRITORIO.email && (
              <a href={`mailto:${ESCRITORIO.email}`} className="flex items-center gap-2 hover:text-dourado">
                <Mail className="size-4 text-dourado" /> {ESCRITORIO.email}
              </a>
            )}
          </div>
          <div className="flex flex-col gap-3 md:items-end">
            {redes.length > 0 && (
              <div className="flex gap-3">
                {redes.map(([rede, url]) => {
                  const I = IconeRede[rede];
                  return (
                    <a key={rede} href={url} target="_blank" rel="noopener noreferrer" aria-label={rede} className="text-dourado/80 transition-colors hover:text-dourado">
                      <I className="size-5" />
                    </a>
                  );
                })}
              </div>
            )}
            <div className="flex gap-4 text-xs">
              <Link href="/privacidade" className="hover:text-dourado">
                Política de privacidade
              </Link>
              {LINK_ACESSO_ADVOGADO && (
                <a href={LINK_ACESSO_ADVOGADO} className="hover:text-dourado">
                  Acesso do advogado
                </a>
              )}
            </div>
          </div>
        </div>
        <div className="border-t border-borda/70">
          <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-3 px-4 pt-5 pb-24 text-[11px] text-suave/80 sm:px-6 md:flex-row md:justify-between">
            <p>
              © {new Date().getFullYear()} {ESCRITORIO.nome}. Todos os direitos reservados.
            </p>
            <CreditoVanntis />
          </div>
        </div>
      </footer>

      {whatsapp && (
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar no WhatsApp"
          data-medicao="whatsapp-flutuante"
          className="group fixed right-4 bottom-4 z-40 inline-flex size-14 items-center justify-center gap-2 rounded-full bg-dourado text-sobre-dourado shadow-lg shadow-black/40 ring-1 ring-black/10 transition-all hover:bg-[#d2b47a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dourado md:right-6 md:bottom-6 md:h-14 md:w-auto md:px-6"
        >
          <IconeWhatsapp className="size-6 md:size-5" />
          <span className="hidden text-sm font-medium md:inline">Fale no WhatsApp</span>
        </a>
      )}
    </div>
  );
}
