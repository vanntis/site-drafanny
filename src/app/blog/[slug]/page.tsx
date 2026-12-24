import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Abertura, Paragrafos, Secao } from "@/componentes/blocos";
import { POSTS } from "@/conteudo/site";
import { metaPagina } from "@/lib/seo";
import { formatarData } from "@/lib/utils";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Blog" };
  return metaPagina({ titulo: post.titulo, descricao: post.resumo, caminho: `/blog/${post.slug}` });
}

export default async function Artigo({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) notFound();
  return (
    <>
      <Abertura titulo={post.titulo}>
        <p className="mt-6 text-suave">{formatarData(post.data)}</p>
      </Abertura>
      <Secao className="py-14 sm:py-20">
        <article className="max-w-2xl">
          <Paragrafos texto={post.conteudo} />
          <Link href="/blog" className="ligacao mt-10 inline-block py-1 text-dourado">
            Ver todos os artigos
          </Link>
        </article>
      </Secao>
    </>
  );
}
