import { Abertura, Secao } from "@/componentes/blocos";
import { Conversa } from "@/componentes/conversa";
import { FioDePe } from "@/componentes/fio";
import { ESCRITORIO } from "@/conteudo/site";
import { metaPagina, REGIAO } from "@/lib/seo";
import { linkWhatsapp } from "@/lib/whatsapp";

export const metadata = metaPagina({
  titulo: `Áreas de atuação em Direito Criminal no ${REGIAO}`,
  descricao: `${ESCRITORIO.especialidade} no ${REGIAO}: delegacia 24h, custódia, inquérito, processos, Tribunais Superiores, júri, medidas cautelares e execução penal.`,
  caminho: "/areas",
});

export default function Areas() {
  const whatsapp = linkWhatsapp(ESCRITORIO.whatsapp, "Olá! Vim pelo site e gostaria de falar com a Dra. Fanny.");
  return (
    <>
      <Abertura titulo="Áreas de atuação em Direito Criminal">
        <p className="mt-6 max-w-2xl text-lg text-suave">Na ordem em que um caso costuma andar. Nem todo caso passa por todas as fases.</p>
      </Abertura>
      <Secao className="pt-12 pb-20 sm:pt-16 sm:pb-28">
        <FioDePe modo="area" />
      </Secao>
      <Conversa whatsapp={whatsapp} medicao="whatsapp-areas" />
    </>
  );
}
