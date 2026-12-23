import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { Moldura } from "@/componentes/moldura";
import { ESCRITORIO, INICIO } from "@/conteudo/site";
import { fichaGoogle, metaPagina, REGIAO, SITE } from "@/lib/seo";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const cormorant = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"] });

export const metadata: Metadata = {
  // Endereço oficial: faz o Google e as redes sociais usarem sempre este domínio.
  metadataBase: new URL(SITE),
  title: { default: `${ESCRITORIO.nome} · ${ESCRITORIO.especialidade} no ${REGIAO}`, template: `%s · ${ESCRITORIO.nome}` },
  ...metaPagina({ descricao: `${ESCRITORIO.especialidade} no ${REGIAO}, ${ESCRITORIO.oab}. ${INICIO.apresentacao} Plantão 24 horas.`, caminho: "/" }),
};

export const viewport: Viewport = { themeColor: "#151515" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${cormorant.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(fichaGoogle()).replace(/</g, "\\u003c") }} />
        <Moldura>{children}</Moldura>
      </body>
    </html>
  );
}
