import Link from "next/link";
import { ESCRITORIO } from "@/conteudo/site";
import { Secao } from "./blocos";
import { IconeWhatsapp } from "./icones";

/** Fecho das páginas: o número escrito grande e o caminho para quem prefere escrever. Emenda no rodapé. */
export function Conversa({ whatsapp, medicao }: { whatsapp: string | null; medicao: string }) {
  return (
    <div className="escuro">
      <Secao className="grid gap-10 pt-16 pb-14 sm:pt-24 sm:pb-20 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <div>
          <h2 className="text-4xl sm:text-5xl">Conte o que aconteceu</h2>
          <p className="mt-4 max-w-lg text-suave">As informações são tratadas com sigilo profissional.</p>
          <Link href="/contato" className="ligacao mt-6 inline-block py-1">
            Prefiro escrever pelo formulário
          </Link>
        </div>
        {whatsapp && (
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" data-medicao={medicao} className="group block">
            <span className="flex items-center gap-2 text-suave">
              <IconeWhatsapp className="size-5 text-dourado" /> WhatsApp
            </span>
            <span className="mt-1 block font-serif text-[clamp(2.5rem,11vw,4.5rem)] leading-tight font-medium whitespace-nowrap text-dourado lining-nums underline decoration-transparent decoration-1 underline-offset-8 transition-colors group-hover:decoration-fio">
              {ESCRITORIO.whatsappExibicao}
            </span>
          </a>
        )}
      </Secao>
    </div>
  );
}
