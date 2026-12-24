import assert from "node:assert/strict";
import { test } from "node:test";
import robots from "../src/app/robots";
import sitemap from "../src/app/sitemap";
import { fichaGoogle, metaPagina, SITE } from "../src/lib/seo";

test("metadata da página inicial tem descrição local e canonical", () => {
  const m = metaPagina({ descricao: "Advogada Criminalista no DF e Entorno, OAB/DF 88.490. Plantão 24 horas.", caminho: "/" });
  assert.match(String(m.description), /DF e Entorno/);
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
  for (const caminho of ["/", "/areas", "/areas/delegacia-24-horas", "/sobre", "/contato", "/privacidade"]) {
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

test("o site se apresenta no DF e Entorno, e o Guará aparece só como endereço", () => {
  assert.match(JSON.stringify(metaPagina({ descricao: "x", caminho: "/" }).openGraph), /Advogada Criminalista no DF e Entorno/);
  const f = fichaGoogle();
  assert.match(f.description, /no DF e Entorno/);
  assert.deepEqual(f.areaServed.map((a) => a.name), ["Distrito Federal", "Entorno do Distrito Federal"]);
  assert.equal(f.address.addressLocality, "Guará, Brasília");
});

test("o Instagram dela vai para a ficha do Google", () => {
  assert.deepEqual(fichaGoogle().sameAs, ["https://www.instagram.com/fannyoliveiraadv/"]);
});
