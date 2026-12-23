"use client";

import { Menu as IconeMenu, UserRound, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { IconeWhatsapp } from "./icones";

type Item = { href: string; rotulo: string };

const estaAtivo = (atual: string, href: string) => (href === "/" ? atual === "/" : atual.startsWith(href));

/** Menu do computador: links em linha. */
export function Menu({ itens }: { itens: Item[] }) {
  const atual = usePathname();
  return (
    <nav aria-label="Principal" className="-mx-3 flex flex-wrap items-center">
      {itens.map((i) => {
        const ativo = estaAtivo(atual, i.href);
        return (
          <Link
            key={i.href}
            href={i.href}
            aria-current={ativo ? "page" : undefined}
            className={cn(
              "relative px-3 py-2 text-sm transition-colors",
              i.href === "/contato" ? "text-dourado hover:text-texto" : ativo ? "text-texto" : "text-suave hover:text-texto",
            )}
          >
            {i.rotulo}
            {ativo && <span className="absolute inset-x-3 -bottom-px h-px bg-dourado" />}
          </Link>
        );
      })}
    </nav>
  );
}

/**
 * Menu do celular: um botão que abre a lista de páginas, a Área do cliente e
 * o WhatsApp. Assim o topo ocupa uma linha só e a apresentação aparece logo.
 */
export function MenuCelular({ itens, areaCliente, whatsapp, whatsappExibicao }: { itens: Item[]; areaCliente: string | null; whatsapp: string | null; whatsappExibicao: string }) {
  const atual = usePathname();
  const [aberto, setAberto] = useState(false);
  const botao = useRef<HTMLButtonElement>(null);
  const [pagina, setPagina] = useState(atual);
  // Fecha ao trocar de página (ajuste de estado durante a renderização).
  if (pagina !== atual) {
    setPagina(atual);
    setAberto(false);
  }

  // Aberto, o menu é a única coisa utilizável: a página atrás fica parada e fora
  // do alcance do teclado. Fecha também se a tela crescer (tablet deitado).
  useEffect(() => {
    if (!aberto) return;
    const atras = document.querySelectorAll("[data-fora-do-menu]");
    const telaGrande = window.matchMedia("(min-width: 64rem)");
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setAberto(false);
      botao.current?.focus();
    };
    const aoCrescer = () => telaGrande.matches && setAberto(false);
    window.addEventListener("keydown", aoTeclar);
    telaGrande.addEventListener("change", aoCrescer);
    document.body.style.overflow = "hidden";
    atras.forEach((el) => el.setAttribute("inert", ""));
    return () => {
      window.removeEventListener("keydown", aoTeclar);
      telaGrande.removeEventListener("change", aoCrescer);
      document.body.style.overflow = "";
      atras.forEach((el) => el.removeAttribute("inert"));
    };
  }, [aberto]);

  return (
    <div className="lg:hidden">
      <button
        ref={botao}
        type="button"
        onClick={() => setAberto((v) => !v)}
        aria-expanded={aberto}
        aria-controls="menu-celular"
        aria-label={aberto ? "Fechar menu" : "Abrir menu"}
        className="-mr-2 inline-flex size-11 items-center justify-center rounded-full text-texto transition-colors hover:text-dourado focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dourado"
      >
        {aberto ? <X className="size-6" /> : <IconeMenu className="size-6" />}
      </button>

      {aberto && (
        <div id="menu-celular" className="absolute inset-x-0 top-full z-30 h-[calc(100dvh-100%)] overflow-y-auto border-t border-borda bg-fundo px-4 pt-4 pb-10">
          <nav aria-label="Principal" className="flex flex-col divide-y divide-borda">
            {itens.map((i) => {
              const ativo = estaAtivo(atual, i.href);
              return (
                <Link
                  key={i.href}
                  href={i.href}
                  aria-current={ativo ? "page" : undefined}
                  onClick={() => setAberto(false)}
                  className={cn("py-4 font-serif text-2xl transition-colors", ativo ? "text-dourado" : "text-texto hover:text-dourado")}
                >
                  {i.rotulo}
                </Link>
              );
            })}
          </nav>
          <div className="mt-8 flex flex-col gap-3">
            {whatsapp && (
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                data-medicao="whatsapp-menu"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-dourado px-6 text-sm font-medium text-sobre-dourado"
              >
                <IconeWhatsapp className="size-4" /> {whatsappExibicao}
              </a>
            )}
            {areaCliente && (
              <a href={areaCliente} className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-dourado/60 px-6 text-sm">
                <UserRound className="size-4" /> Área do cliente
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
