# Estudo AE 3 — workflow, plugins, estátua em paralaxe, marionete e projeto leve

Pedido dele (29/09/2026). Fontes no fim. O que é conhecimento meu sem fonte conferida está marcado.

## 0. As duas referências novas (pins)
- **Reel de marca roxo (pin 4855512095469654, 47 s, 16:9)**: tudo 2D e limpo, roxo + branco.
  - Palavra que vira pixels (mosaico animado) para entrar/sair.
  - Marca-texto passando atrás da palavra ("clarity") com cursor.
  - Cartões com problemas ("Inconsistent visuals", "Low engagement") jogados numa lixeira redonda.
  - Ícone central em círculo com ÓRBITAS e pontinhos girando ("Identity / Movement / Story").
  - Faixa de onda líquida varrendo a tela, contadores ("+84,900 impressions", "+400%").
  - Mosaico de cases, globo girando, logo.
  - Transição quase sempre por **match cut de forma** (círculo vira círculo, palavra vira palavra).
- **Reel vertical (pin 933230354045109691, 38 s)**:
  - Abertura cinematográfica: texto em 3D no escuro, moldura HUD com marcas nas bordas, lens flare
    alaranjado, linhas vermelhas desenhando (trim path) e balões de chat dentro de um círculo-máscara.
  - Depois vira talking head com legenda palavra por palavra e light leak roxo na troca.
  - Fecha com "2025" em serifada grande e o vídeo encolhendo num quadro.
  - É o formato dos nossos reels com uma abertura de 5–8 s de motion puro.

## 1. Regra dos nulos vale para TODO movimento (dele)
Não só câmera: qualquer elemento que se move tem pai(s) nulo(s) com keyframes intercalados.
- Nulo de "movimento principal" com o gesto grande.
- Nulo de "respiro" com a deriva contínua que começa antes do gesto acabar.
- Um elemento nunca fica parado entre dois gestos; o respiro emenda.

Aplicar em estátua, mão, cartão e logo, igual à câmera.

## 2. Estátua em paralaxe (2.5D) — como se faz
**A. Camadas recortadas (o jeito clássico, controle total)**
1. Separar a foto em planos: fundo, corpo da estátua, cabeça, mão (Roto Brush/recorte em PNG com alfa; já
   temos pipeline de recorte com birefnet).
2. Preencher o buraco que o recorte deixa no fundo: Content-Aware Fill do AE, ou gerar o fundo limpo.
3. Cada plano vira camada 3D em z diferente e é escalado para manter o tamanho aparente
   (escala = (zoom + z) / zoom × 100).
4. Câmera com push lento + órbita no nulo pai. Frente mexe mais, fundo quase nada.

**B. Mapa de profundidade (mais rápido, mais "vivo")**
1. Gerar o depth map da imagem, que é uma imagem cinza com claro = perto.
2. Aplicar o efeito Deslocamento de mapa ou o plugin Depth Scanner/Displacement Pro. Desfoque 20–30 no
   mapa, para não rasgar.
3. Animar a "câmera" por deslocamento: pan de alguns px vira paralaxe dentro da própria estátua.

Com mapa de profundidade a estátua ganha volume (nariz sai antes da orelha); com camadas, os planos
ficam separados. O melhor resultado é A + B: planos separados e cada plano com o seu mapa.

**Onde tirar o depth map**
- A ferramenta de mapa de profundidade do Magnific (gasta crédito: pedir antes).
- Depth-Anything rodando local.
- O plugin Depth Scanner dentro do AE.

**Acabamento de estátua**
- Luz passando com CC Light Sweep ou máscara de luz animada.
- Poeira com CC Particle World em profundidade.
- Profundidade de campo leve e grão.

## 3. Mãos com marionete (Puppet / "pin point")
- Ferramentas: Posição do pino (mexe), Amido (endurece área, ex.: palma), Sobreposição (quem passa
  na frente) e Dobra (rotação/escala local; boa para dedos).
- Limite medido na pesquisa: **ExtendScript NÃO cria pinos utilizáveis**. O pino criado por script nasce em [0,0], fica
  cinza e o "Vtx Offset" é somente leitura. Pinos criados à mão, porém, podem ser ANIMADOS por script:
  a posição de cada pino é uma propriedade normal com keyframes.
- **Workflow nosso**:
  1. Você (ou eu, pelo Claude in Chrome se não houver outro jeito) crava os pinos na mão, uma vez só.
  2. Eu leio os pinos por script (nome e posição) e animo com keyframes intercalados. A regra dos nulos
     vale aqui: dá para ligar cada pino a um nulo por expressão
     `fromComp(thisComp.layer("NULO dedo 1").toComp([0,0]))`, e aí os nulos têm os keyframes e os pinos só
     seguem.
  3. Dedos: um pino na ponta e um na base de cada dedo, e Amido na palma.
- **Duik Angela** (gratuito, RxLaboratory) é o padrão da indústria para rig. Ele transforma pinos em
  "bones" (nulos) com cinemática inversa; aí a mão é animada por nulos, o que casa com a regra dele.
  (sem fonte conferida sobre a versão atual)

## 4. Ferramentas e efeitos do AE: para que serve cada um (o que usamos)
| grupo | ferramenta/efeito | serve para |
|---|---|---|
| movimento | Nulo, pai, keyframes, gráfico de velocidade | rig e curvas; base de tudo |
| movimento | expressões `wiggle`, `loopOut`, `valueAtTime` | deriva, ciclos, atraso em cascata (efeito "seguir o líder") |
| forma | camadas de forma, Trim Paths, Repetidor, Offset Paths, Wiggle Paths | ícones, linhas desenhando, grades, formas orgânicas |
| texto | Animadores + Seletor de intervalo/expressão | por letra/palavra (pixelar = Mosaico no animador de texto) |
| distorção | Marionete, Deslocamento de mapa, Deslocamento turbulento, CC Bend It | mão, paralaxe interna, líquido/onda |
| luz | Deep Glow 2, CC Light Sweep, CC Light Rays, Lens Flare, Saber (grátis) | brilho físico, reflexo, raios, flare do pin B |
| profundidade | câmera 3D com DOF, Desfoque da lente da câmera | foco, bokeh |
| sombra | Shadow Studio 3, Sombra projetada | volume das peças |
| textura | Ruído fractal, Ruído, CC Vignette | fundo vivo, grão, foco no centro |
| transição | CC Radial Fast Blur, Desfoque direcional, Varredura linear/radial, máscaras | zoom-burst, whip, wipes |
| cor | Tonalidade, Curvas, Lumetri | grade de cor final |

**Plugins de workflow que valem a pena** (sem fonte conferida de preço/versão):
- **Motion Tools Pro** (grátis): ancorar, alinhar, nulos rápidos.
- **Flow**: biblioteca de curvas de ease aplicada com um clique.
- **Duik Angela**: rig.
- **Overlord**: vetor do Illustrator vira camada de forma sem perder nada.
- **Saber**: luz e neon, grátis.
- **Depth Scanner**: depth map dentro do AE.
- **Deep Glow e Shadow Studio**: você já tem.

## 5. Projeto leve (para não travar o Mac)
- **Pré-comp por cena**, e pré-renderizar cena pronta (substituir pela versão renderizada).
- **Proxies** para vídeo pesado (4K/HEVC do iPhone): ProRes Proxy ou metade da resolução.
- Enquanto anima, deixar desligado o que pesa:
  - motion blur da comp;
  - profundidade de campo;
  - Deep Glow e Shadow Studio (liga só para conferir e para renderizar);
  - resolução do preview em Metade ou Um terço.
- **Cache em disco** num SSD rápido, com tamanho grande; limpar quando o preview começar a errar.
  Multi-Frame Rendering ligado. No AE 2025+, o preview usa o cache em disco por padrão.
- Menos efeito empilhado: um ajuste de acabamento no topo vale mais que o mesmo efeito em 20 camadas.
  Expressão pesada (`sourceRectAtTime` em muitas camadas) custa em todo quadro.
- Renderizador 3D Clássico é mais leve que o Avançado quando não há extrusão.
- **Por script**: gerar cenas como pré-comps, ligar motion blur/DOF/efeitos pesados só no fim
  (uma flag no gerador), e nomear camadas para ele achar tudo.

## Fontes
- [Adobe Community — adicionar pinos de marionete por ExtendScript](https://community.adobe.com/questions-529/extendscript-add-deform-puppet-pins-keyframes-values-53950?postid=816574#post816574)
- [Adobe Community — criar pino programaticamente](https://community.adobe.com/questions-529/create-puppet-pin-programmatically-29303)
- [Adobe Help — Marionete](https://helpx.adobe.com/after-effects/using/animating-puppet-tools.html)
- [Pond5 — profundidade 3D em fotos 2D](https://blog.pond5.com/3570-after-effects-video-tutorials-adding-3d-depth-to-2d-pictures/)
- [aejuice — paralaxe no AE](https://aejuice.com/blog/how-to-create-a-parallax-effect-in-after-effects/)
- [ActionVFX — projeção 2D para 3D](https://www.actionvfx.com/blog/how-to-create-2d-to-3d-projections-in-after-effects?locale=en)
- [Adobe Help — melhorar desempenho](https://helpx.adobe.com/uk/after-effects/using/improve-performance.html)
- [Vagon — render mais rápido](https://vagon.io/blog/tips-for-faster-rendering-in-after-effects)
