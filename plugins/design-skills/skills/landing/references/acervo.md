# Acervo — as landings que já passaram pelo crivo

Antes de montar scaffolding novo, clone a irmã. Motor de animação, tokens, modal, libs e
componentes de coleção vêm da última que passou. Inventar de novo é mais lento e mais
arriscado.

**As armadilhas técnicas de motor, reveal, count-up, screenshot e port não estão aqui** —
estão em `gosto-design/references/movimento.md`. Leia antes de portar qualquer motor.

---

## O scaffolding canônico

`landing-cpa-cpro/` é o tronco de que descendem quase todas as outras: Vite + React 19 +
Tailwind v4 + GSAP + Lenis, com `src/lib/` (reveal, pressable, useLenis), tokens no
`index.css` e classes de coleção (`pill`, `card-dark`, `word-grad`, `mono-label`,
`marquee-lp`, `container`).

Quem já nasceu dele: `curso-portfolio/`, `promo-certificacoes/`, `landing-formacoes/`.

---

## O catálogo

| pasta / repo | tipo | o que ela provou, e o que vale copiar |
|---|---|---|
| `site-referencia/src/routes/index.tsx` | 2 — a página é o material | O modelo completo: progress bar, header sticky, host no herói e na citação, accordion, card de bônus, modal. É a referência viva desse tipo. |
| `materiais-offshore/` → repo `pagina-materiais-iap` | 1 — captura | Cinco materiais, uma rota `$slug`. Provou a lei da lacuna: a versão que entregava sumário e tabelas foi reprovada. Entrega o PDF pela própria página. |
| `cursoanalisebalanco` (repo) | 4 — liberação | O gate de 60s escondido, o motor GSAP por atributos (`data-reveal`, `data-count`, `data-parallax`, `data-marquee`), ledger contábil, preço com contagem regressiva. |
| `landing-cpa-cpro/` | 4 — liberação | Palco escuro e centralizado da campanha, selos oficiais em vetor, prova social com prints reais, herói letra-a-letra. |
| `landing-formacoes/` | 3 — venda | A árvore com fio ligando raiz e trilhas, conteúdo revelado só depois da escolha de trilha, backlog vivo em `IDEIAS.md`. |
| `_cyberweek/` | 3 — venda | Corpo de referência externa reaproveitado com marca própria; oferta comparada (uma vs. quatro) e fechamento com contador. |
| `teste-cfp/` → repo `canvas-blank-slate` | 6 — isca | Quiz que cabe na viewport, feedback minimalista, CTA antes do espelho, ticker no topo, bifurcação bem/mal no resultado. |
| `landing-iap-evento/` → repo `blank-canvas-47` | 5 — evento | A lição do encolhimento: cinco seções converteram melhor que doze. Rotas IATA desenhadas por `stroke-dashoffset`. |
| `curso-portfolio/` | 7 — entrega | Player + playlist em iframe, e a varredura do resíduo comercial herdado do clone. |
| `promo-certificacoes/` | 3 — venda | Mobile como caso principal: barra de compra fixa, alvos de 52px, parcelamento sem valor de parcela. |
| `landing-carreiras/` | 3 — venda | Um tema por `[data-carreira]` no `<html>`: a mesma página troca de pele por segmento sem componente nenhum saber de cor. |
| `landing-offshore/` | 1 — captura | Aposentada pela `materiais-offshore`. Serve de exemplo do que não repetir: paleta fora do padrão institucional. |

---

## Como escolher qual clonar

1. Mesmo **tipo** (`tipos.md`) — é o que mais economiza.
2. Mesmo **palco** (escura de campanha vs. clara institucional).
3. Mesma **mecânica de entrega** (gate, checkout, formulário externo).

Se nenhuma bate nos três, clone pelo tipo e troque a mecânica.

---

## Ao portar para o repo do cliente

Muitas dessas vivem em dois lugares: a pasta local (onde nascem) e o repo do cliente
(o que está no ar). Regras que vieram de erro real:

- **A pasta local é rascunho.** Mexer só nela não muda nada para quem acessa. Porte e dê push.
- **`git fetch` + `rebase` antes de qualquer push** quando o repo tem editor externo
  commitando sozinho.
- **Push não publica** em alguns painéis: ainda é preciso clicar em Publish.
- Fontes importadas no **topo** do CSS principal; `@import` no meio do bundle quebra o build.
- Rota client-side quando a página depende de `window` (GSAP, Lenis): `ssr: false` +
  guard de `mounted`.
- Ao terminar, anote no README **quais cópias existem** e o que precisa mudar junto.

---

## Fazer este arquivo crescer

Landing nova entregue e aprovada → uma linha na tabela, com o que ela provou de novo.
Landing reprovada → a linha entra também, dizendo o que reprovou. Ver o protocolo em
`gosto-design/references/protocolo.md`.
