import type { Metadata } from "next";
import Link from "next/link";
import { Abertura } from "@/componentes/blocos";
import { IconeWhatsapp } from "@/componentes/icones";
import { ESCRITORIO } from "@/conteudo/site";
import { linkWhatsapp } from "@/lib/whatsapp";

export const metadata: Metadata = { title: "Página não encontrada" };

export default function NaoEncontrado() {
  const whatsapp = linkWhatsapp(ESCRITORIO.whatsapp, "Olá! Vim pelo site e gostaria de falar com a Dra. Fanny.");
  return (
    <Abertura titulo="Página não encontrada">
      <p className="mt-6 text-lg text-suave">Esta página não existe ou mudou de endereço.</p>
      <div className="mt-8 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-9">
        {whatsapp && (
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" data-medicao="whatsapp-404" className="botao max-sm:w-full">
            <IconeWhatsapp className="size-5" /> Falar no WhatsApp
          </a>
        )}
        <Link href="/areas" className="ligacao py-1">
          Áreas de atuação
        </Link>
        <Link href="/" className="ligacao py-1">
          Voltar ao início
        </Link>
      </div>
    </Abertura>
  );
}
