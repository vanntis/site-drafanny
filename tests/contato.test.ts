import assert from "node:assert/strict";
import { test } from "node:test";
import { envioSuspeito, mensagemWhatsapp, TEMPO_MINIMO_MS, validarContato } from "../src/lib/contato-validacao";

const valido = {
  nome: "Maria Silva",
  telefone: "(61) 99999-0000",
  email: "",
  area: "Prisão em Flagrante",
  resumo: "Meu irmão foi preso hoje de manhã.",
  aceite: "on",
};

test("caso válido passa", () => {
  const r = validarContato(valido);
  assert.equal(r.ok, true);
  if (r.ok) assert.equal(r.dados.nome, "Maria Silva");
});

test("sem aceite da política é barrado", () => {
  const r = validarContato({ ...valido, aceite: undefined });
  assert.equal(r.ok, false);
  if (!r.ok) assert.equal(r.erros.aceite, "É preciso aceitar a política de privacidade.");
});

test("sem telefone e sem e-mail é barrado", () => {
  const r = validarContato({ ...valido, telefone: "", email: "" });
  assert.equal(r.ok, false);
  if (!r.ok) assert.ok(r.erros.telefone);
});

test("nome curto e e-mail inválido são barrados", () => {
  assert.equal(validarContato({ ...valido, nome: "A" }).ok, false);
  assert.equal(validarContato({ ...valido, telefone: "", email: "nao-e-email" }).ok, false);
});

test("honeypot preenchido é suspeito", () => {
  assert.equal(envioSuspeito({ website: "http://spam.example", t: String(Date.now() - 10_000) }), true);
});

test("envio rápido demais é suspeito; depois do tempo mínimo, não", () => {
  const agora = Date.now();
  assert.equal(envioSuspeito({ website: "", t: String(agora - 1000), agora }), true);
  assert.equal(envioSuspeito({ website: "", t: String(agora - TEMPO_MINIMO_MS - 1), agora }), false);
});

test("sem tempo de abertura é suspeito", () => {
  assert.equal(envioSuspeito({ website: "", t: "" }), true);
});

test("mensagem do WhatsApp leva nome, área e resumo", () => {
  const r = validarContato(valido);
  assert.equal(r.ok, true);
  if (!r.ok) return;
  const url = mensagemWhatsapp(r.dados);
  assert.ok(url?.startsWith("https://wa.me/5561985554267?text="));
  const texto = decodeURIComponent(url!.split("text=")[1]);
  assert.match(texto, /Olá, Dra\. Fanny! Sou Maria Silva/);
  assert.match(texto, /Assunto: Prisão em Flagrante\./);
  assert.match(texto, /Resumo: Meu irmão foi preso hoje de manhã\./);
});

test("resumo longo é cortado em 400 caracteres", () => {
  const r = validarContato({ ...valido, resumo: "x".repeat(500) });
  assert.equal(r.ok, true);
  if (!r.ok) return;
  const url = mensagemWhatsapp(r.dados);
  assert.ok(url);
  const texto = decodeURIComponent(url!.split("text=")[1]);
  assert.ok(texto.includes("…"));
  assert.ok(texto.length < 600);
});
