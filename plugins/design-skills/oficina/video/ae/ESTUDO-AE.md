# Estudo AE — motion SaaS (para montar vertical 1080x1920 por ExtendScript)

Fonte: 7 pins do Pinterest (referências horizontais de motion SaaS). 5 tiveram vídeo
acessível e foram vistos em folha de contato (ffmpeg fps + tile); 2 apontam para Vimeo
que exige login e não puderam ser baixados — marcados como buraco.

---

## 1. Pin por pin

### Dink.ai — "AI chatbot" (pin 962785226611831867)
mp4 direto do Pinterest, 20.1s, 736x414. Navy escuro + ciano, glow radial de fundo.
- **Cenas:** logo+título com anel de glow → mockup de telefone 3D entrando → 3 cards de
  chat empilhados em cascata → conversa com bolhas → grid "connect any source" (7
  ícones) → outro com wordmark.
- **Movimentos-chave (30fps):** cascata de 3 cards de notificação sobe de Y+40 para 0
  com stagger de ~8 quadros entre eles, overshoot leve (passa de 100% e volta), ease
  forte na saída; grid de ícones "connect any source" faz scale 0→112%→100% por ícone,
  stagger de 3-4 quadros, back ease; anel de glow atrás do logo gira contínuo e linear,
  sem ease (loop de fundo, não batida); mockup de telefone entra com leve rotação em Y
  (perspectiva) + blur de movimento, ~18 quadros, ease de saída forte (expo).
- **Transições:** corte seco entre blocos, mas os painéis entram de fora do quadro com
  blur direcional (parece whip mesmo sendo troca de posição, não de câmera).
- **Câmera:** achatada (2D); a profundidade vem de perspectiva falsa nos painéis
  (rotação leve em Y) e do glow radial, não de layer de câmera real.

### Fintech verde — sem nome de marca (pin 613122936818230726 via mp4 direto)
22.1s, cream bg (#F8F3EA aprox.) + verde saturado. **Achado forte da leva inteira.**
- **Cenas:** grid fina desenhando-se + texto cinético "What if / your wallet was /
  digital?" → gema 3D de baixo-poli se monta caindo as peças → **pinwheel**: um cartão
  se abre em leque de 10-12 pás girando a partir do centro (com anéis de halo
  concêntricos expandindo) → o leque fecha e vira mockup de app com notificação de
  pagamento → lista de transações sobe em stagger → cadeado abre → CTA com botão "tap"
  pulsando.
- **Movimentos-chave (30fps):** grid desenhando-se em trim path 0→100%, ~15-18 quadros,
  ease leve de saída; gema se monta com peças vindas de fora em direções diferentes,
  convergindo ao centro em ~20-25 quadros, overshoot forte na chegada (ease entrada
  5-10 / saída 85-90, "queda"); **pinwheel abrindo** — 10-12 pás giram de rotação 0
  (empilhadas) para espalhada (i×30°) em ~24 quadros, ease de saída forte (expo), com
  halo em anel escalando 0→300% e sumindo em loop por trás; lista de transações sobe
  Y+60→0 com stagger de ~8 quadros, ease expo; botão CTA "tap" faz ping radial em loop,
  scale 100%→140% opacidade 100→0 a cada ~20 quadros, ease de saída.
- **Transições:** o pinwheel É a transição — funciona como íris/obturador entre a cena
  do cartão e a do app. É o mecanismo mais reaproveitável do lote inteiro.
- **Câmera:** flat, com push sutil (comp 100%→104%) nos momentos de texto.

### Luminovo — B2B procurement (pin 333759022407321585, mp4 direto, 84.9s)
Navy escuro + faixas diagonais laranja/vermelho, serifada em itálico pontuando palavras.
Peça mais longa (anúncio completo), então tratar como banco de técnicas, não cena única.
- **Cenas:** abertura kinetic type ("is getting electrified" riscado → "But" → "Procurement
  relies" com palavra em itálico serifado) → caos de telas (Excel/PDF/e-mail pipocando
  desorganizados) → logo se forma a partir de um traço circular → dashboards com gráfico
  de linha desenhando-se → grid de logos de fornecedores → bolhas de chat → prova social
  (citação) → fechamento com wordmark + esteira de logos de clientes.
- **Movimentos-chave (30fps):** realce varre a palavra da esquerda pra direita em ~8-10
  quadros (quase linear, sem suavizar); palavra em itálico entra com scale 0→105%→100%,
  leve overshoot; ícones do "caos" voam de bordas diferentes com stagger de 2-3 quadros
  cada (o caos nasce do stagger curto, não da posição aleatória), ease de saída forte;
  logo se forma por um traço único em trim path (~20 quadros, ease suave); gráfico de
  linha em trim path 0→100% com leve push de câmera no painel (scale 100%→106%); números
  contam em ~15 quadros, ease de saída.
- **Transições:** corte seco na maioria (ritmo de kinetic type), com alguns wipes
  diagonais rápidos (faixa laranja atravessa o quadro em ~10 quadros, com blur).
- **Câmera:** drift/push lento e contínuo sobre os painéis de UI; as faixas diagonais no
  fundo simulam profundidade e velocidade sem câmera 3D real.

### "Blue cotton dress" — busca com IA (pin 758926974750228188)
Não tinha mp4 no Pinterest (`is_video:false`); a origem é uma peça no Behance
("Motion Graphics Launch Promo Video for AI-driven SaaS"), bloqueada por desafio JS ao
raspar — **confiança média**, só foi possível ver o GIF de preview do próprio Pinterest
(4.7s loop, 800x450, roxo/rosa/laranja neon sobre fundo escuro).
- **Cena única (loop):** um traço de luz (cometa com glow) entra da esquerda desenhando
  o contorno de uma pílula/barra de busca → texto digita letra por letra dentro da barra
  ("blue cotton midi dress with pockets") → cursor clica a lupa com um estouro de brilho.
- **Movimentos-chave (25fps do gif):** traço/cometa desenhando o contorno não é só trim
  path — é um gradiente com glow deslocando-se por uma máscara, ~12-14 quadros, ease de
  saída rápido; type-on letra a letra em 2-3 quadros por caractere, sem ease (cadência
  de máquina de escrever), cada letra com flash de opacidade/glow ao aparecer; clique do
  cursor com bounce elástico (scale 90%→105%→100%) em ~8 quadros e partículas de brilho.
- **Transições:** nenhuma, é plano-sequência único em loop.
- **Câmera:** nenhuma — é overlay gráfico plano, não cena espacial.
- **O que NÃO copiar sem verificar:** a fonte real (Behance) não foi lida; o que está
  aqui vem só do preview em GIF do Pinterest. Tratar como referência de mecanismo
  (trail write-on + type-on), não de timing exato.

### Google Vids (pin 613122936818230756, via YouTube oficial, 86.7s)
Vídeo de produto real da Google (não motion graphics abstrato) — fundo branco, azul
Google, tipografia Google Sans, captura de tela com cursor.
- **Cenas:** "Meet your producer" → seletor de estilo de vídeo (carrossel) → painel de
  roteiro com IA escrevendo o texto → waveform de narração → seletor de paleta de cores
  → grid de fotos populando → timeline de edição → bolha de webcam de talking head →
  fechamento com grid de ícones do Workspace se organizando.
- **Movimentos-chave (30fps):** clique do cursor dispara crossfade de estado de UI em
  ~6-8 quadros (dissolve, não corte seco, pra parecer gravação de tela real); painel
  desliza da direita com ease de saída em ~15 quadros; grid de fotos entra em fade+scale
  com stagger de ~3 quadros por célula (efeito masonry); ícones do Workspace no
  fechamento espalham e se organizam em grid, ease de saída com leve acerto de rotação.
- **Transições:** dissolve suave entre estados de UI (8-10 quadros), não corte seco —
  difere do resto do lote, que é mais cortado.
- **Câmera:** nenhuma real; zoom leve (scale 104%) para destacar um painel específico.
- **O que NÃO copiar:** é estética de captura de tela de produto real, não motion
  graphics de marca — não misturar com o resto sem avisar (registro visual diferente).

### Buracos declarados
- **613122936818230726** ("Intro animation" por Надежда Малыхина) → aponta para
  `vimeo.com/1076759429`. `yt-dlp` recusou: "the web client only works when logged-in".
  Sem acesso, sem análise.
- **613122936818230910** ("Google Gemini Motion Graphics: Text Animation Demo") →
  aponta para `vimeo.com/913062540`. Mesmo bloqueio de login. Sem acesso, sem análise.

---

## 2. Receita AE (ExtendScript)

Convenções abaixo seguem o padrão já usado em `ae/exemplo_motion.jsx` deste projeto
(1080x1920, comp com `motionBlur=true`, `shutterAngle=180`, `shutterPhase=-90`; helpers
`tr/P/S/O/R`, `kf`, `eases`). **Atenção:** arquivo `.jsx` só ASCII (acentos como
`\u00xx`), e nunca usar `in` como chave de objeto (é palavra reservada no ExtendScript).

### Gráfico de velocidade — `KeyframeEase(speed, influence)`
```jsx
function eases(n, inf) { var a = []; for (var i = 0; i < n; i++) a.push(new KeyframeEase(0, inf)); return a; }
function kf(p, lista, modo) {
  for (var i = 0; i < lista.length; i++) p.setValueAtTime(lista[i][0], lista[i][1]);
  var n = 1; // 1 para posicao espacial, 2 para 2D, 3 para 3D nao-espacial
  for (var k = 1; k <= p.numKeys; k++) {
    var ei = 70, eo = 70;                    // 'suave' — entrada/saida parecidas
    if (modo == 'expo')  { ei = 90; eo = 12; } // sai rapido, assenta longo (whip, cards)
    if (modo == 'queda') { ei = 5;  eo = 85; } // acelera como gravidade (peca caindo/montando)
    p.setTemporalEaseAtKey(k, eases(n, ei), eases(n, eo));
  }
}
```
- **Overshoot** não é um modo de ease só — é um keyframe extra: anime até passar do
  alvo e volte. Ex. card que "bate e assenta":
  ```jsx
  kf(S(card), [[t, [0,0]], [t+0.35, [112,112]], [t+0.5, [100,100]]], 'suave');
  ```

### Câmera 3D — push-in e whip pan
```jsx
var cam = comp.layers.addCamera('CAMERA', [W/2, H/2]);
var rig = nulo('RIG_CAMERA', [W/2, H/2, -1600], null);
cam.parent = rig;
// push-in: aproxima o rig da cena (Z diminui)
kf(P(rig), [[t0, [W/2,H/2,-1600]], [t0+0.6, [W/2,H/2,-900]]], 'expo');
// whip pan entre cenas: rig anda rapido em X com blur forte
kf(P(rig), [[t1, posCenaA], [t1+0.25, posCenaB]], 'expo'); // 0.25s = 15 quadros a 60fps
```
Motion blur real precisa das duas pontas: `comp.motionBlur = true` **e**
`layer.motionBlur = true` em cada camada que se move. `shutterAngle` padrão 180
(natural); para whip mais sujo, sobe pra 270-360 só durante o corte e volta.

### Transições
- **Whip com blur direcional:** RIG_CAMERA anda rápido (ease `expo`, ~12-18 quadros a
  30fps) entre dois nulos de cena posicionados lado a lado no espaço 3D.
- **Máscara/wipe:** shape retangular como track matte, anima `Position` ou `Scale` para
  varrer o quadro:
  ```jsx
  var faixa = forma('WIPE', 'ret', [W*1.4, H], 0, TERRA, null, 0);
  kf(P(faixa), [[t, [-W, H/2]], [t+0.3, [W*2, H/2]]], 'expo');
  camadaAlvo.property('ADBE Track Matte').setValue... // ou usar preserveTransparency
  ```
- **Zoom through:** escala uma forma (círculo/retângulo) de 100% até cobrir o quadro
  inteiro (>400%) enquanto a próxima cena já está atrás dela — ao estourar, corta.
- **Match cut de forma:** duas camadas (uma de cada cena) ocupam a mesma posição/tamanho
  de tela no instante do corte — planeje o keyframe final da cena A e o inicial da cena
  B no mesmo lugar.

### Texto por palavra/letra
Padrão deste projeto (mais robusto entre versões do AE): **uma camada de texto por
palavra**, cada uma com sua própria entrada (função `entra()` do `exemplo_motion.jsx`):
```jsx
function entra(l, t, fim, pos) {
  kf(P(l), [[t, [pos[0], pos[1]+90, pos[2]]], [t+0.55, pos]], 'expo');
  kf(O(l), [[t, 0], [t+0.25, 100]], 'suave');
}
```
Alternativa nativa (Animator + Range Selector), útil para letra-a-letra dentro de UMA
camada:
```jsx
var txtProp = layer.property('ADBE Text Properties');
var anim = txtProp.property('ADBE Text Animators').addProperty('ADBE Text Animator');
var sel = anim.property('ADBE Text Selectors').addProperty('ADBE Text Selector');
sel.property('ADBE Text Percent Start').setValueAtTime(t, 0);
sel.property('ADBE Text Percent End').setValueAtTime(t, 0);
sel.property('ADBE Text Percent End').setValueAtTime(t+0.6, 100); // varre 0->100% em 0.6s
var op = anim.property('ADBE Text Animator Properties').addProperty('ADBE Text Opacity');
op.setValue(0); // cada letra nasce em 0% e o selector "acende" conforme avanca
```

### Shape layers e trim path
```jsx
function forma(nome, tipo, tam, raio, preench, traco, larg) {
  var l = comp.layers.addShape(); l.name = nome;
  var g = l.property('ADBE Root Vectors Group').addProperty('ADBE Vector Group');
  var c = g.property('ADBE Vectors Group');
  if (tipo == 'ret') {
    var r = c.addProperty('ADBE Vector Shape - Rect');
    r.property('ADBE Vector Rect Size').setValue(tam);
    r.property('ADBE Vector Rect Roundness').setValue(raio || 0);
  } else { c.addProperty('ADBE Vector Shape - Ellipse').property('ADBE Vector Ellipse Size').setValue(tam); }
  if (traco) { var s = c.addProperty('ADBE Vector Graphic - Stroke'); s.property('ADBE Vector Stroke Color').setValue(traco); s.property('ADBE Vector Stroke Width').setValue(larg || 6); }
  if (preench) c.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue(preench);
  return l;
}
// desenhar uma linha (grid, contorno do logo): trim path na cima do grupo
var trim = c.addProperty('ADBE Vector Filter - Trim');
kf(trim.property('ADBE Vector Trim End'), [[t, 0], [t+0.5, 100]], 'suave');
```

### Precomps por cena
```jsx
var indices = [1, 2, 3]; // indices das camadas na comp, contando de cima
var pre = comp.layers.precompose(indices, 'CENA_02', true); // true = mover todos os atributos
```
Precompose facilita aplicar blur/matte na cena inteira e isolar o rig de câmera por bloco.

---

## 3. Cenas-modelo (shapes + texto + câmera, sem imagem)

1. **Pinwheel de transição** (do pin fintech verde) — N pás retangulares giram de
   empilhadas (rotação 0) até abertas em leque (rotação = i×360/N°), expo ease saída,
   ~24 quadros a 30fps; serve como íris entre duas cenas.
2. **Grid desenhando-se + headline palavra a palavra** — linhas finas (trim path
   0→100%) formam uma grade no fundo enquanto o título entra palavra por palavra com
   `entra()`.
3. **Cascata de cards** — 3-4 retângulos arredondados empilhados entram com stagger de
   ~8 quadros, overshoot leve, representando uma lista de features.
4. **Grid de ícones com pop stagger** — N círculos/quadrados arredondados em grade,
   scale 0→112%→100% com stagger de 3-4 quadros cada — representa integrações/parceiros.
5. **Contador numérico com push de câmera** — número grande sobe em ~15 quadros
   (ease saída) enquanto o RIG_CAMERA empurra levemente (Z aproxima 10-15%) e uma linha
   de gráfico ao lado desenha via trim path.
6. **Traço de luz escrevendo um contorno + type-on** — uma forma com stroke e glow
   (Gaussian Blur + opacidade alta) percorre um path revelando um retângulo arredondado
   (pílula de busca); texto digita dentro, 2-3 quadros por letra, sem ease.
7. **Whip pan entre dois sets 3D** — dois grupos de camadas (nulos de cena) posicionados
   lado a lado no espaço; RIG_CAMERA anda de um para o outro em ~12-18 quadros com
   `shutterAngle` alto só nesse trecho.
8. **Botão CTA com ping radial em loop** — círculo central fixo + 1-2 anéis que escalam
   100%→140% e somem em opacidade, repetindo a cada ~20 quadros — fecha a peça chamando
   para ação sem precisar de imagem.

---

## Resumo

5 dos 7 pins tinham vídeo acessível (3 mp4 diretos do Pinterest, 1 GIF de preview do
Pinterest para uma peça do Behance bloqueada, 1 vídeo oficial via YouTube); 2 apontavam
para Vimeo com login obrigatório e ficaram como buraco declarado. O mecanismo mais forte
do lote é o **pinwheel** do pin fintech verde, que funciona como transição própria (íris)
em vez de corte seco. O resto se resolve com receitas padrão: stagger com overshoot para
listas/grids, trim path para linhas e contornos, whip pan com blur real para trocar de
cena, e texto por camada/palavra para o kinetic type. Todas as receitas de código citam
os helpers já existentes em `ae/exemplo_motion.jsx` para manter consistência no projeto.
