"use client";

import { usePathname } from "next/navigation";
import { IconeWhatsapp } from "./icones";

/** WhatsApp sempre à mão. Só no celular: no computador o número já fica no topo. Em /contato não aparece, porque cobriria o botão de enviar. */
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
      className="fixed right-4 bottom-4 z-40 inline-flex size-14 items-center justify-center rounded-full bg-[#c5a467] text-[#151515] shadow-lg shadow-black/25 lg:hidden"
    >
      <IconeWhatsapp className="size-6" />
    </a>
  );
}
