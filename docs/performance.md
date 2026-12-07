# Performance — linha de base (2026-12-07)

Levantamento feito no `main` (commit `350485bc`, após o PR #2). Serve para
comparar depois de qualquer mudança nas imagens ou no herói.

## Imagens do site (`public/`)

| Arquivo | Tamanho | Formato |
| --- | --- | --- |
| `imagens/fanny.webp` | 24 KB | WebP |
| `imagens/fundo.webp` | 46 KB | WebP |
| `imagens/logo-marca.webp` | 15 KB | WebP |
| `imagens/logo.webp` | 123 KB | WebP |
| `imagens/notebook.webp` | 31 KB | WebP |
| `compartilhar.jpg` | 49 KB | JPEG (cartão de compartilhamento 1200×630) |
| **Total** | **~288 KB** | |

Todas as imagens de `public/imagens/` já são `.webp` — não há originais
`.jpg`/`.png` restantes para converter. O `next.config.ts` usa
`images: { unoptimized: true }` (no Cloudflare não há otimizador do Next.js),
por isso o peso de cada arquivo é o peso servido: manter cada imagem com
até ~500 KB, como o próprio `next.config.ts` já orienta.

## Uso de `next/image`

- Herói (`src/app/page.tsx`): `fundo.webp` e `fanny.webp` com `priority` e
  `sizes` (`75vw` / `(min-width: 768px) 40vw, 90vw`); logo com `priority` e
  `width`/`height` fixos; `notebook.webp` com `sizes="100vw"`.
- Cabeçalho/rodapé (`src/componentes/moldura.tsx`): `logo-marca.webp` com
  `priority` no cabeçalho e `width`/`height` fixos.
- Imagens fora do herói carregam com `loading="lazy"` (padrão do Next.js
  para imagens sem `priority`).

## Como medir (Lighthouse / PageSpeed)

Não há deploy em produção neste fluxo: rode contra a URL de preview que o
Cloudflare gera para o PR.

```bash
# Instala o Lighthouse uma vez (ou use npx)
npx lighthouse <URL-DA-PREVIEW> \
  --preset=desktop \
  --only-categories=performance,accessibility,best-practices,seo \
  --output=html --output-path=./lighthouse-preview.html

# Para simular o celular (o público principal do site):
# troque --preset=desktop por --preset=mobile (padrão) ou use --form-factor=mobile
```

Também dá para colar a URL da preview em
https://pagespeed.web.dev/ e comparar com esta linha de base.

## O que observar nas próximas medições

- LCP: deve ser a foto `fanny.webp` ou o logo do herói; se o `fundo.webp`
  (46 KB) virar o LCP, vale revisar o `priority`.
- O `logo.webp` (123 KB) é o arquivo mais pesado do site; se crescer,
  recomprimir em WebP antes de publicar.
