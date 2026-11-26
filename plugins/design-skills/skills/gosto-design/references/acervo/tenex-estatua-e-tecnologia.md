# Tenex — https://www.tenex.co/

**Segmento:** consultoria de transformação com IA (B2B enterprise) · **Estudado em:** 03/09/2026
**Veredito em uma linha:** uma tese visual só (o antigo segurando o novo) carregando um site de
seis seções, com o efeito mais barato possível fazendo o trabalho do WebGL que ele não tem.

## Ideia forte

**Estátua clássica usando objeto de tecnologia.** Busto grego olhando o celular no herói, o
mesmo busto com óculos de VR na seção de "não ignore", quatro musas debruçadas num notebook no
CTA final. A tese ("o que é eterno adota a ferramenta nova; quem não adota vira passado") está
na imagem, e o texto só a assina: "Win the next decade." / "AI isn't scary. Ignoring it is." /
"Stay on the right side of history."

O segundo eixo é o **pixel**: a manchete do herói é numa serifa pixelada (Mondwest, PP), os GIFs
são de 360px esticados, e a intro é uma grade 12×8 de células amarelas que se apagam em ordem
aleatória (150ms + 9ms × célula). Antigo (serifa, mármore) e digital (pixel, amarelo) na
mesma peça.

## Hero

Preto puro, busto em GIF (360×425, 41 quadros a 130ms ≈ 5,3s em loop, 2,3 MB) centrado a 70%
da altura, manchete de 96px ATRAVESSANDO o busto (z acima, texto branco sobre o mármore), e a
linha de conversão presa no rodapé da dobra: título de apoio em duas cores ("Your **AI
transformation partner.**"), subtítulo de uma linha, seta longa e botão branco quadrado à
direita. Entende-se em um segundo: estátua + celular + "vença a próxima década".

Detalhe que segura a leitura: o GIF é fotografia em P&B com fundo preto, então "some" no
fundo; só o mármore existe.

## Espinha do scroll

1. Herói (728px)
2. **Our approach** (1355px): coluna esquerda pinada com H2 ("Tenex helps you shift from
   AI-absent to AI-native") e o símbolo; à direita três cartões empilhados de 1px de borda
   branca. **Hover = cartão vira amarelo, tipografia vira preta, e a ilustração de contorno
   branca vira a FOTO real do objeto** (cérebro, martelo, globo). Os cartões sobem 80px na
   entrada e há fade sticky de 150px em cima e embaixo da pilha.
3. **"AI isn't scary. Ignoring it is."** (642px): estátua com VR à esquerda (GIF, 45vw,
   grudada no chão da seção), frase à direita com a segunda oração em serifa pixel amarela,
   faixa de logos de parceiros (Anthropic, OpenAI, Vercel, Lovable, LangChain, Braintrust)
   passando POR CIMA da estátua. Fundo com grade fina.
4. **Ticker** amarelo inclinado, texto em serifa: "Built by builders, trusted by leaders •"
   em loop CSS de 28s.
5. **CTA final** (1050px): símbolo, "Stay on the right side of history." em 3 tons de
   branco por palavra, botão branco, e o GIF das quatro musas no notebook sangrando na base.
6. Rodapé de 245px: logo, ano, dois links, e-mail humano.

Ritmo: rápido no herói, para nos cartões (a única leitura longa), acelera na frase + ticker,
fecha no CTA. Não há FAQ, não há depoimento, não há preço. Seis seções, ~4.200px.

## Truque técnico

- **Outline → foto** é dois `<img>` sobrepostos e um `opacity` de 0,45s trocado por classe
  (`cc-active` via `mouseenter`, delegado nos três cartões). Custo zero.
- **Manchetes entram palavra a palavra com scrub** (`stagger-words`: cada palavra vira
  `span`, `yPercent:-100 → 0`, `stagger .015`, `ease:none`, ScrollTrigger `scrub .8`,
  start `clamp(-250 bottom)`).
- **Reveal** genérico por `IntersectionObserver` + classe (`.reveal` → `.in`, 0,6s,
  `cubic-bezier(.2,0,.1,1)`), com fallback de 3s que liga tudo.
- **GIF** para o "vídeo" de fundo: pesado (2,3 + 1,7 + 3,0 MB) e sem controle de pausa.
- Grade de carregamento: 96 `div` amarelas com `transition: opacity .18s`, apagadas por
  `setTimeout` em ordem embaralhada.
- GSAP 3.15 + ScrollTrigger + Observer no bundle (117 kB), Astro por trás. Sem Lenis, sem
  canvas, sem WebGL. Roda em qualquer máquina.

## Tipografia e cor

- Preto `#000` puro + amarelo `#FFE501` + branco. Só isso. Cinzas só em texto de apoio.
- GT Standard (display, semibold), Inter Tight (corpo, 17px), **Mondwest** (serifa pixel,
  só nas manchetes-tese e no ticker), JetBrains Mono para etiqueta.
- Raio zero em tudo: botão, cartão, faixa. Borda de 1px branca é o único ornamento.
- Acento amarelo aparece em três lugares por tela, no máximo: uma palavra, o símbolo, o
  botão/cartão ativo.

## Roubar

1. **A tese na imagem, o texto assinando.** Antigo + tecnologia como objeto único da página.
   Três aparições do mesmo motivo (herói, meio, fim) fazem uma campanha, não uma decoração.
2. **Outline → foto no hover** como "vetor vira real". É barato, tem significado (a ideia
   vira coisa) e pede um par de assets por item.
3. **A manchete atravessando a estátua** (texto na frente do sujeito, não ao lado) e a linha
   de conversão presa na base da dobra.
4. **Coluna esquerda pinada + pilha de cartões à direita** com fade sticky em cima e embaixo.
5. **Frase-tese com a segunda oração em outra fonte/cor** ("AI isn't scary. *Ignoring it is.*").

## Não copiar

- **GIF de megabytes como vídeo de fundo.** Aqui vira vídeo (WebM/MP4) com as quatro travas
  de `movimento.md`: pausa fora da tela, poster do primeiro quadro, não roda em
  reduced-motion nem em rede lenta.
- **Ticker em loop infinito de CSS**: fundo animado contínuo. Se houver faixa, anda por
  scroll (scrub) ou por interação.
- **Fonte pixel paga (Mondwest)** e a fonte de display deles: a marca do cliente manda.
- **Raio zero**: a forma do cliente de consultoria é chanfro + cantos redondos, não quadrado.
- **A paleta**: amarelo é deles. Verde é nosso.
- **Faixa de logos "Partnered with the best"** com marcas que não são clientes: só entra o
  que é verdadeiro e com o prefixo que torna a frase honesta.
- Sem FAQ, sem prova, sem preço funciona para consultoria de ticket alto com venda por
  reunião; para o cliente de consultoria a copy do site já tem FAQ e razões, e elas ficam.
