import { Abertura, Secao } from "@/componentes/blocos";
import { IconeRede, IconeWhatsapp } from "@/componentes/icones";
import { ARROBA_INSTAGRAM, ESCRITORIO, REDES } from "@/conteudo/site";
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
    <>
      <Abertura titulo="Conte o que aconteceu">
        <p className="mt-6 max-w-2xl text-lg text-suave">Cada mensagem é lida com atenção. As informações são tratadas com sigilo profissional.</p>
      </Abertura>
      <Secao className="grid gap-14 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-20">
        <div>
          <h2 className="text-3xl sm:text-4xl">É urgente</h2>
          <p className="mt-3 text-suave">{ESCRITORIO.horario}. Fale pelo WhatsApp:</p>
          <p className="mt-4 font-serif text-[2.6rem] leading-tight font-medium whitespace-nowrap lining-nums sm:text-5xl">{ESCRITORIO.whatsappExibicao}</p>
          {whatsapp && (
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" data-medicao="whatsapp-contato" className="botao mt-6 max-sm:w-full">
              <IconeWhatsapp className="size-5" /> Falar no WhatsApp
            </a>
          )}
          <address className="mt-10 text-suave not-italic">
            {ESCRITORIO.endereco && <p>{ESCRITORIO.endereco}</p>}
            {ESCRITORIO.email && (
              <a href={`mailto:${ESCRITORIO.email}`} className="ligacao mt-2 inline-block py-1">
                {ESCRITORIO.email}
              </a>
            )}
            {REDES.instagram && (
              <a href={REDES.instagram} target="_blank" rel="noopener noreferrer" className="mt-2 flex w-fit items-center gap-2 py-1">
                <IconeRede.instagram className="size-5 text-dourado" />
                <span className="ligacao">
                  <span className="sr-only">Instagram </span>
                  {ARROBA_INSTAGRAM}
                </span>
              </a>
            )}
          </address>
        </div>
        <div className="max-lg:border-t max-lg:border-borda max-lg:pt-14 lg:border-l lg:border-borda lg:pl-20">
          <h2 className="text-3xl sm:text-4xl">Prefiro escrever</h2>
          <p className="mt-3 mb-9 text-suave">Escreva um resumo da situação. O retorno vem pelo telefone ou e-mail informado.</p>
          <FormContato />
        </div>
      </Secao>
    </>
  );
}
