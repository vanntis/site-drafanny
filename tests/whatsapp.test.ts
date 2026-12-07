import assert from "node:assert/strict";
import { test } from "node:test";
import { linkWhatsapp } from "../src/lib/whatsapp";

test("monta wa.me com DDI 55 e mensagem codificada", () => {
  assert.equal(linkWhatsapp("61985554267", "Olá! Vim pelo site."), "https://wa.me/5561985554267?text=Ol%C3%A1!%20Vim%20pelo%20site.");
});

test("aceita número já com DDI e com formatação", () => {
  assert.equal(linkWhatsapp("5561985554267"), "https://wa.me/5561985554267");
  assert.equal(linkWhatsapp("(61) 98555-4267"), "https://wa.me/5561985554267");
});

test("sem mensagem não adiciona ?text=", () => {
  assert.equal(linkWhatsapp("61985554267"), "https://wa.me/5561985554267");
});

test("número curto, vazio ou ausente devolve null", () => {
  assert.equal(linkWhatsapp("123"), null);
  assert.equal(linkWhatsapp(""), null);
  assert.equal(linkWhatsapp(null), null);
  assert.equal(linkWhatsapp(undefined), null);
});
