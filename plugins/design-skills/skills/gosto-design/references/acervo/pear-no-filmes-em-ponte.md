# Pear (pear.no) — https://pear.no/

**Segmento:** agência de SEO + software com revenue share (Oslo) · **Estudado em:** 08/09/2026 (reel da Altra, `instagram.com/p/DcHgXwbxixd`, e o site ao vivo no Playwright)
**Veredito em uma linha:** um objeto só (a pera dourada) atravessa oito cenas de estilos diferentes, e cada troca de cena é uma PONTE ancorada no objeto: zoom pelo centro dele + dissolve de dither, nunca corte.

## Ideia forte
A pera é a empresa do cliente. Ela aparece como estátua dourada num pedestal (pintura clássica), na mão de um jovem, no andaime sendo construída por figuras clássicas, numa máquina de madeira, numa planta técnica, num pomar. O estilo muda (pintura, céu chapado azul com nuvens em dither, desenho técnico, foto), o objeto fica. A copy só assina: "Pear makes you appear.", "We rank it.", "No fees. A share of the upside.", "We say no more often than yes.", "Asked before signing".

## Hero
Pintura clássica: duas figuras de túnica polindo a pera dourada gigante num pedestal, nuvens em dither. Título em serifa à esquerda, botão "Request partnership". Entende-se em um segundo que é sobre fazer algo brilhar.

## Espinha do scroll
42.800 px de página (53 telas). Três filmes MP4 (`signal`, `colossus`, `reveal`, cada um com pôster) tocados como textura WebGL e "pontes" entre eles. Sequência vista: pedestal → galho da pereira → mão com a pera ("We rank it") → a pera é cortada ao meio e o miolo vira um retângulo azul que se espalha por dither até cobrir a tela (a ponte para o céu) → nuvens em dither + texto → pera dourada gigante no andaime, figuras clássicas trabalhando com planta na mão → máquina de madeira com a pera → planta técnica com a pera no centro ("No fees") → mulher colhendo pera dourada de um vaso ("We say no") → pomar visto de baixo (FAQ) → rodapé em loop.

## Truque técnico
- Bundle único (323 kB), sem GSAP nem Three: WebGL2 próprio com quatro canvases (`gl`, `fly`, `trans`, `ftx`) e um canvas 2D de linhas.
- Cada filme declara `origin` (o ponto da pera no quadro, ex.: `[.707,.926]`), `pos` e `bridge`: a ponte sai DO objeto. Parâmetros da ponte no código: `noise`, `grain`, `dither`, `hash`, `char` (dissolve em caracteres), `glow`, `zoom`, `zoomPan`, `seam`/`seamW`/`seamSoft`, `reelZ`. Ou seja: zoom no objeto + dissolve de ruído/dither/ascii com uma costura suave, e o filme seguinte nasce por baixo.
- `prefers-reduced-motion` e `pointer: coarse` tratados; `?nogl`, `?noscrub` e `?hud` para depurar.
- Custo: vídeo como textura por quadro + passes de pós. Risco no celular; eles reduzem por `pointer: coarse`.

## Tipografia e cor
Serifa de display para as frases-tese, sans pequena para apoio, etiquetas mono minúsculas ("THE MODEL", "THE WORK", "THE TERMS", "QUESTIONS") como capítulos na margem esquerda. Azul chapado (#1a3fd0 aproximado) + dourado da pera + branco; nuvens e transições em dither de 1 bit.

## Roubar
1. **A ponte ancorada no objeto.** A transição não é um corte nem um fade: é zoom pelo centro do objeto (regra dele de câmera) + dissolve de dither a partir dali. Nossa tinta já é esse dither.
2. **Filmes separados, emendados por ponte.** Não precisa de um take só de 24 s: três filmes de 8 s com uma ponte desenhada entre eles. Reduz o risco de geração e o custo.
3. **Um objeto, vários estilos.** A estátua/as fibras podem atravessar cenas diferentes (o salão, a planta, a vista de cima) sem perder identidade.
4. **Cena com gente trabalhando.** O andaime com as figuras clássicas é o que dá vida: alguém está construindo a coisa. "Pilares vazios" é exatamente o que ele reprovou nos nossos K10 a K12.
5. **Etiqueta mono de capítulo na margem** e frase-tese curta por cena.

## Não copiar
- Vídeo MP4 como textura por `currentTime` (o motivo de termos ido para quadros WebP).
- 53 telas de scroll: para nós, no máximo 3 filmes de 8 s (cerca de 15 telas).
- Azul chapado e serifa: a paleta do cliente de IA (preto, sage, pedra) e a Space Grotesk ficam.
- Dissolve em caracteres ASCII: nosso pixel é o Bayer da abertura, coerente com o site inteiro.
