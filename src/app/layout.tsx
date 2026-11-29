import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { Moldura } from "@/componentes/moldura";
import { ESCRITORIO, INICIO } from "@/conteudo/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const cormorant = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  // Endereço oficial: faz o Google e as redes sociais usarem sempre este domínio.
  metadataBase: new URL("https://fannyoliveiradv.com.br"),
  title: { default: `${ESCRITORIO.nome} · ${ESCRITORIO.especialidade}`, template: `%s · ${ESCRITORIO.nome}` },
  description: `${ESCRITORIO.especialidade} em ${ESCRITORIO.cidade}. ${INICIO.apresentacao}`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${cormorant.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Moldura>{children}</Moldura>
      </body>
    </html>
  );
}
