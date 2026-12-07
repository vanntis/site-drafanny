import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Divisor, Paragrafos, Secao } from "@/componentes/blocos";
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
    <Secao className="py-20">
      <article className="max-w-2xl">
        <Link href="/blog" className="text-xs tracking-[0.32em] text-dourado uppercase hover:underline">
          Blog
        </Link>
        <h1 className="mt-4 text-5xl leading-tight">{post.titulo}</h1>
        <p className="mt-4 text-sm text-suave">{formatarData(post.data)}</p>
        <div className="my-10">
          <Divisor />
        </div>
        <Paragrafos texto={post.conteudo} />
      </article>
    </Secao>
  );
}
