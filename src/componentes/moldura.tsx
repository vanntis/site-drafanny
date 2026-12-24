import Image from "next/image";
import Link from "next/link";
import { ARROBA_INSTAGRAM, ESCRITORIO, POSTS, REDES } from "@/conteudo/site";
import { imagem } from "@/lib/imagens";
import { LINK_ACESSO_ADVOGADO, LINK_AREA_CLIENTE } from "@/lib/painel";
import { linkWhatsapp } from "@/lib/whatsapp";
import { BotaoFlutuante } from "./botao-flutuante";
import { CreditoVanntis } from "./credito-vanntis";
import { IconeRede, IconeWhatsapp } from "./icones";
import { MedicaoCliques } from "./medicao";
import { Menu, MenuCelular } from "./menu";

export function Moldura({ children }: { children: React.ReactNode }) {
  const whatsapp = linkWhatsapp(ESCRITORIO.whatsapp, "Olá! Vim pelo site e gostaria de falar com a Dra. Fanny.");
  // Só o "FO" com a balança, do logo original dela, sem alterar (o nome já aparece escrito ao lado).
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
        className="sr-only z-[60] bg-[#c5a467] px-4 py-2 text-[#151515] focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Pular para o conteúdo
      </a>
      <header className="escuro sticky top-0 z-50 border-b border-borda">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-x-8 px-5 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-3">
            {marca && <Image src={marca} alt="" width={168} height={128} className="h-10 w-auto lg:h-11" priority />}
            <span className="leading-tight">
              <span className="block font-serif text-[1.35rem] leading-6 font-medium">{ESCRITORIO.nome}</span>
              <span className="block text-[11px] leading-5 font-medium tracking-[0.06em] whitespace-nowrap text-dourado uppercase min-[360px]:text-xs min-[360px]:tracking-[0.09em]">{ESCRITORIO.legendaLogo}</span>
            </span>
          </Link>
          <MenuCelular itens={itens} areaCliente={LINK_AREA_CLIENTE} whatsapp={whatsapp} whatsappExibicao={ESCRITORIO.whatsappExibicao} />
          <div className="hidden items-center gap-x-6 lg:flex">
            <Menu itens={itens} />
            {LINK_AREA_CLIENTE && (
              <a
                href={LINK_AREA_CLIENTE}
                className="py-2 text-[15px] text-suave transition-colors hover:text-texto"
              >
                Área do cliente
              </a>
            )}
            {whatsapp && (
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                data-medicao="whatsapp-cabecalho"
                className="inline-flex items-center gap-2 py-2 text-[15px] text-dourado transition-colors hover:text-texto"
              >
                <IconeWhatsapp className="size-4" /> {ESCRITORIO.whatsappExibicao}
              </a>
            )}
          </div>
        </div>
      </header>

      <main id="conteudo" tabIndex={-1} data-fora-do-menu className="flex-1 outline-none">
        {children}
      </main>

      <footer data-fora-do-menu className="escuro">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-6">
          <div className="grid gap-10 border-t border-borda py-12 text-[15px] text-suave md:grid-cols-[minmax(0,1fr)_auto_auto] md:gap-16">
            <div>
              {marca && (
                <div className="mb-8 inline-flex flex-col items-center gap-2.5">
                  <Image src={marca} alt="" width={168} height={128} className="h-16 w-auto" />
                  <p className="text-xs font-medium tracking-[0.12em] text-dourado uppercase">{ESCRITORIO.legendaLogo}</p>
                </div>
              )}
              <p className="font-serif text-2xl font-medium text-texto">{ESCRITORIO.nomeCompleto}</p>
              <p className="mt-2">
                {ESCRITORIO.especialidade}, {ESCRITORIO.oab}
              </p>
              <p>{ESCRITORIO.endereco}</p>
              {ESCRITORIO.email && (
                <a href={`mailto:${ESCRITORIO.email}`} className="inline-block py-2 hover:text-texto">
                  {ESCRITORIO.email}
                </a>
              )}
              {redes.length > 0 && (
                <div className="mt-1 flex flex-wrap gap-x-5">
                  {redes.map(([rede, url]) => {
                    const I = IconeRede[rede];
                    return (
                      <a key={rede} href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 py-2 text-dourado transition-colors hover:text-texto">
                        <I className="size-5" />
                        {rede === "instagram" ? (
                          <span>
                            <span className="sr-only">Instagram </span>
                            {ARROBA_INSTAGRAM}
                          </span>
                        ) : (
                          <span className="capitalize">{rede}</span>
                        )}
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
            <nav aria-label="Rodapé" className="flex flex-col items-start">
              {itens.map((i) => (
                <Link key={i.href} href={i.href} className="py-1.5 hover:text-texto">
                  {i.rotulo}
                </Link>
              ))}
            </nav>
            <div className="flex flex-col items-start">
              <Link href="/privacidade" className="py-1.5 hover:text-texto">
                Política de privacidade
              </Link>
              {LINK_AREA_CLIENTE && (
                <a href={LINK_AREA_CLIENTE} className="py-1.5 hover:text-texto">
                  Área do cliente
                </a>
              )}
              {LINK_ACESSO_ADVOGADO && (
                <a href={LINK_ACESSO_ADVOGADO} className="py-1.5 hover:text-texto">
                  Acesso do advogado
                </a>
              )}
            </div>
          </div>
          <div className="flex flex-col gap-3 border-t border-borda pt-6 pb-24 text-sm text-suave md:flex-row md:justify-between lg:pb-8">
            <p>
              © {new Date().getFullYear()} {ESCRITORIO.nome}. Conteúdo informativo.
            </p>
            <CreditoVanntis />
          </div>
        </div>
      </footer>

      {whatsapp && <BotaoFlutuante whatsapp={whatsapp} />}
    </div>
  );
}
