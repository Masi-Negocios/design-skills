# Transições match cut e morph de elementos

Pedido dele (29/09/2026): "match transitions e morph de elementos são coisas muito importantes".
Em todas as referências as melhores trocas de cena não são cortes. Elas são **continuidade**: algo da cena A
vira algo da cena B.

## 1. Os tipos de match (do mais simples ao mais caro)

| tipo | o que é | como se monta |
|---|---|---|
| **match de forma** | círculo da cena A vira o círculo da cena B (reel roxo: botão → planeta → logo) | o mesmo shape layer atravessa o corte: escala/posição/cor mudam; a cena B nasce "dentro" dele |
| **match de posição** | o elemento que sai termina exatamente onde o próximo aparece | parentear o novo elemento ao nulo do antigo no quadro da troca; a posição de saída de A = posição de entrada de B |
| **match de movimento** | a direção e a velocidade continuam (whip para a direita emenda com entrada vindo da esquerda) | o último key de A e o primeiro de B com a MESMA velocidade (influência baixa nos dois lados do corte) + motion blur |
| **match de cor/luz** | a luz forte de A vira o fundo de B (flash, light leak) | pico de brilho (Deep Glow exposição alta ou sólido em Adicionar) no quadro do corte |
| **zoom through** | a câmera entra num buraco/letra/tela e sai na cena B | máscara/track matte da forma do "buraco" + câmera empurrando; a cena B mora dentro do buraco |
| **wipe com objeto** | um objeto (cartão, mão, estátua) passa na frente e a cena troca atrás dele | o objeto cobre 100% no quadro do corte; motion blur esconde |
| **morph** | a forma A se transforma na forma B (bolinha vira ícone, linha vira gráfico, letra vira outra) | keyframes de Caminho no mesmo shape (seção 2) |
| **match de texto** | uma palavra vira a próxima (letras que ficam permanecem, as outras trocam) | camadas por letra; as comuns só andam, as diferentes saem/entram com escala 0 |

Regra de ouro: no quadro exato da troca, **algo tem que ocupar o olhar**, como forma grande, luz, desfoque ou
objeto passando. O corte seco só funciona se o movimento continua.

## 2. Morph de forma (Caminho do shape layer)

O AE interpola vértice N para vértice N. Por isso:
1. **Mesma quantidade de vértices** nos dois caminhos. Com 4 contra 40, vira bagunça.
2. **Mesmo primeiro vértice**, na mesma região (ex.: o de cima) e no mesmo sentido (horário). O errado torce e
   vira ao contrário. No AE: "Definir primeiro vértice".
3. Morph entre silhuetas muito diferentes precisa de **forma intermediária**: bolinha, depois gota, depois
   ícone.
4. Curva: expo para "estalar", suave e longa para morph "luxuoso".

**Vantagem nossa (por script dá para fazer melhor que à mão):**
- Reamostro os dois caminhos para o mesmo número de pontos (ex.: 64), distribuídos pelo comprimento do
  caminho.
- Giro a lista de pontos para que o primeiro vértice de A fique perto do de B (menor soma de distâncias) e
  confiro o sentido.
- Aí sim gravo os keyframes com `setValueAtTime(t, shape)`. O morph sai limpo sem ajuste manual.

```js
// forma: {V:[[x,y]...], I:[...], O:[...], C:true}; amostra por comprimento e alinha o 1o vertice
function reamostra(pts, n) { /* percorre o poligono (ou bezier achatado) e devolve n pontos igualmente espacados */ }
function alinha(A, B) { var melhor = 0, dmin = 1e18;
  for (var k = 0; k < B.length; k++) { var d = 0; for (var i = 0; i < A.length; i++) { var p = A[i], q = B[(i + k) % B.length]; d += (p[0]-q[0])*(p[0]-q[0]) + (p[1]-q[1])*(p[1]-q[1]); }
    if (d < dmin) { dmin = d; melhor = k; } }
  return B.slice(melhor).concat(B.slice(0, melhor)); }
function forma(V) { var s = new Shape(); s.vertices = V; s.inTangents = V.map(function(){return [0,0];}); s.outTangents = s.inTangents; s.closed = true; return s; }
// caminho.setValueAtTime(t0, forma(A)); caminho.setValueAtTime(t1, forma(alinha(A, B)));
```
(tangentes zeradas com 64+ pontos já ficam lisas; para curvas perfeitas, recalcular tangentes por Catmull-Rom)

**Morph de SVG para SVG** (ex.: ícone do telefone vira calendário):
1. Importar os dois SVGs como camada de forma (Criar formas a partir da camada vetorial, ou montar o Caminho
   por script a partir dos `d` do SVG).
2. Fundir os grupos em um caminho por silhueta.
3. Reamostrar e alinhar.
4. Se tiver furo (o "o" de um ícone), morph de cada contorno separado, com o furo fechando em ponto.

## 3. Gambiarras de morph (quando o caminho não dá conta)

- **Gooey/líquido:** duas formas se aproximando, com Desfoque gaussiano (30–60) mais Níveis/Curvas no alfa (Simple
  Choker/Níveis de canal alfa, esticando o contraste). Elas "grudam" como mercúrio. Serve para bolinha virar
  balão de chat.
- **Cross-dissolve com desfoque:** A desfoca e encolhe enquanto B desfoca e cresce no mesmo lugar, com escala e
  posição combinadas. Em 8–12 quadros com motion blur, o olho lê morph.
- **Máscara em expansão:** B cresce de dentro da forma de A por uma máscara circular (ou a própria forma de A como
  track matte).
- **Troca no pico de brilho:** no quadro de exposição máxima do Deep Glow, troca a camada.
- **Morph de texto em forma:** "Criar formas a partir do texto", depois morph de caminho letra por letra (o
  número de letras muda: letras sobrando nascem e morrem em ponto).
- **Troca atrás da mão/objeto:** a estátua ou a mão passa na frente (wipe com objeto) e a forma já é outra.

## 4. Match cut para o cliente de IA (ideias aplicáveis)

- Bolinha do "lead" vira o balão de chat (gooey), que vira o ícone do telefone (morph), que vira o anel do
  relógio (match de forma).
- A coluna grega vira a barra do gráfico (match de forma e posição: capitel some, fuste vira barra).
- O olho da estátua vira a lente da câmera, que faz zoom through e sai no painel da IA.
- A palavra "lead" vira "reunião" (match de texto).
- Anel de luz do fundo vira o círculo do logo no fim.

## 5. Checklist de uma boa transição

1. Algo ocupa o olhar no quadro do corte.
2. A velocidade é contínua entre A e B (sem freio no corte).
3. Direção coerente: o que sai à direita entra pela esquerda.
4. Motion blur ligado nas peças que cruzam.
5. A regra dos nulos: a transição usa o nulo do elemento, não keys soltos em cada camada.

## Fontes
- [Adobe Help — animar caminhos e máscaras (interpolação inteligente, primeiro vértice)](https://helpx.adobe.com/after-effects/using/animating-shape-paths-masks.html)
- [Noble Desktop — shape morphing](https://blog.nobledesktop.com/learn/after-effects/shape-morphing)
- [OlafMotion — animar caminhos](https://olafmotion.com/tutorials/how-to-animate-shape-paths-in-after-effects/)
- [Adobe Community — workflow de morph de vértices](https://community.adobe.com/questions-529/correct-path-vertex-morphing-workflow-37699)
