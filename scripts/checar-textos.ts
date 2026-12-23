/**
 * Confere todos os textos do site contra as regras de publicidade da OAB.
 * Rodar antes de publicar: npm run checar-textos
 */
import { ADVOGADA, AREAS, DIFERENCIAIS, ESCRITORIO, INICIO, POSTS, SOBRE_RESUMO } from "../src/conteudo/site";
import { verificarPublicidade } from "../src/lib/publicidade-oab";

const textos: [string, string][] = [
  ["Início: chamada", INICIO.chamada],
  ["Início: apresentação", INICIO.apresentacao],
  ["Início: selo", INICIO.selo],
  ["Especialidade", ESCRITORIO.especialidade],
  ["Sobre (resumo)", SOBRE_RESUMO],
  ["A Advogada: apresentação", ADVOGADA.apresentacao],
  ["A Advogada: formação", [ADVOGADA.formacao.introducao, ...ADVOGADA.formacao.areas].join("\n")],
  ["A Advogada: OAB", [ADVOGADA.institucional.introducao, ...ADVOGADA.institucional.comissoes.map((c) => `${c.funcao}, ${c.onde}`)].join("\n")],
  ["A Advogada: compromisso", `${ADVOGADA.compromisso.texto}\n${ADVOGADA.frase}`],
  ...DIFERENCIAIS.map((d): [string, string] => [`Diferencial: ${d.titulo}`, d.titulo]),
  ...AREAS.map((a): [string, string] => [`Área: ${a.titulo}`, [a.titulo, a.texto, a.descricao, a.conteudo, ...a.atuacao].join("\n")]),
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
