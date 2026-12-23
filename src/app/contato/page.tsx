import { Secao } from "@/componentes/blocos";
import { IconeWhatsapp } from "@/componentes/icones";
import { ESCRITORIO } from "@/conteudo/site";
import { metaPagina, REGIAO } from "@/lib/seo";
import { linkWhatsapp } from "@/lib/whatsapp";
import { FormContato } from "./form-contato";

export const metadata = metaPagina({
  titulo: `Contato · ${ESCRITORIO.especialidade} no ${REGIAO}`,
  descricao: `Fale com a ${ESCRITORIO.especialidade.toLowerCase()} ${ESCRITORIO.nome} pelo WhatsApp ${ESCRITORIO.whatsappExibicao} ou pelo formulário. ${ESCRITORIO.horario}, com sigilo profissional.`,
  caminho: "/contato",
});

export default function Contato() {
  const whatsapp = linkWhatsapp(ESCRITORIO.whatsapp, "Olá! Vim pelo site e gostaria de falar com a Dra. Fanny.");
  return (
    <Secao className="py-20">
      <div className="grid gap-16 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <p className="text-xs tracking-[0.32em] text-dourado uppercase">Contato</p>
          <h1 className="mt-4 text-5xl leading-tight">Conte o que aconteceu</h1>
          <p className="mt-6 leading-relaxed text-suave">
            Escreva um resumo da situação. Cada mensagem é lida com atenção, e o retorno vem pelo telefone ou e-mail informado. As informações são tratadas com sigilo profissional.
          </p>
          {whatsapp && (
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" data-medicao="whatsapp-contato" className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-dourado px-6 text-sm font-medium text-sobre-dourado transition-colors hover:bg-dourado/90">
              <IconeWhatsapp className="size-4" /> WhatsApp {ESCRITORIO.whatsappExibicao}
            </a>
          )}
          <div className="mt-8 space-y-2 text-sm text-suave">
            {ESCRITORIO.endereco && <p>{ESCRITORIO.endereco}</p>}
            {ESCRITORIO.email && <p>{ESCRITORIO.email}</p>}
            {ESCRITORIO.horario && <p>{ESCRITORIO.horario}</p>}
          </div>
        </div>
        <div className="rounded-2xl border border-borda bg-cartao p-6 sm:p-8">
          <FormContato />
        </div>
      </div>
    </Secao>
  );
}
