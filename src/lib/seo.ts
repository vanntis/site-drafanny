import type { Metadata } from "next";
import { ESCRITORIO, REDES } from "@/conteudo/site";

/** Endereço oficial do site. */
export const SITE = "https://fannyoliveiradv.com.br";

/** "Guará/DF": usado nos títulos para o Google entender a região. */
export const REGIAO = `${ESCRITORIO.bairro}/${ESCRITORIO.uf}`;

/**
 * Título, descrição, endereço oficial (canonical) e cartão de
 * compartilhamento (WhatsApp, Facebook) de uma página.
 */
export function metaPagina({ titulo, descricao, caminho }: { titulo?: string; descricao: string; caminho: string }): Metadata {
  const tituloCompleto = titulo ? `${titulo} · ${ESCRITORIO.nome}` : `${ESCRITORIO.nome} · ${ESCRITORIO.especialidade} no ${REGIAO}`;
  return {
    ...(titulo ? { title: titulo } : {}),
    description: descricao,
    alternates: { canonical: caminho },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: `${ESCRITORIO.nome} · ${ESCRITORIO.especialidade}`,
      title: tituloCompleto,
      description: descricao,
      url: caminho,
      images: [{ url: "/compartilhar.jpg", width: 1200, height: 630, alt: `${ESCRITORIO.nome}, ${ESCRITORIO.especialidade}, ${ESCRITORIO.oab}` }],
    },
    // Cartão grande no X/Twitter ao compartilhar o link (mesma imagem do Open Graph).
    twitter: {
      card: "summary_large_image",
      title: tituloCompleto,
      description: descricao,
      images: ["/compartilhar.jpg"],
    },
  };
}

/**
 * Ficha do escritório para o Google (dados estruturados schema.org).
 * Ajuda o Google a entender quem é, onde atende e como falar com ela.
 */
export function fichaGoogle() {
  const redes = Object.values(REDES).filter(Boolean);
  const telefone = ESCRITORIO.whatsapp ? `+55${ESCRITORIO.whatsapp.replace(/\D/g, "")}` : undefined;
  return {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "@id": `${SITE}/#escritorio`,
    name: `${ESCRITORIO.nome} · ${ESCRITORIO.especialidade}`,
    description: `${ESCRITORIO.especialidade} no ${REGIAO}, com atuação em delegacia, audiência de custódia, inquérito, processo criminal, Tribunal do Júri e execução penal.`,
    url: SITE,
    logo: `${SITE}/apple-icon.png`,
    image: `${SITE}/compartilhar.jpg`,
    telephone: telefone,
    email: ESCRITORIO.email || undefined,
    address: {
      "@type": "PostalAddress",
      ...(ESCRITORIO.enderecoCompleto ? { streetAddress: ESCRITORIO.enderecoCompleto } : {}),
      addressLocality: `${ESCRITORIO.bairro}, Brasília`,
      addressRegion: ESCRITORIO.uf,
      addressCountry: "BR",
    },
    areaServed: [
      { "@type": "Place", name: `${ESCRITORIO.bairro}, Brasília - ${ESCRITORIO.uf}` },
      { "@type": "AdministrativeArea", name: "Distrito Federal" },
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
    knowsAbout: ["Direito Penal", "Processo Penal", "Tribunal do Júri", "Execução Penal", "Audiência de Custódia"],
    employee: {
      "@type": "Person",
      name: ESCRITORIO.nomeCompleto,
      jobTitle: ESCRITORIO.especialidade,
      identifier: ESCRITORIO.oab,
      image: `${SITE}/imagens/fanny.webp`,
    },
    ...(redes.length ? { sameAs: redes } : {}),
  };
}
