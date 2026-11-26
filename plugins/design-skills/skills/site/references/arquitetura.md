# Arquitetura — rotas, shell, navegação, transição

## O mapa antes da primeira rota

Escreva a lista de rotas com **a intenção de cada uma** antes de criar arquivo. Um site
institucional maduro costuma ter cinco famílias:

| família | exemplos | intenção |
|---|---|---|
| entrada | `/` | orientar e distribuir |
| institucional | `/quem-somos`, `/professor` | confiança |
| produto | `/programa/$slug`, `/produtos/$slug` | escolher e converter |
| conteúdo | `/blog`, `/blog/$slug` | atrair e nutrir |
| campanha | `/formacoes`, `/promo-x` | converter (é uma landing morando aqui) |
| operação | `/admin`, `/404` | manter |

**Rota dinâmica vence rota repetida.** Cinco programas com a mesma estrutura são UMA
rota `$slug` alimentada por dados — não cinco arquivos que vão divergir no terceiro mês.

---

## O shell

Tudo que aparece em mais de uma página vive no shell, uma vez só:

```
App
├─ Navbar            (mega menu desktop / gaveta mobile)
├─ transição de rota (cortina única, no shell)
├─ <rota atual key={pathname}>
├─ Footer
├─ modal global de conversão   (interceptando links que apontam para o formulário)
├─ árbitro de popups
└─ scroll suave / progress
```

**O modal global que intercepta** é o padrão que mais economiza: em vez de cada página
importar um modal, o shell escuta cliques em links que apontam para o formulário e abre
o modal. Uma página nova ganha o comportamento de graça.

---

## Navegação

- **Mega menu** (desktop): agrupa por família, mostra descrição curta, e cada item leva a
  uma rota real. Nada de item que abre só um submenu vazio.
- **Mobile**: gaveta ou acordeão, com alvos de 44–52px. Testar em 390 é obrigatório —
  mega menu espremido é o bug clássico do port.
- **SubNav de seção**: quando uma página longa tem âncoras, uma barra secundária que
  marca onde a pessoa está.
- **Estado ativo** visível na rota atual, sempre.
- **O rodapé é o segundo mapa**: nele cabem as rotas que não couberam no menu.

---

## Transição de rota

Um mecanismo só, no shell. E a regra que evita o bug mais chato:

```tsx
<Routes key={location.pathname}>   // remonta a página inteira a cada rota
```

Sem isso, o estado de "já entrou" sobrevive à navegação e a animação de entrada roda por
cima de conteúdo já visível. Detalhes de motor em `gosto-design/references/movimento.md`.

---

## Popups e interrupções

Um site acumula popups: campanha nova, promoção, agenda. Sem árbitro, dois abrem juntos.

Regra de cada popup, escrita em dados:

```ts
{ rota: '/', delayMs: 8000, frequencia: 'diaria', chaveLocalStorage: 'popup_x', prioridade: 1 }
```

- **nunca dois na mesma tela** — o árbitro escolhe por prioridade e adia o resto
- respeitar a frequência entre sessões (`localStorage`)
- fechar por X, clique fora e `Esc`
- não aparecer para quem já converteu, quando isso for detectável

---

## Quando uma landing vira rota do site

Acontece o tempo todo: a LP performa e o cliente quer ela dentro do site.

1. O CSS da LP costuma ser um **fork** do CSS do site — porte só as classes que são
   realmente novas, não o arquivo inteiro.
2. As libs do site normalmente são **superset** das da LP: não copie reveal, pressable,
   scroll suave. Use os do site.
3. O fundo escuro vai num **envelope da página** (`.pagina-x`), nunca no `body`.
4. Modais locais da LP saem: o shell já tem o global.
5. Navbar e rodapé do site entram — a LP perde a autonomia visual e ganha o mapa.
6. **As duas cópias passam a existir.** Anote no README que preço, grade e prazo mudam
   nas duas (ou três) — é o risco real, não o layout.
