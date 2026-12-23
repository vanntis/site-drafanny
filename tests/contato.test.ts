import assert from "node:assert/strict";
import { test } from "node:test";
import { classificarEnvio, mensagemWhatsapp, resultadoEnvio, TEMPO_MINIMO_MS, validarContato } from "../src/lib/contato-validacao";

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

test("campo-isca preenchido é robô", () => {
  assert.equal(classificarEnvio({ website: "http://spam.example", decorrido: "10000" }), "robo");
});

test("envio antes do tempo mínimo é rápido demais; depois, não", () => {
  assert.equal(classificarEnvio({ website: "", decorrido: "1000" }), "rapido");
  assert.equal(classificarEnvio({ website: "", decorrido: String(TEMPO_MINIMO_MS) }), "ok");
});

test("sem o tempo (página sem JavaScript) a mensagem segue, não é descartada", () => {
  assert.equal(classificarEnvio({ website: "", decorrido: "" }), "ok");
  assert.equal(classificarEnvio({ website: "", decorrido: "abc" }), "ok");
});

const dados = () => {
  const r = validarContato(valido);
  assert.equal(r.ok, true);
  if (!r.ok) throw new Error("caso válido deveria passar");
  return r.dados;
};

test("só diz que recebeu quando pelo menos um canal registrou", () => {
  assert.equal(resultadoEnvio("ok", "desligado", dados()).situacao, "recebida");
  assert.equal(resultadoEnvio("falhou", "ok", dados()).situacao, "recebida");
});

test("sem registro, pede para concluir no WhatsApp e não afirma que recebeu", () => {
  for (const canal of ["falhou", "desligado"] as const) {
    const r = resultadoEnvio(canal, "desligado", dados());
    assert.equal(r.situacao, "falta-whatsapp");
    const texto = decodeURIComponent(r.whatsapp!.split("text=")[1]);
    assert.match(texto, /Sou Maria Silva e vim pelo site\./);
    assert.doesNotMatch(texto, /acabei de enviar/);
    assert.match(texto, /Resumo: Meu irmão foi preso hoje de manhã\./);
  }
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
