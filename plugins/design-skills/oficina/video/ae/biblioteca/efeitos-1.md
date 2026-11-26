# Biblioteca de efeitos do AE 2026 (parte 1)

Categorias: Correção de cores · Canal · Máscara · Fosco · Utilitário · Tempo · Ruído e granulação · Desfoque e nitidez · Controles de expressão.
Fonte da lista: `efeitos-instalados.txt` (AE 2026, Mac, interface em português). Categorias _Obsoleto ignoradas.

**Como ler**: `nome PT` · `matchName` · o que faz · parâmetros que importam · uso em motion (anúncio/SaaS/reels) · truque.
⭐ = um dos 15 mais úteis desta parte para motion.

**Regras de ExtendScript que valem para tudo aqui**
- Aplicar sempre pelo matchName: `layer.property("ADBE Effect Parade").addProperty("ADBE Gaussian Blur 2")`. O nome exibido é traduzido (PT) e quebra script em outra língua.
- Parâmetros também têm matchName (ex.: `"ADBE Gaussian Blur 2-0001"` = Desfoque). Se não souber o matchName do parâmetro, use índice (`effect.property(1)`), nunca o nome PT.
- `addProperty` pode invalidar referências anteriores a efeitos da mesma camada: pegue a referência de novo depois de adicionar outro efeito.
- Efeito em camada de ajuste (`layer.adjustmentLayer = true`) afeta tudo que está abaixo: é o jeito padrão de fazer grade/granulação/desfoque global.

---

## Correção de cores

> Quando pensar: grade de vídeo (talking head, b-roll, IA gerada), unificar peças de fontes diferentes, recolorir elementos gráficos para a paleta da marca sem refazer arte, criar looks (duotone, P&B, "cinema"). Em motion, o uso mais comum não é corrigir: é **recolorir e dar look** numa camada de ajuste.

| Efeito | matchName | O que faz | Parâmetros que importam | Uso típico em motion | Truque |
|---|---|---|---|---|---|
| ⭐ Cor de Lumetri | `ADBE Lumetri` | Painel completo de grade (Básico, Criativo, Curvas, Rodas de cor, HSL secundário, Vinheta) | Temperatura/Tonalidade, Exposição, Contraste, Realces/Sombras, Brancos/Pretos, Saturação, Vibração; Criativo: Look (LUT) e Intensidade; Curvas RGB e Matiz x Saturação; Vinheta | Grade de talking head e b-roll em camada de ajuste; aplicar LUT de look; vinheta rápida | Curva "Matiz x Saturação" dessatura só uma cor (ex.: tirar o verde da parede). Vinheta do Lumetri é mais barata que máscara+desfoque. Pesado em comp grande: desligar durante o layout (`effect.enabled=false`) |
| ⭐ Curvas | `ADBE CurvesCustom` | Curva tonal por canal (RGB, R, G, B, Alfa) | Canal; pontos da curva (não scriptáveis por valor simples: é um parâmetro de dados) | Contraste em S, esmagar pretos, levantar sombras em filme de IA | Curva no canal **Alfa** endurece ou amacia borda de fosco. Para script, prefira Níveis (parâmetros numéricos) ou copie o efeito pronto de um preset `.ffx` (`layer.applyPreset`) |
| Níveis | `ADBE Easy Levels2` | Entrada preto/branco, gama, saída preto/branco (histograma) | Canal, Preto de entrada, Branco de entrada, Gama, Preto/Branco de saída | Contraste e ponto de preto; **mapear uma camada de luminância para 0–1** antes de usar como fosco | Saída preto > 0 dá "preto lavado" (look fosco de filme). Scriptável por número (melhor que Curvas) |
| Níveis (controles individuais) | `ADBE Pro Levels2` | Níveis com cada canal em parâmetro separado (RGB, R, G, B, A) | Mesmos por canal | Animar/expressar um canal só (ex.: gama do azul) | Use quando precisar de keyframe/expressão por canal |
| Níveis automáticos | `ADBE AutoLevels` | Estica o histograma por canal automaticamente | Suavização temporal, Recorte de preto/branco | Correção rápida de clipe lavado | Muda de cor entre quadros: ligar Suavização temporal |
| Contraste automático | `ADBE AutoContrast` | Contraste automático sem mexer na cor | Suavização temporal, Recortes | Clipe lavado sem desviar cor | idem |
| Cor automática | `ADBE AutoColor` | Neutraliza dominante e contraste automático | Suavização, Ajustar meios-tons neutros | Quase nunca | 1 linha |
| ⭐ Matiz/saturação | `ADBE HUE SATURATION` | Gira matiz, satura, clareia; por faixa de cor ou global; modo Colorir | Controle de canal (Mestre/Vermelhos/...), Matiz mestre, Saturação mestre, Luminosidade mestre, **Colorir** (+ Matiz/Saturação/Luminosidade de colorir) | Trocar cor de ícone/UI/elemento gerado para a da marca; dessaturar b-roll; variação de cor por cena | Saturação −100 = P&B limpo e barato. Matiz mestre com expressão `index*30` dá cores diferentes em cópias da mesma camada. Colorir = monocromático instantâneo |
| ⭐ Tonalidade | `ADBE Tint` | Mapeia preto → cor A e branco → cor B (gradiente de luminância em 2 cores) | Mapear preto para (`-0001`), Mapear branco para (`-0002`), Quantidade (`-0003`) | **Duotone** de foto/vídeo na paleta da marca; logo branco vira qualquer cor | Com Controle de cor na expressão, uma comp inteira troca de paleta num lugar só. Pôr Tonalidade + Curvas antes = duotone com contraste controlado |
| Tritônico | `ADBE Tritone` | Como Tonalidade com um meio-tom extra (realces/meios/sombras) | Realces, Meios-tons, Sombras, Mesclar com original | Duotone mais rico, look editorial | Meios-tons numa cor saturada e extremos neutros = look de pôster |
| CC Toner | `CC Toner` | Tonalização em 2, 3 ou 5 tons | Tons (Duotone/Tritone/Pentone), cores, Mesclar | Mesmo que Tritônico com mais faixas | Pentone faz "mapa de gradiente" pobre sem Colorama |
| Colorama | `APC Colorama` | Mapeia uma fase de entrada (luminância, matiz etc.) para um ciclo de cor (paleta) | Fase de entrada: Obter fase de; Mapa de saída: Predefinição de paleta / roda editável; Deslocamento de fase; Modificar (Modificar alfa) | **Mapa de gradiente** em foto/ruído; ciclos de cor animados; heatmap; transformar Ruído fractal em fumaça colorida | Animar **Deslocamento de fase** = cores correndo sobre a imagem (efeito "psicodélico"/loading). Paleta "Rampa de transparência" + Modificar alfa gera fosco a partir de luminância. Paleta não é editável por script: salvar como `.ffx` |
| Exposição | `ADBE Exposure2` | Exposição em stops, Deslocamento, Gama (linear) | Exposição, Deslocamento, Correção gama | Clarear/escurecer foto, flash de branco em corte | Keyframe de Exposição 0→+4→0 em 4 quadros = "flash" de transição melhor que sólido branco |
| Brilho e contraste | `ADBE Brightness & Contrast 2` | Brilho e contraste simples | Brilho, Contraste, Usar herdado | Ajuste rápido | Preferir Curvas/Lumetri; ok para script por ser numérico |
| Gama/pedestal/ganho | `ADBE Gamma/Pedestal/Gain2` | Resposta por canal RGB | Gama/Pedestal/Ganho de R, G, B | Correção técnica de canal | 1 linha |
| Sombra/Realce | `ADBE ShadowHighlight` | Recupera sombra e realce (como no Photoshop) | Quantidade de sombra/realce, Automático | Talking head contra janela estourada | Pode gerar halo; reduzir raio em Mais opções |
| Vibração | `ADBE Vibrance` | Satura cores fracas mais que as fortes; protege pele | Vibração, Saturação | Dar vida a b-roll sem pele laranja | Saturação negativa + Vibração positiva = look moderno "dessaturado mas colorido" |
| Equilíbrio de cores | `ADBE Color Balance 2` | Equilíbrio R/G/B em sombras, meios e realces | 9 sliders + Preservar luminosidade | Look teal/laranja manual | Sombras +azul, realces +vermelho = teal/orange |
| Equilíbrio de cores (HLS) | `ADBE Color Balance (HLS)` | Matiz, luminosidade, saturação globais | Matiz, Luminosidade, Saturação | Ajuste rápido | Redundante com Matiz/saturação |
| Filtro de fotos | `ADBE PhotoFilterPS` | Filtro de cor quente/frio como gelatina | Filtro, Cor, Densidade, Preservar luminosidade | Aquecer/esfriar cena | Rápido para "memória"/flashback quente |
| Misturador de canais | `ADBE CHANNEL MIXER` | Recombina canais (R de x%R+y%G+z%B) | Vermelho-Vermelho, Vermelho-Verde…, Monocromático | P&B com controle (monocromático); trocar canais | Monocromático com mais vermelho = P&B de pele bonita |
| Preto e branco | `ADBE Black&White` | P&B com peso por cor (como no Photoshop) | Pesos por cor, Tonalidade + Cor | P&B de fundo com o produto colorido por cima | Pesos animáveis: fazer uma cor "acender" |
| Manter cor | `ADBE Leave Color` | Dessatura tudo menos uma cor | Quantidade para descolorir, Cor a manter, Tolerância, Suavidade das bordas, Método de correspondência | "Sin City": só o produto/logo em cor | Tolerância e Suavidade decidem tudo; matching por Matiz costuma ser mais estável que RGB |
| Alterar cor | `ADBE Change Color` | Muda matiz/sat/luminosidade de uma faixa de cor | Visualizar, Mudança de matiz, Mudança de luminosidade, Mudança de saturação, Cor a alterar, Tolerância de correspondência, Suavidade | Trocar a cor da camiseta, do botão da UI gravada | Ver "Máscara de correção de cores" em Visualizar para acertar a tolerância |
| Alterar para cor | `ADBE Change To Color` | Troca uma cor por outra específica | De, Para, Alterar (matiz/…), Tolerância, Suavidade | Recolorir elemento de gravação de tela para a paleta | Mais previsível que Alterar cor quando o alvo é hex exato |
| Cor seletiva | `ADBE SelectiveColor` | CMYK por família de cor (Photoshop) | Cores, C/M/Y/K por família, Método | Ajuste fino de uma família | 1 linha |
| Equalizar | `ADBE Equalize` | Distribui brilho do histograma | Equalizar (RGB/Brilho/Photoshop), Quantidade | Raro | 1 linha |
| Estabilizador de cores | `ADBE Deflicker` | Remove flicker de brilho/cor (timelapse, luz de rede) | Estabilizar (Brilho/Níveis/Curvas), Quadro de referência, Área de amostragem | Timelapse e vídeo com luz piscando; frames de IA com variação de brilho | Posicionar o ponto de amostragem numa área estática |
| CC Color Neutralizer | `CS Color Neutralizer` | Neutraliza dominante em sombras/meios/realces com conta-gotas | Sombras/Meios/Realces unbalance, Contraste | Remover dominante de vídeo IA | 1 linha |
| CC Color Offset | `CC Color Offset` | Gira fase de cada canal R/G/B | Fase vermelho/verde/azul, Overflow | Glitch de cor, ciclo psicodélico | Animar fases com `time*360` para arco-íris rápido |
| CC Kernel | `CS Kernel` | Convolução 3x3 manual | Matriz 3x3 | Relevo, detecção de borda caseira | 1 linha |
| Mapa arbitrário do PS | `ADBE PS Arbitrary Map` | Aplica mapa de curvas do Photoshop (.amp) | Deslocamento de fase, Aplicar mapa de fase ao alfa | Legado | 1 linha |
| Cores de transmissão | `ADBE Broadcast Colors` | Limita luminância/saturação a NTSC/PAL | Localidade, Como tornar a cor segura, IRE máximo | Entrega para TV | Inútil para redes sociais |
| Limitador de vídeo | `ADBE DigitalVideoLimiter` | Limita sinal a faixa legal Rec.709 | Redução de, Máximo/Mínimo | Entrega broadcast | idem |
| Link de cores | `ADBE Color Link` | Amostra a cor média de outra camada e aplica | Camada de origem, Amostra (média/mediana/…), Recorte, Opacidade, Modo | Casar tom de gráfico com a filmagem | Aplicado a sólido em modo Cor/Luz suave "integra" o gráfico na cena |
| Transformação da exibição OCIO | `ADBE OCIO Display Transform` | Converte espaço de trabalho para exibição via OpenColorIO (ACES) | Config, Display, View | Pipeline ACES | Só se o projeto usa OCIO |
| Transformação de espaço da cor OCIO | `ADBE OCIO Color Space Transform` | Converte entre espaços OCIO | Entrada, Saída | ACES | 1 linha |
| Transformação de aparência OCIO | `ADBE OCIO Look Transform` | Aplica "look" OCIO | Look, Direção | ACES | 1 linha |
| Transformação de arquivo OCIO | `ADBE OCIO FILE Transform` | Aplica arquivo de transformação (LUT/CLF) via OCIO | Arquivo, Direção, Interpolação | ACES | 1 linha |
| Transformação OCIO CDL | `ADBE OCIO CDL Transform` | Aplica CDL (slope/offset/power/sat) | Slope, Offset, Power, Saturação | Receber grade de colorista | 1 linha |

**Receitas da categoria**
- Duotone de marca: Matiz/saturação (sat −100) → Curvas (contraste) → Tonalidade (preto = cor escura da marca, branco = cor clara).
- Gradient map: Colorama com fase de entrada = Intensidade e paleta customizada (salvar preset `.ffx` e aplicar por script).
- Look moderno de reels: Lumetri em camada de ajuste com Saturação ~90, Vibração +15, Contraste +10, pretos levantados pela curva, vinheta −0,5.

---

## Canal

> Quando pensar: mexer direto nos canais RGBA — criar/copiar/inverter alfa, usar uma camada como fosco de outra *dentro* de um efeito (sem track matte), engrossar ou afinar forma, mesclar duas camadas sem pré-compor. É a caixa de ferramentas "de baixo nível".

| Efeito | matchName | O que faz | Parâmetros que importam | Uso típico em motion | Truque |
|---|---|---|---|---|---|
| ⭐ Definir fosco | `ADBE Set Matte3` | Usa um canal (alfa, luminância, R/G/B…) de outra camada como alfa desta | Obter fosco da camada, Usar para fosco (Canal alfa/Luminância/…), Inverter fosco, Se o tamanho for diferente: Esticar, Suavizar fosco, **Pré-multiplicar fosco** | Fosco que não depende da ordem das camadas (track matte "portátil"); revelar texto por forma que está longe na pilha | Olha a camada de origem **sem efeitos e sem transformações** (fonte crua): pré-compor a origem se ela anima. Ao contrário do track matte, a camada de origem pode ficar oculta e em qualquer lugar da pilha |
| ⭐ Minimax | `ADBE Minimax` | Expande (Máximo) ou contrai (Mínimo) pixels/canais por um raio | Operação (Mínimo/Máximo/Mín. depois Máx./Máx. depois Mín.), Raio, Canal (Alfa e cor/Só alfa/…), Direção (Horizontal e vertical/só H/só V), Não reduzir borda | **Engrossar/afinar** texto e forma animando o peso; contorno bloco; efeito "píxel inchado"; estender cor para dentro de borda | Canal = Alfa, Máximo, Raio 1–3 = contorno grosso barato. Só Horizontal com raio alto = rastro/"stretch" de pixel (datamosh falso). Animar Raio de Mínimo de 20→0 = texto que "cresce" |
| Alternar canais | `ADBE Shift Channels` | Troca a origem de cada canal (ex.: alfa ← luminância) | Obter alfa/vermelho/verde/azul de | Gerar alfa da luminância (logo branco sobre preto sem fundo); glitch trocando R↔B | "Obter alfa de: Luminância" é o jeito mais rápido de tirar fundo preto de um elemento gráfico |
| Definir canais | `ADBE Set Channels` | Monta RGBA pegando cada canal de camadas diferentes | Origem e canal para R, G, B, A | Separação RGB de glitch (R de uma camada deslocada) | 1 linha extra: combinar com Deslocamento para aberração cromática |
| Inverter | `ADBE Invert` | Inverte um canal (RGB, HLS, alfa…) | Canal, Mesclar com original | Tema dia→noite, flash negativo, inverter fosco | Canal = Alfa inverte a transparência sem track matte invertido |
| Combinador de canal | `ADBE Channel Combiner` | Converte entre espaços (RGB↔HLS/YUV) ou extrai um canal para exibir | De, Para, Inverter, Somente alfa sólido | Ver luminância como P&B; extrair "Luminância" para fosco | Mostra um canal como imagem cinza para diagnóstico |
| Mesclar | `ADBE Blend` | Mistura com outra camada (cruzar/cor/…) | Mesclar com camada, Modo, Mesclar com original, Se tamanho diferente | Transição/dissolve dentro de efeito | 1 linha |
| Aritmética | `ADBE Arithmetic` | Operação matemática por canal com constante | Operador, Valores R/G/B, Recortar | Raro | 1 linha |
| Aritmética composta | `ADBE Compound Arithmetic` | Operação matemática com outra camada | Segunda camada, Operador, Canais | Diferença/multiplicação entre camadas | 1 linha |
| Cálculos | `ADBE Calculations` | Combina canais de duas camadas com modo de mescla | Canal de entrada, Segunda camada, canal, Modo, Preservar transparência | Criar fosco de luminância combinado | 1 linha |
| Composto sólido | `ADBE Solid Composite` | Compõe a camada sobre uma cor sólida | Opacidade da origem, Cor, Opacidade, Modo | Fundo de cor sem camada de sólido | Útil quando a camada vai para um efeito que precisa de fundo opaco |
| CC Composite | `CS Composite` | Compõe a camada consigo mesma (original) em modo de mescla | Opacidade, Modo, RGB somente | Recuperar a imagem original depois de efeitos (ex.: brilho em cima do original) | "Ponto de retorno": Desfoque → CC Composite (Adição) = glow caseiro sem duplicar camada |
| Remover cor fosca | `ADBE Remove Color Matting` | Remove halo de cor de alfa pré-multiplicado | Cor de fundo, Recortar | Borda preta/branca em PNG ou render premultiplicado | Aplicar depois de Definir fosco com Pré-multiplicar desligado |

---

## Máscara

> Quando pensar: tirar fundo por cor — chroma key (verde/azul), luminância (preto/branco), diferença. No motion de hoje entra em talking head de fundo verde, stock com fundo chapado e **elementos gerados por IA em fundo sólido** (glow/fumaça/partícula em preto → Unmult).

| Efeito | matchName | O que faz | Parâmetros que importam | Uso típico em motion | Truque |
|---|---|---|---|---|---|
| ⭐ Keylight (1.2) | `Keylight 906` | O chroma key de referência do AE (verde/azul) | Cor da tela, Ganho da tela, Equilíbrio da tela, Pré-desfoque da tela, Exibir (Resultado final / Fosco da tela / Compósito intermediário), **Fosco da tela**: Recorte preto, Recorte branco, Redução (Choke), Suavizar; Supressão de derramamento | Talking head em fundo verde; produto filmado em chroma | Ver **Fosco da tela** e subir Recorte branco / baixar Recorte preto até o fosco ficar branco puro dentro e preto puro fora. Depois: Key Cleaner + Advanced Spill Suppressor ("Keying Preset"). Keylight **não é scriptável pelo nome PT**: use matchName `Keylight 906` e parâmetros por índice |
| Key Cleaner | `ADBE KeyCleaner` | Recupera detalhe de borda (cabelo) e reduz chatter do key | Raio adicional, Reduzir chatter, Força do alfa, Contraste | Depois do Keylight, em cabelo | Vem na predefinição "Keying Preset" com Advanced Spill |
| Advanced Spill Suppressor | `ADBE Spill2` | Remove o derramamento de verde/azul na pele e borda | Método (Padrão/Ultra), Cor da chave, Supressão | Sempre depois do key | Modo Ultra = melhor em cabelo |
| Unmult | `ADBE Unmult` | Transforma preto em transparência (desfaz pré-multiplicação por preto) | (sem parâmetros relevantes) | **Elemento em fundo preto** (fogo, faísca, lens flare, glow gerado por IA, partícula de stock) vira camada sobreposta | Substitui modo Tela quando você precisa do alfa real (para Definir fosco, sombra, track matte). Antes era plugin pago; agora nativo |
| Extrair | `ADBE Extract` | Remove faixa de luminância (key de preto ou branco) | Canal, Ponto preto/branco, Suavidade preto/branco, Inverter | Tirar fundo branco de print/logo; key de luminância | Mais controle que Alternar canais para luminância |
| Máscara de cor linear | `ADBE Linear Color Key2` | Key por distância de cor (RGB/Matiz/Croma) | Cor principal, Corresponder cores, Tolerância, Suavidade, Operação de chave (Manter/Chave) | Key simples em fundo liso; "Manter cores" para preservar | Instâncias múltiplas: uma para chave, outra em "Manter" para devolver cor removida por engano |
| Intervalo de cores | `ADBE Color Range` | Key de faixa de cor em Lab/YUV/RGB com conta-gotas | Desfoque, Espaço de cores, Mín/Máx | Fundo com variação (tela mal iluminada) | 1 linha |
| Máscara de diferença de cor | `ADBE Color Difference Key` | Key em dois foscos parciais (A e B) | Cor da chave, Fosco parcial A/B, Saída | Transparência (fumaça, vidro) em chroma | Legado; Keylight faz melhor |
| Fosco de diferença | `ADBE Difference Matte2` | Tira o que é igual a um quadro de fundo limpo | Camada de diferença, Tolerância, Suavidade | Câmera fixa com "clean plate" | Só funciona com câmera travada e luz constante |
| Chave interna/externa | `ADBE ATG Extract` | Extrai objeto por máscara interna e externa (estilo Photoshop) | Primeiro plano (interno), Fundo (externo), Suavidade, Limiar | Recorte de cabelo em foto parada | Uso raro; Roto Brush é melhor em vídeo |
| CC Simple Wire Removal | `CC Simple Wire Removal` | Apaga um fio entre dois pontos por deslocamento/repetição | Ponto A, Ponto B, Estilo de remoção, Espessura | Apagar fio/haste em filmagem | 1 linha |

---

## Fosco

> Quando pensar: **depois** de um key ou de um Roto — quando a borda do fosco está serrilhada, com buracos, com chatter ou dura demais. Também para ajustar borda de qualquer alfa (texto, forma) sem re-desenhar.

| Efeito | matchName | O que faz | Parâmetros que importam | Uso típico em motion | Truque |
|---|---|---|---|---|---|
| Redução simples | `ADBE Simple Choker` | Contrai (+) ou expande (−) o fosco | Exibir (Final/Fosco), Reduzir fosco (em px, aceita decimal) | Tirar a linha verde/preta de 1 px da borda do key | Valor negativo fecha buracos pequenos; em texto, 0,5 afina a fonte sem trocar peso |
| Redução de fosco | `ADBE Matte Choker` | Choke em duas passadas com suavidade (fecha buraco e depois contrai) | Suavidade geométrica 1/2, Redução 1/2, Suavidade do tom cinza, Iterações | Fosco com buracos e borda irregular | Redução 1 negativa (expande e fecha buracos) + Redução 2 positiva (volta ao tamanho) |
| Refinar fosco suave | `ADBE RefineMatte2` | Refina borda com detalhe de cabelo, desfoque de movimento e descontaminação de cor (mesmo motor do Roto Brush) | Suavidade, Difusão, Alterar borda, Reduzir chatter, Desfoque de movimento, Descontaminar cores das bordas | Depois de Roto/key em pessoa com cabelo | Ligar Desfoque de movimento se a pessoa se mexe rápido, senão a borda "gruda" |
| Refinar fosco sólido | `ADBE RefineRBMatte` | Mesma ideia para borda dura (objetos) | Suavidade, Difusão, Alterar borda, Reduzir chatter | Recorte de produto/objeto | 1 linha |

---

## Utilitário

> Quando pensar: problema técnico de cor ou de caixa — aplicar LUT, converter log/Cineon, HDR estourando, e principalmente **efeito cortado na borda da camada** (Expandir limites). Não cria nada visível sozinho.

| Efeito | matchName | O que faz | Parâmetros que importam | Uso típico em motion | Truque |
|---|---|---|---|---|---|
| Aplicar LUT de cor | `ADBE Apply Color LUT2` | Aplica arquivo .cube/.3dl/.csp | Arquivo LUT (escolhido ao aplicar) | Converter log (S-Log, V-Log) para Rec.709; look | Por script o arquivo não é parâmetro simples: prefira Lumetri (Criativo → Look / Básico → LUT de entrada) ou preset `.ffx` com o LUT já escolhido |
| Expandir limites | `ADBE GROW BOUNDS` | Aumenta a área útil da camada em N pixels | Pixels | Efeito cortado na borda de camada pequena (brilho, desfoque, sombra que "batem na parede") | Precisa estar **antes** do efeito que corta. Em camada contínua de rasterização (vetor/forma) normalmente não é preciso; em footage e pré-comp sem colapsar é |
| CC Overbrights | `CC Overbrights` | Mostra/corrige valores acima de 1,0 (projeto 32 bpc) | Canal, Mostrar/Recortar | Diagnóstico de brilho estourado em 32 bits | 1 linha |
| Compactação de realce HDR | `ADBE HDR ToneMap` | Comprime realces acima de 1,0 para caber em 8/16 bits | Quantidade | Glow/exposição em 32 bpc que estoura ao voltar para 8 bits | 1 linha |
| Compressão-expansão de HDR | `ADBE Compander` | Comprime HDR para passar por efeito de 8 bits e expande de volta | Compactar/Expandir, Gama | Sanduíche em volta de efeito que não suporta 32 bpc | Usar par: um em Compactar antes, outro em Expandir depois |
| Conversor de Cineon | `ADBE Cineon Converter2` | Converte log Cineon/DPX para linear e vice-versa | Tipo de conversão, Ponto preto/branco 10 bits, Gama | Material de cinema em DPX | 1 linha |
| Conversor de perfil de cores | `ADBE ProfileToProfile` | Converte entre perfis ICC | Perfil de entrada/saída, Intenção | Casamento de espaço de cor fora do gerenciamento do projeto | 1 linha |

---

## Tempo

> Quando pensar: tudo que envolve o *quando* do pixel — rastro/eco, stop-motion/"on twos", câmera lenta suave, motion blur forçado em camada que não tem (vídeo, pré-comp, 3D renderizado), atraso de tempo por mapa (efeito slit-scan).

| Efeito | matchName | O que faz | Parâmetros que importam | Uso típico em motion | Truque |
|---|---|---|---|---|---|
| ⭐ Posterizar tempo | `ADBE Posterize Time` | Trava a camada numa taxa de quadros menor | Taxa de quadros | Look **stop-motion / animação "on twos"** (12 fps) em texto e ilustração; animação de mão; parecer "feito à mão" | Em camada de ajuste afeta só efeitos da própria camada, não o que está abaixo: aplicar em pré-comp. Alternativa por expressão: `posterizeTime(12); value` na propriedade (mais leve e seletivo) |
| Eco | `ADBE Echo` | Soma quadros anteriores/posteriores (rastro) | Tempo de eco (s, negativo = passado), Número de ecos, Intensidade inicial, Deterioração, Operador de eco (Adicionar, Máximo, Mínimo, Compor atrás…) | Rastro de objeto rápido, "ghost trail" em texto, luz com cauda | Tempo de eco = −1/fps (ex.: −0,033) e Operador "Compor atrás" = rastro limpo. Só enxerga movimento **dentro** da camada: pré-compor o que anima |
| Desfoque de movimento de pixel | `ADBE OFMotionBlur` | Motion blur por fluxo óptico em vídeo | Obturador (ângulo, amostras), Precisão do vetor | Blur em vídeo gravado sem blur, gravação de tela rolando, vídeo acelerado, filme de IA "duro" | Gravação de tela com scroll fica muito mais natural. Artefato em bordas de objetos cruzando: reduzir ângulo |
| CC Force Motion Blur | `CC Force Motion Blur` | Força motion blur por sub-quadros em camada que não tem (pré-comp) | Amostras de movimento, Ângulo do obturador, Blur nativo de movimento, Override shutter | Pré-comp animada que perdeu o blur; efeitos que animam (partícula) | Mais barato e sem artefato que o Pixel Motion Blur quando a origem é animação do próprio AE (calcula sub-quadros de verdade). A pré-comp **não** pode ter colapso ligado |
| CC Wide Time | `CC Wide Time` | Eco para frente e para trás simultâneo | Passos adiante/atrás, Blur nativo | Rastro simétrico, "blur de tempo" | 1 linha |
| Distorção de tempo | `ADBE Timewarp` | Retiming com quadro misturado/fluxo óptico e desfoque de movimento | Método (Todo quadro/Mesclagem/Movimento de pixel), Ajustar tempo por (Velocidade/Quadro de origem), Velocidade, Ativar desfoque de movimento | Câmera lenta suave de vídeo a 30 fps; speed ramp de reels | Speed ramp: keyframe de Velocidade com easing. Mais controle que Mesclagem de quadros da camada |
| Deslocamento de tempo | `ADBE Time Displacement` | Cada pixel pega um tempo diferente segundo um mapa de luminância | Camada de mapa de deslocamento de tempo, Deslocamento máximo (s), Resolução, Se o tamanho for diferente | **Slit-scan**, "derretimento" de tempo, transição em que a imagem chega em ondas | Mapa = gradiente linear → atraso em cortina; mapa = Ruído fractal → derretido orgânico. Pré-compor a origem |
| Diferença de tempo | `ADBE Difference` | Diferença de cor entre a camada e ela mesma em outro instante | Camada-alvo, Deslocamento de tempo, Contraste, Canal alfa | Detectar movimento; efeito "contorno em movimento" | 1 linha |

---

## Ruído e granulação

> Quando pensar: textura (grão de filme para tirar a "cara de vetor limpo" / de IA), **gerar mapas procedurais** (Ruído fractal como matéria-prima de fumaça, nuvem, água, displacement, transição, fosco orgânico), e limpeza (remover grão, mediana). Ruído fractal é o efeito mais versátil de todo o AE.

| Efeito | matchName | O que faz | Parâmetros que importam | Uso típico em motion | Truque |
|---|---|---|---|---|---|
| ⭐ Ruído fractal | `ADBE Fractal Noise` | Gera ruído procedural em escala de cinza (Perlin/turbulento), animável | Tipo de fractal (Básico/Turbulento suave/Dinâmico/Filete…), Tipo de ruído (Suave/Linear/Bloco), Inverter, Contraste, Brilho, Estouro, **Transformar** (Rotação, Escala, Deslocar turbulência), Complexidade, Sub-configurações (Influência, Escala, Rotação), **Evolução**, Opções de evolução (Ciclo de evolução, Revolução), Modo de mesclagem | Fundo vivo sutil em SaaS (ruído grande, baixo contraste, sob a cor), fumaça/nuvem/névoa, mapa para Deslocamento, fosco orgânico de transição (revelar por limiar), textura de papel | **Evolução com `time*60`** anima sem keyframe. Loop perfeito: ligar Ciclo de evolução e fazer Evolução ir de 0 a N×360° no tempo do loop. Transição orgânica: Contraste alto + animar Brilho de −100 a +100 e usar como fosco de luminância. Tipo de ruído "Bloco" = glitch digital. Deslocar turbulência animado = "vento" |
| Ruído turbulento | `ADBE AIF Perlin Noise 3D` | Versão acelerada por GPU do ruído fractal (mesmos parâmetros, alguns modos a menos) | Iguais ao Ruído fractal | Mesmos usos com render mais rápido | Preferir em comp pesada; resultado não é pixel-idêntico ao Ruído fractal |
| Ruído de curvatura | `ADBE Curl Noise` | Ruído de fluxo "curl" (vórtices, redemoinho) — novo no AE 2025/26 | Escala, Complexidade, Evolução, parâmetros de fluxo | Fluxo líquido/fumaça com redemoinho; mapa para Deslocamento com aspecto de fluido | Usar como mapa de Deslocamento (outra parte da biblioteca) para distorção de "tinta na água". Parâmetros menos padronizados: conferir no painel antes de scriptar |
| ⭐ Adicionar granulação | `VISINF Grain Implant` | Grão de filme realista (predefinições de estoque de filme) | Modo de visualização (Visualizar/Saída final — **mudar para Saída final!**), Predefinição, Ajustes (Intensidade, Tamanho, Suavidade, Proporção), Cor, Aplicação, Animação (Velocidade, Suave) | Tirar a cara de vetor/IA de peças; unificar filmagem + gráfico sob o mesmo grão; look "cinema" | Por padrão abre em **Visualizar** (só uma caixa no meio): no script, trocar Modo de visualização para Saída final ou o render sai só com o retângulo. Pesado: aplicar por último, em camada de ajuste no topo. Alternativa leve: Ruído (Quantidade 3–6%) ou vídeo de grão em modo Sobrepor |
| Corresponder granulação | `VISINF Grain Duplication` | Copia o grão de uma camada e aplica em outra | Camada de origem do ruído, Modo de visualização, Ajustes | Gráfico/CG inserido em vídeo granulado | Mesmo problema do Modo de visualização |
| Remover granulação | `VISINF Grain Removal` | Denoise por amostragem | Modo de visualização, Redução de ruído, Ajuste fino | Limpar vídeo escuro/celular antes de key ou grade | Idem; muito pesado, fazer pré-render |
| Ruído | `ADBE Noise2` | Ruído RGB simples por pixel | Quantidade de ruído (%), Tipo (usar ruído de cor), Recorte | Grão leve e barato; dither para matar banding de gradiente | 2–4% em camada de ajuste sobre gradiente **mata o banding** no export H.264 |
| HLS de ruído | `ADBE Noise HLS2` | Ruído separado em matiz, luminosidade, saturação | Ruído (Uniforme/Quadrado/Granulação), Matiz, Luminosidade, Saturação, Tamanho do grão, Fase do ruído | Grão controlado (só luminância) | Fase do ruído parada = textura estática (papel) |
| HLS de ruído automático | `ADBE Noise HLS Auto2` | Igual, mas anima sozinho | + Velocidade de animação do ruído | Grão animado sem keyframe | 1 linha |
| Ruído alfa | `ADBE Noise Alpha2` | Ruído no canal alfa | Ruído, Quantidade, Estouro, Fase aleatória | Textura de dissolve/"stipple" em forma | Com Quantidade animada = dissolve granulado de forma |
| Mediana | `ADBE PS Median` | Substitui pixel pela mediana do raio | Raio, Operar no canal alfa | Look "pintura/aquarela", suavizar ruído mantendo borda | Raio 3–6 em vídeo = look pintado |
| Mediana (herdado) | `ADBE Median` | Versão antiga do Mediana | Raio | Legado | 1 linha |
| Poeira e rabiscos | `ADBE Dust & Scratches` | Remove sujeira pequena por raio/limiar | Raio, Limite | Limpar scan/foto antiga | 1 linha |

---

## Desfoque e nitidez

> Quando pensar: profundidade (foco raso, fundo desfocado atrás do texto), **transição** (desfoque de entrada/saída, zoom blur, whip pan), glow (desfoque + mescla aditiva), vidro fosco/glassmorphism, e nitidez para vídeo de IA mole. Regra de ouro: desfoque animado com easing vende velocidade melhor que qualquer transição pronta.

| Efeito | matchName | O que faz | Parâmetros que importam | Uso típico em motion | Truque |
|---|---|---|---|---|---|
| ⭐ Desfoque gaussiano | `ADBE Gaussian Blur 2` | Desfoque gaussiano, acelerado por GPU | Desfoque (`-0001`), Dimensões (`-0002`: 1 = H e V, 2 = Horizontal, 3 = Vertical), **Repetir pixels de borda** (`-0003`) | Entrada de texto "do desfoque ao nítido"; fundo desfocado atrás de card; glassmorphism (camada de ajuste recortada por forma) | **Repetir pixels de borda = ligado** em vídeo/foto de tela cheia, senão a borda escurece. Vidro fosco: camada de ajuste com Desfoque + máscara/track matte na forma do card. Glow barato: duplicar, desfocar, modo Adicionar/Tela. Dimensões Horizontal com valor alto animado = whip rápido |
| ⭐ Desfoque de lente da câmera | `ADBE Camera Lens Blur` | Desfoque óptico real (bokeh com forma de íris, realces brilhantes) com mapa de profundidade | Raio de desfoque, Propriedades da íris (Forma, Arredondamento, Proporção, Rotação, Franja de difração), **Mapa de desfoque** (Camada, Canal, Posicionamento, Distância focal, Inverter), Realce (Ganho, Limite, Saturação), Repetir pixels de borda | Foco raso/rack focus em foto e mockup; bokeh bonito em luzes; profundidade usando mapa de profundidade gerado por IA | Mapa de desfoque = gradiente ou depth map → tilt-shift/rack focus. Ganho de realce faz as luzes virarem discos de bokeh. Bem mais pesado que o gaussiano: usar só onde o bokeh aparece |
| ⭐ Desfoque direcional | `ADBE Motion Blur` | Desfoque linear numa direção | Direção (graus), Comprimento do desfoque | **Whip pan / transição de chicote**, rastro de velocidade em texto que entra rápido, "speed lines" | Ligar o Comprimento à velocidade com expressão: `Math.min(transform.position.speed/20, 80)` e Direção ao ângulo do movimento = motion blur direcional automático. Direção 90° = horizontal (0° é vertical) |
| Desfoque radial | `ADBE Radial Blur` | Desfoque de giro ou de zoom a partir de um centro | Quantidade, Centro, Tipo (Rodar/Zoom), Suavização (Alta/Baixa) | Zoom blur de transição, giro de roda | Lento; para zoom preferir CC Radial Fast Blur |
| ⭐ CC Radial Fast Blur | `CC Radial Fast Blur` | Zoom blur rápido a partir de um centro | Centro, Quantidade, Zoom (Padrão/Mais claro/Mais escuro) | **Transição de zoom punch** (corte com zoom-in borrado), feixes de luz saindo de logo (Zoom = Mais claro) | Zoom = Brightest em texto branco sobre escuro = "god rays" instantâneo. Pico de Quantidade 60–90 em 3–4 quadros no corte, com Escala acompanhando |
| CC Radial Blur | `CC Radial Blur` | Desfoque radial/zoom com mais modos que o nativo (Straight Zoom, Fading Zoom, Centered, Rotate…) | Tipo, Quantidade, Qualidade, Centro | Zoom blur com cauda que desvanece, giro | Fading Zoom dá rastro que some, mais "luz" que o CC Radial Fast Blur; mais lento que ele |
| Desfoque rápido de caixa | `ADBE Box Blur2` | Desfoque de caixa com iterações | Raio de desfoque, Iterações, Dimensões, Repetir pixels de borda | Desfoque muito largo e barato; com Iterações 1 = desfoque "quadrado" estilizado | Iterações 1 + raio alto = desfoque de "vidro canelado"/digital, estética diferente do gaussiano |
| CC Vector Blur | `CC Vector Blur` | Desfoque que segue as direções de um mapa (vetores) | Tipo (Natural/Constante/Perpendicular…), Quantidade, Deslocamento de ângulo, Suavidade da crista, Camada de mapa vetorial, Propriedade | Look de pincelada/pintura, fluxo líquido, "cabelo" | Mapa = Ruído fractal → desfoque de tinta escorrida/pintura a óleo |
| CC Cross Blur | `CS CrossBlur` | Desfoque separado em X e Y com modo de mescla | Raio X, Raio Y, Modo de transferência, Repetir pixels de borda | Brilho em cruz, streak horizontal (anamórfico) | Raio Y 0 + Raio X alto + modo Adicionar = streak de lente anamórfica |
| Desfoque composto | `ADBE Compound Blur` | Desfoque variável conforme a luminância de outra camada | Camada de desfoque, Desfoque máximo, Se o tamanho for diferente, Inverter desfoque | Foco seletivo por mapa; transição de desfoque em onda | Mais leve que Lente da câmera quando não precisa de bokeh |
| Desfoque de canal | `ADBE Channel Blur` | Desfoca R, G, B e A separadamente | Desfoque de vermelho/verde/azul/alfa, Modo de borda, Dimensões | Aberração cromática suave; amaciar só o alfa | Desfoque só do alfa = borda suave sem borrar a cor |
| Desfoque bilateral | `ADBE Bilateral` | Desfoca preservando bordas | Raio, Limite, Colorir | Pele lisa ("beauty") em talking head; look ilustração | Raio baixo + Limite baixo = beauty sutil |
| Desfoque inteligente | `ADBE Smart Blur` | Desfoca áreas lisas mantendo bordas; modo só-bordas | Raio, Limite, Modo (Normal/Somente borda/Sobrepor borda) | Look cartoon; extrair contorno | Modo Somente borda = linha de desenho |
| Deblur de vibração da câmera | `ADBE CameraShakeDeblur` | Reduz borrão de movimento de câmera tremida | Duração do desfoque, Estabilidade, Redução de ruído | Depois do Warp Stabilizer em filmagem de celular | 1 linha |
| Máscara de nitidez | `ADBE Unsharp Mask2` | Nitidez por contraste de borda controlada | Quantidade, Raio, Limite | **Vídeo de IA mole** ou upscale; texto rasterizado borrado | Raio grande (20–50) + Quantidade baixa = "clarity" (contraste local) |
| Nitidez | `ADBE Sharpen` | Nitidez simples | Quantidade de nitidez | Ajuste rápido | Preferir Máscara de nitidez; acima de ~30 cria halo |

---

## Controles de expressão

> Quando pensar: sempre que um valor precisa ser **comandado de um lugar só** (cor da marca, intensidade do wiggle, delay de stagger, liga/desliga de variante) ou exposto no Essential Graphics / Motion Graphics Template. Não renderizam nada: são "variáveis" com interface. Num projeto montado por ExtendScript, são a ponte entre o JSON de roteiro e a animação.

Parâmetro de valor de cada um: `"<matchName>-0001"`. Renomear o efeito (`effect.name = "Cor Marca"`) e referenciar na expressão por nome: `thisComp.layer("CTRL").effect("Cor Marca")(1)`. O `(1)` evita depender do nome traduzido do parâmetro ("Controle deslizante" vs "Slider").

| Efeito | matchName | O que faz | Uso típico em motion | Truque |
|---|---|---|---|---|
| ⭐ Controle deslizante | `ADBE Slider Control` | Número (slider, −1 000 000 a 1 000 000; faixa de UI 0–100) | Amplitude de wiggle, delay de stagger, progresso 0–100 de uma animação, número de contador | **Contador animado**: slider com keyframes + no texto `Math.round(effect("Valor")(1))` (ou `.toLocaleString` manual para "1.000"). Keyframe no slider e expressão no resto = uma curva comanda várias camadas |
| Controle de ângulo | `ADBE Angle Control` | Ângulo com dial | Rotação/direção compartilhada (direção do desfoque direcional, luz de sombra) | Valor contínuo (passa de 360); usar `% 360` se precisar |
| Controle de caixa de seleção | `ADBE Checkbox Control` | Liga/desliga (0/1) | Alternar variante (com/sem legenda, tema claro/escuro), ligar efeito por expressão | Opacidade: `effect("Mostrar")(1) * 100`; não aceita interpolação (é degrau) |
| Controle de cor | `ADBE Color Control` | Cor RGBA (0–1) | **Paleta da marca centralizada**: Preenchimento, Tonalidade, Traço leem daqui | Uma camada nula "CTRL" com 4–6 Controles de cor = troca de paleta do vídeo inteiro. Script: `setValue([r,g,b,1])` com valores 0–1 (hex ÷ 255) |
| Controle de ponto | `ADBE Point Control` | Ponto 2D | Alvo de "olhar para", ponto de origem de partículas/blur, offset compartilhado | Ponto fica em coordenadas da camada onde está: converter com `toComp()`/`fromComp()` |
| Controle de ponto 3D | `ADBE Point3D Control` | Ponto 3D | Alvo de câmera, posição 3D compartilhada | Idem, com `toWorld()` |
| Controle de camada | `ADBE Layer Control` | Seleciona uma camada da comp | Trocar alvo de expressão sem editar código (qual camada segue, qual é o fosco) | Na expressão: `effect("Alvo")(1)` já retorna a camada (usar `.transform.position` etc.). Script: `setValue(layer.index)` |
| Controle de menu suspenso | `ADBE Dropdown Control` | Menu com opções nomeadas (retorna índice 1..N) | Escolher variante (formato 9:16/1:1/16:9, estilo de entrada, idioma) num MOGRT | Itens por script: `prop.setPropertyParameters(["9:16","1:1","16:9"])` — **retorna uma nova referência** (a antiga fica inválida). Na expressão, `switch(effect("Formato")(1)){case 1:…}` |

---

## ⭐ Os 15 mais úteis desta parte (para motion)

1. Cor de Lumetri — grade e look em camada de ajuste
2. Curvas — contraste e tom com precisão
3. Matiz/saturação — recolorir para a paleta, P&B, variações
4. Tonalidade — duotone da marca, recolorir logo branco
5. Definir fosco — track matte portátil
6. Minimax — engrossar/afinar texto e forma, contorno barato
7. Keylight (1.2) — chroma key
8. Posterizar tempo — look stop-motion / on twos
9. Ruído fractal — matéria-prima procedural (fundo, fumaça, fosco, displacement)
10. Adicionar granulação — tirar a cara de vetor/IA
11. Desfoque gaussiano — entrada por desfoque, vidro fosco, glow
12. Desfoque de lente da câmera — bokeh e foco raso reais
13. Desfoque direcional — whip pan e rastro de velocidade
14. CC Radial Fast Blur — zoom punch e raios de luz
15. Controle deslizante — comandar muitas camadas por um valor; contador

Menções honrosas: Unmult (elemento em fundo preto), Eco (rastro), CC Force Motion Blur (blur em pré-comp), Deslocamento de tempo (slit-scan), Colorama (gradient map), Ruído (dither anti-banding), Controle de cor (paleta central).
