# Acessibilidade — auditoria mobile (2026-12-07)

Auditoria feita por leitura de `src/componentes/` e `src/app/` no `main`
(commit `350485bc`, após o PR #2). O que foi corrigido neste PR está marcado
com ✅; o resto precisa de teste manual num celular de verdade.

## O que já estava certo

- **Botão flutuante do WhatsApp** (`moldura.tsx`): `aria-label="Falar no
  WhatsApp"`, 56 px de alvo (acima dos 44 px recomendados), texto visível
  "Fale no WhatsApp" no desktop.
- **Menu mobile** (`menu.tsx`): botão com `aria-expanded`, `aria-controls` e
  `aria-label` ("Abrir/Fechar menu"), fecha com `Escape`, trava a rolagem do
  fundo enquanto aberto, links com `aria-current="page"` e 44 px+ de altura.
- **Formulário** (`form-contato.tsx`): todos os campos com `<label
  htmlFor>`, `autoComplete` correto, campo-isca com `aria-hidden` e
  `tabIndex={-1}` (não atrapalha o teclado nem o leitor de tela).
- **Navegação por teclado**: link "Pular para o conteúdo" no topo, `main`
  com `id="conteudo"` e `tabIndex={-1}`.
- **Viewport**: o Next.js define `width=device-width, initial-scale=1`
  por padrão; o `viewport` do `layout.tsx` só acrescenta `themeColor`.
- **Contraste**: texto `#ece8e1` sobre `#151515` e dourado `#c5a467` sobre o
  fundo escuro passam o mínimo WCAG AA para texto normal; o texto pequeno
  `text-suave` (`#948f87`) é usado só em textos secundários.

## O que este PR corrige ✅

- **Anel de foco visível**: botão flutuante, link do WhatsApp no cabeçalho
  e botão do menu mobile ganharam `focus-visible:outline-2
  focus-visible:outline-dourado` (antes o foco de teclado era invisível).
- **Erros do formulário anunciados**: mensagens de erro por campo e o erro
  geral agora têm `role="alert"`, então o leitor de tela anuncia o erro
  assim que ele aparece.
- **`prefers-reduced-motion`**: `globals.css` desliga animações, transições
  e rolagem suave quando o sistema pede menos movimento; a rolagem para a
  mensagem de sucesso do formulário também respeita o ajuste.

## O que ficou para teste manual (não dá para validar só lendo o código)

- [ ] **Viewport 360 px**: abrir a preview num celular (ou DevTools com
  360×800) e conferir que nada vaza para o lado, que o botão flutuante não
  cobre o botão de enviar do formulário e que o menu mobile cabe na tela.
- [ ] **Teclado**: navegar a página inteira só com `Tab`/`Shift+Tab` e
  confirmar que o foco sempre aparece (anel dourado) e segue uma ordem
  lógica — em especial: abrir o menu mobile, navegar pelos links e fechar
  com `Escape`.
- [ ] **Leitor de tela (TalkBack no Android / VoiceOver no iOS)**: abrir o
  menu e confirmar que ele anuncia "Abrir menu"/"Fechar menu" e os itens;
  enviar o formulário com erro e confirmar que o erro é anunciado.
- [ ] **Movimento reduzido**: ativar "Remover animações" no Android (ou
  "Reduzir movimento" no iOS) e confirmar que a rolagem e o spinner de
  envio não animam.
- [ ] **Zoom 200%**: ampliar a página no navegador e confirmar que o layout
  não quebra e o texto não é cortado.

## Dívidas conhecidas (não corrigidas aqui de propósito)

- **Foco não volta ao botão do menu ao fechar com `Escape`**: o menu fecha,
  mas o foco fica onde estava. Para corrigir seria preciso gerenciar o foco
  ao fechar — mudança pequena, mas que pede teste com leitor de tela antes.
- **Erros sem `aria-describedby`**: os erros têm `role="alert"`, mas não
  estão ligados ao campo via `aria-describedby`. Funciona, mas a ligação
  explícita é o ideal — fica para um próximo passo com teste manual.
