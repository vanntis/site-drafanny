import assert from "node:assert/strict";
import { test } from "node:test";
import robots from "../src/app/robots";
import sitemap from "../src/app/sitemap";
import { fichaGoogle, metaPagina, SITE } from "../src/lib/seo";

test("metadata da página inicial tem descrição local e canonical", () => {
  const m = metaPagina({ descricao: "Advogada Criminalista no Guará/DF, OAB/DF 88.490. Plantão 24 horas.", caminho: "/" });
  assert.match(String(m.description), /Guará\/DF/);
  assert.equal(m.alternates?.canonical, "/");
});

test("Open Graph e Twitter Card usam compartilhar.jpg 1200x630", () => {
  const m = metaPagina({ descricao: "x", caminho: "/" });
  const og = m.openGraph as { images?: { url: string; width: number; height: number }[] };
  assert.equal(og.images?.[0].url, "/compartilhar.jpg");
  assert.equal(og.images?.[0].width, 1200);
  assert.equal(og.images?.[0].height, 630);
  const tw = m.twitter as { card?: string; images?: string[] };
  assert.equal(tw.card, "summary_large_image");
  assert.deepEqual(tw.images, ["/compartilhar.jpg"]);
});

test("ficha do Google é LegalService com OAB, telefone e plantão 24h", () => {
  const f = fichaGoogle();
  assert.equal(f["@type"], "LegalService");
  assert.equal(f.telephone, "+5561985554267");
  assert.equal(f.employee.identifier, "OAB/DF 88.490");
  assert.equal(f.address.addressLocality, "Guará, Brasília");
  assert.equal(f.openingHoursSpecification.opens, "00:00");
  assert.equal(f.openingHoursSpecification.closes, "23:59");
  assert.equal(f.url, SITE);
});

test("sitemap lista as páginas públicas e nenhuma rota interna", () => {
  const urls = sitemap().map((p) => p.url);
  for (const caminho of ["/", "/areas", "/areas/prisao-em-flagrante", "/sobre", "/contato", "/privacidade"]) {
    assert.ok(urls.includes(`${SITE}${caminho}`), `falta ${caminho}`);
  }
  assert.ok(urls.every((u) => !/\/painel|\/api\//.test(u)));
});

test("robots libera o site, bloqueia rotas internas e aponta o sitemap", () => {
  const r = robots();
  const regras = Array.isArray(r.rules) ? r.rules[0] : r.rules;
  assert.ok((regras.disallow as string[]).includes("/api/"));
  assert.equal(r.sitemap, `${SITE}/sitemap.xml`);
});
