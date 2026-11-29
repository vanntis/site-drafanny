import assert from "node:assert/strict";
import { test } from "node:test";
import { verificarPublicidade } from "../src/lib/publicidade-oab";

test("texto sóbrio passa", () => {
  assert.deepEqual(verificarPublicidade("Atuação em defesa criminal, com atendimento individual e sigilo profissional."), []);
});

test("promessas e preços são barrados", () => {
  assert.ok(verificarPublicidade("Garantimos a sua absolvição").length > 0);
  assert.ok(verificarPublicidade("Consulta por R$ 150").length > 0);
  assert.ok(verificarPublicidade("Primeira consulta grátis").length > 0);
  assert.ok(verificarPublicidade("O melhor advogado do DF").length > 0);
  assert.ok(verificarPublicidade("100% de êxito").length > 0);
});
