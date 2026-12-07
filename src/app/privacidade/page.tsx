import type { Metadata } from "next";
import { metaPagina } from "@/lib/seo";
import { Divisor, Paragrafos, Secao } from "@/componentes/blocos";
import { POLITICA_PRIVACIDADE } from "@/conteudo/site";

export const metadata: Metadata = metaPagina({ titulo: "Política de privacidade", descricao: "Como os dados enviados pelo formulário de contato são tratados, conforme a LGPD.", caminho: "/privacidade" });

export default function Privacidade() {
  return (
    <Secao className="py-20">
      <div className="max-w-2xl">
        <h1 className="text-5xl">Política de privacidade</h1>
        <div className="my-10">
          <Divisor />
        </div>
        <Paragrafos texto={POLITICA_PRIVACIDADE} />
      </div>
    </Secao>
  );
}
