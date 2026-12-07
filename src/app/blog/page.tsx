import type { Metadata } from "next";
import { metaPagina } from "@/lib/seo";
import Link from "next/link";
import { Secao } from "@/componentes/blocos";
import { POSTS } from "@/conteudo/site";
import { formatarData } from "@/lib/utils";

export const metadata: Metadata = metaPagina({ titulo: "Blog", descricao: "Artigos sobre Direito Criminal e processo penal, em linguagem simples.", caminho: "/blog" });

export default function Blog() {
  return (
    <Secao className="py-20">
      <h1 className="text-5xl">Blog</h1>
      {POSTS.length === 0 ? (
        <p className="mt-8 text-suave">Em breve.</p>
      ) : (
        <div className="mt-10 divide-y divide-borda border-y border-borda">
          {POSTS.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="group block py-8">
              <p className="text-xs text-suave">{formatarData(p.data)}</p>
              <p className="mt-2 font-serif text-2xl transition-colors group-hover:text-dourado">{p.titulo}</p>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-suave">{p.resumo}</p>
            </Link>
          ))}
        </div>
      )}
    </Secao>
  );
}
