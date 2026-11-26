# Foco por mapa de degradê e texto integrado à textura

Dois tutoriais que ele mandou em 01/10/2026 como técnica para os filmes do cliente de IA no After. Vídeos e transcrição
guardados em `exemplo-motion-2/ref/` (`tut1.mp4`, `tut1.txt`, `tut2.mp4`, `tut2.txt`). O que está escrito como valor
saiu da fala ou da tela do tutorial; o que é sugestão minha de partida está marcado **(partida, sem fonte)**.
A montagem 1 já está no projeto `exemplo-motion-2/ae/exemplo_motion_2_v1.aep` (camadas `mapa do foco` e `foco`, desligadas,
com o mapa ligado por script: propriedade 10 = camada, 11 = canal, 14 = inverter). A montagem 2 ainda não rodou.

## 1. Foco por mapa de degradê (instagram.com/p/Dd5ix5tIhkS)

"This is the one blur effect I constantly put on everything": o desfoque não é uniforme, ele cresce do ponto de
foco para as bordas, como lente.

- **Resultado**: o centro (ou o ponto que você escolher) fica nítido e o resto desfoca aos poucos. Animando o
  ponto, o foco passeia pela cena: troca de foco sem câmera 3D e sem profundidade de campo.
- **Montagem**:
  1. Sólido do tamanho da comp com **Rampa de gradiente** (`ADBE Ramp`), forma **Radial**: início no ponto de
     foco, fim fora do quadro. Esta camada fica com o olho DESLIGADO: ela só serve de mapa.
  2. Camada de ajuste por cima de tudo com **Desfoque de lente da câmera** (`ADBE Camera Lens Blur`).
  3. No efeito: **Mapa de desfoque → Camada** = o sólido do degradê, lendo **Efeitos e máscaras** (se ler só a
     origem, o mapa chega como sólido chapado e nada acontece); **Canal** = Luminância; **Raio do desfoque** 15;
     **Inverter mapa de desfoque** ligado ou desligado conforme a ordem das cores (o que for preto no mapa fica
     nítido; conferir olhando).
  4. Troca de foco: animar o **Início da rampa** (o ponto) de um elemento para o outro, com gráfico de velocidade.
- **Partida**: raio 15 em 1920×1080; fim da rampa a 1,15 × a altura (**partida, sem fonte**). Para "tudo fora de
  foco e depois foca", animar o raio de 40 a 15 junto com o ponto.
- **Armadilha**: Desfoque de lente é pesado; deixar a camada de ajuste desligada enquanto anima e ligar para
  conferir e renderizar. Em script, a escolha de camada do mapa (`Mapa de desfoque → Camada`) é propriedade de
  índice de camada: os números das propriedades mudam de versão para versão, então o gerador grava no log os
  nomes e matchNames do efeito antes de preencher (`focoGradiente` em `exemplo-motion-2/ae/lib.jsx`).
- **Quando usar no cliente de IA**: fundo com anéis e estátua atrás de texto (o texto fica no ponto nítido); passagem de
  uma palavra para outra numa linha longa. Em cópia fiel de referência só entra se a referência tiver.

## 2. Texto que é a textura (instagram.com/p/Dd39byIJ3S4)

"Text that doesn't just sit on top of a texture, but it is the texture": texto chapado em cima de papel, mármore
ou parede parece colado. Três efeitos fazem a letra pegar o relevo do fundo.

1. **Deslocamento turbulento** (`ADBE Turbulent Displace`) bem sutil na camada de texto: tira as retas e as
   quinas perfeitas, que não existem em impresso. Partida: quantidade 6–10, tamanho 20–40 (**partida, sem
   fonte**; o tutorial só diz "subtle").
2. **Mapa de deslocamento** (`ADBE Displacement Map`) no texto, com a TEXTURA como camada do mapa: deslocamento
   horizontal pelo **Vermelho** e vertical pelo **Verde**, máximo **6 / 6**. A letra passa a acompanhar o grão do
   fundo. Com textura animada (ele usa pacotes de textura em vídeo) o texto respira junto; também dá para animar
   os dois máximos ao longo do tempo.
3. Miolo da letra: **outra textura como Luma matte** do texto (a tinta falha onde a textura é escura), ou um
   ruído sutil por cima só do texto (Ruído fractal em Sobrepor, ou Adicionar granulação) para dar grão e variação.

- **Armadilha**: o Mapa de deslocamento lê a camada do mapa SEM os efeitos e sem a transformação dela, a não ser
  que o seletor esteja em "Efeitos e máscaras"; se a textura foi escalada na comp, pré-compor a textura no
  tamanho da comp e usar a pré-comp como mapa. Com "Ajustar mapa ao tamanho" ligado, mapa menor é esticado.
  Texto como camada de texto perde nitidez de vetor depois do deslocamento: aceitar (é o efeito) e não aplicar
  em corpo pequeno (abaixo de ~40 px vira borrão).
- **Quando usar no cliente de IA**: palavra sobre mármore, sobre o linho com grão, sobre a estátua. Não usar em interface
  (conversa, cartão, botão): ali o texto tem de ficar limpo.

### Trecho de script (não rodado ainda)

```jsx
// l = camada de texto; tex = camada de textura do tamanho da comp (ou pre-comp dela)
var fx = l.property('ADBE Effect Parade');
var td = fx.addProperty('ADBE Turbulent Displace');      // conferir os indices no log antes de confiar
fx.property(1).property('ADBE Turbulent Displace-0002').setValue(8);    // Quantidade
fx.property(1).property('ADBE Turbulent Displace-0003').setValue(30);   // Tamanho
fx.addProperty('ADBE Displacement Map');
var dm = fx.property(2);
dm.property(1).setValue(tex.index);   // camada do mapa
dm.property(2).setValue(1);           // horizontal: vermelho
dm.property(3).setValue(6);           // maximo horizontal
dm.property(4).setValue(2);           // vertical: verde
dm.property(5).setValue(6);           // maximo vertical
```
