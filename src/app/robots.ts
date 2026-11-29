import type { MetadataRoute } from "next";

/**
 * Gera o /robots.txt do site. Libera o site público para o Google e bloqueia
 * qualquer endereço de painel, portal do cliente, login ou API, por segurança.
 * (O painel fica em outro endereço e já pede ao Google para não indexá-lo.)
 */
const SITE = "https://fannyoliveiradv.com.br";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/painel", "/portal", "/admin", "/login", "/auth", "/definir-senha", "/api/"],
    },
    sitemap: `${SITE}/sitemap.xml`,
    host: SITE,
  };
}
