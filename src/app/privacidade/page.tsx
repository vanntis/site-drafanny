import type { Metadata } from "next";
import { metaPagina } from "@/lib/seo";
import { Abertura, Paragrafos, Secao } from "@/componentes/blocos";
import { POLITICA_PRIVACIDADE } from "@/conteudo/site";

export const metadata: Metadata = metaPagina({ titulo: "Política de privacidade", descricao: "Como os dados enviados pelo formulário de contato são tratados, conforme a LGPD.", caminho: "/privacidade" });

export default function Privacidade() {
  return (
    <>
      <Abertura titulo="Política de privacidade" />
      <Secao className="py-14 sm:py-20">
        <div className="max-w-2xl">
          <Paragrafos texto={POLITICA_PRIVACIDADE} />
        </div>
      </Secao>
    </>
  );
}
