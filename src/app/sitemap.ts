import type { MetadataRoute } from "next";
import { POSTS } from "@/conteudo/site";

/**
 * Gera o /sitemap.xml: a lista de páginas que o Google deve conhecer.
 * Novos artigos do blog entram sozinhos quando forem adicionados em
 * src/conteudo/site.ts.
 */
const SITE = "https://fannyoliveiradv.com.br";

export default function sitemap(): MetadataRoute.Sitemap {
  const paginas: MetadataRoute.Sitemap = [
    { url: `${SITE}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE}/areas`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/sobre`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/contato`, changeFrequency: "yearly", priority: 0.8 },
    { url: `${SITE}/privacidade`, changeFrequency: "yearly", priority: 0.3 },
  ];

  if (POSTS.length > 0) {
    paginas.push({ url: `${SITE}/blog`, changeFrequency: "weekly", priority: 0.7 });
    for (const p of POSTS) {
      paginas.push({ url: `${SITE}/blog/${p.slug}`, lastModified: new Date(p.data), changeFrequency: "yearly", priority: 0.6 });
    }
  }

  return paginas;
}
