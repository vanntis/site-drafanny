import type { NextConfig } from "next";
import { ENDERECOS_ANTIGOS } from "./src/lib/enderecos";

/**
 * Site da Dra. Fanny Oliveira. Projeto independente do painel: funciona
 * sozinho (formulário por e-mail + WhatsApp) e, se o escritório assinar o
 * painel, também envia os contatos para lá (PAINEL_URL + PAINEL_CHAVE).
 */
const nextConfig: NextConfig = {
  poweredByHeader: false,
  // No Cloudflare as imagens são entregues como estão (sem o otimizador do
  // Next.js, que lá exigiria um serviço pago à parte). Mantenha cada imagem
  // com até ~500 KB.
  images: { unoptimized: true },
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return Object.entries(ENDERECOS_ANTIGOS).map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  async headers() {
    const csp = [
      "default-src 'self'",
      "base-uri 'self'",
      "frame-ancestors 'none'",
      "form-action 'self'",
      "object-src 'none'",
      "img-src 'self' data:",
      "font-src 'self' data:",
      "style-src 'self' 'unsafe-inline'",
      // static.cloudflareinsights.com: contador de visitas gratuito do Cloudflare (Web Analytics).
      `script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
      "connect-src 'self' https://cloudflareinsights.com",
    ].join("; ");
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        ],
      },
    ];
  },
};

export default nextConfig;
