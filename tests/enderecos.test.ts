import assert from "node:assert/strict";
import { test } from "node:test";
import { AREAS } from "../src/conteudo/site";
import { ENDERECOS_ANTIGOS } from "../src/lib/enderecos";

const atuais = AREAS.map((a) => `/areas/${a.slug}`);

test("os endereços antigos levam a uma página que existe", () => {
  assert.deepEqual(Object.keys(ENDERECOS_ANTIGOS), ["/areas/prisao-em-flagrante", "/areas/tornozeleira-eletronica"]);
  for (const [antigo, novo] of Object.entries(ENDERECOS_ANTIGOS)) {
    assert.ok(!atuais.includes(antigo), `${antigo} ainda é uma página`);
    assert.ok(atuais.includes(novo), `${novo} não existe`);
  }
});
