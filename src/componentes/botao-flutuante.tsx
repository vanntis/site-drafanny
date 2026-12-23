"use client";

import { usePathname } from "next/navigation";
import { IconeWhatsapp } from "./icones";

/** WhatsApp sempre à mão. Em /contato não aparece: lá ele cobriria o botão de enviar, e o número já está no topo. */
export function BotaoFlutuante({ whatsapp }: { whatsapp: string }) {
  if (usePathname() === "/contato") return null;
  return (
    <a
      href={whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      data-medicao="whatsapp-flutuante"
      data-fora-do-menu
      className="group fixed right-4 bottom-4 z-40 inline-flex size-14 items-center justify-center gap-2 rounded-full bg-dourado text-sobre-dourado shadow-lg shadow-black/40 ring-1 ring-black/10 transition-all hover:bg-[#d2b47a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dourado lg:right-6 lg:bottom-6 lg:h-14 lg:w-auto lg:px-6"
    >
      <IconeWhatsapp className="size-6 lg:size-5" />
      <span className="hidden text-sm font-medium lg:inline">Falar no WhatsApp</span>
    </a>
  );
}
