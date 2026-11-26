# Moda editorial sem caixa — 7 refs (lab., Nike ACG, CULTURE, HOODIE, GAZU, GENRAGE, Creativity) + 2 templates de vídeo

**Segmento:** e-commerce/portfólio de moda streetwear · **Estudado em:** 25/09/2026
**Confiança:** média-alta para composição (print estático, medido a pixel); baixa para
motion real (são prints/mockups de Dribbble/Behance/Pinterest, não sites ao vivo — exceto os
2 vídeos, que são templates de terceiro rodando dentro de um app, não HTML real).
**Veredito em uma linha:** o sistema inteiro é "uma tipografia gigante + um bloco escuro +
uma pessoa que estoura o bloco", sem card, sem borda, sem grid de 12 colunas visível — a
hierarquia nasce de tamanho e alinhamento a uma margem única, não de container.

**Fontes:**
1. `f629dbcb32c8edb52d1da5ac24a86d26.jpg` — mockup "lab." (Dribbble-style, X-LAB streetwear) — **PRINCIPAL**
2. `b6e90bac87e5c9a19fc40d3b5565c78a.jpg` — mockup Nike ACG PDP
3. `a228c20959e5ffa5396e6b6f7f55f7e9.jpg` — mockup "CULTURE"
4. `3dc6eaf8f945fcfd9e1a8b3c7b328fc8.jpg` — mockup "HOODIE" (tema Shopify genérico)
5. `ba5ab13e7c1c06d05697ff377e4ea0bd.jpg` — mockup "GAZU"
6. `cb3884f23a3b13f927bbfd80e45a731e.jpg` — concept Behance "GENRAGE" (by @vivekvisualss)
7. `2a3715644a3d5a6090b8826150c7ba51.jpg` — mockup Instagram-post "Creativity"
8. Vídeo template "Denim Tears" (`marca-moda/_ref/v1/`) e "Summit Floor 34" (`marca-moda/_ref/v2/`) —
   templates comerciais de motion (flowbit_media / dreamsmoda), não sites reais.

**Gap declarado:** nenhuma dessas é uma URL viva — não há CSS real, `@font-face` nem
`cubic-bezier` para ler. Toda medida de tipografia abaixo veio de **medição a pixel do
print** (largura/altura em px) comparada com fontes reais renderizadas localmente, método
de `fontes.md` §2 — não é palpite. Curvas de motion citadas vêm de `REFERENCIAS-MODA.md`
(sites de moda reais medidos ao vivo em 24/09), não destas imagens.

---

## Ideia forte

Nenhuma dessas páginas usa card, borda ou sombra de UI para separar seção. A separação vem
de **três recursos só**: (1) um retângulo de cor sólida atrás da figura, (2) o alinhamento
de tudo — nav, wordmark, legenda, botão — a uma única margem esquerda, (3) a escala: um
elemento por tela é gigante (tipografia ou figura), o resto é miúdo (8-11px). Isso é
transferível para a Use da marca de moda porque é o oposto exato do "card quadradão com borda" que foi
reprovado na v1.

## Grid medido (na "lab.", a referência principal)

Card/viewport ocupa 639×375px do mockup de 736×736 (o resto é moldura de apresentação
Dribbble — ignorar).

- **Margem esquerda de conteúdo:** 36px sobre 639px de card = **5,6%** da largura. Nav,
  wordmark "lab.", e o bloco "100" rotacionado alinham TODOS nessa mesma margem — é o único
  grid que existe, uma coluna, não 12.
- **Bloco escuro atrás da figura:** começa a 32,6% da largura do card e vai até a borda
  direita (67% da largura), começa a 50,7% da altura e vai até o rodapé do card. Ou seja, o
  bloco ocupa o quadrante inferior-direito — não é bleed total, é um retângulo±metade da
  tela.
- **A figura estoura o bloco por cima:** o boné do modelo aparece por volta de 14-20% da
  altura do card, bem acima do topo do bloco (50,7%) — a pessoa "vaza" ~30% da altura do
  bloco para cima, entrando na zona onde normalmente ficaria só texto. Esse vazamento é o
  que dá o clima editorial (a foto não está presa numa caixa).
- **Legenda miúda:** duas colunas de texto de 4 linhas cada, ~9-10px, tracking largo, presas
  no eixo vertical logo abaixo do nav — texto de especificação (não "rótulo de seção" —
  descreve peça/coleção, tem informação real).
- **Divisor entre áreas:** NUNCA borda. Em "lab." é a própria mudança de tom (branco → cinza
  escuro do bloco); em GAZU é o corte de faixa preta cheia (banner de categorias); em
  CULTURE é o próprio texto gigante fazendo de fundo, sem nenhum retângulo.

## Tipografia — medida a pixel, não por olho

Método (`fontes.md` §2): recorto o glifo no print, meço largura÷altura em px, renderizo o
mesmo texto nas fontes candidatas no mesmo processo e comparo a razão.

| Wordmark medido | razão real (w/h) | Bebas Neue | Anton | Montserrat Black | Montserrat ExtraBold | Archivo Black |
|---|---|---|---|---|---|---|
| **"lab."** (ref. principal) | **1,986** | 1,911 (◎ mais perto) | 1,678 | 2,618 | 2,548 | 2,712 |
| **"GAZU"** | **4,142** | 2,160 | 2,111 | **4,146 (◉ quase exato)** | 4,137 (◉ quase exato) | 4,442 |
| **"GENRAGE"** | **≈10,3** | 3,80 | 3,71 | 7,13 | 7,14 | 7,72 (mais perto, ainda longe) |

Leitura:

- **"lab."** bate com **Bebas Neue** (diferença de só 4%, equivalente a um tracking de
  +0,02em) — é uma grotesk condensada de caixa baixa com números geométricos, exatamente a
  família da caixa da marca. Bebas Neue não tem minúsculas de verdade (mapeia para
  maiúsculas), então se o objetivo é reproduzir "lab." literalmente minúsculo, a família
  real por trás do print é mais provavelmente algo como Neue Machina/General Sans em peso
  bold — mas **para display gigante em CAIXA ALTA, que é o caso de uso da Use da marca de moda, Bebas
  Neue entrega a mesma proporção**.
- **"GAZU"** bate quase exato com **Montserrat Black/ExtraBold** (diferença de 0,1-0,2%) —
  essa é uma grotesk não condensada, larga, peso 800-900. Prova que o "peso 900 gorducho"
  também é uma opção válida de família neste sistema, não só condensada.
- **"GENRAGE" está fora da curva de qualquer grotesk peso Black testada** — nem Archivo
  Black (a mais larga do teste) chega a 10,3; a razão real é ~33% mais larga que a fonte
  mais larga testada. **Isso é o mesmo defeito da v1 reprovada da Use da marca de moda: tipografia
  esticada horizontalmente (`letter-spacing`/`transform: scaleX` fora do natural da
  fonte).** GENRAGE é um concept de Behance, não produção — o print prova que até
  referência boa erra nisso. **Não copiar essa proporção.**

**Recomendação de par tipográfico** (só com as famílias pedidas ou grátis equivalentes):

- **Display (wordmark/hero, caixa alta):** **Bebas Neue**, tracking base 0 a +0,01em
  (a régua "lab." pede quase zero, talvez um fiapo de tracking positivo — nunca negativo,
  nunca `scaleX`).
- **Display secundário / peso mais gordo pontual** (badges, "NEW DROP", números de preço
  grandes): **Montserrat 800/900**, tracking 0, para os momentos em que o texto precisa de
  presença sem ser condensado (ex.: um preço R$ 000 grande, ou um selo redondo).
- **Texto corrido / legenda / UI (nav, specs, preço, botão):** **Montserrat 500/600**,
  tracking +0,04-0,06em em caixa alta (é o padrão medido em TODAS as refs — "FASHION THAT
  MOVES WITH YOU." na GAZU, "European three-thread / Luxury of quality" na CULTURE,
  "X-LAB MATERIALS OF CREATION 2019" na lab. — sempre grotesk fina, tracking largo, 9-11px).
- **Entrelinha:** display gigante roda em 0,9-0,95 (letras quase se tocam verticalmente
  entre linhas quando há 2+ linhas, como em "HOODIE" e "GAZU"); texto miúdo em 1,4-1,6
  (specs e legendas respiram bastante para não virar bloco cinza).
- Alternativa grátis se quiser variar o peso condensado sem Bebas: **Anton** (mais pesada e
  mais condensada que Bebas — razão 1,678, mais “grito” — boa para UMA palavra-título por
  página, não para todas, porque cansa).

## Composição: como a "caixa" desaparece

- **Nenhuma das 7 refs usa `border` visível.** GENRAGE tem um único retângulo com cantos
  arredondados (o "card" do concept), mas é a exceção da lista e é justamente a peça mais
  "vibe code" das sete (compare com a lista de 12 sinais do anti-slop) — não é o padrão do
  segmento, é o concept mais fraco.
- **Sombra de chão ancora a pessoa, não a imagem.** Em GAZU (segundo herói, "NEW VIBES") e
  em Creativity, a pessoa/objeto tem uma sombra de contato curta e escura embaixo — é isso
  que "gruda" a figura no chão do estúdio; sem ela a pessoa flutua. A sombra nunca é um
  blur genérico: é elíptica, mais escura perto do pé/base e dissolve rápido.
- **Legenda miúda mora nas margens, nunca no centro.** As 4 refs de e-commerce (Nike ACG,
  GAZU, HOODIE, lab.) põem texto de especificação/preço na coluna esquerda ou nos cantos —
  o centro é sempre só a figura.
- **Contador/paginação como elemento gráfico, não como UI.** "01/05" (Nike ACG), "100"
  vertical (lab.), pontinhos de página (Nike ACG) — são tratados como tipografia de
  composição (tamanho generoso, posição fixa), não como controle de formulário miúdo.
- **Palavra gigante atrás da figura tem três variantes de profundidade:** (1) a figura
  ocluindo o texto (CULTURE, Creativity — a pessoa está NA FRENTE, cobrindo letras do meio);
  (2) o texto ocluindo a figura por cima (lab. — o texto "lab." fica ao lado, não atrás,
  então não se aplica aqui, mas HOODIE tem a foto por cima do "O" de HOODIE); (3) blur/glow
  no texto de fundo (Creativity — "Creativity" está desfocada, tipo glow, atrás do foco
  nítido da pessoa — profundidade óptica real, não só z-index).

## Os 2 vídeos-template (Denim Tears / Summit Floor 34)

**Confiança baixa para reprodução exata** — são templates comerciais de motion (creators
`flowbit_media`/`dreamsmoda` vendendo o template pronto), gravados dentro de um app, tela
tremida pela câmera do celular. Dá para ler a INTENÇÃO, não medir curva exata.

- **Denim Tears:** grade de produto (3-4 peças) → hover/troca para foto still com modelo →
  troca para carrossel de still-lifes (mochila, still de still-life) → volta pro grid. A
  mecânica é literalmente o "hover-swap" que `REFERENCIAS-MODA.md` já confirmou ao vivo em
  Denim Tears de verdade (2 imagens por card) — o vídeo é a demonstração comercial do MESMO
  recurso. Preço "$97" fixo no overlay o tempo todo (moldura do anúncio, ignorar).
- **Summit Floor 34:** herói com vídeo de pessoa parada num elevador dourado, texto
  "SUMMIT FLOOR 34" / "DRESS FOR THE ASCENT" sobreposto; a pessoa "anda" (corte, não
  continuous) até planos mais próximos (jaqueta pendurada, still de produto); tipografia
  gigante "OUT OF OFFICE." / "There is no indoors." / "ASCEND" / "Higher ground." aparece
  ENTRE os planos como intertítulo cinematográfico (tela cheia, sem imagem, só texto) —
  esse é o "cinematográfico" que o usuário pediu: cortes que alternam produto↔frase↔produto
  como um filme, não uma landing com seção-frase-seção óbvia.
- **Roubar dos dois:** o intertítulo de tela cheia só-texto entre blocos de imagem (Summit
  Floor 34) é barato (não precisa de vídeo, é HTML) e dá ritmo de filme a um scroll comum.
- **Não copiar:** a filmagem de tela (frame rate ruim, texto tremido) não é referência de
  execução técnica, só de intenção de roteiro.

## Roubar (top 3)

1. **Uma margem só, tudo alinhado nela** (lab.) — abandonar grid de 12 colunas para hero e
   contadores; nav, wordmark e legenda na mesma régua vertical.
2. **Figura estourando o bloco de cor** — o retângulo de fundo NUNCA contém a pessoa
   inteira; a cabeça/ombro sempre cruza a borda de cima.
3. **Intertítulo de tela cheia entre blocos de produto** (Summit Floor 34) — texto gigante
   sozinho como corte de cena, não header de seção com rótulo miúdo em cima.

## Não copiar

- **GENRAGE**: card com borda arredondada, e a tipografia do wordmark parece esticada além
  do natural de qualquer grotesk Black real (medido) — os dois são os sinais que a v1 da
  Use da marca de moda já levou bronca por ter.
- **HOODIE**: tema Shopify genérico (Roboto-like condensada sem @font-face próprio, ícones
  de coração/carrinho arredondados, botão pill "EXPLORE") — é o piso do segmento, não teto;
  serve só como prova de que "marquee de texto rolando" e "3 cards verticais de categoria"
  são baratos de fazer, não como referência de acabamento.
- **Frame/UI dos mockups** (o "moldura Dribbble" cinza-gradiente em lab. e GENRAGE, as
  setas curvas ""/"" de anotação em GENRAGE, o overlay "$97"/"Higgsfield" dos vídeos) —
  é decoração de apresentação do print, não faz parte do site.

