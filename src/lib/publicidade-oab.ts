/**
 * Checagem simples dos textos públicos contra as regras de publicidade da
 * advocacia (Código de Ética e Disciplina da OAB, arts. 39 a 47, e
 * Provimento 205/2021): sem promessa de resultado, sem preços ou condições
 * comerciais, sem captação de clientela nem autopromoção comparativa.
 *
 * É um filtro de apoio, não substitui a revisão do advogado.
 */
const REGRAS: { padrao: RegExp; motivo: string }[] = [
  { padrao: /\bgarant(e|ia|imos|ido|ida|ir)\b/i, motivo: "promessa de resultado (“garantia”)" },
  { padrao: /\b100\s?%/i, motivo: "promessa de resultado (“100%”)" },
  { padrao: /\b(sucesso|vit[oó]ria|ganho de causa)\s+(certo|certa|garantid[oa])\b/i, motivo: "promessa de resultado" },
  { padrao: /\b(nunca perde(mos)?|sempre ganha(mos)?|absolvi[cç][aã]o certa)\b/i, motivo: "promessa de resultado" },
  { padrao: /R\$\s?\d|\b\d+[.,]?\d*\s?reais\b/i, motivo: "menção a preço/valor" },
  { padrao: /\b(pre[cç]os?|honor[aá]rios a partir de|valor(es)? acess[ií]ve(l|is)|barato|gr[aá]tis|gratuit[oa]|desconto|promo[cç][aã]o|parcel(amos|e) em)\b/i, motivo: "condição comercial ou preço" },
  { padrao: /\b(o|a) melhor (advogad[oa]|escrit[oó]rio)\b|\bmelhores advogad/i, motivo: "autopromoção comparativa" },
  { padrao: /\b(ligue j[aá]|n[aã]o perca|[uú]ltimas vagas|aproveite)\b/i, motivo: "apelo de captação de clientela" },
];

export function verificarPublicidade(texto: string): string[] {
  const achados = new Set<string>();
  for (const r of REGRAS) if (r.padrao.test(texto)) achados.add(r.motivo);
  return [...achados];
}
