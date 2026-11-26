# Gambiarras do After — o truque por trás do efeito

"No fundo é tudo gambiarra": quase todo efeito bonito é camada + máscara + modo de mesclagem + um efeito
nativo bem regulado. Aqui fica o truque, não a teoria. Complementa `REGRAS-AE.md`, `ESTUDO-AE-2.md`
(câmera, DOF, Deep Glow, grade, vidro básico) e `ESTUDO-AE-3.md` (paralaxe, marionete, projeto leve) —
o que já está lá não se repete; aqui só o que falta ou o detalhe de montagem.

Formato de cada ficha: **resultado** | **montagem** | **partida** | **armadilha**.
Nomes de efeito em PT (como aparecem no AE dele) + matchName para script (conferidos em
`efeitos-instalados.txt`). Paleta do cliente de IA: café `#21140F`, pêssego `#F0A47F`, creme `#FBF8F5`.
O que não foi conferido em fonte está marcado **(sem fonte conferida)**.

## 1. Recorte e composição (a base de todas as outras)

### 1.1 Track matte (alfa / luma, normal e invertido)
- **Resultado**: uma camada só aparece dentro (ou fora) do formato/brilho de outra. Texto que revela
  vídeo por dentro, estátua que aparece só dentro de um círculo, palavra "vazada" num fundo.
- **Montagem**: camada-conteúdo embaixo, camada-forma (a matte) em cima. Na coluna Track Matte do
  conteúdo escolher a camada de cima. No AE 2023+ a matte pode estar em QUALQUER posição da pilha
  (seletor com pick-whip) e pode ser usada por várias camadas; nas versões antigas tinha de ficar
  imediatamente acima e virava invisível.
  - **Alfa**: usa a transparência (forma, texto, PNG recortado).
  - **Luma**: usa o brilho (branco mostra, preto esconde, cinza = meio). Serve para Fractal Noise,
    gradiente, vídeo de fumaça/tinta como máscara de revelação.
  - **Invertido**: ícone de inverter ao lado → mostra o que está FORA da forma (furo).
- **Partida**: revelação de estátua por tinta = vídeo de tinta preta sobre branco em Luma Invertido;
  revelação suave = Ruído fractal (Contraste 300, Brilho animado de −100 a +100) como Luma matte.
- **Armadilha**: matte animada precisa ser do mesmo tamanho/posição que você imagina — se o conteúdo
  for filho de um nulo e a matte não, eles descolam no movimento (fazer a matte filha do mesmo nulo).
  Em 3D, matte e conteúdo precisam estar ambos em 3D ou a matte é calculada no espaço da comp.
  Matte desligada (olho) CONTINUA funcionando; matte fora do intervalo de tempo NÃO.

### 1.2 Definir fosco (Set Matte, `ADBE Set Matte3`)
- **Resultado**: igual ao track matte, mas como efeito — dá para usar a matte de uma camada que está
  em outro lugar da pilha, pegar o canal que quiser (alfa, luma, R, G, B) e empilhar com outros efeitos.
- **Montagem**: efeito Definir fosco na camada-conteúdo → Obter fosco da camada = camada-matte →
  Usar para fosco = Alfa ou Luminância → Inverter se preciso. Marcar "Esticar fosco para caber" se a
  matte tem outro tamanho.
- **Partida**: "Pré-multiplicar fosco" ligado quando o conteúdo tem borda suave.
- **Armadilha**: Definir fosco lê a camada-matte SEM transformações e SEM efeitos (só a fonte). Se a
  matte se move ou tem efeito, pré-comp a matte antes. É o erro mais comum.

### 1.3 Máscara com difusão variável
- **Resultado**: borda dura de um lado e suave do outro (luz entrando só por um lado, vinheta
  assimétrica, fade de chão só na distância).
- **Montagem**: ferramenta **Difusão de máscara** (Mask Feather Tool, atalho G junto da caneta):
  clicar na borda da máscara cria um ponto de difusão; arrastar para fora/dentro; ponto com
  tensão ajustável. Máscara em "Subtrair/Interseção" para combinar; "Expansão" negativa para recuar.
- **Partida**: chão/grade com fade: máscara retangular, difusão 0 na frente e 600–900 px atrás
  (complementa §4 do ESTUDO-AE-2). Vinheta de luz: elipse com difusão 300–500.
- **Armadilha**: difusão variável só funciona em máscara fechada e com "Difusão da máscara" =
  modo **Suave** (não em Linear). Difusão alta come a forma: aumentar a Expansão para compensar.
  Muitas máscaras com difusão enorme pesam no preview.

### 1.4 Texturas em modo de mesclagem (papel, grão, poeira, riscos)
- **Resultado**: tira a "cara de vetor" — a peça parece impressa, filmada ou antiga.
- **Montagem**: arquivo de textura em cima de tudo (ou numa pré-comp "ACABAMENTO"), modo de mesclagem:
  | textura | modo | opacidade |
  |---|---|---|
  | papel/concreto/mármore claro | **Multiplicar** (escurece; branco some) | 20–50 % |
  | papel em fundo escuro (café) | **Sobrepor** ou **Luz suave** | 15–35 % |
  | poeira/riscos BRANCOS sobre preto | **Tela** ou **Adicionar** (preto some) | 30–80 % |
  | poeira/riscos PRETOS sobre branco | **Multiplicar** | 30–80 % |
  | grão cinza 50 % | **Sobrepor** (cinza médio some) | 20–60 % |
- **Partida**: grão sintético sem arquivo: sólido cinza `#808080` + Ruído (`ADBE Noise2`) 20–40 %,
  sem cor, + Desfoque gaussiano 0,5 → Sobrepor 30 %. Poeira de filme: vídeo de "film dust" em Tela.
  Para textura estática não parecer "adesivo", `posterizeTime(12)` + wiggle de posição 1–2 px:
  ```
  posterizeTime(12); seedRandom(index, false); value + [random(-40,40), random(-40,40)]
  ```
  (troca o recorte da textura 12×/s, como grão de película.)
- **Armadilha**: textura esticada em 1080×1920 a partir de JPG pequeno fica borrada — usar arquivo ≥ 2K.
  Em fundo café `#21140F`, Multiplicar quase não aparece (escuro × qualquer coisa = escuro): usar
  Tela/Sobrepor. Textura PARADA sobre câmera andando denuncia (ou ela vai para o mundo 3D, ou fica
  em tela e "respira" com posterizeTime).

## 2. Luz, sombra e matéria falsas

### 2.1 Luz falsa (sólido + máscara difusa em Adicionar)
- **Resultado**: foco de luz, janela de luz na parede, "luz de museu" batendo na estátua — sem luz 3D.
- **Montagem**: sólido pêssego `#F0A47F` (ou creme) → máscara elíptica com difusão 400–800 → modo
  **Adicionar** (ou Tela, mais suave; Luz suave/Sobrepor quando é para "acender" a textura sem lavar).
  Para luz que só pega na estátua: mesma camada com track matte ALFA da estátua (ou Definir fosco).
  Um segundo sólido menor e mais forte no centro = hotspot.
- **Partida**: Adicionar 25–50 %; animar a posição da máscara/sólido devagar (a luz "respira") —
  wiggle(0.3, 30) na posição. Luz de fresta: máscara retangular fina + Desfoque direcional 80.
- **Armadilha**: Adicionar em cima de área já clara estoura para branco chapado — baixar a opacidade
  ou usar Tela. No fundo café a luz pêssego em Adicionar vira laranja-sujo: testar Tela e Sobrepor.

### 2.2 Raios de luz (CC Light Rays / "god rays")
- **Resultado**: feixes saindo de trás da estátua ou entrando pela colunata.
- **Montagem**: `CC Light Rays` numa cópia da camada (ou num sólido com máscara-janela) em Adicionar.
  Centro atrás da cabeça; a própria forma da camada gera as fendas (as colunas viram as sombras entre
  os raios — por isso colunata + Light Rays é o combo clássico de templo).
  Alternativa: Desfoque radial (`ADBE Radial Blur`, tipo Zoom) numa cópia só com as partes claras
  (Níveis esmagando os pretos) em Adicionar.
- **Partida**: Intensity 60–150, Radius 40–100, Warp Softness 20–50, Shape Round; "Transfer Mode"
  = Add. Animar o Center 20–40 px em 3 s dá vida.
- **Armadilha**: aplicado na camada original, ela fica "queimada"; sempre numa cópia por cima. Pesado
  em 4K: fazer numa pré-comp de metade da resolução e escalar 200 % (raio borrado não perde nada).

### 2.3 Flares
- **Resultado**: flare de lente cinematográfico (o laranja do pin B do ESTUDO-AE-3).
- **Montagem**: nativo = Flash de lente (`ADBE Lens Flare`, só 3 tipos, datado) em sólido PRETO no
  modo Tela. Melhor: **Saber** (Video Copilot, grátis) ou Optical Flares (pago). Gambiarra sem plugin:
  sólido preto + Deep Glow 2 num ponto branco pequeno (elipse 8 px) + streak horizontal (retângulo
  1920×4 px com Desfoque direcional 0° de 200) → Tela. Flare "anamórfico" = streak horizontal + azul/
  pêssego.
- **Partida**: posição do flare ligada a um nulo de luz 3D por expressão:
  `thisComp.layer("LUZ").toComp([0,0,0])` → o flare acompanha a câmera.
- **Armadilha**: Flash de lente nativo com cara de 2005. Flare exagerado cansa: 1–2 aparições
  por vídeo, na virada.

### 2.4 Sombra falsa (cópia achatada + desfoque)
- **Resultado**: estátua/objeto "pousado" no chão com sombra de contato, sem 3D.
- **Montagem**: duplicar o PNG recortado → Preenchimento (`ADBE Fill`) preto (ou café) → ponto de
  âncora na base → escala Y 15–30 % (achatada) e cisalhar/girar com CC Slant ou Distorção de canto
  para a direção da luz → Desfoque gaussiano 15–40 → Multiplicar 40–70 %. Adicionar uma **sombra de
  contato**: elipse preta bem pequena, colada na base, desfoque 8–12, opacidade 70 %.
- **Partida**: sombra longa = escala Y 30 %, desfoque maior na ponta (máscara com difusão variável
  ou Desfoque composto com um gradiente como mapa).
- **Armadilha**: sombra com o mesmo desfoque em toda a extensão fica falsa — perto do objeto é
  nítida, longe é borrada. Se o objeto sobe (voa), a sombra encolhe e clareia: amarrar escala e
  opacidade da sombra à posição Y do objeto com `linear()` (ver §6).

### 2.5 Vidro / glassmorphism (complementa §5 do ESTUDO-AE-2)
- **Resultado**: cartão de vidro fosco que desfoca o que passa atrás.
- **Montagem (a gambiarra que funciona)**:
  1. Camada de ajuste com **Desfoque gaussiano 30–60** (ou Desfoque de lente da câmera para bokeh).
  2. Track matte ALFA dessa camada de ajuste = cópia da forma do cartão (ajuste só age dentro do
     cartão). Ajuste + matte funcionam — é o jeito sem plugin.
  3. Por cima: a forma do cartão com preenchimento creme 8–15 % + traço 1,5–2 px com gradiente
     (branco 60 % em cima → 5 % embaixo) + Ruído 3–5 % (vidro "fosco" tem grão).
  4. Reflexo: `CC Light Sweep` com Width 80, Sweep Intensity 30, cruzando em 1 s.
- **Partida**: raio 32–48 px; fundo atrás tem de ter contraste (formas coloridas/estátua), senão o
  vidro não se lê.
- **Armadilha**: em 3D a camada de ajuste precisa estar em 3D no mesmo z do cartão, ou desfoca a
  região errada quando a câmera anda. Blur alto em toda a tela pesa: matte limita o custo? NÃO —
  o ajuste calcula a tela inteira e depois recorta; pré-comp em metade da resolução se travar.

### 2.6 Neon
- **Resultado**: tubo de neon aceso (palavra, ícone, contorno de pilar).
- **Montagem**: camada de forma só com **traço** (sem preenchimento) creme/branco 4–6 px (núcleo) →
  Deep Glow 2 pêssego (ou nativo: 2–3 cópias com Desfoque gaussiano 10/40/120 em Adicionar, cada
  vez mais saturadas). Liga com "flicker": opacidade por expressão.
- **Partida**: flicker de acendimento (só nos primeiros 0,8 s):
  ```
  t = time - inPoint;
  if (t < 0.8) { seedRandom(Math.floor(t*24), true); random() > 0.45 ? 100 : 15 } else 100
  ```
  Deep Glow: Radius 80–150, Exposure 0,8, Chromatic/ Tint pêssego.
- **Armadilha**: núcleo colorido não parece neon — o miolo é quase branco, a cor mora no glow.
  Deep Glow com Threshold baixo faz a comp inteira brilhar.

### 2.7 Fumaça / névoa com Ruído fractal
- **Resultado**: névoa baixa entre os pilares, fumaça subindo atrás da estátua, "ar" do templo.
- **Montagem**: sólido 1080×1920 (ou 2× para ter margem) → Ruído fractal (`ADBE Fractal Noise`):
  Tipo **Suave dinâmico** ou **Linear suave**, Contraste 80–140, Brilho −20 a −40, Complexidade 4–6,
  Sub-influência 60–70 %, Escala 300–600 → Evolução `time*25` → Deslocar turbulência animado
  lentamente para um lado (vento) → Tonalidade/Colorama para creme → modo **Tela** 20–50 %. Máscara
  com difusão 400+ para ficar só embaixo (névoa de chão) ou em faixas. Duas camadas com escalas e
  velocidades diferentes = profundidade.
- **Partida**: em 3D, 3–5 planos de névoa em z diferentes entre os pilares (cada um cruza a câmera =
  parallax de névoa). "Deslocar turbulência" X: `time*-20`; Rotação 0.
- **Armadilha**: "Ciclo de evolução" desligado faz o loop não fechar; ligar e usar Ciclo (em
  revoluções) inteiro se o plano precisar loopar. Plano de névoa 3D visto de lado = aresta aparece:
  sempre de frente para a câmera (Auto-orientar em direção à câmera) e com bordas difusas.

### 2.8 Líquido / gooey (desfoque + níveis)
- **Resultado**: bolhas que se fundem como mercúrio, formas "melecando" ao se separar (metaball).
- **Montagem**: formas (círculos) animados numa pré-comp → na pré-comp (ou ajuste por cima):
  Desfoque gaussiano 20–40 → **Níveis** no canal **Alfa**: Entrada preto 100–130, Entrada branco
  140–160 (esmaga o alfa e cria a borda dura das bolhas que se fundem) → depois cor por Preenchimento.
  Equivalente: `Redução simples` (Simple Choker) ou `CC Blobbylize`.
- **Partida**: Níveis → Canal: **Alfa**, preto de entrada 120, branco 150. Quanto mais próximos, mais
  dura a borda. Para "onda líquida varrendo a tela" (pin A do ESTUDO-AE-3): sólido com máscara +
  Distorção de onda (`ADBE Wave Warp`, altura 40–80, largura 300–500, velocidade 1) + Deslocamento
  turbulento.
- **Armadilha**: Níveis no RGB em vez do Alfa não funde nada. Formas coloridas diferentes misturam
  mal: fazer tudo branco, gooey, e colorir no fim.

### 2.9 Onda de choque
- **Resultado**: anel que se expande a partir do impacto e distorce o que está atrás (logo aparece,
  estátua pousa).
- **Montagem**: (a) anel = elipse só traço, escala 0→200 % em 0,5 s (expo out), largura do traço
  40→0 e opacidade 100→0; (b) distorção = cópia do fundo com **CC Lens** ou **Deslocamento de mapa**
  usando o anel desfocado (pré-comp) como mapa; (c) **CC Ripple Pulse** / Ondulação para ondas
  múltiplas; (d) um frame de flash (Adicionar 30 %) no impacto.
- **Partida**: Mapa de deslocamento: horizontal/vertical 20–40, mapa = pré-comp do anel com
  Desfoque 15. `CC Radial Fast Blur` 30 por 4 quadros junto.
- **Armadilha**: anel perfeitamente circular e liso = "vibe code". Traço com Wiggle Paths leve ou
  Deslocamento turbulento 5 tira o perfeito. Nada de tremer a tela (regra dele: impacto no elemento).

## 3. Partículas, texto e transições

### 3.1 Partículas baratas
- **Resultado**: poeira em suspensão, pontos de luz, bokeh, "pó de mármore" soltando.
- **Montagem A (Repetidor, leve e controlável)**: camada de forma com uma elipse 4–8 px → Repetidor
  (Cópias 30, Deslocamento de posição [37, 53]) → segundo Repetidor (Cópias 20, deslocamento [−41, 67],
  rotação 7°) = campo pseudo-aleatório. Deriva com `Deslocamento turbulento` animado (Evolução
  `time*40`) + Desfoque 2 + Deep Glow leve.
- **Montagem B (CC Particle World, 3D de verdade)**: sólido → `CC Particle World`:
  Birth Rate 0,2–0,6; Longevity 4–6 s; Producer Radius X/Y/Z 0,5–1,5 (espalha no volume);
  Physics Animation **Viscouse** ou Gravity 0, Velocity 0,05–0,2, Extra 0,3 (deriva);
  Particle Type **Faded Sphere**, Birth Size 0,03–0,06, Death Size 0,02, cor pêssego/creme.
  Liga à câmera da comp (ele respeita a câmera 3D) — parallax grátis.
- **Montagem C (vídeo de poeira)**: vídeo de partículas sobre preto em modo Tela (ver `assets.md`).
- **Partida**: pré-aquecer: sem partícula no 1º quadro? use "Birth Rate" alto por 2 quadros ou
  deslocar a camada −3 s no tempo (começar antes).
- **Armadilha**: CC Particle World com Birth Rate alto trava o preview. Partícula nítida demais =
  digital; dar desfoque/DOF e variar tamanho. Repetidor dá padrão visível se os deslocamentos forem
  múltiplos simples (usar números primos).

### 3.2 Pixelar / dissolver palavra
- **Resultado**: palavra que vira blocos de pixel e some, ou monta a partir de pixels (pin A).
- **Montagem**: (a) efeito **Mosaico** (`ADBE Mosaic`) na camada de texto: Blocos Horizontais/
  Verticais animados de 200 → 4 (sai) com "Cores nítidas" ligado; (b) só por letra: pré-comp e Mosaico
  com máscara, ou animador de texto com Seletor de intervalo + Escala/Opacidade em blocos;
  (c) **CC Pixel Polly** (estilhaça em quadrados/triângulos voando); (d) dissolve por blocos:
  `Mosaicos rachados`/`CC Block Load`; (e) **Pixel Sorter** (plugin, aescripts) para "sangrar" pixels.
- **Partida**: Mosaico de 1 para 120 blocos em 0,3 s com posterizeTime(12) no valor = cara de
  "digital". Junto: Opacidade 100→0 nos 3 últimos quadros.
- **Armadilha**: Mosaico calcula na caixa da camada — texto de ponto (point text) tem caixa justa e
  os blocos ficam desalinhados entre palavras: pré-comp em tamanho da comp. Blocos quadrados exigem
  Horizontal/Vertical proporcionais à razão da camada.

### 3.2b Pixel scan (frente de blocos acesos que revela o assunto) — aprendido em 07/10/2026
- **Fonte**: tutorial de After que ele mandou (Instagram `DdeA5hDhegy`, botão "Generate AI"); valores lidos quadro a
  quadro em `clube-ia/motion/estudo/scan/`. Feito no After em `clube-ia/motion/ae/src/05-scan.jsx` (`scanComp`).
- **Receita do tutorial**: (1) "Logo main" com fosco de um Shape Layer (retângulo) cuja Position anda da esquerda
  para a direita; (2) no shape, **Turbulent Displace** (Turbulento, Valor 200, Tamanho 20, Complexidade 1, Pin All) +
  **Mosaic** (100 horizontais × 6–10 verticais, Cores nítidas) = frente em blocos irregulares; (3) pré-compõe,
  duplica: a de cima com **Fill** branco + **Minimax** (Mínimo, raio 1, Alfa e cor), a de baixo com fosco na de cima;
  (4) pré-comp final com **CC Glass** (bump = ela mesma, Lightness, suavidade 1, altura −50, deslocamento 200),
  **Displacement Map** ×2 (ela mesma, horizontal pelo vermelho, 100) e **Colorama** (fase pela intensidade).
- **Como montei (funcionou)**: B = o que entra, com fosco ALFA da varredura de trás; A = o que sai, mesmo fosco
  INVERTIDO; FRENTE ACESA = cópia de B em Adicionar com Fill claro + Minimax + Displacement Map (mapa = sólido com
  Ruído fractal + Mosaic, os blocos andam de lado) + CC Glass (altura −50) + Brilho, com fosco = BANDA (pré-comp:
  varredura adiantada + varredura de trás em Silhueta alfa). Um fosco serve a várias camadas (sistema novo de fosco).
- **Armadilha 1 (frente saiu reta, sem bloco)**: com a borda da varredura na borda da camada (retângulo de forma), o
  **Pin All** do Turbulent Displace prende exatamente a frente. A varredura certa é um **sólido maior que o quadro com
  Linear Wipe** (270° = branco à esquerda da frente; conclusão = 100 × (1 − frente/largura)); a frente fica no meio da
  camada e o Turbulent Displace + Mosaic quebram ela.
- **Armadilha 2**: o After **esconde sozinho a camada usada como fosco**. A face do botão era fosco do brilho e sumiu
  (botão cinza): depois do `setTrackMatte`, `camada.enabled = true` em quem precisa aparecer.
- Fonte variável (Figtree) no After sai no peso errado: instanciar estática no peso (fontTools `instancer`, nome
  próprio, ex.: `FigtreeIAClub-ExtraBold`) e instalar; o After 2026 enxerga sem reiniciar (`app.fonts.allFonts`).

### 3.3 Marca-texto em palavra
- **Resultado**: faixa pêssego que "passa o marca-texto" atrás de uma palavra (pin A).
- **Montagem**: retângulo (forma) atrás da palavra, âncora à ESQUERDA → Trim Paths num traço grosso
  (espessura = altura da linha × 1,1; extremidade Quadrada/Arredondada) de 0→100 % em 0,4–0,6 s
  (expo out). Tamanho automático pela palavra com `sourceRectAtTime`:
  ```
  // no Tamanho do retângulo (forma com âncora à esquerda)
  r = thisComp.layer("PALAVRA").sourceRectAtTime(time, false);
  [r.width + 24, r.height * 0.55]
  ```
  Texto em cima muda para café quando a faixa passa (animador de cor com Seletor de intervalo
  sincronizado ao Trim Paths).
- **Partida**: faixa com cantos levemente irregulares = Deslocamento turbulento 3 ou Wiggle Paths
  (Tamanho 2, detalhe 4): parece marca-texto real.
- **Armadilha**: `sourceRectAtTime` em muitas camadas pesa (ver ESTUDO-AE-3 §5). Faixa cobrindo o
  descendente/ascendente inteiro fica bloco; 50–60 % da altura, levemente abaixo do meio.

### 3.4 Match cut de forma
- **Resultado**: um círculo vira o outro, a coluna vira a barra do gráfico, o olho da estátua vira o
  ponto do "i" — transição invisível (pin A usa o tempo todo).
- **Montagem**: no último quadro da cena A e no primeiro da B, as formas têm **mesmo tamanho,
  posição e cor**. Técnica: pré-comp A e B; alinhar a forma de B sobre a de A (camada guia com 50 %);
  a transição é o corte seco ou 2–4 quadros de dissolução + Desfoque direcional na direção do
  movimento. O movimento CONTINUA através do corte (escala que crescia continua crescendo).
- **Partida**: movimento "carregado": velocidade na saída de A = velocidade na entrada de B (copiar a
  influência das curvas). Radial Fast Blur 20 por 2 quadros esconde imperfeição.
- **Armadilha**: pequena diferença de tamanho no corte "pula". Conferir sobrepondo os dois quadros
  com diferença (modo Diferença = preto onde bate).

### 3.5 Light leak
- **Resultado**: vazamento de luz de película, laranja/pêssego, na troca de cena (pin B).
- **Montagem**: (a) vídeo de light leak (sobre preto) em **Tela** ou Adicionar 50–100 %; (b) nativo
  do AE 2025+: `Vazamentos luz – aleatórios` (`ADBE CM LightLeaksRandom`, é um "controle mestre" das
  transições nativas) ou `Vaz. luz - marcadores camada`; (c) gambiarra: 3 sólidos elípticos
  (pêssego, terracota, creme) com difusão 600, Adicionar, posições com wiggle(0.5, 300) + opacidade
  pulsando, tudo com Desfoque 200.
- **Partida**: 10–20 quadros cobrindo o corte; pico no quadro do corte.
- **Armadilha**: leak colorido que briga com a paleta (azul/roxo): Tonalidade ou Colorama para puxar
  para pêssego. Leak em Adicionar sobre creme estoura.

### 3.6 HUD / moldura cinematográfica
- **Resultado**: marcas nos cantos, timecode, retícula, letterbox — "câmera de filme" (pin B).
- **Montagem**: camadas de forma em tela (2D, fora da câmera): 4 cantos em "L" (traço 2 px, 60 px),
  cruz central 20 px, texto mono pequeno com `timeToTimecode(time)` ou REC com opacidade piscando
  (`Math.floor(time*2)%2 ? 100 : 0`); barras pretas para 2.39:1 dentro do vertical (faixas de cima/
  baixo animando de altura 0 para N). Tudo creme 70 %.
- **Partida**: margens dentro da área segura do Reels (topo 250 px, base 350 px livres).
- **Armadilha**: HUD em camada 3D mexe com a câmera e perde o "vidro da lente": deixar 2D.
  Texto HUD pequeno demais (< 22 px em 1080) vira sujeira no celular.

### 3.7 Câmera tremendo / handheld
- (O rig já está no ESTUDO-AE-2 §1.) Gambiarra 2D sem câmera: pré-comp da cena → escala 105 % →
  posição `wiggle(1.2, 6)` + rotação `wiggle(0.8, 0.4)`; frequências e amplitudes DIFERENTES por eixo:
  ```
  x = wiggle(0.9, 7)[0]; y = wiggle(1.3, 5, 1, 0.5, time + 10)[1]; [x, y]
  ```
- **Armadilha**: ele REPROVOU screen shake (feedback "sem tremer a tela"). Handheld só como deriva
  quase imperceptível (≤ 8 px, < 1,5 Hz). Nunca tremida de impacto.

## 4. Cenário e estátua (o mundo do cliente de IA)

### 4.1 Fake 3D com planos (card wall)
- **Resultado**: um "cenário" com profundidade feito só de planos 2D em 3D: pilares na frente, estátua
  no meio, templo/céu atrás; ou uma parede de cartões (cases, prints) em que a câmera voa.
- **Montagem**: cada elemento = camada 3D (PNG recortado ou pré-comp) em um z; câmera com o rig do
  ESTUDO-AE-2. Escala compensada para manter o tamanho aparente: `escala = (zoom + z)/zoom × 100`.
  Parede de cartões: 1 pré-comp de cartão + Repetidor? não (Repetidor é 2D) → duplicar camadas 3D
  com posição por expressão a partir do índice:
  ```
  // posição de cada cartão (grade 4 colunas), duplicar a camada N vezes
  i = index - 1; col = i % 4; row = Math.floor(i / 4);
  [col*420 - 630 + thisComp.width/2, row*560 - 800 + thisComp.height/2, (i%3)*-180]
  ```
  Alternativa num efeito só: **Dança de cartas** (`APC CardDanceCam`) — quebra uma imagem em cartões
  e os move por um mapa (gradiente/Fractal) = card wall de UMA imagem.
- **Partida**: 3 faixas de z (−600 frente, 0, +2000 fundo); câmera com zoom 2000–3000 (lente longa =
  menos deformação).
- **Armadilha**: plano visto de lado some (tem espessura zero) — limitar a órbita a ±15°, ou usar
  pilar 3D de verdade (4.4). Camadas 3D que se cruzam no mesmo z brigam (z-fighting): separar 1–2 px.

### 4.2 Estátua em paralaxe — detalhes de montagem (o método está no ESTUDO-AE-3 §2)
- **Preencher o fundo**: Content-Aware Fill do AE (janela Preenchimento com reconhecimento de
  conteúdo): máscara em volta da estátua na camada do fundo com **Expansão +15–30 px**, modo da máscara
  Subtrair, método "Objeto" para vídeo ou "Superfície" para parede lisa, Gerar quadro de referência
  (abre no Photoshop, corrige, volta). Foto parada: fazer no Photoshop (Preenchimento generativo) e
  importar como plano separado.
- **Deslocamento de mapa (`ADBE Displacement Map`) com o depth map**: mapa = pré-comp do depth map
  (claro = perto), Usar para deslocamento horizontal/vertical = Luminância, Deslocamento Máximo
  animado por expressão ligada a um nulo "OLHO":
  ```
  // Deslocamento horizontal máximo
  thisComp.layer("OLHO").transform.position[0] - thisComp.width/2   // ±15 a ±40 px
  ```
  Ligar "Pixels de borda envolvidos" = não; esticar a camada 105 % para esconder a borda.
- **Partida**: deslocamento ±20 px em 1080 de largura; depth map com Desfoque 10–30 (senão rasga
  na borda do nariz/braço). Mais que ±40 px = "borracha".
- **Armadilha**: o mapa precisa ter o MESMO tamanho da camada (ou "Posicionamento do mapa: esticar");
  depth map invertido (claro = longe) faz o fundo mexer mais que o rosto — conferir no primeiro teste.

### 4.3 Mão/objeto "voando" com motion blur
- **Resultado**: mão de mármore que entra rasgando o quadro com rastro, objeto arremessado que para
  certinho no centro.
- **Montagem**: PNG recortado em 3D (ou 2D) com pai nulo (regra dos nulos) → posição com expo forte
  (entrada 90–95 %) → **Motion blur** ligado na camada e na comp; Configurações da comp › Avançado:
  **Ângulo do obturador 180–360°**, **Amostras por quadro 16 / limite adaptativo 128**. Rastro maior
  que o obturador permite: `CC Force Motion Blur` (Wide Time + blur) ou `Desfoque de movimento de
  pixel` (`ADBE OFMotionBlur`) — mas em vídeo/pré-comp. Leve rotação "na chegada" (overshoot de 4–8°)
  via nulo de respiro.
- **Partida**: 0,35–0,5 s para cruzar metade da tela; overshoot 1,05 escala; ÚLTIMOS 10 quadros
  assentando devagar (a curva expo faz isso).
- **Armadilha**: motion blur desligado no preview (ESTUDO-AE-3 §5) e esquecido no render. Blur com
  obturador 720 em objeto parado é inútil; o blur só aparece se há velocidade — curva com velocidade
  alta no MEIO do trajeto. Filhos de nulo: motion blur da camada respeita o movimento do pai (ok),
  mas pré-comp precisa de "Colapsar transformações" ou do switch de blur na pré-comp.

### 4.4 Textura de mármore procedural (Ruído fractal + Curvas + Colorama)
- **Resultado**: mármore creme com veios café/pêssego que pode "correr" devagar (vivo) ou ficar
  parado — sem depender de foto.
- **Montagem**:
  1. Sólido 2160×3840 → **Ruído fractal**: Tipo de fractal **Turbulento afiado** (ou Max), Tipo de
     ruído **Spline**, Inverter ON, Contraste 200–400, Brilho −40 a −80, Complexidade 6–8,
     Sub-influência 55–70 %, Escala 400–900, Escala largura ≠ altura (veio alongado, ex. 180/60 %),
     Rotação 30–45°.
  2. **Deslocamento turbulento** (Tamanho 100–300, Quantidade 40–80, Tipo "Turbulência mais suave")
     = os veios deixam de ser "nuvem" e ficam fluidos.
  3. **Curvas** (ou Níveis) para esmagar: base quase branca, só as linhas finas escuras (curva em S
     empurrando o cinza médio para cima).
  4. **Colorama** (`APC Colorama`): Mapa de saída › Predefinição "Nenhuma", editar a roda: creme
     `#FBF8F5` na maior parte, café `#21140F` nos veios, pêssego `#F0A47F` num veio secundário. Ou,
     mais simples, **Tonalidade** (preto→café, branco→creme) no lugar do Colorama.
  5. Segunda camada de fractal fina (Escala 80, Contraste 150) em Multiplicar 20 % = veios finos; Ruído
     2 % = cristal.
- **Partida**: Evolução `time*5` só se quiser "mármore líquido"; parado para superfície. Para colar
  em pilar/estátua: track matte ALFA da forma + modo Multiplicar/Luz suave sobre a sombra original.
- **Armadilha**: fractal sem Deslocamento turbulento = nuvem cinza, não mármore. Colorama com
  degrau duro entre cores cria faixas (banding); ligar interpolação e trabalhar em 16 bpc.
  Referência de técnica (fractal + Colorama, ver fontes): ProVideo Coalition.

### 4.5 Pilares gregos em perspectiva (cenário)
- **Resultado**: colunata que a câmera percorre, arcos/pórtico ao fundo.
- **Montagem (3 caminhos, do leve ao pesado)**:
  1. **PNG de coluna recortada** (ver `assets.md`: Wikimedia/Met) em camadas 3D enfileiradas no eixo
     z (espaçamento 600–900) + chão = plano 3D com mármore (4.4) em X 90°. Colunas sempre de frente
     para a câmera (Auto-orientar) para esconder que são planos.
  2. **CC Cylinder** (`CC Cylinder`): textura de estrias (Repetidor de retângulos verticais claros/
     escuros + Desfoque) aplicada vira cilindro com luz; capitel e base = PNG por cima. Gira e aceita
     luz, mas é 2D (não entra na câmera 3D) — serve para coluna que gira sozinha.
  3. **Extrusão 3D nativa** (renderizador Avançado 3D / Cinema 4D): camada de forma com o perfil da
     coluna (retângulo com cantos arredondados + estrias) extrudada 60–120 px; ou **modelo .glb/.obj
     importado** (AE 2024+ importa modelos 3D) de coluna escaneada (Scan the World/Sketchfab CC0).
- **Partida**: colunata: 5–7 colunas por lado, z 0/800/1600/…, x ±420; névoa (2.7) entre elas;
  CC Light Rays atrás = raios passando entre as colunas.
- **Armadilha**: coluna PNG muito perto da câmera pixela (usar ≥ 3000 px de altura). Modelo 3D com
  muitos polígonos trava o AE: decimar no Blender para < 50 mil faces antes.

### 4.6 Chroma e recorte rápido (Roto Brush 3 e Keylight)
- **Roto Brush** (AE 2023+ usa IA "Next-Gen"/Roto Brush 3): duplo clique na camada → pinta o objeto
  no quadro de referência (verde = inclui, Alt = exclui) → propaga → **Refinar borda** nos cabelos/
  dedos → **Congelar** (cache; sem isso recalcula e muda). Partida: Difusão 10–20 %, Deslocar borda
  −5 a −15 %, "Reduzir vibração" 20–40 %. Armadilha: estátua de mármore sobre fundo claro confunde a
  IA; para foto parada, recorte melhor fora (birefnet/Photoshop) e importe PNG.
- **Keylight 1.2** (`Keylight 906`): conta-gotas na cor da tela → Visualização "Screen Matte" →
  **Clip Black** 10–30, **Clip White** 70–90 até o fosco ficar preto/branco limpo → Screen Shrink/Grow
  −1 a −2 → Despill Bias (tirar verde da borda). Depois `Redução simples` 0,5–1 e `Refinar fosco suave`
  no cabelo. Armadilha: Clip alto demais "come" os detalhes; conferir no Status (cinza = transparência
  parcial indesejada). Garbage matte (máscara grosseira) ANTES do Keylight economiza trabalho.

## 5. Tempo e expressões

### 5.1 Pré-comp + remapeamento de tempo
- **Resultado**: animar UMA vez e reusar com velocidade diferente, congelar, voltar, fazer rampa de
  velocidade (speed ramp) numa animação inteira, loop de pré-comp.
- **Montagem**: pré-comp (Ctrl/Cmd+Shift+C) → Camada › Tempo › **Ativar remapeamento de tempo**
  (Ctrl/Cmd+Alt+T) → dois keyframes (início/fim) aparecem; mudar o valor/curva = mudar a velocidade.
  Congelar: Camada › Tempo › Congelar quadro. Loop de pré-comp: remapeamento + `loopOut("cycle")`
  no Remapear tempo e esticar a camada; ou só expressão, sem keyframe:
  ```
  // no Remapear tempo: loop do trecho 0..2 s da pré-comp
  time % 2
  ```
  Speed ramp "rápido → câmera lenta → rápido" = curva do gráfico de VALOR do remapeamento em S.
- **Armadilha**: esquecer de esticar a duração da camada (a pré-comp acaba e some). Remapear vídeo
  para câmera lenta sem quadros = gagueira: ligar Mesclagem de quadros › Fluxo de pixels (pesado).
  Último keyframe do remapeamento cai UM quadro depois do fim → quadro vazio; puxar 1 quadro para trás.

### 5.2 Loops (loopOut / loopIn)
```
loopOut("cycle")        // repete os keyframes: 1,2,3,1,2,3
loopOut("pingpong")     // vai e volta: 1,2,3,2,1
loopOut("offset")       // continua somando: rotação que nunca para, esteira de posição
loopOut("continue")     // segue na velocidade do último key (sai do quadro sem parar)
loopOut("cycle", 2)     // só os 2 últimos keyframes em loop (entrada única + ciclo)
loopIn("cycle")         // mesmo raciocínio, antes do primeiro key
```
- **Armadilha**: loopOut só funciona em propriedade COM keyframes (não em valor puro). "cycle" dá
  salto se o primeiro e o último key não forem iguais. Em Caminho da máscara/forma funciona só
  "cycle"/"pingpong". Loop perfeito de wiggle: ver 5.3.

### 5.3 Expressões úteis (copiar e colar)
```
// WIGGLE — deriva/"respiro" (freq Hz, amplitude)
wiggle(0.5, 20)
// wiggle só em um eixo
[value[0], wiggle(0.6, 25)[1]]
// wiggle que LOOPA sem salto (duração do loop em s)
freq = 0.5; amp = 20; loopTime = 4;
t = time % loopTime;
w1 = wiggle(freq, amp, 1, 0.5, t);
w2 = wiggle(freq, amp, 1, 0.5, t - loopTime);
linear(t, 0, loopTime, w1, w2)
// wiggle ligado/desligado por um controle deslizante (Controle de controle deslizante "amp")
wiggle(0.5, effect("amp")("Controle deslizante"))

// ATRASO EM CASCATA ("seguir o líder") — camadas abaixo de "LIDER" repetem o movimento com atraso
delay = 0.08 * (index - thisComp.layer("LIDER").index);
thisComp.layer("LIDER").transform.position.valueAtTime(time - delay)
// mesma ideia para rotação/opacidade — trocar a propriedade

// MAPEAMENTO linear / ease — "quando X vai de a até b, Y vai de c até d"
// sombra que clareia quando o objeto sobe (§2.4)
y = thisComp.layer("OBJETO").transform.position[1];
linear(y, 1400, 900, 70, 15)                 // opacidade: base 1400 px = 70 %, 900 px = 15 %
ease(time, inPoint, inPoint + 0.6, 0, 100)   // rampa suave sem keyframe
easeOut(t, tMin, tMax, v1, v2)               // e easeIn: meia curva
// distância da câmera controlando o desfoque de qualquer camada (DOF falso em 2D)
d = length(thisComp.activeCamera.toWorld([0,0,0]), toWorld(anchorPoint));
linear(d, 1500, 4000, 0, 40)                 // no Desfoque gaussiano

// SEEDRANDOM — aleatório estável por camada (não muda a cada quadro)
seedRandom(index, true);                     // true = timeless (um valor por camada)
random([0,0], [thisComp.width, thisComp.height])   // posição aleatória fixa
// aleatório que muda N vezes por segundo (cintilar, flicker)
posterizeTime(8); seedRandom(index, false); random(60, 100)

// OVERSHOOT / inércia depois do último keyframe (bounce elástico)
amp = 0.06; freq = 3; decay = 6;
n = (numKeys > 0) ? nearestKey(time).index : 0;
if (n > 0 && key(n).time > time) n--;
if (n > 0) {
  t = time - key(n).time;
  v = velocityAtTime(key(n).time - thisComp.frameDuration/10);
  value + v * amp * Math.sin(freq * t * 2 * Math.PI) / Math.exp(decay * t);
} else value

// ESCALA que mantém o tamanho aparente em z (§4.1, camada 3D a uma distância z)
zoom = thisComp.activeCamera.cameraOption.zoom;
s = (zoom + transform.position[2]) / zoom * 100; [s, s, s]

// CONTADOR "+84.900" (pin A) num Texto de origem com um Controle deslizante "n"
n = Math.round(effect("n")("Controle deslizante"));
"+" + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")

// PISCAR de cursor
Math.floor(time * 2) % 2 == 0 ? 100 : 0
```
- **Armadilha**: AE em português: o nome do controle na expressão é o nome LOCALIZADO
  ("Controle deslizante"); para script que roda em qualquer idioma, usar índice: `effect("amp")(1)`.
  Motor de expressões: JavaScript (padrão desde 2019) — ExtendScript legado não aceita `const`/arrow.
  O overshoot acima é o clássico de Dan Ebberts (motionscript.com), adaptado.

## Fontes
- [ProVideo Coalition — Fractal Noise, análise avançada (Chris Zwar)](https://www.provideocoalition.com/fractal-noise-advanced-analysis-of-after-effects-most-versatile-plugin/)
- [ProVideo Coalition — Fractal Noise tutorial (Chris & Trish Meyer)](https://www.provideocoalition.com/fractal_noise_tutorial/)
- [Adobe Community — colorir Fractal Noise com Colorama/luma](https://community.adobe.com/t5/after-effects/best-effect-to-color-fractal-noise/m-p/11073705)
- [Creative COW — Níveis no canal alfa depois do blur](https://creativecow.net/forums/thread/gaussian-blur-brings-in-edges/)
- [Noble Desktop — metaballs no AE (blur + Simple Choker)](https://blog.nobledesktop.com/learn/after-effects/metaballs-animation)
- Adobe Help — track mattes, Set Matte, Roto Brush, Content-Aware Fill, Keylight (helpx.adobe.com/after-effects)
- Dan Ebberts — motionscript.com (expressões de inércia, wiggle em loop) **(de memória, sem fonte conferida nesta sessão)**
