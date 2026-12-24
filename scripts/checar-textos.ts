/**
 * Confere todos os textos do site contra as regras de publicidade da OAB.
 * Rodar antes de publicar: npm run checar-textos
 */
import { ADVOGADA, AREAS, ESCRITORIO, INICIO, POSTS, PRIMEIRAS_HORAS, QUEM_ATENDE } from "../src/conteudo/site";
import { verificarPublicidade } from "../src/lib/publicidade-oab";

const textos: [string, string][] = [
  ["Início: chamada", INICIO.chamada],
  ["Início: apresentação", INICIO.apresentacao],
  ["Início: momento", `${INICIO.momento}\n${INICIO.momentoAjuda}`],
  ["Especialidade", ESCRITORIO.especialidade],
  ["A Advogada: apresentação", ADVOGADA.apresentacao],
  ["A Advogada: formação", [ADVOGADA.formacao.introducao, ...ADVOGADA.formacao.areas].join("\n")],
  ["A Advogada: OAB", [ADVOGADA.institucional.introducao, ...ADVOGADA.institucional.comissoes.map((c) => `${c.funcao}, ${c.onde}`)].join("\n")],
  ["A Advogada: compromisso", `${ADVOGADA.compromisso.texto}\n${ADVOGADA.frase}`],
  ...PRIMEIRAS_HORAS.passos.map((p): [string, string] => [`Primeiras 24 horas: ${p.titulo}`, `${p.titulo}\n${p.texto}`]),
  ...QUEM_ATENDE.map((q): [string, string] => [`Quem atende: ${q.titulo}`, `${q.titulo}\n${q.texto}`]),
  ...AREAS.map((a): [string, string] => [`Área: ${a.titulo}`, [a.titulo, a.momento, a.situacao, a.texto, a.descricao, a.conteudo, ...a.atuacao].join("\n")]),
  ...POSTS.map((p): [string, string] => [`Blog: ${p.titulo}`, `${p.titulo}\n${p.resumo}\n${p.conteudo}`]),
];

let problemas = 0;
for (const [onde, texto] of textos) {
  const achados = verificarPublicidade(texto);
  if (achados.length) {
    problemas++;
    console.log(`✖ ${onde}: ${achados.join(", ")}`);
  }
}
if (problemas) {
  console.log(`\n${problemas} trecho(s) precisam de ajuste antes de publicar.`);
  process.exit(1);
}
console.log(`✔ ${textos.length} textos conferidos: nada contra as regras de publicidade da OAB.`);
