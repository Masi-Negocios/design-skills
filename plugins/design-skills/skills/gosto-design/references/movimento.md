# Movimento — animação, performance e o que trava máquina

Ele gosta de página com bastante animação. Mas o hardware alvo é fraco e o contexto de
uso é hostil (notebook pequeno, celular, screen-share). As duas coisas só convivem sob
estas leis.

---

## Motor

**GSAP é o padrão.** Toda animação é GSAP: nada de CSS `transition`/`keyframes` para
movimento. Referência visual pode vir de qualquer lugar (examples.motion.dev,
demos.gsap.com), mas a implementação é sempre portada para GSAP.

**A única exceção é ciclo de vida de componente React**, e ela tem contorno fechado:
`AnimatePresence`, `layout` e `layoutId` do Motion. O React desmonta o elemento antes de
qualquer animação de saída acontecer, e com GSAP isso custa ~55 linhas por lista (segurar
o item no estado, animar, só então remover; `Flip.getState` antes de cada mutação;
comparar ids para saber quem entrou). O Motion resolve entrada, saída e reordenação em
sete linhas, e o `layoutId` ainda faz transição entre dois elementos diferentes (card que
vira tela), que o Flip só faz na mão.

A regra de convivência, que não se quebra: **GSAP move pixel, Motion administra o que o
React monta e desmonta.** Os dois nunca escrevem a mesma propriedade do mesmo elemento —
dois motores no mesmo transform brigam a cada quadro. Fora de lista/rota/modal que muda,
o Motion não entra: são 39 kB gzip para fazer o que o GSAP já faz. Vale para app (hub,
painel do aluno, dashboard com filtro, simulado); landing e deck continuam 100% GSAP,
porque lá o conteúdo entra uma vez e fica.

**anime.js é reserva de peça leve e isolada** (e-mail, embed, banner, página de uma
dobra): entrega morph, traço, scramble, split e scrub por 30 kB gzip contra 78 kB do GSAP
com os sete plugins. Não se troca o motor de projeto que já roda em GSAP — o ganho é
bytes e o custo é reescrever tudo e perder o ScrollTrigger. **react-spring está fora**:
não faz layout, não faz scrub, e tudo que faz bem o Motion também faz.

Lembrete que apareceu na medição: os plugins do GSAP que eram pagos (MorphSVG, DrawSVG,
SplitText, ScrambleText, Draggable, Inertia, Flip) são gratuitos desde 2025 e já estão no
`node_modules` — antes de instalar biblioteca nova para um truque de SVG ou de texto,
confira se o plugin já está ali.

Nada disso é opinião: está medido em `<pasta de trabalho do autor>/lab-motion` (seis provas rodando,
`ESTUDO.md` com os números, `padrao/motion-padrao.ts` com as curvas prontas). *(03/09)*

Springs do Motion aproximados em GSAP:

| spring | equivalente |
|---|---|
| 500/35 | `back.out(1.2)` 0.4s |
| 400/20 | `elastic.out(1, 0.55)` 0.55s |
| 300/30 | `power3.out` 0.45s |

Arquitetura que já funcionou bem e vale reaproveitar: um `reveal.ts` único dirigido por
atributos no markup (`data-reveal` com variantes left/right/scale/fade,
`data-reveal-mask`, `data-parallax="N"`, `data-count`, `data-scrub-words`, delay via
`--reveal-delay`). Atributo no markup, motor único no JS.

---

**`canvas` não entende `var(--cor)`.** `strokeStyle`/`fillStyle` com token CSS falha em
silêncio — sem erro no console, sem aviso: o contexto cai no preto padrão e a linha some no
fundo escuro. Instrumento desenhado em canvas (velocímetro, sparkline, gráfico) recebe a cor
como hex literal, ou resolvida antes com `getComputedStyle(el).getPropertyValue('--cor')`.
*(03/09 — passei uma rodada de screenshot achando que o traçado não estava sendo calculado)*

**Medir movimento pede velocidade COM SINAL e teste de sentido único.** Medi velocidade
absoluta para comparar motores e o teste "provou" o contrário do que acontece: qualquer
inversão de direção zera a velocidade escalar em todos eles, então tween e mola ficaram
iguais. O desenho certo isola a variável — dois destinos no mesmo sentido, o segundo antes do
primeiro terminar — e a métrica é o maior salto de velocidade entre dois quadros seguidos.
Vale para qualquer prova de motion: se a conclusão depende de número, o teste tem que estar
desenhado para não deixar outra causa produzir o mesmo número. *(03/09)*

## As proibições de performance

1. **Nunca animar elemento com `backdrop-filter`.** O blur recalcula a tela inteira a cada
   frame. Fundo de modal escurece com cor sólida.
2. **Nada de animação contínua de fundo.** Loop infinito de partícula/mesh/shader trava
   máquina fraca. Movimento é acionado por scroll ou interação. Exceção só pedida
   explicitamente pelo cliente.
3. **Nunca carregar coisa pesada durante uma animação.** Iframe, imagem grande, fetch —
   montar depois do `onComplete`. Rede e parse disputam a main thread com o motor.
4. **`prefers-reduced-motion` desliga tudo. Sempre.** E o valor final (texto, número) fica
   no markup, para quem tem motion reduzido ver o conteúdo completo.

**Backdrop-blur em elemento fixo é dívida de scroll.** Blur num header/nav
`position: fixed` repinta a área atrás a cada frame — num site institucional causou lag
site-wide medido, e a cura foi fundo a ~97% de opacidade SEM blur. Se o vidro for
inegociável (dock pequeno estilo iOS): área mínima + raio contido (≤14px) + fundo ≥88% de
opacidade. *(17/07 e 19/08)*

---

## Vídeo de fundo (quando ele PEDIR fundo animado)

A proibição nº 2 continua valendo por padrão. Quando o cliente pede fundo em movimento no
herói, a forma aprovada é vídeo com quatro travas — sem elas vira exatamente o peso morto
que a proibição existe para evitar:

1. **Pausa fora da tela** (`IntersectionObserver`). Vídeo rodando invisível é CPU queimada.
2. **Não roda em `prefers-reduced-motion`** — fica só o poster.
3. **Não roda em `saveData` nem em 2g/3g** (`navigator.connection`).
4. **`poster` = primeiro quadro do próprio vídeo** (`ffmpeg -vframes 1`), então o herói
   nasce com a cena certa e nunca pisca preto.

Composição: o assunto (pessoas, produto) vai POR CIMA em PNG/WebP transparente, e a luz do
vídeo nasce do mesmo canto que a luz do assunto — senão as duas brigam e a cena parece
colagem. *(08/08)*

**Filme de festa com luz de pista vira estrobo em loop.** Moving light acende num quadro e
apaga no outro; 3 s em loop é piscar sem parar. Para mostrar a pista, use o quadro mais claro
como FOTO: extrair a 24 fps e ordenar por luminância média (`ImageStat`), o melhor quadro sai
em segundos. *(03/10, cliente de eventos)*

---

## Pensar como motion designer, não como programador de transição

Pedido dele, 30/08: *"tem que pensar como se fosse um motion designer mesmo, brincar com a
interpolação de tempo, que nem existe no After Effects."* A diferença entre animação de
front-end e motion design está quase toda na **curva**, não na duração.

**A curva é a decisão, a duração é consequência.** `linear` só existe para movimento mecânico
(esteira, marquee, relógio). Todo o resto tem aceleração.

| intenção | curva | leitura |
|---|---|---|
| algo **entra** na tela | `power3.out` · `expo.out` | rápido no começo, freia no fim. É o "ease out" do AE, e é o padrão de 90% dos casos |
| algo **sai** da tela | `power2.in` | começa devagar e some acelerando — sair devagar parece hesitação |
| algo **atravessa** (A→B, os dois na tela) | `power2.inOut` · o "easy ease" clássico | acelera e desacelera; é o único caso em que `inOut` é certo |
| algo **assenta** com peso | `back.out(1.2)` | passa um pouco do ponto e volta. Peso, não graça |
| algo **elástico** | `elastic.out(1, .55)` | usar contado nos dedos; duas vezes na mesma tela vira desenho animado |

**As leis de tempo que vêm do AE e valem aqui:**

1. **Nada começa e termina junto.** Elemento que anima em bloco parece slide de PowerPoint.
   `stagger` entre 0.04 e 0.09s em lista; peças de composição entram com offset, nunca no mesmo
   frame.
2. **Antecipação e continuação.** O que vai para a direita recua 2–3px antes; o que para tem
   um resto de movimento no elemento secundário (a sombra chega depois, o texto assenta depois
   da caixa). É o que separa "apareceu" de "chegou".
3. **Objeto pesado é mais lento que objeto leve.** Um painel inteiro não pode ter a mesma
   duração de um botão. Régua: micro-interação 0.15–0.25s · elemento de tela 0.4–0.6s ·
   composição/hero 0.8–1.2s.
4. **A distância manda na duração.** Mesmo elemento percorrendo 20px e 300px com a mesma
   duração dá duas velocidades diferentes — e a segunda parece arrastada.
5. **Uma tela, uma coreografia.** Ordem de leitura definida: o que a pessoa precisa ver
   primeiro entra primeiro. Se tudo é destaque, nada é.

**Motion blur é o item que mais aproxima do AE — e o mais fácil de errar.** Na web ele não
existe nativo; se aproxima com:
- **rastro por duplicata** (2–4 cópias com opacidade decrescente e offset no eixo do
  movimento, só durante o tween) — é o mais fiel e o mais caro;
- **`filter: blur()` no eixo, proporcional à velocidade**, ligado no `onUpdate` e **zerado no
  `onComplete`** — blur que fica é imagem borrada, não movimento;
- **CSS puro em transição curta**, com o blur voltando a 0 antes do fim.
Regras: o blur mora no elemento que se move, nunca no fundo; o valor acompanha a velocidade
(0 parado, máximo no pico); e some sempre. Blur permanente é defeito, não efeito.

## Qualidade do movimento

**Nada aparece ou some seco.** Todo elemento condicional tem entrada E saída animadas.
`display: none` abrupto é bug visual.

**Layout que reflui não usa Flip.** Em expand/collapse que empurra vizinhos, Flip anima por
transform e sobrepõe os irmãos. Tweene a propriedade de layout real (ex.: `flexGrow`) de
TODOS os irmãos juntos, lento e encaixado (~0.8s `power3.inOut`, `overwrite:'auto'`).

**Texto grande de seção anima com o scroll** — palavra a palavra (scrub) ou dígito a
dígito. Não combine scrub-por-palavra com `background-clip: text`: a opacity do span não
afeta o background do pai.

**Transform de botão pertence ao motor.** Se existe um helper de "pressable" em GSAP, não
adicione `transition: transform` nem `:active { transform }` no CSS do botão novo.

**Um valor animado, o layout deduz o resto.** Quando várias peças têm de se afastar em
sincronia, anime UMA e deixe o layout reposicionar as outras: a imagem cresce entre as duas
metades do nome e o próprio flex empurra cada metade para fora — simétrico por construção,
no mesmo quadro. Animar as três em paralelo dá o mesmo desenho e três chances de
dessincronizar. Vale para acordeão, split de colunas, painel que abre. *(25/08)*

---

## Coreografia de diagrama (o que separa "revelar" de animar)

Gatilho por elemento faz as linhas chegarem antes dos nós e o conjunto piscar junto: é
uma lista de aparições, não movimento. Diagrama entra como **uma timeline coreografada**:

1. **Núcleo com antecipação.** Ele recua (`scale .68`, `blur(12px)`) antes de disparar,
   passa de 1.07 e assenta em 1. Antecipação é o que dá peso — sem ela o objeto "surge".
2. **O traço entrega o nó.** A linha se desenha a partir do núcleo e, a ~55% do percurso,
   o nó entra **deslocado no eixo da linha** (`x: -ux*20, y: -uy*20`) e assenta. Quem olha
   entende a ligação sem legenda.
3. **Um pulso corre no traço** (`MotionPathPlugin` com `align` no próprio path). É o que
   faz a linha parecer percurso e não risco.
4. **Motion blur DIRECIONAL, e lido da velocidade.** `filter: blur()` do CSS é
   isotrópico: borra nos dois eixos e o objeto parece fora de foco. O rastro de verdade é
   um `<feGaussianBlur>` com `stdDeviation` por eixo (um filtro por elemento, porque cada
   um entra num momento seu). E o valor **não decai por curva de tempo**: sai do
   deslocamento REAL por frame, no `onUpdate`, com fator de obturador:

   ```js
   onUpdate() {
     const nx = Number(gsap.getProperty(alvo, 'x'))
     const vx = Math.min(Math.abs(nx - anterior) * SHUTTER, TETO)  // 0.5 = 180°
     fe.setAttribute('stdDeviation', `${vx} ${vy}`)
   }
   ```

   **Rastro é proporcional à velocidade, então percurso curto não borra:** 20px de
   deslocamento em 0,38s deram pico de **3px** (invisível). Com 46px e obturador 0.85
   (~306°), pico de **11px**, que se vê. Se quer rastro, dê distância ao objeto.
   **Desligue o filtro no fim** (`clearProps: 'filter,willChange'`): filtro SVG e
   `will-change` ativos em elemento parado são paint caro à toa, e `will-change` nunca vai
   fixo no markup.

   Objeto que só ESCALA não leva blur direcional (não há eixo de deslocamento). Antecipação
   e overshoot dão o peso; blur isotrópico ali é sujeira.
5. **Curvas desenhadas, não escolhidas de menu** (`CustomEase`, gratuito desde a 3.13):
   `disparo` sai instantâneo e passa o tempo freando; `traco` começa devagar, acelera no
   miolo e chega freando; `antecipa` recua 18% antes de ir; `assenta` faz overshoot curto
   sem a borracha do `elastic`.
6. **Tempo ABSOLUTO por grupo**, não encadeamento. Sequência com `'>'` somava mais de 6s e
   virava espera; com os grupos abrindo em `0.46 / 1.02 / 1.46` e os irmãos em cascata de
   `0.11`, a mesma coreografia cabe em ~2,9s.

Com dois grafos montados (um por eixo), anime só o visível: `if (!el.offsetParent) return`.
E o corpo animado é um **filho** do elemento posicionado: animar o próprio nó destruiria o
`translate(-50%,-50%)` que o posiciona.

**Assista, não fotografe.** Print não mostra movimento. O jeito de julgar é amostrar o DOM
durante a animação (a cada ~40ms, ler `stdDeviation` e transform) e ver a curva: tem que
subir do zero, ter pico e voltar a zero. Foi essa medição que revelou que o rastro estava
em 3px, coisa que nenhum screenshot mostraria. *(30/08, duas broncas: "a animação ficou uma
merda, pensa como motion designer" e depois o agente `motion` do usuário, que tem a régua
completa)*

---

## Armadilhas medidas (custaram tempo real)

- **Virar a pele clara em escura não é só trocar token: o MOTOR de hover tem cores
  próprias.** O hover de cartão estava `repouso = branco, hover = menta` (a régua do tema
  claro, escrita em JS). Com os tokens escuros, tirar o mouse pintava o cartão de BRANCO e
  ele ficava assim — texto ilegível, e o usuário lê como bug, não como cor errada. O GSAP
  não interpola `var()`, então essas cores vivem numa paleta lida uma vez; ao trocar de
  pele, releia essa paleta inteira e teste o hover ENTRANDO E SAINDO (medir
  `backgroundColor` antes, durante e depois). *(09/09 — "fica branco pra sempre")*
- **GSAP não seta `className` em SVG.** `tl.set(path, { className: 'viva' })` estoura
  "Cannot set property className of SVGElement which has only a getter" e MATA a timeline
  inteira dali para frente (os nós seguintes ficam presos em opacity 0). Em SVG é
  `tl.call(() => el.classList.add('viva'))`. Sintoma: console com o TypeError e o último
  nó do mapa nunca aparece. *(07/09, deck do TCC)*
- **Loop de CSS escondido atrás de `opacity: 0`.** Um `animate-bounce` (ou `animate-pulse`)
  num indicador de "digitando" continua rodando a sessão inteira mesmo com o elemento
  invisível: o navegador não para animação por opacidade, só por `display: none`. É loop de
  fundo infinito disfarçado, justamente o que a casa proíbe. Micro-loop assim é GSAP, tocado
  só enquanto o elemento está visível e **desfeito** (não pausado) ao sair. Diagnóstico:
  contar no console os elementos com `animationName !== 'none'`. *(30/08)*
- **Accordion dirigido pelo CLIQUE não fecha o irmão.** Se a animação nasce no `onClick` do
  item, abrir B nunca fecha A — o handler de A não roda, e as duas ficam abertas com
  `height` inline. A animação tem que ser dirigida pelo **estado que chega por prop**
  (`useEffect([aberta])`), não pelo evento. Sintoma: duas respostas abertas ao mesmo tempo.
  *(30/08)*
- **`will-change` no bind promove camada desde o load.** Setar `will-change: transform` na
  hora de vincular o elemento (ou fixo no markup) deixa dezenas de camadas promovidas na
  memória da página inteira, o tempo todo. Ele entra **dentro da janela do tween** e sai no
  `clearProps`. Só aparece em CPU throttle. *(30/08)*


- **Entrar e sair não podem usar o MESMO limiar.** Rearmando a timeline no instante em que
  a seção deixa de ocupar metade da tela, a seção que está SAINDO é apagada no meio da
  transição, ainda visível: *"a página de cima some no meio da animação"*. Entra com ~45%
  da tela ocupada; rearma só quando sumiu de vez (`intersectionRatio` zero). *(16/09)*
- **No celular a coreografia entra na ordem da COLUNA, não na da composição.** A timeline
  de cada seção é escrita para o layout largo, onde as peças convivem lado a lado (o
  gráfico antes dos números, o painel antes das provas). Empilhado, isso vira gente
  aparecendo fora de ordem. A correção é central e vale para todas as seções: depois de
  montar a timeline (pausada), reordenar os tweens pela ALTURA real do alvo
  (`getBoundingClientRect().top`) e reatribuir `startTime` em cascata; tween sem elemento
  (contador, que anima um objeto) herda a altura do vizinho mais próximo no tempo original,
  para continuar colado na peça dele. Passo adaptativo (`min(0.085, 2.2 / n)`) para a
  cascata inteira caber em ~2,2s. *(16/09, "de cima para baixo, os elementos de cima sempre
  aparecem primeiro")*
- **`IntersectionObserver` com threshold fixo não dispara em elemento mais alto que
  a tela.** `threshold: 0.5` mede a fração DO ELEMENTO visível: uma seção de 1,4 telas
  chega no máximo a ~0,71, e uma de 2 telas a 0,5 raspando — no celular a lâmina inteira
  ficava EM BRANCO, com tudo preso em `opacity: 0`, e nenhum print de desktop denunciava.
  A régua certa é quanto da TELA a seção ocupa:
  `e.intersectionRect.height / window.innerHeight > 0.45`, com
  `threshold: [0, 0.1, 0.25, 0.4, 0.6, 0.8, 1]` para o callback ser chamado no caminho.
  *(16/09, deck do cliente de IA no celular)*
- **DrawSVG não convive com `stroke-dasharray`.** O plugin escreve no próprio dasharray
  para revelar o traço; num traço JÁ tracejado ele apaga a linha inteira, e o gráfico fica
  com o ponto final e nenhuma linha. Linha tracejada cresce por `scaleX` a partir da origem
  do eixo (`transformOrigin` no ponto de partida), não por DrawSVG. *(16/09, o gráfico do
  paradoxo no deck do cliente de IA)*
- **`yPercent` é relativo à altura do PRÓPRIO elemento.** Num trilho de lâminas empilhadas,
  `yPercent: -100 * i` no container move o filme inteiro (N telas) para fora da tela em vez
  de andar uma lâmina. O deslocamento certo é o `offsetTop` da lâmina em px, que ainda
  aguenta lâmina de altura diferente. *(16/09)*
- **Efeito de animação NUNCA depende do objeto medido.** Diagrama que desenha as
  linhas a partir do `getBoundingClientRect` remede quando a fonte chega e a cada
  resize. Se o `useEffect` da coreografia tem esse objeto nas dependências, cada
  remedição roda o cleanup — `ctx.revert()` — e desfaz a timeline ANTES de ela
  acontecer: a seção aparece pronta, montada e certa, sem movimento nenhum. Nenhum
  screenshot denuncia; só amostrar o DOM durante a entrada. A dependência é o
  BOOLEANO "já dá para armar" (medido + `document.fonts.ready`), e o `StrictMode`
  obriga a zerar as bandeiras de "já entrei" no cleanup, senão a segunda montagem
  sai pela porta do guard e fica sem animação. *(02/09, o mapa mental do cliente de consultoria)*
- **Painel de detalhe é LUGAR FIXO: troca por opacidade, nunca por deslocamento.**
  Conteúdo que entra com `y: 12` e sai com `y: -10` a cada hover faz a tela parecer
  que está pingando — ele viu em dois segundos: *"o box tem que ser fixo, conforme
  vai passando ele vai pingando, tá tudo bugado subindo pra baixo e pra cima"*. Num
  painel comandado por hover, quem se move é o que LIGA (o fio, o pulso, o chip do
  item ativo); o texto só aparece e some. Deslocamento na entrada vale para elemento
  que entra UMA vez (scroll), não para o que troca dezenas de vezes no mesmo lugar.
  *(02/09)*
- **Nunca `kill()` na timeline em curso para criar a próxima.** Matar não devolve
  nada ao estado final: o elemento fica congelado onde estava. Num painel trocado
  por hover isso deixou, medido num varrimento de meio segundo, QUATRO conteúdos
  presos visíveis ao mesmo tempo (opacidade 0,63 / 0,12 / 0,21 / 0,05), um por cima
  do outro. Toda troca comanda TODOS os irmãos para o estado alvo — o ativo para 1,
  os demais para 0 — com `overwrite: 'auto'` por elemento, e a saída com duração
  proporcional à opacidade atual (`max(0.07, 0.18 * op)`), para quem já está quase
  apagado sumir no ato em vez de arrastar. *(02/09)*
- **Painel que troca de conteúdo tem a altura do MAIOR conteúdo, sempre.** Num
  diagrama com painel de detalhe (tab, mapa mental, acordeão lateral), renderizar
  só o item ativo faz a altura variar por item — medido: 445px a 551px, e o mapa
  inteiro pulando 54px na vertical a cada hover, ainda por cima remedindo as
  linhas. Empilhe os conteúdos na MESMA célula do grid (`col-start-1 row-start-1`),
  inativos com `inert` + `pointer-events: none`: a altura fica estável, e o antigo
  sai enquanto o novo entra em vez de o React trocar o texto no meio da animação.
  *(02/09)*
- **Parallax dentro de seção pinada:** nunca criar um ScrollTrigger irmão (mesmo trigger do
  pin, sem pin) — eles NÃO progridem. Dirija as camadas pelo `onUpdate` do tween principal
  com `quickSetter`, proporcional ao x real do trilho. *(camadas ficaram paradas por
  semanas sem ninguém notar)*
- **Scroll horizontal pinado:** `data-reveal` lá dentro precisa ser assumido pelo efeito
  local com `containerAnimation`; o gatilho vertical dispararia tudo de uma vez.
- **StrictMode:** o cleanup precisa remover a flag de "já vinculei" (`data-gsap-bound`),
  senão o remount de dev deixa tudo preso em `opacity: 0`.
- **Rota que remonta:** `Routes` com `key={location.pathname}` remonta a página inteira a
  cada rota. Sem isso o estado de "já entrou" fica velho e a animação roda por cima de
  texto já visível.
- **Chave de animação derivada do estado dos dados:** `useAnimacao(escopo, dados ? id :
  'carregando')` reexecuta o motor **duas vezes por navegação** (`id` → `carregando` →
  `novoId`), e como o cleanup faz `clearProps` antes do `fromTo` seguinte, o conteúdo
  aparece pintado, apaga e reanima. É esse o flicker que ele enxerga — e ele nunca aparece
  no código da animação, só na chave. Entrada de tela é evento de **montagem**, não de
  dados. *(17/08, calendário que piscava a cada troca de mês)*
- **Seletor `:not(.is-in)`: os dois lados mordem.** Com o `:not`, a página some se a classe
  nunca chega. SEM o `:not`, some também — o engine faz `clearProps` ao terminar, devolve
  opacity/transform ao CSS e o estado inicial volta a valer (33 elementos bindados, 26
  invisíveis). Se for esconder por CSS, o `:not(.is-in)` é obrigatório; o mais seguro é o
  estado inicial vir do JS. Diagnóstico: contar no console `[data-reveal]` com
  `data-gsap-bound` vs `.is-in`.
- **`className` dinâmico + atributo de reveal:** se o elemento tem className calculado,
  confira que o atributo de animação sobreviveu ao merge — já quebrou em silêncio.
- **ScrollTrigger criado durante o esqueleto nasce com posição errada.** Página que monta o
  conteúdo depois de uma busca no banco (blog, dashboard, lista remota) cria os gatilhos
  com o skeleton na tela; quando os dados chegam, o layout muda metros e o `start` continua
  no lugar velho — os blocos abaixo da dobra **nunca disparam e ficam presos em
  `opacity: 0`**, deixando vão branco antes do rodapé. O refresh único ao montar a rota
  acontece cedo demais. Cura: expor um `refrescarReveal()` (= `ScrollTrigger.refresh()`) e
  chamá-lo no efeito que observa "carregando → pronto", com ~60ms de folga para o paint.
  *(25/08 — o sintoma engana: parece seção sumida, não animação presa)*
- **Wrapper de animação por item quebra `:last-child` e altura de grid.** Quando cada item
  entra embrulhado num `<Reveal>`, o filho do grid passa a ser o wrapper: `.item:last-child
  { padding-bottom: 0 }` casa com **todos** os itens, e cards da mesma linha param de
  terminar na mesma altura porque o wrapper não estica. Conserto: mirar o wrapper
  (`.trilha > .reveal:last-child .etapa`) e dar `height: 100%` ao wrapper **e** ao card.
  Não dá erro, não aparece no console: só o respiro some. *(19/08)*
- **Count-up: objeto derivado nas deps do efeito trava o número perto de zero.** Um
  `valor.match(...)` calculado no corpo do componente e passado como dependência é array
  novo a cada render → o efeito faz cleanup e reinicia a cada frame que ele mesmo provoca
  com `setState`. O número fica piscando em "US$ 0 mi" para sempre. Regra geral: **deps só
  com primitivos**; parse, match e objetos nascem DENTRO do efeito. *(19/08)*
- **Arte consumida como GEOMETRIA quebra muda ao trocar o arquivo.** Quando um SVG vira
  malha 3D (SVGLoader + Extrude), sprite recortado por posição ou crop por coordenada, o
  código fica acoplado ao desenho — trocar a arte não gera erro no console nem falha o
  build: renderiza errado e pronto. Dois sintomas clássicos: **corte por um eixo só** (o
  pedaço que você queria excluir começa antes do limite e escapa pelo outro lado) e
  **escala em fator fixo** (`scale(0.11)`), que só valia para as proporções do arquivo
  velho. Conserto: cortar pelos DOIS eixos, escolher material pelo `fill` do path em vez de
  por posição, e normalizar pela bounding box medida (`alturaAlvo / caixa.y`). Ao trocar
  qualquer asset assim, abra a tela — build limpo não é prova. *(17/08)*
- **Screenshot de validação com Lenis:** `window.scrollTo(0, 0)` não te leva ao topo na
  hora — o Lenis interpola, e capturar logo depois fotografa a página no meio do retorno.
  Role até o fim para disparar os reveals, volte ao topo e **espere ~1,5s** antes do print
  da dobra. *(10/08, custou uma rodada inteira de capturas)*

---

- **Sequência de quadros TRANSPARENTES num canvas: `clearRect` antes de cada `drawImage`.** Sem limpar, cada
  quadro soma ao anterior e o objeto que se move vira um rastro empilhado em faixas. E se o 1º quadro vai
  como `background` do canvas (para aparecer antes do JS), ele sai na primeira pintura, senão fica vazando
  por trás das áreas transparentes. Teste: contar pixels do objeto no canvas, rolar e voltar ao topo; a
  contagem tem de ser idêntica à inicial. *(15/09, mão do cliente de IA: "a mão tá meio transparente")*
- **Filme sobre textura: a textura vai ATRÁS do assunto, nunca por cima.** Camada de papel acima de tudo
  desenha vinco em cima da pele e lê como mão transparente. Quadro com fundo recortado + textura abaixo.
- **Traço com `pathLength="1"` se anima pelo ATRIBUTO, não pelo style.** `gsap.to(path, { strokeDashoffset: 0 })`
  escreve o número sem unidade no style e o traço não interpola: a linha fica inteira enquanto o pulso ainda
  corre por ela, e quem olha diz "as linhas não estão animadas, só aparecendo". O certo é
  `attr: { 'stroke-dasharray': 1, 'stroke-dashoffset': 1 → 0 }`. Teste: amostrar o atributo a cada 30 ms e
  contar valores entre 0,02 e 0,98 (antes 0, depois 17 por linha). *(15/09, rede do N do cliente de IA)*
- **Animação que tem de ser VISTA não fica presa à rolagem num trecho curto.** Oito linhas scrubadas em ~40%
  de um trilho davam cada traço em poucos pixels de roda: aparecem, não desenham. A cena presa à rolagem só
  DISPARA; a coreografia toca por tempo (timeline pausada → `play()` quando o objeto trava, `reverse()` com
  `timeScale` maior se a pessoa volta). *(15/09)*

- **Traçado por `stroke-dashoffset` DESTRÓI a linha tracejada.** Para desenhar um traço, o
  motor seta `strokeDasharray = comprimento total` — e isso apaga o padrão `5 6` que fazia
  a linha ser pontilhada. Num diagrama que usa sólido vs. tracejado para separar duas
  categorias, as duas viram sólidas e a leitura inteira se perde, **sem erro no console**.
  Linha tracejada aparece por **opacidade**, nunca por traçado. *(30/08, o diagrama de nós
  do cliente de consultoria: sólido = fluxo, tracejado = capacidade — foi ao ar tudo sólido na primeira
  captura)*

- **`WEBGL_lose_context` na limpeza do efeito mata o remount do StrictMode.** Um canvas só
  tem UM contexto: se o cleanup perde o WebGL, a segunda rodada do `useEffect` recebe o mesmo
  contexto morto, `createProgram` falha, o reserva 2D também falha (`getContext('2d')` devolve
  null num canvas que já é WebGL) e o efeito inteiro retorna antes de criar o ScrollTrigger.
  Sintoma: tela branca ou congelada, timecode parado, nada no console. Na limpeza, delete
  texturas/buffers/programa e deixe o contexto vivo. *(08/09, o projetor da intro do cliente de IA)*
- **SplitText só em `chars` quebra a PALAVRA no meio.** Cada letra vira `inline-block` e o
  navegador quebra linha entre elas ("ap / licada"). Partir sempre `words,chars`, com a
  palavra em `white-space: nowrap`. *(08/09)*
- **IntersectionObserver não enxerga alvo com `clip-path` fechado.** O Chrome recorta a área
  do alvo pelo clip-path dele (e dos pais): cortina de entrada `inset(100% 0 0 0)` = área zero,
  a entrada nunca dispara e o laço pausado por visibilidade nunca acorda. Sintoma: canvas
  montado, nada na tela, console limpo. Observar o PAI sem recorte. *(15/09, estátuas líquidas)*
- **Hover com atraso: `overwrite: 'auto'` não mata o tween que ainda está no `delay`.** O de saída roda, o de
  entrada começa depois e vence: mouse atravessando rápido deixa o cartão preso no estado de hover. Em par
  entra/sai use `overwrite: true`. *(15/09, cartões das mãos)*
- **Canvas é elemento substituído: `inset` não estica.** Para um canvas maior que a caixa (folga do efeito),
  dê `width`/`height` explícitos além de `left`/`top`; só com `inset` ele fica do tamanho do buffer e vira
  miniatura no canto. *(15/09)*
- **Revelar por gesto: a peça boa aparece INTEIRA por padrão; o gesto é que a desmonta.** Estátua nascendo em pixel
  e virando foto sob o mouse foi invertida por ele: foto/vídeo inteiro, e o cursor transforma em pixel onde passa.
  Quem não mexe o mouse (celular, screen-share) nunca vê só a versão degradada. *(15/09)*
- **`Image.fromarray` + `ImageDraw.floodfill` não preenche nada, sem erro.** A imagem aponta para o buffer do numpy;
  sem `.copy()` o recorte por conexão a partir das bordas sai 0% transparente. E a tolerância do fundo tem de ser
  mínima (≈8 num fundo gerado liso): com 34 a sombra do rosto conecta no fundo e fura a figura. *(15/09)*

## Transição de página e slide

**Cortina/wipe global** funciona bem e foi aprovado. Detalhe: o listener tem que ser de
**captura**, não de bubble — o `<Link>` do router navega antes do bubble chegar. Links
definem o rótulo por atributo; âncoras `#` na mesma página ficam de fora.

**Auto-fit de slide: `transform: scale(>1)` BORRA o texto.** A camada é rasterizada no
tamanho de layout e ampliada; slides com sobra ficavam "com zoom" e o resto nítido — bug
difícil de descrever pelo cliente ("parece resolução errada"). Use CSS `zoom`:
re-rasteriza nítido e já participa do layout. *(19/08)*

**Salto programático × `scroll-snap: mandatory`:** `scrollTo`/`scrollIntoView` suave
atravessando várias seções para na primeira seção do caminho. E `behavior: "auto"` NÃO é
instantâneo — herda o `scroll-behavior: smooth` do CSS. Salto direto (tecla numérica,
menu) = `behavior: "instant"`; suave só entre vizinhos. *(19/08)*

**Risco vertical fantasma no print do Chrome = CARET DE TEXTO.** Um traço fino aparecia
intermitente depois de palavras (em especial spans com `background-clip: text`) no
print-to-pdf; parecia vazamento do gradiente, mas era o caret que o Chrome pinta no foco do
documento. Fix na causa: `* { caret-color: transparent }` em página sem inputs. *(20/08,
dois falsos diagnósticos antes de achar)*

**`clearProps: 'transform'` APAGA o translate que POSICIONA o elemento.** Quem é colocado
na tela por `transform: translate(-50%,-50%)` (nó de diagrama, pino sobre imagem, rótulo em
gráfico) não pode receber no MESMO elemento um tween com `clearProps` — ao terminar, o
elemento escorrega meia caixa e o layout embola. Dois elementos, sempre: **o de fora
posiciona, o de dentro anima**. Custou três tentativas porque o screenshot do estado final
parece só um layout mal feito, e a tentação é mexer em largura e espaçamento; quem achou
foi um script medindo as caixas renderizadas contra a posição esperada. Regra de método:
**layout errado com CSS aparentemente certo = medir as caixas antes de tocar no CSS.**
*(02/09, o canvas de execução do site do cliente de consultoria)* Vale também SEM `clearProps`: o
`-translate-x-1/2` do Tailwind v4 é a propriedade CSS `translate`, e qualquer tween de
transform do GSAP 3.11+ no mesmo nó a absorve e zera (estátua e fotos descentralizadas).
*(05/10, exemplo-proposta)*

**SplitText em `lines` num parágrafo com trecho destacado (`<span class="acento">`) quebra a
frase nos lugares errados.** Parágrafo corrido com destaque inline: corte só por `words`.
*(05/10, exemplo-proposta, lâmina 8)*

## Vídeo renderizado (câmera 3D de After, feita em HTML)

Quando a peça é um vídeo montado como página (overlay em GSAP capturado quadro a quadro),
valem as regras de câmera dele — todas de bronca, 03/09:

- **Zoom SEMPRE pelo centro do elemento.** A origem do scale é o centro medido da peça
  depois do layout, nunca o centro do quadro: peça fora do centro escalando pelo centro do
  quadro "vai pro lado, fica esquisito". Sem deslocamento lateral disfarçado de parallax —
  profundidade só muda o QUANTO cada camada cresce (`z^(1+prof)`).
- **Nenhum quadro com a câmera parada.** Se parar, vira slide. Push-in contínuo + deriva de
  repouso da peça (só escala, pelo próprio centro) + respiração senoidal.
- **Curva de velocidade, como texto de motion:** a cada chegada de peça a câmera dá um
  impulso rápido→lento (`expo.out`) e depois RELAXA (decaimento exponencial). Sem o
  relaxamento, oito chegadas no mesmo bloco somaram zoom 1,35 e a arte saiu do quadro.
- A filmagem (talking head) fica FORA da câmera, como camada 2D — medido no vídeo dele:
  zoom 1,000 em todos os planos; só a arte flutua.
- **Nem deriva nem giro na filmagem, nem "de respiro".** Pus a pessoa filha do nulo de respiro (±5 px, ±0,2°):
  "parece que ela tá tremendo a câmera". Pessoa parada; movimento dela só em soco de zoom (100→107→104 em
  0,1 s/0,5 s) nos 2-3 momentos fortes. O rig de dois nulos vale para a ARTE. *(bronca 29/09, vlog pessoal)*
- **"Edição básica" não é licença para fade+sobe.** Entrada só com opacidade/blur/subida de 40 px foi "paia,
  sem graça, sem peso". Peso = chega maior ou de fora, passa do ponto e assenta (`exp(-6t)·cos(9t)` no seletor
  de texto ou na posição/giro do grupo) + desfoque de movimento, e cada inserção vira OBJETO (calendário que
  cai, senha que voa e empilha), não frase. *(bronca 29/09)*
- **Lugar citado na fala = lugar de verdade (padrão "drone real").** Satélite Esri em z13/15/17/19 empilhado,
  escala `2^(Zc−z)` por um slider Zc (13,8→19,2 com pouso expo), camada some quando Zc > z+3,2; rua e prédio
  desenhados pela geometria do OSM num nulo GEO com a mesma escala; rótulos fora do GEO por `toComp`. Foto real
  do lugar em 2 planos (céu preenchido + recorte) + Deslocamento de mapa pela profundidade. Armadilhas: depth
  do Magnific vem 16 bits e INVERTIDO (claro = longe); costurar as vias do OSM dá zigue-zague (ordenar por x +
  mediana). *(29/09, usado na v2 do vlog pessoal; ainda sem retorno dele)*

**Motion com locução: a palavra entra quando é dita, e o objeto não sai do lugar.** Texto por PALAVRA no tempo da
fala (não a linha inteira). O bloco de título fica ancorado pela base: a linha nova nasce sempre no mesmo ponto e as
de cima sobem ~0,2 s antes; o objeto embaixo (pilha, diagrama, chamada) tem posição fixa — empurrá-lo a cada linha
virou "bum, bum, bum, dá uma travada". Elemento secundário acende parado, um por palavra, no mesmo instante dela
(pilha embaralhando = "divide a atenção"). E só entra em tela frase que a voz diz. *(retorno de 01/10, exemplo-ia-liga)*

**Armadilhas de filme em página (GSAP pausado + seek), pagas em 30/09–01/10 (exemplo-ia-liga, exemplo-manifesto-motion):**
- Posição NEGATIVA na timeline (`T.fromTo(..., -.3)`) empurra todos os outros tweens para frente: o filme inteiro
  atrasou 0,3 s da locução sem erro nenhum. Toda posição passa por `Math.max(0, t)`.
- A letra nasce pela borda de BAIXO da máscara de linha. Se a folga de baixo for a de vírgula/cedilha (0,27em), a
  palavra aparece por cima do objeto que está logo abaixo: em Anton caixa alta basta 0,06em, e o deslocamento de
  espera é 160% (em 125% o acento do Ê espiava pela fenda).
- Dentro de um "mundo" `position:absolute` sem largura, `right:` é medido contra largura ZERO e o elemento vai
  parar fora da tela; e `z-index` em filho de camada sem `isolation:isolate` vaza por cima das camadas vizinhas.
- Medir com `getBoundingClientRect` depois que o GSAP aplicou `scale:0`/`yPercent` devolve zero ou posição
  deslocada: medir com `offsetTop/offsetLeft/offsetWidth`, e com a cena em `display:block`.

**Padrão "mundo único" (aprovado em 01/10, "tá top"):** WebGL (objeto 3D) e DOM (tipo e interface, via
`CSS3DRenderer`) sob a MESMA câmera de perspectiva; a tela do aparelho é um elemento DOM colado no modelo e a câmera
mergulha nela para trocar de cena. Zoom tweenado em log (`k = e^z`), desfoque por média de subquadros com mais
amostras só nos trechos rápidos (12/48). Motor em `exemplo-ia-liga/js/motor.js`. Ele elogiou nominalmente o mergulho no
celular e a parede de aparelhos.

**Câmera de filme tem GRÁFICO DE VELOCIDADE (lei corrigida em 01/10; a versão "trilho contínuo" foi reprovada).**
Regras completas e ferramenta em `<oficina>/REGRAS-MOTION.md`; resumo:
- O gesto é a curva do After com influência forte, `G(.5, .9)` = cubic-bezier(.5, 0, .1, 1): pico a 32% do tempo,
  3,7× a média, 0,5–0,85 s, com o pico em cima da batida. Interpolação "suave" genérica entre chaves (PCHIP,
  smoothstep) deixa a velocidade quase constante e ele chamou de "lento, sem gráfico de velocidade, vai devagar".
- A câmera nunca para: a cauda do gesto e uma continuação NO MESMO SENTIDO (~30 px/s) seguem até o pico do gesto
  seguinte; os dois se intercalam como os dois nulos do rig. Salto + câmera imóvel foi "dura, travada".
- Continuidade de sentido em tudo (câmera, sombra, objeto, escala): "vai pro lado, para e depois vem pro meio" é
  defeito. Inverter só com gesto novo e forte.
- Corte entre ambientes: quem sai acelera e corta NO PICO (`u³`), quem entra começa no pico e freia
  (`1 − (1 − u)⁴`), mesmo sentido e mesma velocidade (`n × deslocamento ÷ duração` igual dos dois lados). Sem isso,
  só vale emenda em que os dois lados do corte são a mesma imagem. Troca seca = "pisca, não tem transição nenhuma".
- Um ambiente só: o próximo plano mora ao lado, embaixo ou dentro do atual, e a cor de chegada já existe no mundo
  de quem sai. Entre duas poses o caminho é reta (trocar de âncora = "zoom torto").
- Medir antes de renderizar: `<oficina>/bin/grafico-velocidade.mjs` (parada, plano sem gráfico, corte
  descasado, vai e volta) e olhar `capturas/velocidade.png`. Motor de referência: `camera()` em
  `exemplo-manifesto-motion/js/filme.js`. *(01/10, três rodadas do manifesto do cliente de IA)*

**Motion blur em render frame-a-frame se MEDE, não se anima.** `stdDeviation` do
`feGaussianBlur` sai da diferença de posição (e de escala) da peça entre `t − 1/fps` e
`t`; animar o blur por tween + `onUpdate` parece funcionar e trava o filtro no último
valor alto em seek — tudo ilegível, sem erro. Um filtro por elemento, memoizado (a saída
criando outro filtro apaga o da entrada), box em 250% para o rastro não ser cortado.
*(03/09, editor-video)*


**Traço escondido por dasharray morre na primeira remedição.** Linha SVG "a desenhar" é
`stroke-dasharray = stroke-dashoffset = comprimento`. Se a curva é reescrita depois
(ResizeObserver, fonte que chega, barra de rolagem, título que quebra) e fica mais longa,
o pedaço além do comprimento antigo aparece desenhado antes de qualquer animação: as
"meias linhas". Toda remedição tem de reescrever o dash guardando a fração já desenhada,
e o teste é contar pixel de linha visível ANTES do gatilho (tem de ser 0). *(04/09, mapa
em nós do site do cliente de consultoria: "as linhas já estão aparecendo antes da animação")*

**Nó translúcido deixa a linha de trás parecer da frente.** Curva que termina na borda de
um box com fundo em véu (alpha) aparece através dele, e no overshoot de escala (1,04) o box
cresce por cima da ponta. Nó de grafo tem fundo OPACO com o véu por cima, e o nó que recebe
linhas entra ANTES delas (a linha chega num nó que já existe). *(04/09, "as linhas tão na
frente do box")*


**A CÂMERA DO SITE (padrão aprovado, 08/09).** Quando um filme 16:9 vira fundo de uma
seção, `cover` no viewport corta cabeça e pés e ele reclama. O padrão que ficou: o quadro
INTEIRO cabe entre a barra e a trilha (84 px em cima, 60 embaixo), deslocado para o lado
que não tem texto; por cima, push-in contínuo de ~8% e qualquer zoom de correção giram em
torno do **centro do sujeito medido quadro a quadro** (centro de massa da luminância,
gravado num `.ts`), nunca do centro do quadro. No celular o mesmo centro medido faz o corte
seguir o sujeito. Bônus: com o centro medido, um trecho defeituoso do filme (no caso, o
quadril) se resolve com zoom ancorado na cabeça, sem tocar no arquivo.

**Texto POR TRÁS do sujeito, por matte de luminância** (aprovado na mesma rodada): o texto
é desenhado num canvas próprio e somado no shader só onde o quadro é ESCURO
(`smoothstep(0.26, 0.58, luminância)`). O mármore passa na frente das palavras, as fibras
deixam ver através. Resolve de vez o "texto claro sobre imagem clara é invisível" sem
`mix-blend-mode: difference`, que quebra a palavra em mosaico. A coluna do texto é mais
estreita que a do título, para só o FIM de cada linha mergulhar atrás do sujeito.

**Gesto de cursor: pequeno, seco e vivo.** Duas broncas seguidas em 08/09 ("essa bolona
gigantesca", depois "não tá líquido demais, tá demorando pra sair, e as bolinhas podem
estar animadas"). A régua que passou: raio ~3% da tela (não 14%), arrasto e difusão pela
metade, evaporação em ~1,4 s, os pontinhos do dither piscando (fase por célula, ~12 Hz)
enquanto a tinta existe, e o efeito **só sobre o sujeito** (multiplicado pela luz do
quadro), nunca no vazio. E nada de varredura automática na chegada: o gesto é dele.

**Vídeo com fundo preto sobre página escura: `mix-blend-mode: screen` não atravessa
clip-path nem transform.** O blend só mistura dentro do contexto de empilhamento mais
próximo; com a caixa recortada (`forma`) ou com paralaxe (transform), o preto do vídeo fica
opaco e mais escuro que o fundo da página (#000 contra #020604) e o retângulo aparece. Duas
providências: o wrapper do vídeo leva o MESMO fundo da página (screen com o próprio preto =
página) e qualquer textura de fundo (malha) vai por cima do vídeo, senão a grade interrompida
desenha a caixa. E o encode esmaga os pretos (`curves 0–7% → 0`): H.264 deixa cinza 3–5 que,
em screen, clareia. Conferir por pixel dentro e fora da caixa. *(04/09, herói em vídeo do
site do cliente de consultoria)*

**Logo em vídeo gerado é sempre errada: logo vai por código.** Modelo de vídeo/imagem mistura
a flor da OpenAI com a estrela do Gemini e escreve "OpenAl". Quando a peça precisa de marcas
de terceiros em movimento, o vídeo faz o cenário e as marcas entram como SVG oficial animado
por cima (órbita por ticker, camada 1/3 para passar atrás e na frente). *(04/09)*

## Filme gerado para o scroll (vídeo de IA dirigido pela rolagem)

Bronca de 06/09 (cliente de IA): cinco clipes de 5 s emendados por primeiro/último quadro
"tem vários cortes, tudo travado, transição esquisita". As leis que ficaram:

- **Um take só.** Filme que vai ser scrubado pelo scroll é UMA geração (Seedance 2.5
  aceita 4 a 30 s): os keyframes aprovados entram como `start_image`, `end_image` e
  `image_references`, e o prompt conta a história em atos de igual duração. Emendar
  clipes por quadro comum nunca fluiu, mesmo com o quadro idêntico.
- **O que entra na cena nasce de algo que já está nela.** Logo/objeto "chegando do nada"
  vira apresentação de patrocinador. Os emblemas das IAs nasceram de cabos crescendo das
  costas da estátua; a cor entrou pelos cabos. *(dele: "os logos têm que sair de trás dele,
  não do nada")*
- **Fundo preto puro lê como vazio em vídeo gerado.** Dar chão: piso de pedra preta polida
  com reflexo fraco, névoa volumétrica baixa e pó no feixe. Continua escuro, ganha
  profundidade sem virar glow-fest. *(dele: "só um fundo preto, está faltando efeito")*
- **Pedir a câmera no prompt como se fosse set:** 24 fps, obturador de 180°, motion blur
  físico no que anda rápido, push-in contínuo com arco leve, "nunca muda de escala de
  repente". Sem isso o modelo entrega câmera parada ou salto de escala no meio.
- **Terminar no clímax, não na vitrine.** Cortar o final "de pé apresentando as IAs";
  acabar na conexão, olhando para a câmera.
- **Teste barato antes do caro.** 8 s em 720p (52 créditos) validou o prompt inteiro antes
  do 15 s em 1080p (135). O teste achou o defeito que teria custado o final.

**Vídeo comandado pela rolagem engasga e pisca quando a rolagem mexe no `currentTime`** (cada busca espera o quadro-chave;
o Safari ainda pula). Se a câmera do take é parada e só a luz muda, trocar por ~20 quadros WebP desenhados num canvas
com fusão entre vizinhos (`globalAlpha` = fração): igual ao filme, sem busca, metade do peso (dia e noite do cliente de eventos:
10 MB de vídeo → 5,4 MB / 2,4 MB no celular). Medir antes se a câmera anda (correlação de fase entre o 1º e o último quadro). *(09/10)*

**Com relógio na tela, a luz de cada quadro obedece à hora escrita.** O Kling guardou manchas de sol na parede até o
penúltimo quadro, e às 20h e 21h ele viu "raios de luz de dia, quando já era para estar de noite". Antes de entregar, montar a folha
dos quadros de cada hora e ler contra o relógio. Com a câmera parada, o conserto é adiantar a noite: misturar cada quadro com o
último (75% no que abre as 20h, 100% das 21h em diante), sem gerar de novo. *(bronca 13/10, cliente de eventos)*

**Efeito composto por máscara guarda a base sem efeito ao lado.** As luzinhas geradas entraram na noite por máscara, e os quadros
sem luz ficaram guardados. Assim "tira da base da árvore" e "tira da árvore da direita" viraram só devolver a base numa região com
borda suave: exato, sem crédito, e o resto ficou igual byte a byte. Cada estado anterior fica numa pasta, para poder voltar.
*(elogio 13/10: "tá perfeito, fez bem")*

## Filme dirigido por scroll: UM take, transição dentro do vídeo

Bronca dele de 08/09, e é a lei que manda em tudo que envolve vídeo gerado no site:

> "a ideia era continuar tudo no mesmo, no mesmo frame, direto do cara, não várias seções
> diferentes, e as transições serem no próprio vídeo, não você fazendo as transições"

- **Um take só, que CRESCE.** Nada de gerar N filmes e emendá-los. O filme aprovado é
  estendido (`video_extension` do Seedance 2.5, `extension_mode: forward`, 78 créditos por
  12 s em 720p), e o `job_id` da extensão anterior entra como `video_references` da
  seguinte: encadeia sem baixar nem subir arquivo. A continuidade é real, não costurada.
- **A transição é do MODELO, não minha.** Zoom + dissolve programados entre dois clipes é
  exatamente o que ele chama de "você fazendo as transições". No prompt da extensão se
  escreve a passagem ("a câmera entra na lente do visor, atravessa o vidro e sai no salão")
  e o modelo entrega o movimento inteiro sem corte. Funcionou de primeira.
- **Uma seção, um filme.** Fatiar a história em várias seções de scroll intercaladas com as
  seções normais do site quebra a leitura: é um filme só, do começo ao fim, e a página
  continua depois dele.
- **Take longo em `omni_reference` com "atos" no prompt emenda os atos com FUSÃO fantasma**
  (duas imagens sobrepostas por ~0,5 s). Extensão não faz isso. Se um take assim for
  inevitável, medir a diferença entre quadros (`fps=8`, diferença média) para achar as
  fusões e cortar fora delas.

*(08/09, a história do cliente de IA: quatro filmes e quatro seções foram jogados fora)*

**No site:** extrair TODOS os quadros (24 fps, não 12) em WebP q78/80 de 1920 px, seção de
~480 svh com bloco `sticky`, canvas + ScrollTrigger `scrub: 0.35`, um `drawImage` por quadro
trocado; os 12 primeiros quadros carregam antes de tudo, o resto em fila de 6, e o quadro
pedido pelo scroll fura a fila; pôster embaixo para o primeiro instante e para movimento
reduzido; três camadas de texto por janelas de progresso (`janela(p, a, b, c, d)`). Padrão
em `exemplo-historia/site/src/components/Intro.tsx`. Zoom de pós quadro a quadro em Python
(PIL) quando um trecho precisa sair do quadro; o filtro `crop` do ffmpeg não aceita
largura/altura variáveis no tempo. *(06/09 e 07/09)*

**Fallback de efeito pesado não pode depender de estimativa viva do navegador.**
`navigator.connection.effectiveType` é chute do Chrome pela latência dos últimos segundos:
wifi carregado ou VPN devolvem "3g" numa máquina boa, e o hero trocava de versão entre uma
recarga e outra ("do nada mudou a imagem"). Condições aceitáveis: `prefers-reduced-motion`,
largura, `hardwareConcurrency`, `saveData` — todas escolhas explícitas ou fixas. Duas
obrigações junto: o fallback mostra a MESMA imagem aprovada (o primeiro quadro do efeito,
no mesmo enquadramento), nunca material de fase antiga; e o motivo do fallback vai ao
console (`[hero] sem a puxada: …`), senão fallback disparado por engano é indistinguível
de regressão. *(08/09, bronca do portfólio do autor: o hero roxo "voltou sozinho")*

## Nada segue o mouse. Parallax é da rolagem.

Ele reprovou o parallax por cursor na página inteira: *"esse efeito de acompanhar o mouse eu
não quero"*. O motivo é concreto — a figura estava apoiada na base da seção e o deslocamento
por cursor a levantava, e aí **o pé dela cortava**. O que ele quer no lugar: *"só um efeito
meio de parallax quando dá o scroll"*.

Regra: camada só se move por `ScrollTrigger`, nunca por `pointermove`. E **a figura apoiada
no chão fica fora do parallax** — quem anda é o que está atrás (anel, grade) e o que está na
frente (cartão, selo), em amplitude curta (~30 px em ~780 px de rolagem, fator 0,04) e
`ease: 'none'`, porque a velocidade do movimento é a da mão de quem rola. *(16/09)*

## Pino de take: a seção trava, a rolagem vira tempo, e devolve o scroll

Pedido dele para o herói: *"trava o hero na animação do cara atendendo o telefone, só depois
o scroll funciona"*. O padrão que ficou: `ScrollTrigger` com `pin: true`, `start: 'top top'`,
`end: '+=N'`, e o `progress` comandando o `currentTime` do take. Quando o take acaba, o pino
solta e a página anda de onde parou.

Dois limites medidos:
- **Só pinar onde a seção CABE no visor.** Em 390 (seção de 1057 px contra 844 de tela) o
  pino prendia com o h1 já fora do quadro e segurava assim por 700 px de rolagem. Fora essas
  larguras, o take volta a ser varrido na travessia normal.
- **Curso máximo de uma tela e um quarto.** No celular, 900 px de trava é meio swipe a mais
  do que a pessoa espera.

E nem todo take quer scroll: o que tem gesto com clímax (colocar o óculos, a tela acender)
ele mandou **tocar sozinho ao aparecer** e congelar no último quadro. *(16/09)*

## Tambor 3D: um motor, dois pontos de vista (padrão)

Carrossel em anel de CSS 3D, sem biblioteca. Cada cartão em `rotateY(i·360/N)` e
`translateZ(±r)`, com o raio saído de `N × (largura + vão) = 2πr`, então o anel fecha sem
buraco. **De fora** (`+r`, rotor em `translateZ(-r)`): a frente fica em escala 1 e as pontas
fogem, como a Capitol Records. **De dentro** (`-r`, rotor em `translateZ(+r)`, perspectiva
≈1,3 r): as pontas crescem e curvam, como o arco de galeria. `rotateY` positivo leva o cartão
para a ESQUERDA. Para destacar exatamente um cartão por fileira, a janela é meio passo.
Quem gira: ScrollTrigger (sem loop próprio), mais arraste com inércia que encaixa na coluna.
Implementação: `escola-lp/parts/js/02-prova.js` (de fora) e `08-projetos.js` (de dentro).
*(22/09; aguarda o veredito dele)*

## Coleção arrastável abre com DOIS cliques (22/09/2026)
Em carrossel/tambor que se arrasta, um clique abrir o item rouba o gesto: *"o certo é só abrir
as imagens ao clicar duas vezes, senão não dá pra arrastar"*. Um clique pega e arrasta; dois
cliques (< 380 ms, mesmo item, sem ter andado mais de 6 px) abrem. A dica na tela diz isso.
E transição de estado por ângulo (cor → cinza, frente → costas) é UMA curva contínua em
degraus de ~5°: 9 degraus e um filtro que troca de uma vez ao passar para trás "piscam tudo".

## Transição por `filter` pisca; transição por opacidade de cópias não (22/09/2026)
Trocar `filter` (grayscale/brightness/blur) numa imagem a cada degrau re-rasteriza a foto,
e mesmo em 36 degraus ele viu "piscando, piscando, ficando mais escuro". A forma certa é
empilhar CÓPIAS da imagem com filtro FIXO (cor, cinza, cinza desfocada) e um véu escuro, e
animar só a opacidade de cada camada por uma curva contínua: o compositor cruza as camadas
sem redesenhar nada. Medido: maior salto de opacidade em 50 ms caiu para 0,03, zero trocas
de filter. Profundidade de campo de câmera = a cópia desfocada aparecendo pelos lados.

## Texto dentro de cena 3D: desfaz a câmera antes de mover
Título filho da cena que gira herda o giro: balança para o lado e muda de escala com a
inclinação ("o texto anda pro lado e dá zoom"). O filho recebe
`rotateZ(-rolo) rotateX(-incl) translateY(ty·esc) rotateZ(rolo) scale(esc)`: cancela a
câmera, anda só na vertical em px de tela, volta a inclinar junto (acompanha a diagonal)
e compensa a perspectiva da profundidade em que mora. Medido: centro X variou 7 px e a
largura 1% ao longo de toda a passagem. Implementação: `escola-lp/parts/js/02-prova.js`.

## Vidro fosco em faixa fixa sobre cena que se move custa ~20% (medido 22/09/2026)
Duas faixas de 16% com `backdrop-filter: blur(7px)` sobre o tambor 3D: 49 → 39 fps em
headless. Só entra quando ele pede o efeito de nome (aqui: "o desfoque é nas bordas do
círculo"), com largura e altura mínimas e raio ≤ 9 px. Escurecer por camada: em vez de um
véu por cartão (uma camada a mais no compositor), a cópia cinza some sobre o fundo preto do
próprio cartão. E o canvas de atmosfera da página inteira roda a 20 fps em 40% da resolução,
com ~700 traços por quadro em vez de 2.300: acima disso ele derruba o resto da página.

## Gatilho de rolagem com posição velha: conteúdo que monta depois do load (22/09/2026)
Um tambor que só nasce quando o JSON chega (ou fotos, ou uma trilha que cresce) empurra tudo
abaixo, e todo `ScrollTrigger` criado antes fica apontando para onde a seção ESTAVA. Sintoma
enganoso: "a animação travou no fim" (progress preso em 1) ou "o texto não sai". Regra:
`ResizeObserver` no `body` chamando `ScrollTrigger.refresh()` (debounce ~180 ms) a cada
mudança de altura do documento, mais um `refresh()` explícito depois de montar coisa grande.

## Três armadilhas que SÓ aparecem no Chrome com GPU (22/09/2026, escola de programação)
O headless sem GPU renderizava tudo; o Chrome dele, não. Ele: "sumiu o fundo do carrossel",
"começa preto e o fundo some para outro". Medido abrindo o Chrome real (`channel:'chrome'`,
headed) pelo Playwright, que é o que vale como prova:
1. **`filter` num contêiner de cena 3D** (perspective + filhos preserve-3d) não renderiza
   nada no caminho de GPU. Desfoque de profundidade vai em cada peça (img com blur, ampliada
   e com máscara radial macia para fechar o vão), nunca no contêiner.
2. **`mask-image` no PAI de um elemento com `mix-blend-mode`** isola o blend: o preto da foto
   volta. Máscara e blend moram no mesmo elemento.
3. **`opacity < 1` num ancestral** (a entrada com autoAlpha do bloco) também isola o blend
   durante o tween: a foto entra com fundo preto e o preto "some" no fim. Bloco com foto
   blendada anima só posição, nunca opacidade.
E a extensão do Chrome não segura aba em 127.0.0.1 sem permissão do site: para medir no
navegador dele, Playwright com o canal `chrome` e janela visível.

## `mix-blend-mode` em `<video>` não funciona no Chrome com GPU (22/09/2026)
O vídeo decodificado por hardware vai para uma camada que o compositor não blenda: o preto
fica. Solução que serviu: canvas 2D preenchido com a cor do fundo e o vídeo desenhado com
`globalCompositeOperation='screen'` a cada quadro que o scrub busca (`seeked`); o vídeo fica
com opacidade 0 por baixo. **O Playwright headless passa nesse teste** (renderiza por software) e não prova
nada: usar o canvas direto (`difference` no comparador de `editor-video`, 05/10/2026). E cuidado com regra de piso tipográfico por classe genérica
(`.ln`): ela pega o título que usa a mesma classe nas linhas.

## Imagem sem width/height = salto de rolagem (23/09/2026)
Ele filmou a página "teleportando" ao subir. Causa medida: 45 `<img>` sem dimensão declarada;
quando as de uma dobra carregavam, a seção crescia 137px **durante** a rolagem e empurrava
tudo. Declarar width/height (para SVG, ler o `viewBox`) zerou as mudanças de altura fora do
carregamento. Como medir: um `setInterval` registrando `scrollHeight` junto com `scrollY` —
qualquer mudança com `scrollY > 0` é um salto esperando para acontecer.
**E o atributo `height` vence o `aspect-ratio`.** Com `width`/`height` no `<img>` e só
`width: 100%` no CSS, a altura do atributo (1333) vira altura de layout e o `aspect-ratio: 3/2`
da classe é ignorado: foto de 3:2 saiu com o dobro da altura em seis seções. Reset global
`img, video { height: auto }` junto com a regra acima, sempre. *(03/10, cliente de eventos)*

**SplitText parte a linha com a fonte que estiver na tela.** Título partido antes da web
font (Google Fonts) carregar mede com a fonte de reserva e, quando a real chega, as linhas
quebram torto ("com / a / casa."). O motor espera `document.fonts.ready` antes de qualquer
`SplitText.create`, e o que vai entrar nasce com `visibility: hidden` por classe no `<html>`
até o motor montar, senão pisca o texto pronto. *(03/10, cliente de eventos)*
**`fonts.ready` sozinho não basta no Safari:** o status vem `loaded` antes de a família ser pedida (fonte
só é pedida quando um texto a usa), e o título parte com a reserva. Pedir cada família com
`document.fonts.load('400 1em "Família"')` e esperar, com teto de 2,5 s. *(09/10, LP do cliente de eventos, WebKit iPhone)*

## Máscara de linha do SplitText corta acento de caixa alta (24/09, CORRIGIDA 06/10)
`mask: 'lines'` põe `overflow: clip` num wrapper da altura da linha e o acento de "FÉ" some. A folga por
padding + margem negativa (lei antiga) é ERRADA: margens verticais negativas de linhas vizinhas colapsam,
o título nasce mais alto e "dá uma enxutadinha" ao terminar (bronca do clube de IA). Folga sem ocupar espaço:
`.ln-mask { overflow: visible !important; clip-path: inset(-.3em -.3em -.14em -.3em) }` (classe =
`linesClass + '-mask'`) e `split.revert()` no fim da entrada. Medir a altura do título durante e depois: igual.
Vale também para os lados: a perna de fonte script (o "p" da Petit Formal Script) é cortada na borda esquerda. *(09/10)*

## Reincidência (25/09/2026, marca de moda): as duas leis de cima furadas no mesmo site
1. O herói tinha as pessoas recortadas com `yPercent: -6` na rolagem: "a perna sobe, elas desencostam da
   parte de baixo e fica tudo esquisito". Figura apoiada no chão NUNCA recebe parallax, nem de 6%.
2. O filme da camiseta no vento estava preso à rolagem: "achei legal a ideia, mas não gostei de estar com
   o scroll". Take com gesto (vento, pessoa andando) toca sozinho ao entrar na tela; scrub só para objeto
   que gira/explode sem narrativa. Herói com gente andando: vídeo em autoplay, a pessoa entra e sai do quadro.
3. Letras do nome animadas por scrub (xPercent) ficaram "paradas pela metade" para ele: animação de
   rolagem que deixa o título a meio caminho em repouso parece bug. Scrub de título só com estado final legível.

## Entrada de tela em app com dados: animar quando o bloco NASCE, não quando a rota muda

Em app que busca dados, a troca de rota mostra primeiro o "Carregando"; o `gsap.fromTo('[data-entra]')`
disparado no `useLayoutEffect([tela])` acha lista vazia ("GSAP target not found" no console) e o
conteúdo real chega seco, sem entrada nenhuma. Solução: `MutationObserver` no `<main>` que anima
cada `[data-entra]:not([data-entrou])` ao aparecer e marca `data-entrou` (roda antes da pintura,
sem flash). Pronto para clonar: `crm-seguros/src/lib/motion.ts`. *(27/09, CRM de corretora de seguros)*

## Tela nunca treme (28/09/2026, campanha da escola de programação)
Tranco de câmera na tela inteira a cada quadro batendo foi reprovado na hora: "a tela tá tremendo toda, tira
isso". O impacto mora no elemento que chega (escala, blur de movimento, flash nele); a cena fica parada ou faz
só push-in lento pelo centro. Vale também: logo de intro que só some sem saída foi cobrado. A saída é o inverso
da entrada, peça por peça (wipe volta, linha cai, neon apaga piscando).

## Marca no fim de filme curto fica 2–2,5 s na tela, viva (01/10/2026, exemplo-motion-2)
A cópia fiel deixou a marca 0,5 s antes do fim: "acaba muito rápido ali no troço do cliente de IA". Fecho = marca ≥ 2 s, com a
câmera ainda empurrando (freando até uma deriva lenta, nunca parada) e um evento na batida (onda com brilho saindo da
pílula, anel abrindo). Copiar a referência não inclui copiar um fecho curto demais.

## Elemento que voa até um alvo: dentro do container, nascendo no tamanho máximo (28/09/2026)
1. Estrela que sobe do campo até o HUD errava no iPhone: com o teclado aberto a viewport visual desliza e
   `position: fixed` + `getBoundingClientRect` do início do voo mira o lugar velho. Voar DENTRO do container
   comum (absolute, coordenada relativa a ele, alvo medido a cada quadro) resolve qualquer rolagem ou teclado.
2. Objeto que "pula" (scale 0.2 → 1.9 → 1) fica borrado no pico: nasce com o tamanho do pico e só encolhe.
   Nada com `scale > 1` em raster ou SVG com filtro.
3. `mask-image` corta tudo que sai da caixa: display com entrelinha 0,9 perde Ê/Á. Caixa mascarada leva
   `padding-top: .35em` (mesma família da lei do SplitText acima).
4. `clearProps: 'all'` depois de Flip apaga custom property inline (`--pos`) e o quadro "troca de imagem"
   ao pousar. Enquadramento mora no CSS por seletor; limpe só a lista animada.
5. **Pouso sem pulo nem piscada** (bronca de 22/10, chat da pesquisa do projeto de TCC: "vai até o lugar mas não fica no
   lugar, às vezes pisca"). Medido quadro a quadro: o alvo andava 26 px durante o voo (um "mudar resposta" ACIMA
   era removido) e a rolagem da próxima fala começava no meio do crossfade (duas bolhas a 50% em lugares
   diferentes). Regra: o que voa é cópia do PRÓPRIO destino, alvo lido a cada quadro, e a troca é no mesmo quadro
   (sem fade); nada acima do alvo muda de altura no voo (esconder com `visibility`, nunca remover); o próximo
   movimento espera o pouso + ~250 ms; conteúdo que muda a altura da barra de baixo leva a rolagem junto
   (ResizeObserver), e uma rolagem por vez (tween próprio, não `behavior: smooth`, que briga com a barra).

## Padrão: capa de intro que vira o herói (GSAP Flip) (28/09/2026, aprovado)
A intro monta uma capa com os mesmos elementos do herói (quadros GTA batendo um a um, logo por cima) e no
fim o `Flip.getState` → reparent → `Flip.from({ absolute: true })` leva cada quadro para o lugar dele no card.
Durante o voo a colagem sobe acima da intro (z-index) e o card vira `overflow: visible`; sem isso os quadros
somem meio segundo. Pronto para clonar: `campanha-programacao/src/main.js` (`rodarIntro`).

## Luz desenhada em elemento: nunca começa num corte (28/09/2026, campanha da escola de programação)
"O farol dos carros tá esquisito no começo". Duas causas, as duas vão se repetir:
1. Imagem GERADA com luz embutida (farol, holofote) costuma ter o facho cortado na borda do canvas. Apague o facho na
   imagem (rampa de alfa depois do objeto) e refaça a luz em camadas próprias.
2. `radial-gradient(ellipse … at 36% 50%)` com raio maior que a distância até a borda é cortado pela caixa e vira aresta
   reta. A elipse inteira tem que caber na caixa (centro + raio ≤ 100%), e a luz nasce ATRÁS do objeto que a emite.

## Três armadilhas do site da corretora de seguros (28/09/2026, duas gravações "tudo bugado")
- **React e GSAP nunca escrevem a mesma propriedade.** Ripas com `style={{flexGrow, opacity, filter}}` no JSX E `gsap.to` nas mesmas: a cada render o React reaplicava o valor no meio do tween. Resultado: abre do nada, texto pela metade, duas abertas. Estado de interação simples (aberto/fechado) vai em atributo (`data-aberta`) + transição de CSS, que reverte de onde parou.
- **Título preso ao scroll (`scrub` até "top 58%") não termina perto do fim da página**: não sobra rolagem para chegar lá e as palavras ficam paradas no meio da máscara. Título de seção entra por tempo quando aparece.
- **Cálculo pesado no navegador trava a página inteira.** `geoContains` em 20 mil pontos no carregamento = tarefa longa de 3,6 s (nada anima nem responde: "o site não carrega"). Pré-calcular no build e gravar JSON. Medir `longtask` com PerformanceObserver antes de entregar qualquer canvas.

## Armadilha: CSS 3D com planos que se cruzam (28/09/2026)
`transform-style: preserve-3d` + planos que se interceptam + opacidade parcial = o Chromium corta pedaços do plano
em linha reta. Para cena de camadas planas (estilo After), projete cada camada sozinha (perspective no pai, sem
preserve-3d) e ordene por z-index calculado da profundidade na câmera. E `radial-gradient(circle at …)` sem raio
usa o canto mais distante: fixe o raio (`circle 440px at …`) senão os tons de borda somem.

---

## Colagem 2,5D (padrão aprovado, "perfeito" em 29/09)

**"Estilo colagem" em vídeo é imagem gerada recortada em camadas com profundidade, nunca textura.** Retícula/halftone
por cima de foto foi reprovada ("não tem nada a ver"). O certo: gerar a cena já com frente/meio/fundo separáveis →
máscara por elemento → fundos limpos em cascata → cada camada numa profundidade D (escala `D/(D-cz)`) → câmera com dois
nulos intercalados + foco que corre entre planos por `|1/D - 1/foco|` → cada elemento animado sozinho → VCR por cima
(aberração radial, linhas, tracking, grão). Motor e receita: `<pasta de trabalho do autor>/video-colagem/motor/` + `RECEITA-CENA.md`. *(29/09)*

**Armadilhas do recorte:** máscara do `images_retouch` do Magnific só aceita RGB com 0/255 (L é recusada); o modo
`replace` às vezes redesenha o objeto que devia sumir, aí `erase`; objeto do meio que apoia no chão ganha furos onde a
frente o cobria, então preencher cada coluna da borda de cima até o pé; a camada de quem se mexe = diferença entre o
fundo com e sem ele. Conferir remontando: diferença média < 1,5. Zoom de partida acima de ~2,5x pixela a imagem de 2k.

**Paralaxe: o recorte SAI do fundo e fica perto do vizinho.** *(bronca de 29/09, montagem v2 da campanha)*
1. Todo objeto recortado para camada é APAGADO do fundo por preenchimento generativo (Photoshop/retouch). Se o fundo
   ainda tem o objeto, a câmera anda e ele DUPLICA (duas crianças na cama, DVD fora da mesa).
2. Objeto encostado em outro (pessoa + ferramenta, DVD + mesa, carro + rua) fica na MESMA profundidade ou muito
   perto dela; D distante entre coisas que se tocam faz um "voar" sobre o outro (eletricista flutuando longe da lanterna).
3. Nada some ou aparece do nada (lanterna sumindo) e nada "anda" arrastando um recorte parado (carro, viatura e
   pedestre deslizando ficaram bizarros): movimento de objeto só se o gesto for crível no recorte; senão ele fica
   parado e só a câmera e a luz se mexem. Rádio acendendo = bom.
Auditoria antes de renderizar: `video-colagem/ferramentas/auditar.py` (fundo sob cada recorte não pode repetir o recorte).

## Duas armadilhas de corte em filme de motion (01/10/2026, cliente de IA "Só você")
- **Plano que nasce vazio.** Se a entrada do conteúdo (texto que sobe, cartão que estoura) começa no instante do
  corte, os dois primeiros quadros do plano são só fundo: a câmera chega no pico em cima de nada. A entrada começa
  0,12 a 0,14 s ANTES do corte (a camada mora em outro mundo, a câmera anterior não a vê).
- **Texto gigante com a câmera correndo.** Acima de uns 1.500 px de tela por segundo (quadro de 2160, obturador de
  180°) o desfoque come a leitura. A câmera chega perto do fim da frase no gesto e só acompanha o cursor no trecho
  final; quem digita depressa é o texto, não a câmera.

## Padrão: fio condutor por morph, com física em forma fechada (02/10/2026, cliente de IA "quem somos")
Ele pediu "um elemento que se transforme em alguma outra coisa" e "física que se parece com a real". O que montou o filme
inteiro: UM objeto atravessa todas as cenas virando o próximo (o ponto final de "IA." cai, amassa e vira a pílula; a
câmera entra nela e é a janela; a faísca acende os módulos; conversa → cartão → criativo → negócio → 300 → ponto → pílula).
A física é função do tempo, sem estado (mola amortecida, queda com quique, arremesso com assentamento, amassar no
impacto): o render pula de quadro em quadro e o resultado tem de ser o mesmo. Molde: `exemplo-reels-quem-somos/filme/js/fisica.js`.

## Armadilha: a porta do servidor já era de outro projeto (02/10/2026)
`lsof -i :PORTA || node servidor.mjs` não sobe nada se a porta estiver ocupada, e a captura sai do site de OUTRO projeto
sem erro nenhum (a primeira folha do filme veio com "intuitiva" e "Direto ao ponto"). Antes de espiar ou renderizar,
conferir o `<title>` da página servida, ou escolher uma porta livre de propósito.

## Medir elemento que o GSAP já transformou devolve a caixa transformada (04/10/2026, projeto de TCC)
O FORA nascia com `scale: .35, yPercent: 40` e a medida para abrir as linhas do grid era feita depois: `getBoundingClientRect`
devolveu a caixa encolhida e as linhas se abriram no lugar errado. Medir geometria-alvo com o transform zerado na hora
(`const t = el.style.transform; el.style.transform = 'none'; …medir…; el.style.transform = t`), ou medir antes do `gsap.set`.

## Texto preso numa peça que entra deslizando se lê de trás para frente (05/10/2026)
Porta de aço com a manchete pintada descendo de cima: a ÚLTIMA linha aparece primeiro e a frase se lê ao contrário.
A peça entra lisa e assenta; o texto se pinta depois, palavra por palavra na ordem de leitura (uma a cada 0,16 s,
começando ~0,1 s depois da batida da peça). Vale para placa que sobe, cartaz que cai, faixa que corre de lado.


## Vídeo de história no After (05/10/2026, "Como nasceu o Claude": v1 no canvas = "ruim, morto")
**Reincidência da Colagem 2,5D:** gerei as pessoas em outra imagem e colei; cor e grão não casaram ("dá pra ver que as cores
são diferentes"). Lei: a cena nasce COM as pessoas (edição da cena aprovada no Nano Banana Pro acrescentando gente, mesma
luz) → recorte por caixa → fundo limpo pelo `syntheticFill` do Photoshop (`02-como-nasceu-o-claude/ps/preencher.jsx`).
- Pessoa animada = malha deformada por pinos (MLS rígido, `motor/marionete.js`), exportada em sequência PNG
  (`marionete-render.mjs`) porque o After não cria pino por script. Peça recortada girando = "bico na camiseta".
- Texto = camada 3D no mundo (vidro, quadro, ar entre os planos), clara para o papel aparecer nela, entrando por seletor
  de intervalo; legenda chapada em tela reprovada. Troca de cena = travelling lateral com oclusor perto da lente.
**Armadilhas:** fonte instalada com o After aberto não carrega e o `textDocument.font` lido de volta devolve o nome
pedido (conferir no quadro renderizado) · Deep Glow padrão no fundo inteiro lava tudo: limiar ≥ 85 ou só nas luzes ·
After em português traduz nomes de propriedade de efeito: usar matchName (`CC Particle World-0004` …) · rascunho do
aerender desliga desfoque de profundidade: oclusor ampliado 20× pixela, pôr desfoque próprio nele.

**Brilho de entrada é da palavra, não da frase (06/10, Musk × OpenAI).** Glow com clarão numa camada de frase pisca a
frase inteira a cada palavra ("tem que piscar só na palavra que está entrando"). Uma camada por palavra, cada uma com
o seu Deep Glow e o clarão no seu tempo, e um nulo por frase levando o wiggle da posição.
**Texto em fundo claro (armadilha, 06/10):**
- Escurecer o quadro inteiro deixa o filme escuro. A aura de um Deep Glow largo (raio ≥ tam) clareia em volta da
  letra e anula o escurecimento.
- Conserto: ajuste com máscara retangular na caixa do texto (folga de 90 px, pluma de 180, exposição −2,1 e desfoque
  de 12), embaixo das palavras. Nessas frases, glow curto (raio 0,45×tam, exposição 0,14).
**PRINT LIDO (padrão nomeado, 06–07/10):** print real (tweet, anúncio, petição) entra na diagonal (rotZ −9, rotX 12,
rotY −16, com câmera). A câmera corre da esquerda até o MEIO do trecho marcado, freando forte, e PARA. Dali só o
marca-texto amarelo (multiplicar) continua pintando a frase no ritmo da narração. A câmera seguindo a ponta até o fim
ficou "muito rápido, o movimento não vai ficar bom". A frase marcada inteira tem que caber parada (~1500 px).
Código: `documento3` em `videos-historias-ia/03-musk-openai/ae/src/lib_v4.jsx`.
**Texto de cinema = brilho embaixo, letra limpa em cima (07/10):** Deep Glow numa camada e a mesma palavra limpa por
cima, com degradê bem leve de branco para ~86% de cima para baixo (Gradient Ramp + Set Matte da própria camada). Com o
degradê, a letra some em fundo claro: toda frase sobre imagem leva a faixa escura mascarada. Golpe de VHS (VHSFX do
BadEdits, pré-comp recolhida, 6 quadros) na entrada da frase, nunca na imagem inteira ("nojento").
**Armadilha do After por script:** `layer.parent = pai3D` compensa a rotação do pai na Orientation do filho, não em
Rotation. Ao parentar uma peça que deve deitar no papel, zerar também `ADBE Orientation`, senão ela fica reta, fora do
plano.


## Tutorial de After se faz no After (07/10/2026, motion do clube de IA)
**Lei:** referência que é tutorial de After ("aprende") vira projeto no After com os efeitos do tutorial desde o primeiro
passo; refazer o efeito em canvas foi cortado no meio ("quero que vc faça no after", "o tutorial que te mandei foi no
after"). Página só para o que pesa demais no After (placa de fundo com a mesma câmera). Molde: `clube-ia/motion/ae/`.
**Armadilhas do pixel scan** (receita completa em `<oficina>/ae/biblioteca/gambiarras.md` §3.2b): frente na borda da
camada = Pin All do Turbulent Displace trava ela reta (usar sólido maior + Linear Wipe a 270°) · camada usada como fosco
some sozinha (religar com `enabled = true`) · fonte variável sai no peso errado; estática com nome próprio instalada com o
After aberto apareceu em `app.fonts` e renderizou certo (07/10, After 2026).

## Três armadilhas de script do After que não dão erro (07/10/2026, Bezos 9:16)
`ImportOptions.sequence + forceAlphabetical` puxa TODO arquivo de imagem da pasta como quadro (a textura "fervendo" virou
desfile de etiquetas): sequência mora sozinha na pasta · `filho.parent = pai` por script guarda a aparência no mundo e põe
escala inversa no filho (ponteiro 4x maior): zerar `S` e giro depois de ligar · passo de stop-motion em chave de degrau
com motion blur vira fantasma duplo: camada sem blur.

## CC Light Sweep atravessa a peça INTEIRA e termina fora dela (07/10/2026, bronca: "ele para no meio, não vai inteiro e não acaba")
O centro do efeito vive no espaço da camada: em forma e texto é uma caixa do tamanho da comp com a origem da camada no centro (540, 960 numa comp 1080x1920), e não a coordenada local. Chave de partida com o feixe todo FORA de um lado (centro − (meia-diagonal + largura)) e chave final todo fora do outro, dentro da vida da peça. Conferir em três quadros (começo, meio, fim) que o brilho entra, cruza e sai.

## Curva de velocidade nunca morna (07/10/2026, "está muito dura")
Nada de 75/75. Entrada = começa rápido e assenta devagar (saída da 1ª chave ~5–10%, chegada ~90–95%). Saída = começa devagar e sai rápido (o inverso). Vale para texto, cartão, fundo andando e desfoque de passagem. Um wiggle pequeno (2–4 px, ~1 Hz, ±1°) em elemento sozinho na tela é bem-vindo: dá vida sem chamar atenção.

## clube de IA (06–07/10/2026): faixa curva, foto com vida, fundo como detalhe
- **Faixa curva (bending marquee) é UMA superfície WebGL, nunca facetas CSS 3D.** Nove painéis em `preserve-3d`
  fizeram a navbar piscar, a página "piscar toda" na 1ª rolagem e mostraram divisórias de cor entre os painéis. Malha
  de 220 segmentos curvada no vertex shader, texto em textura com `REPEAT` (loop por offset) e luz em degradê
  contínuo. Velocidade SEMPRE constante: reagir a rolagem/mouse foi lido como bug ("deixa só rodando essa porra").
- **Padrão FOTO COM VIDA (elogiado):** o movimento sai da própria foto, não de enfeite por cima. Tela do aparelho
  vazada e HTML projetado por homografia (`matrix3d`) nos 4 cantos medidos, com os dedos por cima; bobina recortada
  da foto girando no centro achado por ajuste de círculo na borda do anel (o centro "no olho" estava 11 px fora e a
  roda balançava); botões da foto clicáveis com o retângulo e a inclinação medidos de cada um.
- **Fundo animado atrás de conteúdo é detalhe: opacidade ≤ 0,15** e cobrindo até as bordas. A 0,55 e a 0,3 ele
  pediu para baixar duas vezes ("tá chamando muita atenção").
- **Elemento que nasce grande esperando o gatilho (carimbo em `scale` 2.1) arrasta a página de lado no Safari do
  iPhone** (52 px) e o Chromium do teste não acusa. `html, body { overflow-x: clip }` (fallback `hidden`) e conferir
  o publicado em WebKit `iPhone 13`, sem rolar antes de medir `scrollWidth`.
  *(21/11, evento fechado)* Entrada que vem da lateral (±48 px, `stagger` de grade/par) alargou a janela do celular para
  422 px MESMO com `body { overflow-x: clip }`, e o `lateral: 0` do medidor mentiu (scrollWidth = innerWidth = 422).
  Conserto: `overflow-x: clip` na própria SEÇÃO. Conferir `innerWidth === 390`, não só a diferença.

## Hover só existe com mouse; no toque, resposta ao apertar *(08/10, plataforma de vagas)*

"Um efeito de hover bem esquisito quando eu passo o dedo em cima": no celular o `:hover` gruda depois do toque (card salta e fica aceso). Todo efeito de hover mora em `@media (hover: hover) and (pointer: fine)`; no Tailwind v3, `future: { hoverOnlyWhenSupported: true }`. O toque ganha `:active` curto (`scale(.985)`, 90 ms) para não ficar sem resposta. Lembrar que o emulador do Playwright com `isMobile` continua respondendo `hover: hover` (ver `entrega.md`).

## Timeline que repete devolve o `set` ao valor antigo (08/10/2026, curso de edição)
Gravação de tela simulada em `repeat: -1`: o texto digitado no chat reaparecia por cima do placeholder a cada volta.
Na repetição o GSAP reverte cada `set` já passado ao valor que ele leu na primeira vez (o `textContent: ''` do envio
voltava a ser o texto inteiro). Estado de texto e de visibilidade que depende do roteiro é **função do tempo**,
recalculado no `onUpdate` da timeline a partir de `tl.time()` (`curso-edicao/src/tutoriais/gravacao.ts`,
`Roteiro.aoTempo`). E `call()` exatamente em 0 pode não disparar na volta: reset vai em 0,01.

## Posição inicial no CSS + `yPercent` do GSAP somam (08/10/2026, curso de edição)
A barra de compra do celular nascia com `transform: translateY(110%)` no CSS e o GSAP animava `yPercent: 110 → 0`:
ela nunca subia, porque o GSAP lê o transform do CSS como `y` em px e soma o `yPercent` por cima. Elemento que o GSAP
vai mover não leva transform de posição no CSS: o estado escondido é só `gsap.set(el, { yPercent: 110, autoAlpha: 0 })`.
O mesmo com a propriedade CSS `translate` (18/10, ficha do armário da marca de moda): `translate: 0 -50%` para centrar sumiu,
porque o GSAP absorve `translate` no transform dele e o `yPercent: 0` apagou o -50%. Centrar sem transform:
`top: 0; bottom: 0; margin: auto 0; height: fit-content`.

## Revelação na rolagem apaga a transição do hover *(08/10, plataforma de vagas)*

`.reveal-ready [data-reveal] { transition: opacity, transform }` tem especificidade maior que `.card { transition:
background … }` e substitui a lista inteira: o texto do card mudava devagar (transição própria) e o FUNDO pulava de
uma vez. Ele viu como "fez só nos textos do box". Depois que o elemento entrou (`.is-in`), a regra lista também as
cores (`transition-property: opacity, transform, background-color, border-color, color`) com atraso só nas duas
primeiras. Conferir `getComputedStyle(el).transition` no card, não a regra no CSS.

## Anel 3D de cartões transparentes: ordem de desenho por profundidade, e câmera em vez de aresta (08/10/2026)
Cartões de um cilindro (three) criados com `rotation.y` têm todos a MESMA origem (o centro do anel): a ordenação de
transparentes do three empata e um cartão de trás pinta por cima do da frente (ele viu "a borda preta do vídeo
passando por dentro do vídeo da direita"). Ordem por quadro: `renderOrder = round((cos(ângulo)+1)·1000)`.
E cartão que vira de lado pisca na aresta (textura de vídeo sem mipmap em ângulo rasante): resolver como câmera, no
shader, com profundidade de campo pelo ângulo (vFrente) + borrão de movimento pela velocidade do giro, 9 amostras
em disco de Poisson, e a borda do SDF amolecendo junto. *(curso de edição, `src/heroi/anel.ts`)*

## Canvas de fundo 2D na página inteira: meia resolução, e medir no Chrome com GPU (08/10/2026, curso de edição)
Riscos subindo num canvas fixo atrás do site + roda WebGL: no Chrome real (Playwright `channel: 'chrome'`,
headed) o p95 do quadro era 16,3 ms e havia picos de 184 ms; sem o canvas dos riscos, zero quadros perdidos.
Desenhar o canvas a `dpr = 0,5` (e engrossar os riscos para compensar) levou o p95 a 9,2 ms a 120 Hz, e o risco
ficou mais macio, parecendo luz. O headless com swiftshader NÃO serve para medir FPS (p95 de 240 ms com tudo
desligado). Borda que precisa de espessura constante sob zoom: borda simples (Skia desenha só o contorno), nunca
cone recortado por máscara, que repinta a caixa inteira a cada quadro.

## Elemento grande em perspectiva vira área de rolagem: `overflow: clip` no pai (08/10/2026, curso de edição)
Um plano com `perspective() rotateX()` do tamanho da página inteira projeta a parte de baixo para muito longe (o
que chega perto da câmera explode), e o navegador conta essa projeção como conteúdo rolável: a página foi de
8 mil para 120 mil px de altura. `overflow: clip` no ancestral resolve sem quebrar `position: sticky` (clip não
cria contêiner de rolagem). E ScrollTrigger dentro de um ancestral transformado mede errado: tirar o transform no
`refreshInit` e devolver no `refresh`.

## Gatilho de entrada mede a caixa JÁ deslocada (10/10/2026, LP do cliente de eventos)
`gsap.from(el, { y: 34, scrollTrigger: { trigger: el, start: 'top 88%' } })`: o ScrollTrigger mede o elemento com o
`y` inicial aplicado, 34 px mais baixo. No pé de um bloco que cabe na tela, o último item (o cartão com o botão) ficava
invisível para sempre. Desconte o deslocamento no gatilho (`start: 'top-=34 94%'`) e use ~94%, não 88%, para o bloco que
cabe inteiro aparecer inteiro. Conferir com `getComputedStyle(el).opacity` depois de rolar até o bloco, em tela baixa.

## Dobra de papel em CSS 3D: `overflow: hidden` achata a metade que gira (11/10/2026, portfólio novo)
A metade que tomba (`rotateX(-180deg)`, origem no vinco) precisa de `transform-style: preserve-3d` para o verso
(`rotateX(180deg)` + `backface-visibility: hidden`) aparecer; `overflow: hidden` nela força `flat` e sai a FRENTE ESPELHADA.
Quem recorta é a face da frente, por dentro; a metade que gira fica sem overflow, com `z: 2` no fim para não brigar com a de
baixo no mesmo plano. Técnica que funcionou para dobrar/picotar/carimbar: animar uma CÓPIA da cena (`cloneNode`) numa camada
por cima, com a cena seguinte já montada embaixo; canvas não vai na cópia (sai em branco: usar a cor de base), vídeo vira pôster.

## Navegação por capítulos: stagger por `each` em lista duplicada trava a próxima troca (11/10/2026)
Fita infinita duplica o conteúdo (31 vídeos viraram 62 fitas): `stagger: { each: 0.025 }` deu 1,55 s só de escalonamento e a
entrada levou 3,5 s, segurando a trava do diretor e engolindo o giro seguinte. Em entrada de capítulo, usar `stagger: { amount }`
(0,5–0,6 s no total, qualquer que seja a quantidade).

## Desfile de cards na rolagem (padrão, ref. Pallet Ross, 12/10/2026, portfólio)
Os mesmos cards atravessam a página: leque no herói → pilha → cascata ao lado de um texto → caem numa pasta. Um
`ScrollTrigger` com pino no palco e UMA timeline `scrub` com `fromTo` função-por-card (`invalidateOnRefresh` +
`onRefreshInit: medir`). Três camadas por card, cada uma com um dono: o de fora é da rolagem, o do meio é da entrada
(load) e do hover da pasta, o `a.card` é do hover dele. A entrada nunca anima o mesmo transform que a rolagem.
Pasta com cards "dentro": costas e frente em DOIS elementos irmãos (um só, transformado, vira contexto de
empilhamento e os cards não ficam no meio). Implementação: `portfolio-autor/src/site/Heroi.tsx`.

## `transition` de CSS em transform + entrada do GSAP = elemento preso no meio (12/10/2026)
Abas com `transition: transform .3s` e `translateY(6px)` no CSS: a entrada `gsap.from(yPercent: 60)` ficou presa e
as abas sumiram atrás do corpo da pasta. Estado de repouso que muda vai por `top` (ou outra propriedade que o GSAP
não toca); transform é só do GSAP. **Vale para opacidade** (18/10, armário da marca de moda): bloco com `transition: opacity` no
CSS + `gsap.from(autoAlpha: 0)` no StrictMode ficou em 0,009 (o 2º efeito leu o valor no meio da transição como
final). O GSAP anima os FILHOS; a transição de CSS fica no bloco, ou troca `color`, nunca a mesma propriedade.

## Pilha de fichas sem nada atravessar nada (padrão, ref. LE:MA, 12/10/2026, portfólio)
"Não quero nada atravessando nada." Fichas do mesmo formato empilhadas como prateleiras vistas do meio: a ativa de
frente; as de cima com `rotateX(+68°)` e as de baixo com `rotateX(-68°)` (as duas pilhas achatam iguais; deitar todas
para o mesmo lado faz a de baixo crescer para fora da tela). Cada ficha é achatada SOZINHA na perspectiva do palco (sem
`preserve-3d` no pai), a ordem de desenho sai da distância até a ativa, e ficha parada é sempre opaca (transparente, a
de trás aparece por dentro). Laço infinito pela distância circular. Implementação: `portfolio-autor/src/site/Imersao.tsx`.

## Texto que acende pela rolagem termina cedo (12/10/2026, bronca)
"Quando ele realmente se forma, eu já estou lendo a parte de baixo." O scrub da revelação começa quando o título do
bloco entra e TERMINA com o fim da frase ainda na metade de baixo da tela (`end: "bottom 72%"` no último parágrafo).

## Pin do ScrollTrigger + resize: medir a JANELA, não o elemento preso (12/10/2026, portfólio)
Saindo da tela cheia, o herói recalculava no `onRefreshInit` lendo `palco.clientWidth` — mas o palco ainda estava
preso com a largura antiga (1920 numa janela de 1511): cards e pasta foram para a direita, "tudo torto". Geometria de
seção pinada sai de `document.documentElement.clientWidth` / `innerHeight`.

## Gaveta de pastas (padrão, ref. LE:MA "caixa de disco vista por cima", 12/10/2026)
Pastas iguais (aba + corpo), todas com a MESMA inclinação para trás (`rotateX(26deg)`, origem na base), cada uma um
degrau acima e atrás da da frente; perspectiva vinda de cima. Nada abre sozinho: hover endireita a pasta e afasta as
da frente para baixo. Planos paralelos não se cruzam. `portfolio-autor/src/site/Imersao.tsx`.

## Gráfico que conta história toca por TEMPO, nunca preso à rolagem (13/10/2026, LP evento de implementação do cliente de IA)
"Gostei da animação do gráfico, mas pelo fato de ser com scroll, não gostei. Achei esquisito." / "Esse scroll trava."
A mesma timeline (curvas, contadores, marco, ponto subindo) presa com `pin` + `scrub` de 170% foi reprovada; tocando
sozinha uma vez quando o gráfico entra (`start: 'top 72%'`, `once`), passou. Pin + scrub só quando ele pedir, e rolagem
suave (Lenis) também: sem pedido, rolagem nativa.

## Vinheta 3D no Blender: cor de marca em Standard, peça some perto da lente (14/10/2026, vinheta do curso de edição)
- **Modo de cor:** o AgX (e o "Punchy") lava cor de marca e interface emissiva. O lima #BAEF03 virou pastel e o roxo
  virou lilás, e o holograma ficou "feio" em tamanho real. Com marca ou tela na cena, use `view_transform = 'Standard'`,
  emissão 1,0 e brilho (Bloom) por cima.
- **Peça que voa:** a que passa colada na câmera vira um borrão que tampa o quadro. Use um fade de alfa por
  distância à câmera (some entre 2,2 e 5,7 cm).
- **Pico de órbita:** as poses vão espaçadas pelo relógio da música, não pelo tempo; senão a velocidade fica
  constante. Molde: `curso-edicao/vinheta-computador/scripts/blender/montar.py`.
- **Ligação de luz não pega objeto de curva** (12/11/2026, capas do cliente de consultoria v5): `light_linking.receiver_collection` com só o
  ícone (curva extrudada) deixou o ícone sem as luzes dele. Inverter: a coleção recebe o CENÁRIO (malha) com
  `link_state = 'EXCLUDE'` (`for co in col.collection_objects`; não aceita busca por nome).
- **Metal chapado escuro = softbox fora do ângulo de espelho.** Calcule o reflexo câmera→face (`r = 2(n·v)n − v`) e ponha a
  softbox ali; se a face apontar para baixo, o reflexo cai embaixo do chão e o chão tapa a luz: incline o objeto para
  cima (rot_x negativo). HDRI de estúdio só nos raios de brilho (Light Path "Is Glossy Ray"), senão acinzenta o fundo.
  Molde: `consultoria/_entrega/capas-membros/v5/icone.py`.

## "Não está liso no celular" quase nunca é CPU: meça a pintura (14/10/2026, evento de implementação do cliente de IA)
Com a CPU 4x mais lenta a página rodava a 60 quadros e mesmo assim ele sentia travar no celular. O trace mostrou 368 layouts
e 641 ms de raster durante a rolagem: um SVG com `mix-blend-mode` cobrindo uma imagem que anda no parallax, e um selo movido
por `left/top` a cada quadro. Blend só sobre a área mínima (ou nenhum), tudo que anda por `transform`, número que conta com
`contain: layout paint`. Teste: `_qa/pintura.mjs` (trace do Chrome, soma Layout/Raster/Layerize). E o nível de movimento se
decide pelo APARELHO (memória, núcleos, saveData, quadros medidos), nunca pela largura da tela.

## Câmera "no olho" sai 4x mais calma que a da ref: meça a nossa com o MESMO script (16/10/2026, piloto do cliente de IA × referência)
- **O erro:** a v2 parecia viva e mesmo assim tinha zoom mediano de 0,36%/quadro, contra 1,53 da ref. Fiz isso rodando
  `om-completo/camera_om.py` (ECC afim por quadro) no nosso render e no dele, gráfico sobreposto em `compara_camera.py`.
- **A calibração que aproximou:** chegada a ~8%/quadro com τ 0,11 s, deriva de ~8%/s e saída a ~10%/quadro no corte.
- **Converter a taxa de quadros:** render a 60 qps contra ref a 30 dobra o tempo e divide a velocidade por quadro.
- **Texto e zoom:** texto dimensionado no quadro parado sai cortado no pico do zoom. A largura tem de caber já com a
  escala máxima da câmera (largura × e^ΔL ≤ 90% do quadro).
- **No After:** opacidade em NULO não esconde os filhos, então o pop vai em cada camada filha.

## Fusão entre duas telas de cor cheia pisca: corte seco ali (16/10/2026, bronca no filme do cliente de IA)
"Quando ele sobe do 'sob medida', ele sobe a tela inteira, ele pisca e aparece a outra." A saída cruzada de 0,1 s (as duas
cenas a 50% no corte) deixa o fundo claro aparecer entre duas telas terracota. Nos cortes de cor cheia (maré que cobriu a
tela, tela que vira cartão, botão que enche a tela) não há fusão nem blur: corte seco, com a cor cheia dos dois lados. Antes
de a tela cheia virar cartão, o conteúdo apaga para a cor em ~3 quadros (OM f368-371). Conferir com
`exemplo-funil-servico/ae/piscada.py` (quadro mais claro ou escuro que os vizinhos de 2 quadros): v10 tinha 3, v11 tem 0.

## three.js com foto recortada: quatro armadilhas que não dão erro (18/10/2026, armário 3D da marca de moda)
- **Cor no ShaderMaterial:** `new THREE.Color('#f0e9e8')` vira linear e o shader (sem `colorspace_fragment`) não
  converte de volta: parede saiu rosa e escura. Cor medida vai crua: `new THREE.Color().setStyle(hex, THREE.LinearSRGBColorSpace)`.
- **Borda da foto recortada:** o resize RGBA do Pillow zera a cor do pixel transparente e o WebP também (sem
  `exact=True`); o filtro da textura puxa esse preto para o contorno. Estender a cor da borda DEPOIS do resize
  (`distance_transform_edt` com `return_indices`) e salvar com `exact=True`. Pré-multiplicar no navegador variou entre motores.
- **Recorte com borda serrilhada na origem:** alisar o alfa (gauss ~0,6% da largura + rampa 0,38–0,62) antes de subir.
- **Objeto "aberto" na frente da cena:** no celular ele cai na mesma profundidade do resto e o véu/vizinhos passam por
  cima. Desenhar numa 2ª passada (`layers.set(1)`, `clearDepth`, render só da camada 1), com mistura de alfa comum
  (a cobertura por amostra pontilha onde não há MSAA de verdade).

## three.js r160 em peça impressa (30/10/2026, maquete do cartaz ODS 16)
- **Luz em escala física:** branco pleno ≈ π. Funcionou Hemisphere 1.6 + Directional 1.5 (sombra PCFSoft 4096) + frontal
  0.55, sem tone mapping. **N8AO** (1.9.4 + postprocessing 6.35) deu pontos pretos e lavou tudo (gama dobrada): tirado;
  `ShadowMaterial` a 0.2 no chão já assenta a maquete.
- **Texto casado com a cena:** câmera ortográfica com frustum em mm do cartaz (1 unidade = 1 mm); rótulo HTML por
  `project()`, texto "deitado" no chão por `matrix()` dos pontos (0,0,0), (1,0,0) e (0,0,1) projetados.
- **PDF de impressão:** o canvas só sai no `page.pdf` com `preserveDrawingBuffer: true`, e a impressão não dispara resize:
  fixar o cartaz em `297mm` por CSS, disparar resize e esperar o redesenho ANTES. Texto sai vetor, maquete em `?dpr=3`.

## Ambiente 3D montado da foto padrão da marca (padrão, 18/10/2026, armário da marca de moda)
Pedido de "ambiente" (locker, arara, vitrine) não ganha cenário inventado: a cena sai da foto que a marca já usa
(parede, luz, móvel). Da foto se tiram o recorte do objeto (cabide), o ladrilho do material (só o relevo:
foto ÷ foto borrada, sem a luz), a cor do sol e da sombra e a escala (objeto de tamanho conhecido = px/m). A luz
volta no shader pelas medidas; sombra projetada na parede só aparece onde bate sol. Script: `marca-moda/_tratamento/arara3d.py`.


## Roupa 3D feita de foto: o que separa "papel recortado" de pano (18/10/2026, bronca no armário da marca de moda v1)
Bronca: "não têm movimento, aparentam dobras mas não mexem", "o cabide não está por dentro", "uma passando por dentro da
outra", "de lado não têm profundidade", "umas bordinhas brancas". O que resolveu (v2):
- **Volume pela distância até a borda** (atlas, ~1 cm/px), quina redonda; o volume só começa ~1,4 cm para dentro do
  corte, senão as duas folhas chegam abertas na borda e a parede aparece pela fresta (linhas claras de lado).
- **Bordinha branca = orla do fundo no recorte original:** medir a luminância por anel a partir da borda (peça preta:
  borda L 114, miolo 30) e trocar pela cor de 3 px para dentro; encolher o alfa 1 px.
- **Cabide por dentro:** subir a peça até o contorno dela cobrir os braços do cabide (contornos medidos), preencher o vão
  do pescoço da foto de frente com o avesso na sombra, e abrir as folhas 2 mm onde o cabide está (z igual = briga de
  profundidade e o cabide "sentado" na gola).
- **Nada atravessa nada:** colisão vista de cima com a largura e o ângulo reais; dobra para trás (manga) aponta para a
  vizinha, então é pequena. Encostadas balançam juntas.
- **Pano vivo:** a barra atrasa o giro (torção) e o empurrão, dobras correm só enquanto mexe. Impulso de hover pequeno.

## Abrir um item numa cena 3D: a câmera vai até ele, o item não sai voando (18/10/2026, ref locker screenagers)
"Tem que melhorar as animações de entrada e saída… é bem um exemplo que eu te mandei." Na ref o item fica onde está, gira de
frente, a câmera chega perto (1,1 s expo.inOut), o fundo desfoca e clareia um pouco e o painel entra depois; trocar = a
câmera desliza para o vizinho enquanto um volta de lado e o outro sai girando. Desfoque de fundo: 1/4 da tela, 2 voltas
H+V; em meia resolução com poucas amostras vira mosaico. O que está na mesma profundidade do item (o trilho) fica nítido.

## Sombra de pessoa em pé: fica no chão, achatada (18/10/2026, bronca "não tá realista essa sombra", Quem como Deus)
A v1 subia 45% da altura do tênis e borrava igual para todo lado: halo escuro no tornozelo. Sombra de contato só existe no
CHÃO: pegada = parte de baixo da silhueta do calçado até a linha da ponta (comprimento do pé × ~1/4 de perspectiva), três
camadas que só abrem para os lados (contato fino e escuro, penumbra curta, oval larga e fraca sob os dois pés), cor do
escuro do estúdio, e nada acima da linha da ponta. Script: `marca-moda/_tratamento/sombra-pes.py`.

## Roupa 3D v3: pano é um TUBO, não um saco fechado (18/10/2026 noite, bronca no armário da marca de moda v2)
"Embaixo estão fechadas, como se fosse um pacote de salgadinho… tem manga, tem buraco na manga e, embaixo, um buraco
também", "de lado não dá para ver os cabides", "muito dura, dá uma tremida", "se girar, está alterando as camisetas atrás",
"atrás não tem nada". O que resolveu:
- **Volume só pelas bordas costuradas:** barra e punho (borda virada para baixo; no punho, não virada para o tronco) não
  contam na distância; o campo continua ~4 cm para fora da boca (senão o triângulo da malha estica em degraus). As faces de
  dentro das folhas são desenhadas (avesso na sombra, mais escuro no fundo, polygonOffset para perder o empate nas costuras).
- **Gola aberta de verdade:** pela gola se vê o avesso das costas e o pescoço do cabide; vão chapado de cinza pareceu
  "cabide esquisito". Borda de cima do buraco um pouco abaixo do arco das costas (senão a parede aparece por cima).
- **Gancho de arame em 3D** por cima do trilho, de través (gira no pescoço): o arame da foto some de lado e serrilha de perto.
- **Costas = foto real do outro lado** (achar pelo contorno igual + traço do desenho DIFERENTE: comparar cor engana, a mesma
  frente em outra variante passa por costas). Conferir a folha a olho.
- **Tremida = conta, não gosto:** medir quadro a quadro. Causas achadas: balanço batendo no limite (limite macio com tanh,
  ganho baixo), peso/espaço da colisão trocando de uma vez na troca de peça (usar "quanto está de frente" contínuo),
  |ângulo| com quina no zero (smoothstep), solver de 4 idas sem convergir na fila espremida (14 idas e voltas).
- **Peça aberta gira:** arrastar = giro livre com inércia, clique = meia volta; o espaço dela é o círculo do giro inteiro,
  então as de trás não se mexem.

## Roupa 3D v4: é MODELO de roupa, não foto deformada (19/10/2026, "pega um modelo de camiseta 3D… precisam parecer camisetas")
Três versões tentando inflar a foto (volume por distância, bordas abertas, gola recortada) e ele continuava vendo "um
saco" de lado. O que passou: a peça é uma malha de roupa de verdade e a foto vira a textura dela.
- **Molde → Blender → glTF:** contorno médio das fotos da própria loja (simétrico), frente e costas costuradas por molas
  de costura, ombro preso, cabide 3D por dentro (2 cm abaixo da costura, senão a madeira fura o pano), pressão leve,
  240 quadros, resultado espelhado (sem isso uma manga cai mais), oclusão assada nos vértices. ~30 s por modelagem.
- **Estampa:** UV = coordenada do molde (frente u 0..1, costas 2..3); o tronco da foto cai no tronco do molde. glTF guarda
  o v invertido em relação à foto com flipY.
- **Movimento como a ref:** mola crítica até o lugar calculado com os ângulos atuais. Projeção de colisão quadro a quadro
  + pêndulo = tremida, mesmo "medida e ajustada".

## Gancho de JS nunca usa o nome de um estado do `<html>` (21/10/2026, painel da pesquisa do projeto de TCC)
O tema mora em `<html data-tema>` e o botão era `button[data-tema]`: `querySelector('[data-tema]')` devolve o `<html>`
(vem antes no documento), então QUALQUER clique na página trocava o tema. O medidor só pegou porque conferiu o tema depois
de abrir uma resposta. Controle ganha gancho próprio (`data-chave-tema`); atributo de estado do root nunca vira seletor.


## Passo de rolagem que muda estado: o passo manda até o PRÓXIMO entrar (21/10/2026, LP do MBA de IA)
`onToggle` com janela `start`/`end` por bloco de texto: o último passo (uma linha) tinha ~30 px de janela e terminava antes
de valer, e o palco pulava o estado final (no celular, dois estados). Scrollytelling usa `onEnter` → este passo e
`onLeaveBack` → o anterior, sem `end`. Conferir lendo o estado em cada passo; o print cai no meio da transição e engana.
`gsap.context(fn, escopo)` também escopa `scrollTrigger.trigger` em string: `'#heroi'` fora do escopo dá "Element not
found". Passar o elemento (`el.closest('section')`).
## Timeline morta no meio deixa pulso preso e traço pela metade (21/10/2026, "uma cagadinha quando desce e sobe de novo")
Palco de estados com pulso (`motionPath`, `repeat: 1`, `onComplete` que apaga): ao trocar de estado no meio, `tl.kill()`
mata o `onComplete` e o ponto lima fica parado na tela; linha que estava se desenhando e continua no estado novo era
pulada ("igual") e ficava pela metade. Na troca: `killTweensOf(pulsos)` + `set(autoAlpha: 0)` antes de tudo, e linha
"igual" ganha um `to(drawSVG: '100%')` curto. Teste: script que desce e sobe no meio das animações e conta pulsos visíveis.
E TODA linha fora do estado novo recebe `to(autoAlpha: 0)`, estivesse ou não no anterior: uma saída interrompida no meio
deixava a linha a meia opacidade "no fundo onde não era" (2ª bronca do mesmo dia). O teste conta também linhas visíveis
que não pertencem ao estado atual (`data-em` no path, `data-estado-atual` no palco).

## Pedidos de movimento do evento do cliente de consultoria (23/10/2026)
- Símbolo da marca girando: "pode ficar rodando para sempre, não precisa rodar uma vez só". Giro lento (6–8 s/volta,
  linear) de LOGO é exceção aceita à lei de "nada em loop": pausa fora da tela e com reduced-motion.
- Marcador que troca de forma (bolinha num diagrama de Venn): "não quero que a bolinha só assuma e desapareça…
  quando passar na interseção, ela acompanha". Um marcador só, contínuo, que percorre o contorno e muda de forma NA
  interseção, nunca some e reaparece; o elemento do centro dá UMA volta a cada troca.
- Mockup de app interativo: navegar no CLIQUE, não no hover ("estou só colocando o mouse e ele está indo direto, eu
  queria clicar"); hover só realça, e uma legenda mínima "Clique na tela" embaixo.

## Realce arrastável trava no item; o ponteiro não vira estado (29/10/2026, menu do DevCourse)
"Tá meio pulgadinho… não acompanha o mouse rápido… a ideia é ele travar em cada coisa." Arrastando, o realce fica
SEMPRE num item (o de centro mais perto do ponteiro, descontado onde ele foi pego) e pula com mola curta
(`stiffness 900, damping 38, mass .6`); o estado React guarda só o índice — `setState` por pixel redesenhava a
lateral inteira e era o atraso. Todo item do menu é parada, inclusive o externo (solta → abre aba).
Vale para QUALQUER coisa arrastável em paradas (29/10 noite: "trava no do lado… não dá para ficar no meio dos dois,
senão fica feio"): abas deslizantes e linha de cards também. Armadilha da linha: `scroll-snap mandatory` devolve a
linha ao card de onde saiu quando o último card não consegue alinhar no começo; no mouse o encaixe é por código
(paradas = começo de cada card PRESO no fim da linha; puxão > 40 px já vai para o do lado), o snap do CSS fica só no
toque (`@media (pointer:coarse)`), e `dragstart` cancelado na linha (o link do card puxa o arraste nativo e mata o
pointermove). Código: `CoursesPageEnhanced.tsx` (LinhaDeCursos), `AbasDeslizantes.tsx`.

## Entrada de marca é UM morph, numa matéria só (29/10/2026, login do DevCourse)
"A animação do cadeado eu esperava ser melhor… ficou meio paia." A versão reprovada cortava: ícone de contorno
fino num véu borrado, a alça só inclinava, e depois vinha uma onda que não tinha nada a ver com ele. A aprovada é a
lei da abertura da LP da escola de programação: o código voa e VIRA o símbolo (cada caractere que chega cresce até o módulo), o
símbolo faz o gesto do nome (cadeado em pixel: alça sobe com estalo e a perna direita continua PRESA no corpo, senão
parece peça voando; o miolo acende) e o mesmo símbolo é engolido pela onda que revela a página. A página nova
carrega por baixo enquanto o gesto acontece, para a tela cheia de cor durar só um instante.
Código: `dev-course-main/frontend/src/components/auth/EntradaDoCadeado.tsx`.

## Ícone animado faz o gesto do próprio nome (29/10/2026, ranking do DevCourse)
"Fogo é para ser literalmente uma animação de fogo… a coroa como se estivesse sendo coroado… o raio literal um
raio, não essas coisas esquisitas." Bounce genérico em tudo é reprovado. Fogo = 3 línguas do mesmo desenho
(vermelha, laranja, miolo) tremulando em ritmos diferentes, presas na base; coroa = desce, pousa, amassa e
acomoda (no 1º lugar, pousa NA cabeça); raio = traço risca de cima a baixo (`pathLength=1` + dashoffset) e pisca
duas vezes; estrela = uma volta com passada. Só o fogo é contínuo; o resto toca ao aparecer e no hover do card.
Código: `dev-course-main/frontend/src/components/gamification/IconesVivos.tsx`.

**Armadilha:** tocar de novo no hover trocando `animation-name` por CSS (`.group:hover`) faz a animação tocar
TAMBÉM ao sair do hover. Em JS: no `mouseenter` do card, tira a classe, força layout, põe de novo.

## Pingue-pongue: dois movimentos opostos ao mesmo tempo (04/11/2026, chat da pesquisa do projeto de TCC)
"A animação da resposta indo… deixa aberto até a mensagem ir; depois desce, para não ficar esse ping-pong." A bolha
subia da doca para a conversa enquanto a doca encolhia e a conversa descia: o olho segue duas coisas em sentidos
contrários. Sequenciar: o que voa, voa com o resto PARADO (doca aberta, conteúdo `inert` para não aceitar outro toque);
só no pouso o contêiner se recolhe (0,42 s). Medir quadro a quadro: 0 quadros com a doca mexendo durante o voo.
Código: `projeto-tcc/site/pesquisa/chat.js` (`despachar`).

## Grade deformada: UM campo para as duas famílias de linhas (04/11/2026, "fora do grid" do projeto de TCC)
"As linhas se encostarem… para ser realmente uma grade e não ficar furado." Entortar verticais e horizontais cada uma
pela sua conta desencontra os cruzamentos e deixa pontas soltas. O certo é uma função de deslocamento d(x,y) aplicada
a todo ponto das duas famílias (cruzamento continua cruzamento), com janela que zera o empurrão perto da moldura
(bordas retas, linhas terminando nelas). Radial sem dobra: r' = r + A·e^(−r²/s) com A·√(2/s)·0,61 < 1 (usado A=1,
s=2). Código: `projeto-tcc/site/js/v3/motor.js` (`campo`).

## Objeto 3D em CSS (livro, caixa, cubo): faces soltas, nunca `preserve-3d` aninhado (05/11/2026, 3ª vez)
Terceira reincidência (armário da marca de moda, dobra do portfólio, livros da biblioteca do cliente de IA): com `preserve-3d` aninhado o
WebKit desenha o objeto CHAPADO, e com a perspectiva dentro do transform da face não esconde o verso (capa aberta sai
espelhada). Padrão que funciona nos dois motores: todas as faces centradas no MESMO ponto (left/top 50% + margem
negativa), cada uma com o transform inteiro `perspective · pose · face`, a pose num objeto animado pelo GSAP
(onUpdate escreve nas faces) e a face de costas escondida pela conta (`visibility` pelo cos/sin do giro).
Código: `exemplo-biblioteca/src/lib/livro3d.ts`; teste mínimo dos três jeitos em `exemplo-biblioteca/_qa/_cubo.html`.

## Hover por foco (`onFocus` em item com `tabIndex`): o clique do mouse também foca (05/11/2026)
Na estante, o clique dava foco ao slot debaixo do ponteiro (a caixa do livro é mais larga que a lombada) e o `onFocus`
trocava o livro mirado: abria o vizinho. Mira por foco só com `el.matches(':focus-visible')` (teclado).

## Capa que abre (livro, caixa, porta): nunca `expo.out` na dobradiça (05/11/2026, biblioteca do cliente de consultoria)
Bronca: "a animação tá meio travada… a página tá meio solta". `expo.out` faz 80% do giro nos primeiros 100 ms e se
arrasta no resto: lê como tranco, não como capa. O que resolveu: curva de papelão caindo (CustomEase
`M0,0 C0.2,0 0.34,0.5 0.56,0.86 0.7,1.03 0.84,1.012 1,1`: sai devagar, acelera depois da vertical, passa 1° e
assenta), a folha de dentro presa na MESMA dobradiça (levanta ~11° quando a capa passa e cai de volta), sombra da
dobra na folha, borda das folhas (box-shadow em degraus) e a sombra da capa passando por cima (opacidade pelo
cos do ângulo). Código: `biblioteca-cliente/src/components/LivroPalco.tsx` e `src/lib/livro3d.ts`.

## Movimento de GSAP não se confere por captura do Playwright (05/11/2026)
Cada `page.screenshot` segura o quadro por 100–300 ms; o `lagSmoothing` do GSAP trata isso como travada e a animação
anda em câmera lenta: a folha de capturas mostrou a capa "fechada" com ela já aberta. Movimento se confere em vídeo
(`recordVideo` do contexto + ffmpeg) ou amostrando o estado a cada rAF sem captura no meio
(`biblioteca-cliente/_qa/video-abrir.mjs`, `_qa/curva-abrir.mjs`).

## Vários objetos 3D em CSS lado a lado: UMA câmera para todos (05/11/2026, estante do cliente de consultoria)
Bronca: "de lado ela parece só um monte de imagem, é meio bugadinho". Com `perspective()` dentro do transform, cada
objeto é visto de frente pela própria perspectiva: toda lombada vira um retângulo chapado, sem topo nem lado. Conserto:
cada objeto sabe onde está a câmera em relação ao centro dele (`ox`, `oy` em px de tela) e o transform vira
`translate(ox,oy) perspective(p) translate(−ox,−oy) · pose`. Com a câmera uma altura acima, aparece o topo das folhas e
as lombadas convergem. Consequências obrigatórias: (1) o descarte de faces passa a ser pela conta normal × (câmera −
centro da face), não só pelo ângulo; (2) face que fica escondida por dentro do objeto (a guarda com o livro fechado)
precisa de regra própria, senão aparece por cima; (3) sem ordem por profundidade, o z-index vai do mais longe da câmera
para o mais perto. Código: `biblioteca-cliente/src/lib/livro3d.ts` e `src/components/Estante.tsx`.

## Objeto que abre não pode perder o volume (05/11/2026, mesma estante)
Bronca: "quando abre o livro, a lateral dele está saindo". Fechado via-se a lombada; aberto, a lombada fica atrás da
capa e o livro virava duas folhas chapadas. O objeto gira enquanto abre (aqui, de +17° para −12° e um pouco de cima)
para a outra lateral (a borda das folhas) entrar quando a primeira sai. Inclinação pelo mouse em canal próprio (tx/ty),
somada à pose, para a abertura e o mouse não brigarem pelo mesmo valor.

## Câmera que entra por um furo (fechadura, janela, recorte) e revela a página (06/11/2026, LP de acesso do programa de aceleração)
- **Padrão (aguarda retorno dele):** três camadas, UMA conta. Porta = SVG do tamanho da tela com o `transform` do `<g>`
  reescrito a cada quadro (vetor redesenhado: borda nítida em 6×; nunca escalar a porta por CSS com `will-change`).
  Sombra interna = canvas desenhado uma vez por tamanho, ampliado pela GPU (é macia, pode borrar). Foto = bitmap com
  escala própria `s^0.12` (profundidade). Escala da porta exponencial com progresso em sino. Depois do furo, a página
  sobe como folha (`margin-top: -100lvh`) sobre o palco `sticky`. Código: `consultoria/src/paginas/programa/`.
- **Armadilha 1:** a foto precisa cobrir o que o furo mostra em TODO quadro (o pé do furo puxa a escala mínima):
  escala = máx(projeto, mínima que cobre). Mira fixa obriga a ampliar a foto 1,7× no fim e ela borra: a mira anda do
  rosto para o centro da foto durante o zoom e a foto termina na escala nativa.
- **Armadilha 2:** `shadowBlur` de canvas numa passada dá ~20% de alfa a 28 px da borda (some). Sombra interna de
  verdade = 3–4 passadas empilhadas (0,75R, 0,75R, 0,32R, 0,12R).
- **Armadilha 3:** teto estourado dentro do furo + sombra em volta = clarão. Mirar o círculo nos rostos; conter só as
  altas luzes (joelho 182, razão 0,62); joelho 150 deixou o branco da roupa cinza.

## Portar componente de projeto Tailwind para projeto sem Tailwind: classe utilitária some calada (15/11/2026, Estuda-ai)
A lente do DevCourse (`lente.tsx`) posicionava o realce com `className="pointer-events-none absolute left-0 top-0"`. No
Estuda-ai (CSS puro) essas classes não existem: o realce virou item ESTÁTICO da grade da barra de baixo e empurrou o "Menu"
para uma segunda linha, sem erro no console. Ao portar, varrer o arquivo por classes utilitárias e trocar a posição/estado
essencial por `style` inline ou CSS próprio; conferir renderizado antes de qualquer outra coisa.

## Menu do Radix que abre no hover (16/11/2026, CRM de cliente)
- `DropdownMenu` aberto por `onPointerEnter` fecha no clique do próprio botão: o clique conta como "fora" da lista.
  Precisa dos três juntos: `modal={false}` (senão o resto da barra não recebe o mouse), `preventDefault` no
  `onPointerDown` do gatilho quando abriu por hover, e `onPointerDownOutside` da lista ignorando alvo dentro do gatilho.
  Fechar com espera de ~180 ms para atravessar o vão do `sideOffset`; um menu aberto por vez.
- Cartão arrastável não pode ser `<button draggable>` (Firefox não arrasta botão): `div role="button"` com Enter/Espaço.
- Conferir com mouse de verdade (`mouse.move` em passos, alvo dentro da tela), não só `hover()`/`dragTo()`.

## Papel em vídeo: textura presa NO PAPEL, tinta irregular, desfoque com 16 amostras (16/11/2026)
- Prévia do Park Jin Hyok. Fibra e grão presos à TELA enquanto a câmera anda foi reprovado: "a textura fica andando por
  cima… só um negócio jogado por cima… tem que estar como se fosse realmente no papel". Fibra e grão moram DENTRO do
  mundo (mesma transformação do conteúdo), parados em relação ao papel; não precisam ferver. Só a luz/vinheta fica na tela.
- Texto digitado limpo ao lado de documento escaneado denuncia a montagem ("o primeiro texto tem incongruências no
  escrito, os outros não"): todo texto e marca-texto levam tinta irregular (borda deslocada por ruído + falhas raras).
- Desfoque de movimento por acúmulo de quadros (render a N× e `tmix`): com 4 amostras a 3.800 px/s o texto vira fantasma
  repetido; 16 amostras (render a 480 qps para sair em 30) deixou liso.

## Câmera de filme narrado: caminho único, nunca soma de gestos; transição que não se repete (16/11/2026)
- Retorno do reel de personagem: "parece que não tem gráfico de velocidade" e "você só faz a mesma transição lateral
  toda hora". Medido: a câmera ficava 79 de 176 s abaixo de 25 px/s.
- **Armadilha:** somar gestos independentes (sino + sino) para encadear movimento. Quando dois gestos vizinhos andam em sentidos
  opostos, a soma passa por zero (vai e volta) e a câmera para. O que funcionou: UM caminho pelas paradas (tangentes PCHIP),
  velocidade desenhada por trecho = passagem nas paradas a ~60 % da média do trecho mais lento + sino no meio; ficou 1,4 s parado.
- **Lei:** transições de um mesmo filme variam em direção (lado, baixo, diagonal), duração (0,65–1,25 s), quanto o zoom abre e giro.
- **Texto em filme narrado = trecho literal do roteiro, no tempo da fala, e nunca cortado pela borda** (16/11, mesmo reel: "um
  monte de frases cortadas… o nome dele cortado no meio" e "muitas frases não batem com o que tá sendo falado"). Alinhar o roteiro
  com a transcrição (LCS) e tirar o tempo de cada palavra dali; câmera que segue peças precisa de um verificador no navegador que
  mede o retângulo de cada texto visível quadro a quadro e corrige a câmera (havia 47 s de texto cortado sem ninguém ver).

**`useEffect(() => window.scrollTo(...))` derruba o React no Chromium novo** *(17/11/2026, diagnóstico na call)*: o
`scrollTo` passou a devolver uma Promise, o efeito em seta de expressão devolve essa Promise como "limpeza" e o app quebra
com "destroy is not a function" (tela some, sem erro de tipo). Efeito sempre com corpo em bloco: `useEffect(() => { window.scrollTo({ top: 0 }) }, [...])`.

**Título partido e depois `revert()` recria o HTML: animação própria que mira algo DENTRO dele perde o alvo** *(18/11/2026,
planejamento do cliente de consultoria)*: o motor parte o título (`data-reveal="titulo"`) e no fim faz `split.revert()`, que regrava o
`innerHTML`. O risco sobre "comunidade" (timeline do `useCena` e também o `data-riscar` do motor) ficou animando um nó
solto e nunca apareceu. Elemento animado à parte dentro de um título → o título entra em bloco (`data-reveal="bloco"`),
ou a peça mora fora do título. Conferir pelo DOM: `transform` do alvo continua no estado inicial depois da chegada.

**Título com bloco de destaque (marca-texto) não entra partido em palavras** *(18/11/2026, planejamento do cliente de consultoria)*: "as letras
aparecem por cima do quadrado verde e depois vão para trás". As palavras do SplitText sobem por cima do bloco e, no
`revert()`, o texto volta ao fluxo. O título entra inteiro (opacidade + ~10 px + foco, curva .4,0,.2,1, ~1 s) e o
bloco acende DEPOIS, por baixo das letras, pela cor de fundo numa variável (`--peso-fundo` de 0 a 1).

## Objeto 3D que FUNCIONA de verdade (23/11/2026, bússola da LP de evento fechado, cliente de consultoria)
Pedido: "uma bússola que realmente funcione, tipo modelo 3D muito foda". Padrão que passou:
- **Modelo montado em three.js a partir da anatomia da foto de referência** (torno para a caixa e o aro, texturas de canvas
  para o mostrador e a gravação, agulha facetada à mão), nas cores da marca. Nada de GLB genérico.
- **A mecânica é física, não um tween:** a agulha é mola para o norte + arrasto do líquido RELATIVO à caixa
  (`ψ'' = −k·Δ(ψ−N) − c·(ψ' − Ω_caixa)`, k 30, c 3). Girar a caixa (mouse, arrasto com inércia, rolagem, entrada) faz a
  agulha atrasar, passar do ponto e assentar. Toque = tranco. No celular, botão liga o sensor (iOS pede permissão no
  clique; Android usa `deviceorientationabsolute`).
- **Desenha só enquanto mexe:** o laço para quando tudo assenta; IntersectionObserver pausa fora da tela. three importado
  dinâmico depois do herói; sem WebGL volta a foto.
- Reflexo do vidro preso à INCLINAÇÃO, não ao giro (reflexo depende da luz, não de para onde a caixa aponta).
- Sombra de contato num plano pequeno: plano grande sai do frustum e a borda do canvas corta a sombra em linha reta.

## Armadilha do motor: o `[data-ledger-fio]` some no fim (23/11/2026)
O `tracar` da base desenha o fio e depois o leva a `opacity: 0` de propósito: ele é o TRAÇO que corre por cima, não a
linha. Lista que precisa da linha fixa leva `border-top` no item e o fio com `inset: -1px 0 auto` numa cor mais forte.
