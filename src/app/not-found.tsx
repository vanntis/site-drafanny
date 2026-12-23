import type { Metadata } from "next";
import Link from "next/link";
import { IconeWhatsapp } from "@/componentes/icones";
import { ESCRITORIO } from "@/conteudo/site";
import { linkWhatsapp } from "@/lib/whatsapp";

export const metadata: Metadata = { title: "Página não encontrada" };

export default function NaoEncontrado() {
  const whatsapp = linkWhatsapp(ESCRITORIO.whatsapp, "Olá! Vim pelo site e gostaria de falar com a Dra. Fanny.");
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-24 text-center sm:py-32">
      <div className="h-px w-12 bg-dourado/60" />
      <h1 className="mt-6 text-4xl">Página não encontrada</h1>
      <p className="mt-4 text-suave">Esta página não existe ou mudou de endereço.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        {whatsapp && (
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" data-medicao="whatsapp-404" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-dourado px-6 text-sm font-medium text-sobre-dourado transition-colors hover:bg-dourado/90">
            <IconeWhatsapp className="size-4" /> Falar no WhatsApp
          </a>
        )}
        <Link href="/areas" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-dourado/60 px-6 text-sm transition-colors hover:border-dourado">
          Áreas de atuação
        </Link>
      </div>
      <Link href="/" className="mt-6 py-2 text-sm text-dourado underline-offset-4 hover:underline">
        Voltar ao início
      </Link>
    </div>
  );
}
