import assert from "node:assert/strict";
import { test } from "node:test";
import { AREAS } from "../src/conteudo/site";
import { FASES, foraDoFio, lugarNoFio, ramosDe } from "../src/lib/fases";

const lugar = (slug: string) => lugarNoFio(AREAS.find((a) => a.slug === slug)!);

test("o fio segue a ordem do processo, da delegacia à execução da pena", () => {
  assert.deepEqual(
    FASES.map((f) => f.slug),
    ["delegacia-24-horas", "audiencia-de-custodia", "inquerito-policial", "processos-criminais", "execucao-penal"],
  );
});

test("cada fase conhece a anterior e a próxima", () => {
  const custodia = lugar("audiencia-de-custodia");
  assert.equal(custodia.indice, 1);
  assert.equal(custodia.anterior?.slug, "delegacia-24-horas");
  assert.equal(custodia.proxima?.slug, "inquerito-policial");
  assert.equal(lugar("delegacia-24-horas").anterior, undefined);
  assert.equal(lugar("execucao-penal").proxima, undefined);
});

test("o júri é um ramo da fase na Justiça", () => {
  assert.deepEqual(ramosDe("processos-criminais").map((r) => r.slug), ["tribunal-do-juri"]);
  const juri = lugar("tribunal-do-juri");
  assert.equal(juri.indice, 3);
  assert.equal(juri.anterior?.slug, "processos-criminais");
  assert.equal(juri.proxima?.slug, "execucao-penal");
});

test("medidas cautelares e acolhimento da família ficam fora do fio, porque valem em mais de uma fase", () => {
  assert.deepEqual(foraDoFio.map((a) => a.slug), ["medidas-cautelares", "acolhimento-da-familia"]);
  assert.deepEqual(lugar("medidas-cautelares"), { indice: null });
});

test("a execução penal é a única área em destaque", () => {
  assert.deepEqual(AREAS.filter((a) => a.destaque).map((a) => a.slug), ["execucao-penal"]);
});

test("toda área aparece uma única vez no fio, em um ramo ou fora dele", () => {
  const todas = [...FASES, ...FASES.flatMap((f) => ramosDe(f.slug)), ...foraDoFio].map((a) => a.slug);
  assert.deepEqual([...todas].sort(), AREAS.map((a) => a.slug).sort());
});
