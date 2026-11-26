# Estudo AE 2 — câmera viva, profundidade e acabamento (para montar por ExtendScript)

Complementa `ESTUDO-AE.md` e segue `REGRAS-AE.md`. Escrito de conhecimento técnico (a pesquisa web travou
duas vezes); o que não foi conferido em fonte está marcado **(sem fonte conferida)**. Tudo aqui vira
teste no próximo projeto antes de virar regra.

## 1. Rig de câmera vivo (a regra dele: dois nulos, keyframes intercalados)

Estrutura (de fora para dentro):
```
CAM_ORBITA  (nulo 3D no CENTRO DO ASSUNTO; gira Y/X = órbita sem tirar o assunto do centro)
 └ CAM_MOVE_A (nulo 3D; posição = push/pull e pans "grandes")
    └ CAM_MOVE_B (nulo 3D; posição + rotação Z pequenas = o "respiro" que emenda os movimentos)
       └ CAMERA (uma nó, autoOrient NO, posição [0,0,-zoom])
```
- **Intercalar**: o movimento N+1 de um nulo começa entre 40 % e 70 % do movimento N do outro. Ex.: A faz
  push-in de 1,0 s em t=2,0; B começa um drift lateral de 1,4 s em t=2,5 (a curva de A ainda está
  assentando). Resultado: nunca há um quadro com velocidade zero nos dois ao mesmo tempo.
- **Valores sobrepostos**: B não volta a zero entre movimentos; cada key de B parte do valor corrente
  (drift contínuo de ±20–60 px e ±1–2° de Z), enquanto A carrega o movimento narrativo.
- **Curvas**: A em expo (saída 5–15 % / entrada 85–95 %); B em suave 50/50 e mais longo (1,2–2× a duração
  do movimento de A) — B é o "follow-through" da câmera.
- **Órbita no pai** (`CAM_ORBITA` com Y ±8–15°) mantém o assunto centralizado; girar a câmera (yaw) tira o
  assunto do centro (medido na v6: ±10° de yaw jogou o chat para fora).
- Handheld só como tempero, em B, por expressão de baixa amplitude:
  `w = wiggle(0.4, 8) - value; value + [w[0], w[1], 0]` (8 px, 0,4 Hz). Nunca no nulo da órbita.

Gerador (padrão para copiar):
```js
function rigCamera(comp, centro, zoom) {
  var orb = nulo('CAM_ORBITA', centro), a = nulo('CAM_MOVE_A', [0,0,0], orb), b = nulo('CAM_MOVE_B', [0,0,0], a);
  var cam = comp.layers.addCamera('CAMERA', [comp.width/2, comp.height/2]);
  cam.autoOrient = AutoOrientType.NO_AUTO_ORIENT; cam.parent = b;
  cam.property('ADBE Transform Group').property('ADBE Position').setValue([0, 0, -zoom]);
  return { orb: orb, a: a, b: b, cam: cam };
}
// sequência intercalada: push (A) -> drift (B) começa no meio -> órbita (ORB) começa no meio do drift
kf(P(rig.a), [[2.0, [0,0,0]], [3.0, [0,0,350]]], 'expo');            // push-in
kf(P(rig.b), [[2.5, [0,0,0]], [4.0, [60,-30,0]], [5.6, [-40,20,0]]], 'suave'); // drift contínuo
kf(tr(rig.orb).property('ADBE Orientation'), [[3.4, [0,0,0]], [5.2, [0,10,0]]], 'suave'); // órbita
```

## 2. Profundidade

- **DOF**: `Depth of Field` ON; `Aperture` 40–120 px (maior = mais desfoque); `Blur Level` 100 %;
  `Focus Distance` = distância câmera→assunto.
- **Rack focus preso ao assunto** (expressão no Focus Distance; o foco segue sozinho qualquer movimento):
  ```
  alvo = thisComp.layer("ALVO FOCO");
  length(toWorld([0,0,0]), alvo.toWorld(alvo.anchorPoint))
  ```
  (na camada da câmera `toWorld([0,0,0])` dá a posição dela). Trocar o foco = animar a posição do nulo
  "ALVO FOCO" entre os elementos (com expo), não animar números. **(sem fonte conferida: a sintaxe é a
  padrão de expressões do AE; testar no próximo projeto)**
- **Parallax**: 3 faixas de z — frente (−400 a −800, pouco e grande, desfocado), meio (0, assunto),
  fundo (+800 a +3000, arco de luz, bokeh). Um pan de 100 px da câmera move a frente ~2× e o fundo ~0,3×.
- **Atmosfera**: sólido 3D enorme no fundo (z +2500) com Fractal Noise suave em modo Tela a 15–25 %;
  opcional: camada de ajuste com desfoque só nas bordas (máscara invertida com difusão 400) = lente.

## 3. Efeitos de acabamento (parâmetros de partida)

| efeito | matchName | uso | partida |
|---|---|---|---|
| Deep Glow 2 | `PEDG2` | brilho físico em borda/UI/luz | Radius `PEDG2-0017` 40–150; Exposure `-0018` 0,4–1,2 (pico 2–3 em "acende"); Threshold `-0020` para só o claro brilhar |
| Shadow Studio 3 | `PESS3` | sombra longa/suave de peças | Direction `-0002` 135–150; Length `-0004` 120–260; Opacity Start `-0008` 45–65. **Não** em plano 3D grande com filhos na frente (cobre); ali, Sombra projetada nativa |
| CC Radial Fast Blur | `CC Radial Fast Blur` | explosão de zoom na virada | Amount `-0002` 0→90→0 em 0,6 s, centro no assunto que chega |
| CC Light Sweep | `CC Light Sweep` | reflexo passando em vidro/logo | Width `-0004` 60–160; Center animado atravessando em 1 s |
| CC Particle World | `CC Particle World` | poeira/partículas em profundidade | Birth Rate baixo (0,2–0,5), Longevity 3–5 s, Gravity 0, Particle Type "Faded Sphere", cor pêssego **(sem fonte conferida: matchNames dos parâmetros a listar via script, como feito para os outros)** |
| Fractal Noise | `ADBE Fractal Noise` | fumaça/textura viva | Evolução `-0023` = `time*30`; Deslocar turbulência `-0013` animado; Contraste `-0004` 120–160 + Tint |
| aberração cromática | Deep Glow tem `Enable Pixel Aberration` (`PEDG2-0036`) | borda "cara de lente" | Pixel Offset `PEDG2-0038` 1–3 px |
| vinheta | `CS Vignette` | foco no centro | Amount 60–90 |
| grão | `ADBE Noise` em ajuste | tirar cara de vetor | 2–4 % **(sem fonte conferida)** |

Ordem de pilha: fundo vivo → ambiente 3D → assunto → partículas de frente → ajuste (radial blur de
transição) → ajuste de acabamento (vinheta, grão, aberração) no topo.

## 4. Chão em grade sem bug (o que ficou "bugado" na v6)

- Grade maior que o campo de visão (Repetidor 40×40, espaçamento 150) para a borda nunca aparecer.
- **Fade na distância**: máscara retangular na camada da grade com **difusão 600–900 px** do lado de
  trás, ou efeito `Linear Wipe` com difusão alta na direção da profundidade.
- Loop contínuo sem "salto": animar a posição da grade em múltiplos exatos do espaçamento:
  `value + [0, 0, -((time*120) % 150)]` (150 = espaçamento) — o salto cai numa linha idêntica.
- Rotação X 75–82°, opacidade 15–25 %, Deep Glow leve, e DOF desfaz o fundo naturalmente.

## 5. UI de vidro crível

- Camadas por peça: **corpo** (preenchimento 70–85 %), **borda** (traço 2–3 px com gradiente, mais clara
  em cima), **reflexo** (forma clara 5–8 % com CC Light Sweep passando), **sombra** (projetada nativa).
- "Desfoque do que está atrás": camada de ajuste com Camera Lens Blur recortada pelo formato do painel
  (track matte alfa da cópia do corpo) **(sem fonte conferida no AE 2026)**.
- Tudo do painel é filho da forma do corpo (medido na v6).
- Balões: entram com escala 0→108→100 em 0,5 s e subida de 60 px; o texto entra 2–3 quadros depois
  do fundo; a pilha de mensagens sobe empurrando as anteriores (animar o nulo da lista, não cada balão).

## 6. Checklist antes de entregar

1. Nenhum quadro com a câmera parada (conferir 3 amostras por cena, olhando a diferença entre quadros).
2. Assunto centralizado em todo momento de leitura (saveFrameToPng no meio de cada cena).
3. Motion blur da comp e das camadas ligado; nenhuma curva linear sem motivo.
4. Grade/chão sem borda aparente; bokeh e partículas sem pular.
5. Efeitos de terceiros (Deep Glow/Shadow Studio) não cobrindo filhos em 3D.
6. Logo oficial e textos do chat revisados; nada inventado sem marcar como provisório.

## Resumo
1. Câmera = três nulos (órbita no assunto, movimento A, respiro B) com keyframes intercalados; nunca parada.
2. Órbita gira o pai no centro do assunto; yaw da câmera quase zero.
3. Foco por expressão presa a um nulo-alvo; rack focus = mover o alvo.
4. Parallax em três faixas de z e atmosfera no fundo.
5. Deep Glow para luz, Shadow Studio só em peças pequenas, radial blur nas viradas.
6. Grade com fade por difusão e loop em múltiplos do espaçamento.
7. Vidro = corpo + borda + reflexo + sombra, com os filhos presos ao corpo.
8. Checklist de câmera viva e centralização antes de mostrar.
