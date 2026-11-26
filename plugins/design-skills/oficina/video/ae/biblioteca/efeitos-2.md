# Biblioteca de efeitos do AE 2026 — parte 2

Categorias: Distorcer, Perspectiva, Estilizar, Gerar, Simulação, Transição, Canal 3D, Texto,
Vídeo imersivo, Cinema 4D, Boris FX Mocha, Plugin Everything e os efeitos SEM categoria
(pseudoefeitos do `PresetEffects.xml`). Fonte da lista: `efeitos-instalados.txt`.

Formato: **nome PT** `matchName` — o que faz · parâmetros que importam · uso em motion · truque.
⭐ = um dos 20 mais úteis desta parte.

ExtendScript: `layer.property("ADBE Effect Parade").addProperty("<matchName>")`. Endereçar parâmetro
por índice (`fx.property(3)`) ou pelo matchName do parâmetro (`"ADBE Turbulent Displace-0001"` etc.),
nunca pelo nome exibido: a interface está em português e o nome muda com o idioma.

## Os 20 ⭐ desta parte
1. Deslocamento turbulento · 2. Mapa de deslocamento · 3. Transformar · 4. CC Power Pin ·
5. Deslocamento (Offset) · 6. Distorção de onda · 7. Sombra projetada · 8. Brilho (Glow) ·
9. Deep Glow 2 · 10. Shadow Studio 3 · 11. Mosaico de movimento · 12. Degradê de gradientes ·
13. Preenchimento · 14. Traçado · 15. CC Light Rays · 16. CC Particle World · 17. Abertura linear ·
18. Abertura de gradiente · 19. Controles do contador · 20. Caixa de texto 2D

---

## Distorcer (37)
> Quando pensar: mexer na GEOMETRIA dos pixels sem mexer na cor — ondular, entortar, deformar por mapa,
> repetir, encaixar tela em mockup. É daqui que sai o "orgânico" (turbulência) e o "vidro/líquido"
> (mapa de deslocamento). Quase todos trabalham só dentro do bounding box da camada: dê espaço (pré-comp maior ou "Recolher transformações" desligado).

- ⭐ **Deslocamento turbulento** `ADBE Turbulent Displace` — deforma com ruído fractal. · Quantidade, Tamanho, Complexidade, Evolução (animar ou `time*60`), Fixação (Fixar todas as bordas). · Borda que "respira" em forma/texto, bandeira, tinta, fumaça estilizada, mármore vivo na estátua. · Fixar bordas evita vazamento no quadro; Evolução com loop (Opções de evolução > Ciclo) dá loop perfeito para reels.
- ⭐ **Mapa de deslocamento** `ADBE Displacement Map` — desloca pixels pela luminância/canal de OUTRA camada. · Camada do mapa, Usar p/ deslocamento horiz./vert. (canal), Deslocamento máx., "Envolver pixels". · Vidro/refração sobre UI, glitch por faixas, texto passando atrás de vidro canelado, calor. · O mapa é lido SEM efeitos/máscaras: pré-comp o mapa. Mapa = Fractal Noise desfocado → refração suave; gradiente linear → "esticar" direcional.
- ⭐ **Transformar** `ADBE Geometry2` — transformação completa (âncora, posição, escala, inclinação, rotação, opacidade) como efeito. · Escala, Inclinação, Eixo de inclinação, Opacidade, "Usar ângulo do obturador da composição" + Ângulo do obturador. · Motion blur real em camada pré-compostada ou em ordem específica de efeitos; animar escala DEPOIS de um efeito. · Desmarque "Usar ângulo do obturador da comp" e ponha 180–360°: motion blur por efeito sem ligar o blur da comp. Transformar múltiplos empilhados = "echo" de posição.
- ⭐ **CC Power Pin** `CC Power Pin` — 4 cantos com perspectiva correta (melhor que Posicionar borda). · Top Left/Right, Bottom Left/Right, Perspective, Expansion, Unstretch. · Encaixar tela de app num celular/monitor, cartaz em parede, UI em estátua/cenário. · Tracke com Mocha AE e cole os cantos; "Expansion" evita borda fina de antialias.
- ⭐ **Deslocamento** `ADBE Offset` — rola a imagem com "envolver" (tile infinito). · Deslocar centro para, Mesclar com original. · Fundo de padrão/texto infinito rolando, ticker, textura que anda. · `[time*200, value[1]]` no centro = rolagem contínua sem emenda.
- ⭐ **Distorção de onda** `ADBE Wave Warp` — onda senoidal/quadrada/etc. contínua. · Tipo de onda, Altura, Largura, Direção, Velocidade, Fixação. · Bandeira, texto "líquido", linha ondulada viva, glitch com onda quadrada. · Velocidade anima sozinha (sem keyframe); fixar bordas para manter logo parado nas pontas.
- **Ampliar** `ADBE Magnify` — lupa circular/quadrada. · Centro, Ampliação, Tamanho, Suavidade da borda, Modo de mesclagem. · Destacar detalhe de UI/print ("zoom no botão"). · Mais barato que duplicar e escalar.
- **Ampliação com preservação de detalhes** `ADBE Upscale` — upscale inteligente. · Escala, Redução de ruído. · Ampliar footage pequena/print de baixa resolução. · Pesado; renderize e substitua.
- **CC Bend It** `CC Bend It` — dobra a camada entre dois pontos. · Bend, Start, End, Render Prime. · Entortar texto/objeto como borracha, "pendurar" elemento. · Anime Bend com overshoot para squash-and-stretch fake.
- **CC Bender** `CC Bender` — dobra com base e topo, estilo "entortar tronco". · Amount, Style (Bend/Marilyn/Sharp/Boxer), Top, Base. · Personagens planos balançando, planta, mascote.
- **CC Blobbylize** `CC Blobbylize` — transforma em gosma/relevo líquido a partir de mapa. · Blob Layer, Softness, Cut Away, Light. · Metaball/gota líquida em texto; pouco usado.
- **CC Flo Motion** `CC Flo Motion` — suga/empurra pixels para 2 pontos (buraco negro). · Knot 1/2, Amount, Tile edges. · Transição de "sugar" imagem, efeito vórtice.
- **CC Griddler** `CC Griddler` — corta em ladrilhos com rotação. · Horizontal/Vertical Scale, Tile Size, Rotation, Cut Tiles. · Transição em mosaico, visual "quebrado em peças".
- **CC Lens** `CC Lens` — lente olho-de-peixe/esfera. · Center, Size, Convergence. · Bolha de lupa, planeta "tiny planet" com convergência negativa.
- **CC Page Turn** `CC Page Turn` — virar página com verso. · Fold Position, Fold Direction, Fold Radius, Light Direction, Back Page (camada), Back Opacity. · Folhear e-book/apostila, revelar slide seguinte. · Anime Fold Position de canto a canto; verso = pré-comp da próxima página.
- **CC Power Pin** — ver ⭐ acima.
- **CC Ripple Pulse** `CC Ripple Pulse` — ondulação radial que pulsa. · Center, Pulse Level (precisa keyframes!), Time Span, Amplitude. · Onda de impacto em toque/clique na UI. · Sem keyframe em Pulse Level não faz nada.
- **CC Slant** `CC Slant` — inclina (skew) com preenchimento. · Slant, Stretching, Height, Floor. · Texto itálico dinâmico, "velocidade" em tipo.
- **CC Smear** `CC Smear` — arrasta pixels de um ponto a outro (borrão). · From, To, Reach, Radius. · Borrachudo/cartoon, rastro de arrasto de dedo.
- **CC Split** / **CC Split 2** `CC Split` / `CC Split 2` — abre um "rasgo" entre 2 pontos (o 2 permite lados diferentes). · Point A/B, Split (1/2). · Transição de abertura de fenda, revelar por dentro do texto.
- **CC Tiler** `CC Tiler` — repete a camada em grade com escala. · Scale, Center, Blend w. Original. · Mosaico de telas/produtos, efeito "multiplica" no beat.
- **Compensação de ótica** `ADBE Optics Compensation` — adiciona/remove distorção de lente. · Campo de visão, Inverter distorção, Centro. · Casar CG com footage de GoPro; ou lente "fisheye" estilizada em UI.
- **Coordenadas polares** `ADBE Polar Coordinates` — retangular↔polar. · Interpolação, Tipo de conversão. · Transformar linha/gradiente horizontal em círculo, "tiny planet", raios radiais a partir de listras. · Faixas de Fractal Noise + polar = explosão de luz radial.
- **Dissolver (Liquify)** `ADBE LIQUIFY` — pincéis de liquefazer (empurrar, torcer, inchar). · Ferramentas, Tamanho do pincel, Porcentagem de distorção (animável). · Deformação manual pontual; anime a porcentagem 0→100.
- **Distorção de bézier** `ADBE BEZMESH` — borda definida por 4 curvas bézier. · 12 pontos (vértices + tangentes). · Bandeira, cartão flexível, "dobrar" a tela de UI.
- **Distorção de malha** `ADBE MESH WARP` — grade de pontos arrastáveis. · Linhas, Colunas, Qualidade. · Deformação à mão; ruim de montar por script (malha não é keyframável por parâmetro simples).
- **Distorção (Warp)** `ADBE WRPMESH` — os estilos de "Warp" do Photoshop/Illustrator (arco, bandeira, peixe, inflar). · Estilo, Eixo, Dobra, Distorção H/V. · Texto em arco/bandeira sem converter; anime Dobra.
- **Esferizar** `ADBE Spherize` — bojo esférico. · Raio, Centro. · Lente de bolha, "respira" em logo.
- **Espelho** `ADBE Mirror` — reflete por uma linha. · Centro de reflexão, Ângulo. · Simetria, reflexo, caleidoscópio simples.
- **Estabilizador de distorção** `ADBE SubspaceStabilizer` — estabiliza footage tremida (Warp Stabilizer). · Suavidade, Método, Enquadramento. · Estabilizar gravação de celular antes de encaixar UI. · Precisa de análise (não roda direto por script de forma confiável); evite em pré-comp com efeitos.
- **Mancha** `ADBE SCHMEAR` — arrasta região definida por máscara para outra máscara. · Máscara de origem/destino, Porcentagem de manchas. · Deformar uma parte (ex.: esticar braço). Raro.
- **Ondulação** `ADBE Ripple` — ondas concêntricas contínuas (água). · Raio, Centro, Tipo de conversão, Velocidade, Largura, Altura. · Gota na água, efeito de "sinal".
- **Posicionar borda** `ADBE Corner Pin` — 4 cantos (sem correção de perspectiva completa). · 4 cantos. · É o que o tracker 2D/Mocha gera por padrão. · Prefira CC Power Pin para mockup.
- **Remodelar** `ADBE RESHAPE` — morph entre máscaras. · Máscara de origem/destino/limite, Porcentagem. · Morph de formas; hoje melhor com shape layers.
- **Reparo do efeito rolling shutter** `ADBE Rolling Shutter` — corrige "gelatina" de CMOS. Só utilitário.
- **Saliência** `ADBE Bulge` — inflar local elíptico. · Raio H/V, Centro, Altura. · Lente de "pressionar botão", pulsar detalhe.
- **Twirl (Legacy)** `ADBE Twirl` — redemoinho. · Ângulo, Raio, Centro. · Transição de redemoinho, vórtice.

## Perspectiva (10)
> Quando pensar: dar VOLUME e ASSENTO — sombra, chanfro, esfera/cilindro fake-3D, rastrear câmera de
> filmagem para colar elementos no cenário. Para sombra bonita de verdade, o Shadow Studio 3 (Plugin
> Everything) supera tudo aqui.

- **Bordas de chanfro** `ADBE Bevel Edges` — chanfro reto nas bordas da camada (retângulo). · Espessura, Ângulo/Intensidade da luz. · Botão/placa "física" antiga. Datado.
- **CC Cylinder** `CC Cylinder` — enrola a camada num cilindro 3D. · Radius, Position, Rotation XYZ, Render (Full/Outside/Inside), Light, Shading. · Rótulo de lata/garrafa, texto girando em tambor, carrossel. · Camada de texto larga + Rotation Y animado = letreiro giratório infinito.
- **CC Environment** `CC Environment` — mapeia ambiente (reflexo) numa camada. Raro.
- **CC Sphere** `CC Sphere` — enrola a camada numa esfera. · Radius, Rotation, Light, Shading, Render. · Planeta/globo a partir de mapa-múndi, bola com logo. · Mapa equiretangular 2:1 fica sem emenda.
- **CC Spotlight** `CC Spotlight` — refletor cônico sobre a camada. · From, To, Cone, Feather, Height, Render (Light Only/Light & Shadow). · Holofote de palco, "iluminar" o produto; vinheta dirigida.
- **Chanfro alfa** `ADBE Bevel Alpha` — chanfro pelo alfa (funciona em texto/forma). · Espessura da borda, Ângulo da luz, Intensidade. · Leve relevo em letra/ícone, moeda, selo. · Espessura 1–2 px + intensidade baixa dá "embossed" sutil que não parece 2005.
- **Controlador de câmera 3D** `ADBE 3D Tracker` — rastreia a câmera da filmagem e cria câmera + nulos. · Análise, Tipo de câmera, Tamanho do alvo, Criar câmera/texto/sólido. · Colar texto/UI/cartaz no chão ou na parede do cenário real. · Requer análise interativa; por script só se aplica, a análise tem de rodar no app.
- ⭐ **Sombra projetada** `ADBE Drop Shadow` — sombra pelo alfa. · Cor, Opacidade, Direção, Distância, Suavidade, Somente sombra. · Card de UI, texto sobre foto, objeto recortado. · Sombra em camadas (2 efeitos: uma curta/escura + uma longa/suave) parece real; "Somente sombra" + camada separada permite distorcer a sombra no chão.
- **Sombra radial** `ADBE Radial Shadow` — sombra a partir de uma fonte de luz pontual (cresce com a distância). · Fonte de luz, Distância de projeção, Suavidade, Renderizar (Regular/Borda de vidro). · Sombra projetada numa parede por luz próxima; "Borda de vidro" colore com a própria camada.
- **Óculos 3D** `ADBE 3D Glasses2` — combina visão esquerda/direita (anáglifo). · Visão esquerda/direita, Visualização 3D. · Anáglifo vermelho/ciano estilizado em pôster retrô.

## Estilizar (25)
> Quando pensar: ACABAMENTO e TEXTURA — brilho, posterização, bordas ásperas, mosaicos, vinheta,
> vidro. É onde mora o "look". Cuidado: é também onde mora o look datado (entalhe, cartoon, traçados de pincel).

- ⭐ **Brilho (Glow)** `ADBE Glo2` — brilho a partir das áreas claras. · Com base em (canal alfa/cor), Limite, Raio, Intensidade, Operação, Cores de brilho (A&B), Dimensões. · Neon de texto/UI, luz de tela, destaque de número. · Empilhar 2–3 Glow (raio pequeno forte + raio grande fraco) imita bloom real; mas o Deep Glow 2 faz isso melhor e físico.
- **CC Block Load** `CS BlockLoad` — carrega a imagem em blocos progressivos (como JPEG progressivo). · Completion, Scanlines, Start Cleared. · Imagem "carregando" em interface retrô/tech.
- **CC Burn Film** `CC Burn Film` — filme queimando com buracos. · Burn, Center, Random Seed. · Transição de película queimando.
- **CC Glass** `CC Glass` — relevo de vidro pela luminância (de si ou outra camada). · Bump Map, Softness, Height, Displacement, Light. · Texto de vidro/gel, vidro canelado em UI. · Bump = texto desfocado dá letra "inflada" de vidro.
- **CC HexTile** `CS HexTile` — ladrilhos hexagonais. · Radius, Center, Rotate, Smearing. · Textura tech de colmeia.
- **CC Kaleida** `CC Kaleida` — caleidoscópio. · Center, Size, Mirroring, Rotation. · Fundos abstratos em loop, vinheta psicodélica.
- **CC Mr. Smoothie** `CC Mr. Smoothie` — remapeia cores num fluxo suave por amostragem de 2 pontos. · Flow layer, Smoothness, From/To. · Gradientes psicodélicos; raro.
- **CC Plastic** `CC Plastic` — relevo plástico/brilhante. · Bump Layer, Height, Light, Shading. · Texto "de plástico" 2D.
- **CC RepeTile** `CC RepeTile` — expande a camada repetindo (espelhado ou não) para fora dos limites. · Expand Right/Left/Down/Up, Tiling (Repeat, Checker Flip, Unfold...). · Estender fundo curto para 9:16, preencher bordas ao dar zoom out. · Mais útil que parece: "Unfold" esconde a emenda.
- **CC Threshold** / **CC Threshold RGB** `CC Threshold` / `CC Threshold RGB` — limiar P&B (ou por canal) com mesclagem. · Threshold, Channel, Blend w. Original. · Look carimbo/xerox, máscara rápida.
- **CC Vignette** `CS Vignette` — vinheta. · Amount, Angle of View, Center, Pin Highlights. · Focar o centro. Uma vinheta leve basta.
- **Cartoon** `ADBE Cartoonify` — simplifica em áreas lisas + contorno. · Renderizar, Raio de detalhe, Limite de detalhe, Preenchimento, Borda. · Estilizar footage em "desenho". Tende a slop.
- **Dispersão** `ADBE Scatter` — espalha pixels aleatoriamente (granulado). · Quantidade de dispersão, Grão, Randomizar a cada quadro. · Borda "estourada", desintegração leve.
- **Entalhe de cor** / **Entalhe** `ADBE Color Emboss` / `ADBE Emboss` — relevo. · Direção, Relevo, Contraste. · Textura de papel em mapa; datado como look.
- **Limite** `ADBE Threshold2` — P&B por limiar. · Nível. · Mapa para deslocamento/matte, look de xerox.
- **Localizar bordas** `ADBE Find Edges` — contorno tipo desenho. · Inverter, Mesclar. · Linhas de "esboço" de estátua/cenário; base para mapa de deslocamento.
- **Luz de estroboscópio** `ADBE Strobe` — pisca cor/transparência em intervalos. · Cor, Duração, Período, Probabilidade aleatória. · Flash de balada/glitch rápido. Cuidado com fotossensibilidade.
- ⭐ **Mosaico de movimento** `ADBE Tile` — repete a camada em grade além dos limites, com espelhamento. · Centro, Largura/Altura do mosaico, Largura/Altura da saída, Bordas espelhadas, Fase. · Fundo de padrão infinito, preencher borda quando a camada anda/gira (evita ver o fim da imagem), "Bordas espelhadas" + saída 300% = zoom/shake sem borda preta. · Dupla clássica: Motion Tile antes do Transformar.
- **Mosaico** `ADBE Mosaic` — pixeliza em blocos. · Blocos H/V, Cores nítidas. · Censura, transição pixelada, look 8-bit.
- **Posterizar** `ADBE Posterize` — reduz níveis por canal. · Nível. · Look gráfico/serigrafia; posterizar mapa de deslocamento dá degraus.
- **Texturizar** `ADBE Texturize` — aplica relevo de outra camada. · Camada de textura, Direção da luz, Contraste, Posicionamento (mosaico/centralizar/esticar). · Textura de papel/tela sobre tipo.
- **Tornar bordas ásperas** `ADBE Roughen Edges` — borda irregular com fractal. · Tipo de borda (Áspera, Ferrugem, Corroer...), Largura, Nitidez, Escala, Complexidade, Evolução. · Texto carimbado/tinta, logo "gasto", transição com borda comida. · Evolução animada + Largura grande = bordas de chama/tinta vivas.
- **Traçados de pincel** `ADBE Brush Strokes` — look pintado. · Ângulo, Tamanho, Comprimento, Densidade. · Look aquarela genérico; evite.

## Gerar (26)
> Quando pensar: CRIAR pixel do nada — gradiente de fundo, cor chapada, contorno de máscara, escrita à mão,
> raios de luz, formas de onda de áudio, grades. É a caixa de ferramentas de fundo e de "desenhar em cima".
> Aplique num sólido (ou em ajuste) e use o modo "Original/Mesclar" para compor por cima da camada.

- **CC Glue Gun** `CC Glue Gun` — pinta um rastro "gel" pelo caminho do pincel. · Brush Position (animar), Stroke Width, Density, Time Span, Reflection. · Rastro gosmento; raro.
- **CC Light Burst 2.5** `CC Light Burst 2.5` — raios que explodem a partir de um ponto (pelo brilho da camada). · Center, Intensity, Ray Length, Burst (Straight/Fade/Center). · Texto/logo "irradiando", entrada de impacto. · Anime Ray Length 0→valor na entrada.
- ⭐ **CC Light Rays** `CC Light Rays` — raios volumétricos (god rays) a partir das áreas claras. · Intensity, Center, Radius, Warp Softness, Shape (Round/Square), Color from Source, Allow Brightening, Transfer Mode. · Luz atravessando letras, feixe atrás da estátua, brilho de produto. · Center animado lento (ou ligado a um nulo) dá parallax de luz; baixe Intensity e use modo Add em pré-comp separada.
- **CC Light Sweep** `CC Light Sweep` — faixa de brilho que passa (reflexo de vidro). · Center, Direction, Shape (Linear/Smooth/Sharp), Width, Sweep Intensity, Edge Intensity/Thickness, Light Reception (Add/Composite/Cutout). · "Brilho de cartão/botão" passando, reflexo em logo metálico, CTA chamando atenção. · Animar Center fora→fora em 0,6–0,8 s com easing; Edge Intensity dá contorno luminoso junto.
- **CC Threads** `CS Threads` — trama de tecido. · Width, Height, Overlaps, Direction, Coverage, Shadowing. · Textura de tecido/cesta.
- **Círculo** `ADBE Circle` — círculo/anel. · Centro, Raio, Borda (Nenhuma/Raio de borda/Espessura...), Difusão, Inverter, Cor, Modo de mesclagem. · Anel de pulso, máscara circular animável por parâmetro. · Mais fácil de keyframar por script que máscara.
- ⭐ **Degradê de gradientes (Ramp)** `ADBE Ramp` — gradiente linear ou radial de 2 cores. · Início/Fim do gradiente (pontos), Cor inicial/final, Forma (Linear/Radial), Dispersão do gradiente (dither), Mesclar com original. · Fundo de anúncio, mapa para Abertura de gradiente, mapa de deslocamento, sombra de chão. · Dispersão 5–20 mata a banda (dither); em 8 bpc sempre faça isso ou passe a comp para 16 bpc.
- **Elipse** `ADBE ELLIPSE` — elipse com borda suave e cor interna/externa. · Centro, Largura, Altura, Espessura, Suavidade, Cor interna/externa. · Anel/halo luminoso; máscara oval.
- **Escrever em** `ADBE Write-on` — pincel que "escreve" seguindo a posição animada. · Posição do pincel (animar/colar caminho de máscara), Cor, Tamanho, Dureza, Comprimento do traço (seg), Espaçamento, Estilo de pintura (Na imagem original/Revelar imagem original). · Revelar assinatura/letra cursiva, "desenhar" um sublinhado. · Cole o caminho da máscara em Posição do pincel; "Revelar imagem original" usa a própria camada como máscara de revelação.
- **Espectro de áudio** `ADBE AudSpect` — barras/linhas de espectro reagindo ao áudio. · Camada de áudio, Ponto inicial/final ou Caminho, Frequência inicial/final, Faixas de frequência, Altura máxima, Espessura, Suavidade, Exibir opções (Digital/Analógico linhas/pontos), Lado. · Visualizador de podcast/reels, "onda" de voz em chamada. · Faixas 32–64 + espessura grande + Digital = barras limpas; caminho circular = visualizador radial.
- **Feixe** `ADBE Laser` — raio de laser/feixe entre 2 pontos. · Ponto inicial/final, Comprimento, Tempo, Espessura inicial/final, Suavidade, Cor interna/externa, 3D. · Linha de luz que "conecta" pontos, tiro de luz.
- **Flash de lente** `ADBE Lens Flare` — flare óptico. · Centro do flare, Brilho, Tipo de lente (50–300, 35, 105 prime). · Brilho sol/lente. O look padrão é reconhecível e datado; prefira Deep Glow ou flare discreto.
- **Forma de onda de áudio** `ADBE AudWave` — forma de onda (osciloscópio) do áudio. · Camada de áudio, Pontos/Caminho, Amostras exibidas, Altura máx., Duração do áudio, Espessura, Suavidade, Opções de exibição. · Linha de voz animada em talking head, podcast.
- **Fractal** `ADBE Fractal` — Mandelbrot/Julia. · Configurações do conjunto, Transformações, Cores. · Fundo abstrato psicodélico; raro. (Ruído fractal fica em Ruído e granulação.)
- **Grade** `ADBE Grid` — grade de linhas. · Âncora, Tamanho a partir de (canto/largura), Borda (espessura), Difusão, Inverter, Cor, Opacidade. · Grid técnico/blueprint de fundo, papel quadriculado, overlay de UI. · Anime Âncora para a grade andar; sobre gradiente em modo Multiplicar.
- **Gradiente de 4 cores** `ADBE 4ColorGradient` — 4 pontos de cor misturados (mesh gradient). · Pontos 1–4, Cores 1–4, Mesclar, Tremulação (jitter), Opacidade. · Fundo "mesh" suave de SaaS, luz ambiente colorida. · Ligar os 4 pontos a `wiggle(0.3,200)` dá fundo vivo e barato; Tremulação >0 reduz banda. (Lembrar a regra: gradiente de verdade é assado, nada de orbe radial gritante.)
- **Lata de tinta** `ADBE Paint Bucket` — preenchimento por tolerância a partir de um ponto (como balde). · Ponto de preenchimento, Seletor (cor/alfa), Tolerância, Traçado (Antialias/Enevoado/Espalhar), Cor. · Colorir desenho de linha (lineart) quadro a quadro.
- **Padrão de células** `ADBE Cell Pattern` — padrão celular procedural (Voronoi). · Padrão de células (Bolhas, Cristais, Placas, Colmeia, Tubular...), Contraste, Dispersão, Tamanho, Deslocamento, Evolução (loop possível). · Textura orgânica, fundo tech, mapa para deslocamento (vidro martelado), cáusticas fake. · "Cristais" + Polar/Deslocamento = vidro estilhaçado; Evolução em ciclo dá loop.
- ⭐ **Preenchimento (Fill)** `ADBE Fill` — pinta a camada inteira (ou máscaras) de uma cor, preservando alfa. · Máscara, Todas as máscaras, Cor, Inverter, Difusão H/V, Opacidade. · Recolorir logo/ícone/texto/footage recortada (silhueta), trocar cor da marca por script num único ponto. · Ligar a Cor a um Controle de cor num nulo "MARCA" = trocar paleta do projeto inteiro.
- **Preenchimento com conta-gotas** `ADBE Eyedropper Fill` — cor média amostrada de um ponto da própria camada. · Ponto de amostragem, Raio, Cor média de pixel. · Tirar cor dominante (hoje `sampleImage()` na expressão é mais flexível).
- **Quadriculado** `ADBE Checkerboard` — tabuleiro. · Âncora, Tamanho, Difusão, Cor, Opacidade, Modo. · Padrão de fundo, transição em xadrez (animando tamanho), textura de "transparência".
- **Ondas de rádio** `APC Radio Waves` — ondas concêntricas emitidas (formas que crescem e somem). · Ponto de produção, Parâmetros definidos em (Cada quadro/Nascimento), Tipo de onda (Polígono/Máscara/Contornos de imagem), Frequência, Expansão, Duração, Cor, Opacidade inicial/final, Largura. · Pulso de "sinal"/notificação, radar, eco a partir de ícone. · Tipo "Máscara" emite ondas com o formato do logo.
- **Rabisco (Scribble)** `ADBE Scribble Fill` — preenche a máscara com rabisco animado. · Máscara, Preenchimento (dentro/borda), Cor, Ângulo, Largura, Espaçamento, Início/Fim, Oscilações/segundo. · Destaque "à mão" em texto/print, estética doodle. · Animar Fim 0→100 = rabisco se desenhando.
- **Relâmpago avançado** `ADBE Lightning 2` — raio elétrico. · Tipo (Direção/Rompimento/Vertical...), Origem, Direção, Condutividade, Detalhe, Ramificação, Cor do brilho, Obstáculo (alfa). · Energia/eletricidade em logo; raio contornando texto com "Obstáculo".
- ⭐ **Traçado (Stroke)** `ADBE Stroke` — contorna máscara(s) com pincel animável. · Caminho, Todas as máscaras/Sequencialmente, Cor, Tamanho, Dureza, Opacidade, Início/Fim, Espaçamento, Estilo (Na imagem original/Revelar). · Linha que se desenha ao redor de card/botão/estátua, sublinhado animado, rota em mapa. · Em shape layer use Aparar caminhos; Stroke vale quando o contorno é máscara em footage. Animar Fim e Início com defasagem = segmento viajando.
- **Vegas** `APC Vegas` — "luzes de letreiro" correndo ao longo do contorno (da imagem ou máscara). · Traçado (Contornos da imagem/Máscara), Segmentos, Comprimento, Rotação (animar), Cor, Largura, Dureza, Opacidade inicial/meio/final. · Luzes de marquise, "formiguinhas" contornando logo, borda de card com luz correndo. · Anime Rotação com `time*…` para loop; Segmentos=1 com comprimento curto = cometa percorrendo a borda (look "border beam" de SaaS).

## Simulação (18)
> Quando pensar: PARTÍCULA e FÍSICA sem plugin pago — chuva, neve, bolhas, estilhaçar, cartas que se
> viram, espuma, água. Tudo é pesado e muitos têm cara de "efeito de AE"; use com parcimônia e sempre
> em pré-comp dedicada. Para partícula séria, Trapcode Particular (se instalado) > CC Particle World.

- **Animação de partículas (Particle Playground)** `ADBE Playgnd` — partículas por canhão/grade, com física por mapa de camada; também explode texto/camada. · Canhão, Grade, Explosão de camada, Explosão de partícula, Mapa de camada, Gravidade, Repelir, Parede, Mapeadores de propriedade. · Chuva de letras/ícones, texto que se desfaz. · "Mapa de camada" usa uma pré-comp (ícone) como partícula. Lento e antigo.
- **CC Ball Action** `CC Ball Action` — converte a imagem em grade de esferas. · Scatter, Rotation Axis, Rotation, Twist Angle, Grid Spacing, Ball Size. · Transição de "desfazer em bolinhas", look pontilhado 3D.
- **CC Bubbles** `CC Bubbles` — bolhas de sabão subindo com a textura da camada. · Bubble Amount, Speed, Wobble, Bubble Size, Reflection Type. · Fundo divertido; raro.
- **CC Drizzle** `CC Drizzle` — gotas de chuva caindo numa superfície (anéis). · Drip Rate, Longevity, Rippling, Displacement, Ripple Height. · Superfície de água com chuva.
- **CC Hair** `CC Hair` — pelos/cabelo crescendo do alfa. · Length, Thickness, Density, Hairfall Map, Gravity, Light. · Letra peluda/grama estilizada.
- **CC Mr. Mercury** `CC Mr. Mercury` — blobs de líquido (mercúrio) emitidos. · Radius X/Y, Producer, Direction, Velocity, Birth Rate, Longevity, Gravity, Blob Birth/Death Size, Animation, Influence Map. · Líquido/metal escorrendo de logo, gotas grossas.
- **CC Particle Systems II** `CC Particle Systems II` — partículas 2D (fagulhas, explosões). · Birth Rate, Longevity, Producer (Position, Radius), Physics (Animation, Velocity, Gravity, Resistance), Particle (Type, Birth/Death Size, Colors). · Faíscas em clique/impacto, confete simples.
- ⭐ **CC Particle World** `CC Particle World` — partículas em 3D (usa a câmera da comp). · Birth Rate, Longevity, Producer (Position XYZ, Radius XYZ), Physics (Animation: Explosive/Vortex/Fire..., Velocity, Gravity, Extra), Particle (Type: Line, Faded Sphere, Star, Textured Quad/Polygon com Texture Layer, Birth/Death Size, Max Opacity, Colors), Grid & Guides (desligar!). · Poeira no ar sobre estátua/cenário, faíscas, confete 3D com logo, "dust" em fundo escuro, bokeh. · Texture = pré-comp do ícone para chover logos; Gravity 0 + Velocity baixa + Faded Sphere minúsculo = poeira cinematográfica; desligue Grid e Horizon antes de renderizar.
- **CC Pixel Polly** `CC Pixel Polly` — estilhaça a imagem em polígonos que caem. · Force, Gravity, Spinning, Force Center, Direction Randomness, Grid Spacing, Object (Polygon/Textured/Square). · Transição de "quebrar vidro" rápida.
- **CC Rainfall** `CSRainfall` — chuva. · Drops, Size, Scene Depth, Speed, Wind, Variation, Spread, Color, Opacity, Background Reflection. · Chuva sobre footage/cenário. Convincente e leve.
- **CC Scatterize** `CC Scatterize` — espalha pixels ao vento (desintegração). · Scatter, Right/Left Twist, Transfer Mode. · Desintegrar texto ("thanos"); animar Scatter.
- **CC Snowfall** `CSSnowfall` — neve. · Flakes, Size, Variation, Scene Depth, Speed, Wind, Spread, Wiggle, Color. · Neve em peça de fim de ano.
- **CC Star Burst** `CC Star Burst` — campo de estrelas vindo em direção à câmera (warp). · Scatter, Speed, Phase, Grid Spacing, Size, Blend. · Viagem espacial, fundo "hiperespaço".
- **Cáusticos** `APC Caustics` — luz de fundo de piscina. · Inferior/Água (camada de superfície, geralmente Universo de onda), Céu, Iluminação, Material. · Luz de água dançando em cenário/estátua. Use com Wave World como mapa.
- **Dança de cartas (Card Dance)** `APC CardDanceCam` — divide a camada em cartas que se movem por mapas de gradiente. · Linhas/Colunas, Camada de trás, Camada de gradiente 1/2, Posição/Rotação/Escala XYZ (fonte + multiplicador), Câmera. · Mosaico que "ondula" em 3D, logo formado por peças. · Gradiente animado como fonte = onda de cartas.
- **Espuma** `APC Foam` — bolhas físicas (produtor, fluxo, mapa). · Produtor, Bolhas, Física, Mapa de fluxo, Renderizar. · Bolhas/espuma; raro.
- **Romper (Shatter)** `APC Shatter` — estilhaça a camada em peças 3D (vidro, tijolo, formas personalizadas). · Visualizar (Renderizado!), Forma (padrão, Repetições, Extrusão), Força 1/2 (posição, profundidade, raio, intensidade), Gradiente, Física (gravidade, rotação), Texturas, Câmera. · Explodir logo/texto, vidro quebrando revelando a próxima cena. · Visualizar vem em "Wireframe" por padrão: mude para "Renderizado" (índice 1) por script. Mapa de forma personalizada = quebrar no desenho que quiser.
- **Universo de onda (Wave World)** `APC Wave World` — simula superfície de água e gera um MAPA de altura (cinza). · Exibir, Controles de grade, Produtor 1/2 (tipo, posição, amplitude, frequência), Simulação. · Não é para ser visto: serve de mapa para Cáusticos ou Mapa de deslocamento (ondulação realista em vidro/UI).

## Transição (17)
> Quando pensar: REVELAR ou ESCONDER uma camada ao animar "Conclusão da transição" 0→100%. Todas agem na
> camada onde estão (tornam pixels transparentes); a cena de baixo aparece. Para revelar texto/UI com
> forma: Abertura linear, de gradiente e radial resolvem 90% dos casos.

- ⭐ **Abertura linear** `ADBE Linear Wipe` — varre numa direção. · Conclusão da transição, Ângulo, Difusão. · Revelar texto/linha/barra de progresso/gráfico de barras, wipe de cena. · Difusão alta = revelação suave "gradiente"; ângulo 90° + difusão 0 = barra crescendo.
- **Abertura da íris** `ADBE IRIS_WIPE` — abre em polígono/estrela a partir do centro. · Centro, Pontos da íris, Raio externo/interno, Rotação, Difusão. · Transição em forma de estrela/hexágono.
- **Abertura de cartão (Card Wipe)** `APC CardWipeCam` — vira a imagem em cartas 3D revelando a camada de trás. · Conclusão, Largura da transição, Camada de trás, Linhas/Colunas, Ordem de virada, Eixo, Direção, Tremulação de posição/rotação, Câmera. · Painel "flip" de aeroporto, mudar de produto em cartas. · Linhas=1 + muitas colunas = persiana 3D; tremulação dá estilhaço.
- ⭐ **Abertura de gradiente** `ADBE Gradient Wipe` — revela pela luminância de uma camada-mapa (escuro some primeiro). · Conclusão, Suavidade da transição, Camada de gradiente, Posicionamento (Esticar/Centralizar/Mosaico), Inverter. · Revelação orgânica por ruído (Fractal Noise), por gradiente radial, por textura de tinta/papel; transição "queimando". · O mapa pode ser qualquer pré-comp: texto borrado → revela com a forma das letras.
- **Abertura radial** `ADBE Radial Wipe` — varredura em ângulo (relógio). · Conclusão, Ângulo inicial, Centro, Abertura (Horário/Anti-horário/Ambos), Difusão. · Gráfico de pizza/anel de progresso, timer, revelar ícone circular. · Em anel (círculo + Stroke) vira "loading" em 1 efeito.
- **CC Glass Wipe** `CC Glass Wipe` — transição com refração de vidro por mapa. · Completion, Layer to Reveal, Gradient Layer, Softness, Displacement Amount. · Transição "líquida" elegante entre cenas.
- **CC Grid Wipe** `CC Grid Wipe` — revela em grade de losangos/quadrados. · Completion, Center, Rotation, Border, Tiles, Shape. · Transição geométrica.
- **CC Image Wipe** `CC Image Wipe` — como Gradient Wipe com mapa de outra camada e canal. Alternativa.
- **CC Jaws** `CC Jaws` — fecha/abre com dentes (serrilhado). · Completion, Center, Direction, Height, Width, Shape (Spikes/RoboJaw/Block/Waves). · Transição "mordida"/zigue-zague.
- **CC Light Wipe** `CC Light Wipe` — wipe com borda luminosa. · Completion, Center, Intensity, Shape (Doors/Round/Square), Direction, Color from Source. · Revelação com clarão; pode parecer datado.
- **CC Line Sweep** `CS LineSweep` — revela em linhas diagonais (listras). · Completion, Direction, Thickness, Slant, Flip Direction. · Transição listrada estilo broadcast.
- **CC Radial ScaleWipe** `CC Radial ScaleWipe` — abre um buraco circular que empurra/escala a imagem. · Completion, Center, Reverse. · Transição "portal".
- **CC Scale Wipe** `CC Scale Wipe` — estica a imagem numa direção enquanto some. · Stretch, Center, Direction. · Transição de "velocidade".
- **CC Twister** `CC Twister` — torce a camada como fita revelando o verso. · Completion, Backside (camada), Shading, Center, Axis. · Virar card/banner mostrando o verso.
- **CC WarpoMatic** `CC WarpoMatic` — transição por warp com base em luminância/contraste entre duas camadas. · Completion, Layer to Reveal, Reactor, Smoothness, Warp Amount/Direction. · Morph abstrato entre imagens.
- **Dissolver em bloco** `ADBE Block Dissolve` — some em blocos aleatórios. · Conclusão, Largura/Altura do bloco, Difusão. · Glitch/pixel transition, texto "carregando".
- **Venezianas** `ADBE Venetian Blinds` — listras que fecham. · Conclusão, Direção, Largura, Difusão. · Revelar em listras (com Largura grande e Direção animada fica menos clichê).

## Canal 3D (8)
> Quando pensar: você tem um render 3D (EXR multicanal do C4D/Blender) e quer mexer depois — isolar
> objeto por ID/matte, profundidade de campo e névoa pelo Z. Sem render 3D com passes, esta categoria não
> faz nada. Hoje o fluxo moderno é EXR + Cryptomatte.

- **Cryptomatte** `Cryptomatte` — isola objetos/materiais de um EXR com Cryptomatte (clique para escolher). · Layer (camada crypto), Selection/Matte list, Output (Colors/Matte/Preview). · Recolorir um objeto do render, pôr glow só no produto, pôr texto atrás de um objeto 3D. · Precisa do EXR com os canais crypto no mesmo arquivo; lista de matte é texto, dá para setar por script.
- **EXtractoR** `EXtractoR` — extrai qualquer canal/pass do EXR para RGB(A). · Channel Info (Layers), Red/Green/Blue/Alpha channel, Black/White Point, UnMult. · Separar beauty/specular/AO/normal para compor à mão.
- **Extrair canal 3D** `ADBE AUX CHANNEL EXTRACT` — versão Adobe antiga (RLA/RPF). Use EXtractoR.
- **Fosco de ID** `ADBE ID MATTE` — matte por Object/Material ID (RPF). Antigo; use Cryptomatte.
- **Fosco de profundidade** `ADBE DEPTH MATTE` — matte por Z (RPF). Antigo.
- **IDentifier** `IDentifier` — matte por ID de objeto/material de EXR (pass de ID). · Channel Info, Mode, ID. · Alternativa ao Cryptomatte quando o render tem pass ID.
- **Nevoeiro 3D** `ADBE FOG_3D` — névoa pela profundidade (RPF). · Cor, Início/Fim da profundidade, Densidade, Camada de gradiente. · Atmosfera em render 3D; antigo.
- **Profundidade de campo** `ADBE DEPTH FIELD` — desfoque por Z (RPF). Antigo. Para DOF em 2D use Desfoque de lente/Câmera com mapa de profundidade.

## Texto (2)
> Quando pensar: quase nunca — são geradores antigos. Para número animado use os Controles do contador
> (sem categoria, abaixo) ou `Source Text` com expressão.

- **Números** `ADBE Numbers2` — gera número/data/hora/hex aleatório ou sequencial. · Tipo (Número, Hora, Data numérica, Hexadecimal...), Valor/Deslocamento/Máximo aleatório, Casas decimais, Data atual. · Número girando "aleatório" estilo HUD. · Definir fonte abre diálogo modal: evite por script; texto com expressão é melhor.
- **Timecode** `ADBE Timecode` — queima timecode/quadro na imagem. · Modo de exibição, Origem (Composição/Camada/Personalizada), Unidades, Cor. · Burn-in para aprovação de edição; overlay "REC" estético.

## Vídeo imersivo (12)
> Quando pensar: footage 360°/VR equiretangular. Os efeitos comuns (desfoque, glow) criam emenda na borda
> do 360; estes "entendem" a esfera. Em peça plana, o único realmente útil é **Plano para esfera /
> Esfera para plano** para truques de câmera. Todos vieram da Mettle SkyBox.

- **Anomalia digital para VR** `Mettle SkyBox Digital Glitch` — glitch sem emenda em 360. · Distorção, Tipo, Aberração de cor, Semente. · Glitch em vídeo VR; em plano, use glitch comum.
- **Brilho para VR** `Mettle SkyBox Glow` — glow sem emenda 360.
- **Conversor de VR** `Mettle SkyBox Converter` — converte entre layouts (equiretangular, cubemap, lado a lado). · Entrada/Saída, Layout 3D. · Montar cubemap/equiretangular.
- **Desfoque para VR** `Mettle SkyBox Blur` — desfoque sem emenda.
- **Desvios cromáticos para VR** `Mettle SkyBox Chromatic Aberrat` — aberração cromática sem emenda.
- **Eliminação de ruído para VR** `Mettle SkyBox Denoise` — redução de ruído 360.
- **Esfera de rotação para VR** `Mettle SkyBox Rotate Sphere` — gira o mundo 360 (tilt/pan/roll). · Inclinação X, Panorâmica Y, Rolagem Z. · Nivelar horizonte; em plano, girar um fundo equiretangular = "câmera girando" num cenário gerado.
- **Esfera para plano para VR** `Mettle SkyBox Viewer` — mostra um recorte plano (câmera virtual) de um 360. · FOV, Pan/Tilt/Roll. · Tirar de um 360 (ou panorama gerado por IA) um plano com câmera animada: pan de câmera em cenário/estátua sem 3D. · Truque: gerar cenário equiretangular 2:1 e animar pan aqui = movimento de câmera convincente.
- **Gradientes de cores para VR** `Mettle SkyBox Color Gradients` — gradiente de cores em 360 sem emenda.
- **Nitidez para VR** `Mettle SkyBox Sharpen` — nitidez sem emenda.
- **Plano para esfera para VR** `Mettle SkyBox Project 2D` — projeta uma camada plana (texto, logo) dentro do mundo 360. · Posição (lat/long), Escala, Rotação. · Colocar texto/UI no vídeo 360.
- **Ruído fractal para VR** `Mettle SkyBox Fractal Noise` — Fractal Noise sem emenda na esfera. · Mesmos parâmetros do Ruído fractal. · Céu/névoa 360; em plano não precisa.

## Cinema 4D (1)
> Quando pensar: trazer cena .c4d para dentro do AE com render ao vivo (Cineware). Na prática, para
> produção por script, renderize fora (EXR) e importe: é mais rápido e previsível.

- **Cineware** `CINEMA 4D Effect` — renderiza um arquivo .c4d na camada. · Renderizador (Standard/Software/Draft/Redshift), Câmera (C4D ou comp), Multi-Pass, Commands (Extract/Add image layers). · Logo 3D extrudado, produto 3D com câmera do AE. · Use "Câmera da composição" para casar com camadas 2D; Draft para trabalhar, Standard só na fila.

## Boris FX Mocha (1)
> Quando pensar: rastrear um PLANO (tela de celular, parede, placa, rosto de estátua) em footage para
> colar coisa em cima ou rotoscopar. É o melhor tracker do pacote.

- **Mocha AE** `mochaAECC` — abre o Mocha (tracker planar) dentro do efeito. · Launch Mocha UI, Tracking Data (Create Track Data, Layer Export To, Apply Export: Corner Pin/Transform), Matte (Apply Matte, Feather, Invert). · Encaixar tela de app em celular filmado, placa na parede, roto de objeto para texto passar atrás. · A análise é interativa (UI do Mocha); por script só dá para aplicar o efeito e depois exportar para um CC Power Pin já pronto. Rastreie superfície plana grande (a tela inteira, não o reflexo).

## Plugin Everything (2)
> Quando pensar: o GLOW e a SOMBRA de verdade. Substituem Brilho/Sombra projetada nativos na maior parte
> dos casos, com resultado físico (linear) e rápido na GPU. Parâmetros conferidos nas strings do binário instalado.

- ⭐ **Deep Glow 2** `PEDG2` — glow físico (inverse-square, em luz linear) com aberração, íris, sujeira de lente e tone mapping. · Radius, Exposure, Threshold/Input (Input Masking, Mask Layer/Mode/Invert), Tint (Color Inner/Outer, Inner/Outer Bias, Inherit Glow Color), Chromatic Aberration (Aberration Channels, Glow/Pixel Aberration), Aspect Ratio/Aspect Angle (glow anamórfico esticado), Iris (Iris Layer, shape de bokeh), Lens Dirt Texture, Tone Mapping, Gamma Correction, Blend Mode, Quality Preset, Buffer Expansion. · Neon de texto/UI, luz de tela em fundo escuro, bloom de produto, número que "acende", brilho em borda de estátua. · Exposure baixa (−2 a 0) e Radius alto = bloom elegante sem estourar; Aspect Ratio alto = raia anamórfica horizontal; aplicar em camada de ajuste sobre tudo = bloom "de câmera". Buffer Expansion evita corte do glow no limite da camada. Pesado com Radius muito alto: suba Quality só no render.
- ⭐ **Shadow Studio 3** `PESS3` — sombras realistas (direcionais, de ponto, longas, internas) com suavidade que aumenta com a distância. · Light Type (direcional/ponto), Light Direction/Light Origin/Point Location, Light Radius, Light Softness, Shadow Length (Auto Shadow Length), Distance, Shadow Offset, Shadow Opacity, Softness, Color/Gradient (Opacity Start/End, Ease Opacity/Softness), Inner Shadow, Inverse Shadow, Shadow Within Light, Fill Mode (Silhouette/Stencil Alpha/Luma), Texture, Blend Mode, Quality Preset, Preset Gallery, Buffer Expansion. · Sombra de card/botão flutuante em UI SaaS, long shadow de ícone, sombra de objeto/estátua recortada "pousada" no chão, texto com sombra suave e direcional. · Sombra que fica mais difusa quanto mais longe do objeto é o que vende realismo (a Sombra projetada nativa não faz); Point light animado passando = sombra girando. Buffer Expansion para a sombra não cortar na borda.

## Sem categoria (107) — pseudoefeitos
> Quando pensar: NÃO são efeitos que processam pixel. São **painéis de controle** (sliders, pontos, menus)
> definidos em `…/aelib.framework/Resources/xml/PresetEffects.xml`. Quem faz o trabalho é a **expressão**
> que o preset `.ffx` (pasta `Presets/`) grava nas propriedades da camada e que lê esses controles.
> Consequência para ExtendScript: `addProperty("ADBE DE Bounce")` sozinho **não anima nada**. Ou aplique o
> preset (`layer.applyPreset(File(".../Presets/Behaviors/Wigglerama.ffx"))`), ou adicione o pseudoefeito e
> escreva você a expressão que lê `effect("Nome")(n)`. Como controle de UI para quem abre o projeto, eles
> são ótimos: agrupam parâmetros com nome, como um rig.
> Por índice: `effect("Bounce")(1)` = 1º parâmetro. O nome da instância é o exibido em PT; renomeie
> (`fx.name = "Salto"`) e referencie pelo nome que você deu.

### A. Comportamentos "DE" (família ADBE DE — 41 variações)
Sem preset de fábrica nesta instalação que os use; servem de rig pronto para expressão própria. Quatro
gatilhos por comportamento: **base** (Atraso + Tempo de ciclo, repete sozinho), **no marcador** (dispara a
cada marcador da camada), **na batida** (lê `Audio Keyframe Layer` — a camada "Amplitude do áudio" criada
por *Converter áudio em quadros-chave* — e dispara acima de `Audio Threshold`), **aleatório** (Atraso mín./máx.).

- **Salto** `ADBE DE Bounce` (+ `…At Marker`, `…On Beat`, `…Random`) — quique amortecido. · Amplitude, Frequência, Decaimento, Atraso, Tempo de ciclo. · Ícone/CTA quicando na entrada, elemento pulando na batida.
- **Salto com tremulação** `ADBE DE Wobble Bounce` (+ 3 variações) — quique + balanço de rotação. · + Wobble Amplitude/Frequency/Decay. · Personagem/mascote, sticker de reels.
- **Pulso** `ADBE DE Pulse` (+ 3) — escala pulsando. · Amplitude, Decaimento, Atraso, Tempo de ciclo. · Botão "respirando", batida no logo.
- **Pulso de opacidade** `ADBE DE Opacity Pulse` (+ 3) — opacidade pisca entre mín./máx. · Min/Max Opacity, Attack, Decay. · Cursor/luz de "gravando", notificação.
- **Oscilar** `ADBE DE Oscillate` (+ 3) — vai-e-vem senoidal amortecido numa direção. · Amplitude, Frequência, Decaimento, Direção. · Objeto flutuando, sacudida de "erro" (shake de campo inválido).
- **Pêndulo** `ADBE DE Pendulum` (+ 3) — rotação de pêndulo amortecida. · Amplitude, Frequência, Decaimento. · Placa pendurada, tag balançando (âncora no topo!).
- **Ziguezague (Jiggle)** `ADBE DE Jiggle` (+ 3) — tremida amortecida. · Amplitude, Frequência, Decaimento. · Reação de impacto, "gelatina" curta.
- **Mola Z** `ADBE DE Z Spring` / **no marcador** `ADBE DE Z Spring At Marker` — mola em profundidade + rotação. · Amplitude, Frequência, Decaimento, Wander Amount, Rotational Amplitude/Frequency. · Card 3D "chegando" com mola.
- **Movimento aleatório** `ADBE DE Random Motion` / **1D** `ADBE DE Random Motion 1D` — deriva aleatória suave entre pontos. · Travel Time (+ variação), Horizontal/Vertical Range, Random Start. · Partículas/ícones flutuando no fundo, poeira manual.
- **Rotação aleatória** `ADBE DE Random Rotation` / **3D** `ADBE DE Random Rotation 3D` · **Escala aleatória** `ADBE DE Random Scale` · **Opacidade aleatória** `ADBE DE Random Opacity` · **Cor de preenc. aleatória** `ADBE DE Random Fill Color` (Base Color + variação de matiz/sat/luz) — mesma lógica de "viajar" entre valores aleatórios. · Grades de ícones vivas, mosaico de cores de marca variando.
- **Seguir** `ADBE DE Follow` — camada segue um líder com atraso (posição/rotação/escala/opacidade), opcional por índice. · Delay, Leader, Based On Index. · Rastro de cópias (eco), texto em cascata, trem de ícones.
- **Enxame** `ADBE DE Swarm` — segue um líder com ruído. · Amplitude, Frequency, Leader. · Enxame de pontos/partículas seguindo o cursor fake.
- **Órbita** `ADBE DE Orbit` / **3D** `ADBE DE Orbit 3D` — gira ao redor de outra camada. · Radius, Frequency, Starting Phase, Layer To Orbit, (Z/X Tilt, Elevation). · Ícones de integração orbitando o logo (clássico de SaaS), satélites.

Expressão-base para "no marcador" (em Escala, lendo o pseudoefeito `Salto`):
```
var fx=effect("Salto"), a=fx(1), f=fx(2), d=fx(3), n=0;
if(marker.numKeys>0){n=marker.nearestKey(time).index; if(marker.key(n).time>time) n--;}
if(n<1) value; else { var t=time-marker.key(n).time;
  value + [1,1]*a*Math.sin(f*t*2*Math.PI)/Math.exp(d*t); }
```

### B. Família "CM" (51) de fábrica (têm preset em `Presets/Behaviors`, `Image - …`, `Transitions - …`)
- **Chocalho** — posição `ADBE CM WigglePosition` · rotação `ADBE CM WiggleRotation` · escala `ADBE CM WiggleScale` · cisalhamento `ADBE CM WiggleShear` · gelatina `ADBE CM WiggleGelatin` — wiggle com Velocidade (wigs/s) e Quantidade. · Handheld fake, tremida viva em sticker/ícone. · Preset: `Behaviors/Chocalho – *.ffx`.
- **Wigglerama** `ADBE CM Wigglerama` — wiggle combinado (posição+rotação+escala) com "nervosismo". · Preset `Behaviors/Wigglerama.ffx`.
- **Fluir ao longo do tempo** `ADBE CM Throw` — deriva constante (Direção, Velocidade px/s). · Parallax lento de fundo. · **Girar ao longo do tempo** `ADBE CM Spin` — rotação constante (graus/s). · Selo/badge girando.
- **Rolagem autom. horizontal/vertical** `ADBE CM AutoscrollHorizontal` / `ADBE CM AutoscrollVertical` — rola a camada (px/s). · Créditos, feed de app rolando, ticker.
- **Apar.+desap. gradual – quad./ms** `ADBE CM FadeInOutFrames` / `ADBE CM FadeInOutmsec` — fade in/out automático nas pontas da camada. · Preset `Behaviors/Aparecimento+desaparecimento gradual – *.ffx`. Útil por script: fade sem keyframe que acompanha o trim da camada.
- **Salto com escala – aleatório / marc. cam.** `ADBE CM ScaleBounceRandom` / `ADBE CM ScaleBounceMarkers` — pulo de escala por chance ou por marcador. · Pulsar no beat marcando marcadores.
- **Flash opacidade – aleatório / marc. cam.** `ADBE CM OpacityFlashRandom` / `ADBE CM OpacityFlashMarkers` — piscadas. · Glitch de letreiro, flash no corte.
- **Vazamentos de luz – aleatórios / marcadores** `ADBE CM LightLeaksRandom` / `ADBE CM LightLeaksMarkers` — light leak disparado. · Flash de luz no corte do reels (marcador em cada corte).
- **Iluminação ambiental – amorfa/digital/traços** `ADBE CM MoodLightAmorph` / `…Digital` / `…Streaks` — fundo de luz colorida evoluindo. · Fundo ambiente barato. (Cuidado com a regra: nada de fundo animado contínuo nos decks da escola de finanças.)
- **Mosaicos rachados** `ADBE CM CrackedTiles` · **Cortar bordas** `ADBE CM CropEdges` (recorte por borda + difusão, ótimo para "janela" de vídeo) · **Vídeo interno – enquadrado / bordas rasgadas** `ADBE CM InsetVideoFramed` / `ADBE CM InsetVideoTorn` (picture-in-picture com moldura) · **Deslocar até interno** `ADBE CM FlyToInset` (voa até virar PiP).
- **Transições CM** (controle "Conclusão da transição"): **Zoom – bolha/espiral/giro 2D/tombamento 3D/tremulação** `ADBE CM ZoomBubble`/`ZoomSpiral`/`Zoom2DSpin`/`Zoom3DTumble`/`ZoomWobble` · **Deslizar – variável** `ADBE CM SlideVariable` · **Dissolver – desfazer fusão** `ADBE CM DissolveUnmelt` · **Revelação de canto** `ADBE CM CornerReveal` · **Abertura de grade** `ADBE CM GridWipe`. · Presets em `Transitions - Movement/Wipes/Dissolves`. Grade e canto funcionam bem para revelar prints de UI.
- **Controles mestres de transição** (só um slider de Conclusão, às vezes + difusão/inverter/direção, que o preset liga a vários efeitos ao mesmo tempo): `ADBE CM TransComplete`, `TransFade`, `TransDissolve`, `TransWipe`, `TransWipeFeath`, `TransFadeMask`, `TransCard`, `TransSlide`, `TransStretch`, `TransCorner`, `TransDirection`, `TransIris`, `TransRadial`. · Padrão útil de rig: um slider mestre dirigindo N efeitos por expressão.
- **Controle de forma animada** `ADBE CM Animated Shape Control` / `ADBE CM Animated Shape 3` · **Controle de sequência (Chaser)** `ADBE CM Animated Shape 2` — controles dos sprites/fundos de shape em `Presets/Shapes/...` (Velocidade, Dimensões, Arredondamento, Semente).

### C. Rigs de texto e dados
- ⭐ **Controles do contador** `Pseudo/ADBE Counter Controls` — número animado formatado. · Animate Value, 10x Multiplier, Pad Zeros, Digits After Decimal, Number Format, Show Group Separators, Group Spacing/Offset. · Contador de métrica em anúncio SaaS ("+12.480 clientes"), KPI subindo. · Preset: `Text/Number Counters/…monoespaçado.ffx` (aplicar na camada de texto). Monoespaçado evita o número "dançar"; formato com separador de milhar em PT (1.234,5).
- **Controles de moeda** `Pseudo/ADBE Currency Controls` — idem com símbolo (formatos `$1,234,567.01` / `1.234.567,01 $` / `1 234 567,01 $`; símbolos USD/EUR/JPY/GBP; posição e escala do símbolo). · Não tem R$ na lista: use "Use Currency Code" desligado + texto "R$" separado, ou o contador comum com prefixo.
- **Controles de porcentagem** `Pseudo/ADBE Percentage Controls` — contador com % (posição/escala do símbolo). · Barras de progresso, "93% de aprovação".
- **Controles de tempo** `Pseudo/ADBE Timer Controls` — cronômetro/contagem regressiva com rótulos. · Time Format, Show Labels, Separator. · Contagem regressiva de oferta/evento.
- ⭐ **Caixa de texto 2D** `Pseudo/ADBE 2D Text Box` — caixa que mede o texto (`sourceRectAtTime`) e se ajusta: padding por lado, offset, cantos arredondados por canto. · Measure Text, Padding (geral/L/R/T/B), Round Corners, Scaling. · Pílula/etiqueta/legenda com fundo que cresce com o texto, botões de UI, lower thirds. · Presets `Shapes/Elements/Caixa de texto 2D (forma).ffx` e `Text/Expressions/…(Máscara & Efeitos).ffx`. Com texto trocado por script, a caixa se reajusta sozinha.
- **Rastrear caminho (Trace Path)** `Pseudo/ADBE Trace Path` — criado pelo painel *Criar nulos a partir de caminhos › Rastrear caminho*: um nulo percorre o caminho. · Progress (%), Loop. · Ícone/avião seguindo rota, ponto viajando numa linha de gráfico.
- **Modelo de padrão** `Pseudo/ADBE Pattern Template` — cor, tamanho do padrão, repetição (% da comp), velocidade. · Controles de fundo de padrão repetido.

### D. Utilitários e internos
- **Separar posição XYZ** `ADBE Separate XYZ Position` / **Escala XYZ separada** `ADBE Separate XYZ Scale` — sliders X/Y/Z (preset `Legacy/Separar posição XYZ.ffx`). Por script, prefira `property("Position").dimensionsSeparated = true`.
- **Imagem de amostra** `ADBE Sample Image` — Centro + Raio → cor amostrada (preset `Image - Utilities/Exemplo de expressões de imagem.ffx`). · Tirar a cor de um ponto da foto para tingir texto/UI.
- **Controles 3D estéreo** `ADBE Stereo 3D Controls` — criado por *Camada › Câmera › Criar rig 3D estéreo*. Só estéreo.
- **Pontos de reconhecimento facial** `Pseudo/ADBE Animal Head66` / **Medidas da face** `Pseudo/ADBE Animal Head14` — saída do *Rastreamento de face (recursos detalhados)* da máscara: pontos de olhos/nariz/boca e medidas (abertura de olho, boca, orientação). · Colar óculos/adereço no rosto, disparar animação quando a boca abre.
- **Redemoinho de cores** `ADBE Color Swirl` — pseudoefeito de transição (Conclusão, Cor final) sem preset de fábrica aqui; controle vazio.
- **Ficando animado** `ADBE Getting Jiggy` — pseudoefeito interno/de teste da Adobe (parâmetros "Oh Boy", "Hopscotch", "Funky Chicken"). Ignorar.

---
Contagem: Distorcer 37 · Perspectiva 10 · Estilizar 25 · Gerar 26 · Simulação 18 · Transição 17 · Canal 3D 8 ·
Texto 2 · Vídeo imersivo 12 · Cinema 4D 1 · Boris FX Mocha 1 · Plugin Everything 2 · Sem categoria 107
(41 DE + 51 CM + 15 outros) = **266 efeitos**.
