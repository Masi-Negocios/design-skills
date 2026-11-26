# Regras de edição (dele) — ler ANTES de qualquer vídeo

Tudo aqui saiu de retorno direto dele desde 27/09/2026. Quando uma regra nova chegar, ela entra
AQUI (e, se for mecânica, vira checagem no `verificar()` do motor ou em `bin/conferir.py`).
Som tem arquivo próprio: `REGRAS-SOM.md`. Câmera e filme de motion: `REGRAS-MOTION.md`. After: `ae/REGRAS-AE.md`.
Como fazer (comandos, ordem, peças): skill `editar-video` e `KIT.md`.

## Texto
1. **Texto é BRANCO.** Sempre. Pêssego só em UI (botão, check, chip de destaque). Nada de café/terracota em título.
2. **Sem sombra** no texto (legenda: sombra mínima só para ler).
3. **Espaçamento junto.** Bebas Neue na palavra central, Montserrat na frase (−0,02em). Tracking de entrada no
   máximo +0,05em; linhas empilhadas coladas (0,9× da altura). Nada de letra espaçada "na puta que pariu".
4. **Texto não cresce sozinho.** Sem deriva de escala e sem zoom de câmera no texto (`textoParado`).
5. **Centralizado.** Elemento sozinho sempre no centro. Lista = bloco centralizado com o texto alinhado à
   esquerda dentro dele. (A pilha de chips à esquerda ele aprovou.)
6. **Margem ≥ 90 px** das bordas. Texto nunca encosta na borda.
7. **Texto sai quando a fala acaba.** Assim que ele para de falar daquilo, sai: no fim da frase (ponto,
   vírgula ou pausa) e nunca mais de 3 s depois da palavra (`fimDaFrase`) — mas fica ao menos 1,2 s
   (número que conta: até terminar de contar), senão some antes de ler.
8. **Uma legenda só.** Com texto dinâmico na tela, a legenda padrão some.
9. **Nada de texto ATRÁS da pessoa / recorte.** Foi testado e reprovado ("recorte tá muito ruim").
10. **Nada de texto deitado na mesa** (o "CLOSER" na mesa foi reprovado).
11. Texto de título na zona livre: nunca sobre boca/queixo/rosto (rosto medido por quadro, `bin/rosto.swift`).
12. Nada inventado: número, prazo ou nome que não está na fala é pergunta para ele, não entra calado.

## Motion
13. Nunca repetir a mesma linguagem de inserção no mesmo vídeo (lista, barras, chips, ligação, título por
    máscara, tracking, ênfase, círculo à mão…).
14. Menos inserção, mais tempo da pessoa. Trecho morno = só legenda. Box só quando a informação precisa de espaço.
15. Split = box (cartão). Nunca pessoa recortada embaixo. Entre dois boxes, ≥ 2,5 s de tela cheia.
16. Decoração (risco, círculo) mora DENTRO do texto e sai com ele.
17. Pessoa nunca duplica: zoom do jump cut vale para o vídeo e para qualquer camada da pessoa.
18. Ênfase = soco de zoom + flash de 2 quadros, só nos momentos fortes.

25. **Não pode ficar "durão".** Movimento macio que NÃO é zoom: texto balança poucos px, cartão do box flutua,
    fundo do box animado (manchas de luz andando devagar), entradas ~0,6 s e saídas ~0,3 s com curva suave.
26. Círculo à mão só em palavra de UMA linha (em bloco de linhas ele cruza as vizinhas: "risco cortado").

## Corte
19. **Nunca cortar fala. Na dúvida, não corta.** Só sai silêncio real medido no áudio (limiar adaptado ao ruído,
    fala protegida 0,2 s depois e 0,12 s antes). Nada de cortar pelo buraco do transcritor nem "eeee" esticado.
20. O que não pode ser cortado (vídeo tocando no monitor) vai em `manter`.
27. **Erro de gravação sai**: tropeço no início, retake, frase repetida. Ouvir/transcrever o trecho isolado para
    confirmar e cortar com `inicio` / `remover` no projeto.json (ex.: DJI "Se eu começar…" antes do "Seu comercial").

29. **Emendar vídeos do iPhone**: o .MOV vem deitado com marcação de rotação. Converter CADA parte sozinha
    (`ffmpeg -i parte.MOV -vf fps=30 …`, que aplica a rotação) e só depois emendar com concat. Nunca
    `filter_complex` + `scale=1080:1920` direto no original (saiu de lado e esticado no 4410+4411). Conferir 1 quadro.

30. Número dentro de anel/círculo: CENTRADO e cabendo com folga (letra nunca por cima da linha).
31. Box: as ondas do fundo nascem de trás do cartão da pessoa; o cartão corta ACIMA da cabeça mais alta do
    vídeo (medida pelo rosto), reduzindo a escala em vez de cortar cabeça; legenda logo abaixo do cartão.

32. **Caixinha de perguntas do Instagram = cópia exata da do vídeo da criadora de referência** (IMG_3577): peça `caixinha()` do kit,
    medida em pixel (SF Pro/system-ui, cabeçalho #23282F, 768 px, raio 23). Parada como no Instagram, sem animação
    de entrada. "Não pode ter diferença nenhuma": nada de barra de busca ou outra invenção no lugar.
    Fica **até o fim do vídeo, gravada na filmagem** ("se some depois, dá pra saber que não é caixinha"): anda com
    zoom/jump cut/cartão; no box o cartão corta abaixo dela (ct ≥ 535). O alto é dela: o resto desce para o peito.

33. Texto nunca passa da borda do cartão/chip: peça com largura fixa encolhe o texto até caber (trava no kit).
34. Nada de "?" desenhado em traço (selo de interrogação reprovado: "que porra de interrogação é essa").

35. **Selfie com teto ou parede clara: branco solto não lê** (medido 1,4–3,1:1 nos 5 reels de 30/09). Em tela
    cheia só peça com fundo próprio (chip, botão, busca, `titulo(…, { placa: true })`); branco solto só no box.
    O `BRIEFING.md` diz, por faixa, se o branco lê.
36. **Palavrão ou palavra-soco no gancho pede uma animação MELHOR do mesmo momento** (01/10, IMG_4373). Primeiro
    pedido: tela branca com o emoji piscando. Depois: "uma animação melhor dessa parte, não só piscar uma tela branca".
    O "portal/descarga" que suga a pessoa pro ralo foi REPROVADO ("que porra é essa de merda que vem um portal e suga").
    Melhorar = mais acabamento no que já existe, com asset pronto; nunca trocar por um efeito inventado.
37. Bolha de duas câmeras fica do tamanho que foi gravada no começo ("deixa normal", 30/09): não cresce sozinha.
38. Texto dinâmico ocupa a tela por pelo menos 1,2 s e respeita 90 px de cada lado: o `conferir.py` lista quem
    fica menos de 1 s ou passa da margem (achou o chip "brigando com o seu comercial" de x 53 a 1027 no 4390).

## Marca e som
Som completo em `REGRAS-SOM.md`. Resumo:
21. cliente de IA = paleta do site exemplo.co (pêssego #F0A47F, café #21140F, creme #FBF8F5), cantos quase retos; o texto
    continua BRANCO (regra 1).
22. Música: `volume` −24 no projeto.json (~20 dB abaixo da voz; −18 ficou "muito alta" em 30/09, La Leçon −26); não repetir a mesma faixa em todos.
28. **Sound design tem que ser OUVIDO** ("não tô escutando sound design nenhum"): swoosh em toda entrada de título e
    troca de tela, pop em chip/bolha, tick em lista/contador, impacto baixo na ênfase. Efeitos ~10–20 dB abaixo da voz
    na média, pico perto da voz, nunca dois do mesmo tipo em menos de 0,4 s (somam e estouram). Medir, não chutar.
    Na medida do `bin/medir-som.py` (que usa o miolo do efeito, não a cauda) a faixa aceita é −3 a −20 dB da voz:
    `REGRAS-SOM.md`, regra 2.

## Entrega
23. `bin/entregar.py` → `<entregas>/<dia>/NOVOS/<marca_pessoa-ou-tema_assunto_IMGxxxx>.mp4`;
    versão anterior em `versoes-anteriores/<nome>_vN.mp4`.
    E uma cópia em `<salvos>/<dia> reels <nome>/` (o `entregar.py` faz as duas).
24. Rápido: sem rodadas longas de revisão; o `--verificar` roda sempre e tem que dar "nada encontrado".
    A revisão é `bin/conferir.py` (segundos, sem agente) + olhar as folhas que ele lista. Agente revisor só quando
    ELE pedir ("tá pensando pra caralho", 30/09; "mata esse agente, já torrou 300k", 01/10).
39. **Mostrar o primeiro filme inteiro assim que sai.** "Uma hora já de trabalho, achei que você era rápido"
    (01/10): o rascunho existia aos 47 min e eu segurei esperando revisão. Polimento é v2.
40. **"Diferenciar" e "brincar" acontecem DENTRO do sistema** (01/10, IMG_4373). Ele pediu "diferencia um pouco ela das
    outras… brinca" e eu troquei fonte, motion e linguagem inteira: "você mudou a fonte do nada que a gente usava sempre…
    trocou tudo… enlouqueceu… não aplicou nada do que a gente faz". Fonte, curvas, entradas e peças aprovadas FICAM;
    o novo entra como elemento a mais (asset pronto), um ou dois por vídeo, nunca como estilo novo.
41. **Qualidade de imagem** ("a qualidade do vídeo tá ruim", 01/10): quadros em JPEG q1 com `grade` (cor + nitidez)
    no projeto.json, print a 97, encode CRF 17 em BT.709 de faixa TV (saía BT.601 faixa cheia, CRF 21), e degradê
    escuro no pé quando a legenda não lê (BRIEFING: contraste < 3:1).
42. **Nada de desenho meu em SVG: seta, linha, contorno, interrogação, gráfico à mão** (01/10, IMG_4373: "a coisa que você
    fez em volta da mesa tá uma merda… a seta que você fez é uma merda… não cria esse tipo de SVG… você tem que pegar
    assets prontos, que nem nos sites que a gente faz"). Asset pronto = SVG da internet (biblioteca de ícones, seta e
    rabisco desenhados à mão, sticker, emoji, com licença livre), baixado e ANIMADO no motor; nunca traço meu.
    Mesma família da regra 34.
43. **Confira quem é a pessoa antes de nomear.** O IMG_4373 é o colega, não o apresentador (nome errado desde 30/09 no
    projeto e nas entregas). Nome do arquivo e texto que cita a pessoa: perguntar se houver dúvida.

44. **Legenda em pedaço curto e rápido, com destaque** (07/10, colega0917 no estilo max.vfx): frase inteira empilhada na tela foi reprovada ("fica muito tempo numa fase muito longa… tem muito texto, ficou o texto todo na tela, não faz sentido"). No máximo 2–3 palavras por vez, trocando no ritmo da fala, e a palavra-chave em destaque (maior, negrito, com o glow que ele aprovou). O glow no texto, a aberração cromática e o lens blur das passagens foram aprovados ("muito simples e muito natural").
45. **Inserção tem que caber no desenho do vídeo inteiro**: a inserção clara de papel amassado com persiana no meio das escuras foi reprovada ("esse troço de papel ficou meio esquisito"). Uma linguagem de fundo por vídeo.

## 13/10/2026 — colega mostrando a ferramenta na tela (IMG_4640, 4638, 4641, 4644)
46. **Duas versões de cada vídeo, uma por CTA**: a do "Saiba mais" (anúncio) e a do "Comente…" (orgânico). Ele grava
    os dois CTAs no mesmo take; o corpo é igual, muda a cauda. No fim de cada uma entra uma **tela de reforço do CTA**
    (fundo da inserção escura, logo do cliente de IA, o CTA dito por ele em texto, botão/campo animado). Quando ele fala o CTA,
    o reforço já aparece na hora (botão "Saiba mais" com clique; campo com "EU QUERO" digitado).
47. **Respiro: corta só onde não tem áudio** (ou onde o áudio é muito baixo). Se o corte ameaça a fala, deixa uma folga
    curta em vez de comer a palavra. Busca na tela ("cadê, cadê, cadê") sai inteira: corta direto para quando ele acha.
    Medido no 4640: fricativa do começo ("Se você") fica em −37 dB, por isso a fala vale até −40 dB com 0,12 s antes e
    0,15 s depois (`projetos/img4640/corte.py`); conferir sempre retranscrevendo o corte.
48. **Edição simples**, no padrão dos últimos reels (glow, aberração, lens blur nas passagens, legenda curta), e onde
    ele explica um fluxo, **mapa mental em tela dividida** (vídeo em cartão no alto, o caminho se montando embaixo).
49. **Número na tela que ele cita = caixa rastreada** na paleta do cliente de IA, com transparência, presa na tela enquanto a
    câmera anda (100%, 755, 561, 44 no 4640). Feito como marca-texto: a cor entra em Multiplicar e o texto preto e o dedo
    ficam por cima.

## 13/10/2026 (noite) — retorno em áudio sobre os 4 do colega
50. **O ID visual do cliente de IA é o do vídeo da atendente de IA** (`vídeo de referência da marca`): fundo café escuro ou creme com
    luz quente vindo de baixo (sem textura: o grunge "parece uma telha"), ícones em disco café com glifo branco e sombra,
    Montserrat, botão "Saiba mais" café. **Nada vermelho** ("não tem nada vermelho no nosso"). **Canto reto** no resto
    (cartão do vídeo, nós, caixas, pílulas): "nada a ver essas bordas redondas". Peças em `projetos/atendente/pecas.jsx`.
51. **Dinheiro com ícone de dinheiro** ("colocaria uns ícones de dinheiro mesmo, estilo da atendente de IA"): discos com $ e o valor
    subindo. **Mapa que se desdobra para o lado** e repete o ciclo, não caixas empilhadas. **Tela dividida mais vezes**.
52. **Variar de vídeo para vídeo** ("ficam todos muito parecidos… pode viajar"): fundo, peças e ritmo diferentes em cada
    um da mesma leva.
53. **Tela de reforço do CTA = pergunta direta do assunto do vídeo** ("Você quer resgatar sua base?", "Você quer ter mais
    leads qualificados?") + uma linha só embaixo dizendo o que fazer e o que acontece ("Preenche o formulário e a nossa IA
    te liga"). Pouco texto. O cursor é o mouse com clique (a mãozinha ficou "estranha").

## 14/10/2026 — retorno sobre a v2 no ID da atendente de IA (texto colado)
54. **Inserção não fica parada.** "As animações embaixo das inserções… estão paradas": depois que a peça entra, algo
    continua andando (câmera viajando, ícone reagindo, texto entrando por palavra). Ícone animado **parte por parte**
    ("que nem a gente faz as animações separadas"): o glifo é forma do After (SVG Lucide), cada traço se desenha na sua
    vez e o ícone tem o gesto dele (telefone treme, lixeira abre a tampa, floco gira…). PNG parado não serve mais.
55. **Fundo nunca anda para fora do quadro.** A luz do fundo café andava ±70 px e deixava uma faixa preta na borda
    esquerda (medido: coluna 0–70 em 9 contra 22 no resto). A camada fica parada e cobre o quadro; quem anda é o ponto
    da rampa. Fundo não precisa ser 3D para aparecer com a câmera.
56. **Cada vídeo da leva é único** ("eu quero que cada vídeo se torne único… ir além"): um conceito de cena por vídeo
    (mesa 3D vista de cima com tablet, mapa mental 3D, tipográfico, travel de ícones), e o momento do dinheiro também
    muda de vídeo para vídeo (o "R$ 100 mil" igual nos quatro foi reprovado, mesmo tendo ficado "bem melhor").
57. **Travel de um ícone por vez**: a câmera viaja de ícone em ícone, mais rápida e por um caminho mais longo, e só um
    fica grande na tela de cada vez (como o vídeo de tráfego que ele cita).
58. **Tracking colado.** "Às vezes fica um pouco fora": refinar o canto por alinhamento sub-pixel (ECC) sobre o
    trecho da tela em volta do número e medir o erro por quadro antes de entregar.
59. **Paleta fechada** (14/10, olhando a v3 no After: "lembra da nossa paleta de cores? Algumas coisas estão ficando muito
    fora"): café `#2B1C17`, café anel `#46322A`, creme `#F4F1EF`, tile `#DCD6D2` e o salmão `#F1936F`. Nada de cinza
    neutro, e brilho que puxa a cor para laranja/amarelo também tira da paleta.
60. **Palavra forte em salmão** (ou café SEM brilho): "a letra marrom… com esse glow ficou feio".
61. **Objeto sempre no centro** do quadro (ou do meio de baixo, na tela dividida): "os objetos não estão centralizados…
    o logo do tráfego pago tá na puta que pariu". A câmera mira o objeto da vez.
62. **Fluxo organizado com setas**, junto, não espalhado: lead → vendedores → não atende → lead parado; o selo do "não
    atende" fica em cima e desce quando o lead fica parado. Rótulo tem de dar para ler e nada pisca nem some.
63. **Contagem na ordem da fala**: "tem que aparecer primeiro 10, 12", depois o 44.

## 20/10/2026 — corte de podcast (convidado, exemplo-corte-podcast) — retorno sobre a v2
64. **Legenda de corte NÃO é o texto encaixado do filme** ("a legenda… muito ruim… não esse estilinho de fonte que você fez").
    Padrão dos pins dele (`exemplo-corte-podcast/ref-legenda/`): palavra-chave grande em SERIFA ITÁLICA (Instrument Serif) com
    brilho, as pequenas em Montserrat leve encaixadas na largura dela (cima à esquerda, baixo à direita), e **inserções
    certas** no momento da fala: ícone que se desenha (Lucide), cards ✕/✓ de interface, visor REC. Letra por letra
    caindo foi reprovado junto.
65. **Efeito sonoro só nas inserções**, em vários lugares do vídeo, nunca um som por bloco/letra de legenda ("o sound
    effect é literalmente em cada letra").
66. **Música troca quando a peça troca de parte**: mistério sob o podcast, outra faixa (hit) quando entra a marca ("na
    parte do cliente de IA, não adianta essa música"). "Naquela pegada" = mesmo jeito, não cópia: copy e cenas novas.

## 24/10/2026 — vlog do apresentador numa montadora (projetos/apresentador-vlog-carro), retorno da v1 e da v2
67. **Mais texto dentro do ambiente** ("as partes de texto no carro ficaram muito legais… eu queria mais desses textos durante
    o vídeo"): palavra da fala presa numa superfície da cena (parede, porta, placa), palavra por palavra.
68. **Quadradinho rastreado no que ele mostra** (como o vídeo do colega), no **verde do cliente de consultoria `#40B56B`, canto 10**. Ele
    tem o CONTORNO e o ÂNGULO do objeto (tela vista de lado = quadrilátero em perspectiva, medido nos 4 cantos reais):
    "a tela tá num ângulo e o quadrado tá em outro". Objeto que não tem contorno claro (o display pequenininho) fica sem.
69. **Polaroid entra e já sai** ("quando entra já pode sair, não precisa ficar pra sempre"): ~1,4 s pousado, sai para o
    mesmo lado para onde estava indo.
70. **Legenda palavra por palavra** ("vai aparecendo de acordo com o que ele fala… animaçãozinha de subida padrãozinha"):
    cada palavra sobe ~22 px e acende no instante dela; trecho de uma palavra só não existe (pisca).
71. **Texto preso em superfície só rastreia a superfície**: o SUPER SUV "aparece certinho na parede, depois vem para
    frente" porque o rastreio pegou o teto da SUV; o da maçaneta "fica na diagonal, torto" (homografia solta numa porta
    com reflexo e mão entrando). Superfície sem nada na frente; porta/reflexo = semelhança sem ECC; parede lisa = afim.
    Conferir com 8 quadros por peça na janela inteira, ANTES do render (`track/plano2d.py --modelo`).
72. **Nome grande ATRÁS do objeto** ("o nome do carro atrás dele, recortado, parecendo grande") pede recorte de verdade
    (ISNet/BiRefNet + filtro guiado): o de profundidade deixou o texto "por dentro do carro".

## 25/10/2026 — retorno da v3 da montadora (texto colado)
73. **O quadrado enquadra o objeto COM FOLGA, nunca menor que ele.** "Está no enquadramento certo, só que está um
    pouquinho menor do que o display é": o canto medido na borda real deixa o quadrado colado ou por dentro quando o
    rastreio oscila 2–5 px. Crescer no PLANO do objeto (quadrado unitário → referência → cada quadro), ~8–16% e mais
    para o lado que o rastreio aperta (`apresentador-vlog-carro/ae/gerar_dados.py`, `CRESCE`), e conferir os 4 lados por quadro.
74. **Nome atrás do objeto que não recorta perfeito, sai.** O ES8 atrás do carro (ISNet) ficou com "o 8 na frente…
    muito bugado… não tem problema em tirar isso": recorte que vaza em algum quadro tira a peça, não insiste.
75. **Selfie colada (o rosto ocupa a tela): inserção mora na faixa livre MEDIDA** (25/10, vlog da neve 4957: rosto de
    y 350 a 1450). Tudo entre 1480 e 1830, sobre a jaqueta escura (branco lê), legenda some enquanto a peça está na tela,
    polaroid pequeno (60%) no alto, em cima do capacete, nunca no rosto. Texto da peça por cima da caixa (camada criada
    antes da caixa fica escondida: `moveBefore`) e encolhendo para caber (regra 33).
76. **Texto preso na cena fica INTEIRO no quadro enquanto está aceso** (25/10, conferência minha nas duas fabricantes: "O MAIS
    MALUCO", "AR-CONDICIONADO" e "POUCO" saíam pela borda com a câmera andando). Checagem: `apresentador-viagem/ferramentas/
    margem.py <projeto>` tem que dar OK em todos; para reposicionar sem rastrear de novo, `ferramentas/encaixa.py` testa
    outra peça no mesmo plano e grava. Selfie espelhada (letreiro de trás pra frente) desespelha: `"espelha"` no projeto.
77. **Vlog da série não pode sair "sem sal"** (25/10, retorno das duas fabricantes: "ficaram sem sal. Não tem nenhuma
    das coisas que a gente fez no outro: não tem nenhuma inserção direito, não tem nenhum destaque… é só uma legenda que
    você colocou e cortou os respiros"; a montadora e a neve ficaram "legais"). A v2 da fabricante tinha 5 peças em 118 s. Todo vlog
    leva o pacote inteiro, espalhado pelo vídeo:
    - **produto que ele mostra fica VERDE** ("deixando eles de uma cor diferente, verde", como o que o colega aponta):
      fosco do produto por SAM 2 (`apresentador-viagem/ferramentas/destaque.py`, caixa no quadro de referência), cópia do vídeo
      com Matizar recortada por ele, entrando varrida, contorno verde (`ferramentas/borda.py`) e chip com o nome dito;
      conferir com `ferramentas/ver_destaque.py` antes de montar;
    - **texto no chão algumas vezes** ("que é muito legal"): rastreio do piso (`plano2d.py`), tinta em Multiplicar no piso
      claro ou branca a 90% no cinza, e quem passa por cima recortado por cima do texto (`oclusor`);
    - inserções da faixa livre (um tipo por vídeo, regra 13), polaroid, foco e soco onde a fala pede.

## 25/10/2026 (noite) — retorno da v3 da fabricante e da neve ("estão ótimos os vídeos", só três ajustes)
78. **Texto no chão não muda de ângulo** ("o texto que aparece no chão meio que muda o ângulo… tem que continuar no
    mesmo ângulo reto, como se estivesse no chão"). Na volta da câmera em torno do carro o piso gira até 18° e o texto
    girava junto. Do rastreio do piso fica só o centro e a escala (`apresentador-viagem/ferramentas/sem_giro.py <track>`); a
    forma da peça é a do quadro de referência, escolhido no meio da janela, onde o giro do piso é ~0.
79. **Texto da cena entra NA palavra, não antes, e fica ~1 s depois dela** ("ele aparece antes de falar Apple Car… quando
    fala car, já some. Tem que deixar mais um tempinho"). O Whisper esticou "um" e "Apple" por uma pausa de 1,6 s: o
    tempo de palavra que liga peça se confere na ENERGIA da fala (janelas de 50 ms do `fala-*.wav`) e se corrige no
    `palavras-*.json`. Pausa curta logo depois da palavra fica (`nao_corta`) para o texto respirar.
80. **Corte nunca come a última palavra** ("você corta um pedaço da fala dele, que é animal… corta o meio do animal"):
    a faixa da fonte terminava em 71,5 s e o "animal" ia até 71,68. Fim de faixa = última palavra + 0,7 s, medido na
    energia. E o vídeo termina na frase de fecho dele: a fabricante passou a acabar em "Isso é a China. Isso é a Mi. Que
    animal." (o N90 entra depois de "carro com barraca"), porque o 4992 termina cortado ("É tudo.") — `blocos` no
    projeto deixa a mesma fonte entrar em mais de um trecho.
81. **Vlog na pista de esqui precisa de música que se ouça** ("tá meio sem som, não tem nenhuma musiquinha de fundo"): o
    piano do Einaudi sumiu debaixo do vento e da neve (ruído da fonte alto). Trilha com batida, conhecida, no mesmo
    espírito das outras da série (Electric Feel, Feel Good Inc., Levitating).

## 26/10/2026 — cortes de podcast (podcast de empresários, podcast do apresentador; oficina em `podcast/`)
82. **Corte abre pelo gancho, a pergunta vem depois** ("se ele perguntar qual foi o maior problema… ele responde: 'o maior
    problema foi quando eu caí da escada.' Começa assim… depois vai aparecer a pergunta"): a frase mais absurda/forte da
    resposta abre, depois a pergunta do apresentador, depois a resposta (o gancho pode tocar de novo no lugar dele). Público é
    empresário: história que aconteceu de verdade e dor que ele reconhece, não conselho genérico.
83. **Corte só no respiro** ("não pode cortar a pessoa falando, tem que ser bem na parte do respiro"). Fronteira = silêncio
    medido nos 3 mics (quem fala abaixo do ruído do mic dele +16 dB, os outros +22, média de 50 ms) E confirmado pelo
    Silero VAD. Só energia não serve: a fala baixa do outro colega fica no nível do respiro. Sem respiro confirmado a fronteira
    muda; frase boa sem respiro dos dois lados fica de fora. Conferir retranscrevendo o corte pronto (Whisper large-v3).
84. **Microfones separados**: o áudio da câmera só serve de régua. Sincronizar os mics por correlação (sem deriva no ep01) e
    medir o lip sync boca × voz (calibrado em iPhone = 0 ms): no ep01 a imagem vinha 215 ms atrasada (captura do OBS).
85. **Edição no pique do corte do convidado, só que bem melhor** (aquele "ficou meio paia ainda"): corte meditado, música
    intrigante, muito vídeo e inserção.
86. **Cortes da série do podcast: só Bebas Neue e Montserrat** (26/10, piloto 03: "você ignorou o que eu te pedi: não mudar a
    fonte… essa fonte meio cursiva que eu não gosto… varia entre a Bebas Neue e a Montserrat"). A serifa itálica da regra 64
    (Instrument Serif/EB Garamond) está FORA. Palavra-chave em Bebas Neue colorida; frase e pequenas em Montserrat com
    −0,02em ("mais juntinho nas legendas"). Sem brilho no texto ("não gosto tanto desse glow no texto"). Texto sempre
    ENCAIXADO (pequenas coladas na borda da palavra grande, ex.: "desenvolvimento como" à esquerda, em cima de
    ESPECIFICAÇÃO). Frase longa de inserção (lista, cartão) entra palavra por palavra, como a legenda.
87. **Câmera de corte de podcast fica PARADA e dá soco** ("você vai dando zoom infinito na cara dele… vai perder muita
    qualidade… a câmera não precisa estar sempre em movimento quando a gente está falando de um corte"; "um zoom rápido com
    ease-in bem forte, depois ele volta, depois faz isso de novo quando vai falar alguma coisa de destaque"). Base sem deriva;
    soco rápido na palavra de destaque, segura e volta ao enquadramento base. Vale sobre o "câmera nunca para" (REGRAS-MOTION 3)
    neste formato.
88. **Logo citada pode ir GRANDE ATRÁS da pessoa** (recorte da pessoa por cima), "não na testa dele". O b-roll em tela/cartão
    (página real do Lovable) e o b-roll de código foram aprovados ("os b-rolls estão bem legais"; "exatamente isso que você
    quiser criar de motion, de b-roll, você pode criar").
89. **Velocidade**: "uma caralhada de cortes… terminar todos hoje": enquanto um renderiza, o próximo já está planejado; sem
    rodada longa de agente.
90. **Texto dos cortes do podcast, 2ª rodada (26/10)**. Montserrat e Bebas com tracking −5% ("eu gosto do espaçamento dos
    textos em −5% e, no Bebas Neue também, a letra mais pertinha"). Verde e vermelho FORTES ("esse vermelho, esse verde…
    esquisito… vermelho mais forte… verde forte": #20D85F e #FF2D33). Palavra-chave com TRATAMENTO, nunca "colocada seca
    digitalmente": gradiente leve recortado na letra, grão, Deep Glow 2 (o único glow aceito: "tem que ser o deep glow,
    senão fica com cara de texto de IA") e sombra macia ("uma sombrinha em cima do 'Morreu'"). Grão leve por cima do
    quadro inteiro para vídeo e texto parecerem o mesmo filme.
91. **Todo texto entra como a legenda: desfoque + opacidade + subida curta, ease de saída forte. NUNCA quique** ("esse
    efeito de bounce que você colocou para revelar o texto, eu não gosto… usa isso [o blur da legenda] para todas as
    animações de texto… animação bem suave… easing bem feito"). Vale para palavra-chave (letra a letra), número, título,
    lista, cartão, chips, logo e ícone. Saída: apaga desfocando.
92. **Legenda nunca duplica a inserção**: enquanto tela, lista, cartão, número ou chips mostram as palavras, a legenda
    normal cala ("está aparecendo o texto de destaque, a inserção, e mesmo assim está aparecendo a legenda normal").
93. **Hierarquia da palavra-chave: o grande é o MIOLO (1–2 palavras), o resto pequeno encaixado** ("você está colocando
    só uma palavra pequenininha, o resto tudo grande. Está invertendo"). Exceção pedida: frase curta e forte grande inteira
    no MESMO tamanho, em duas linhas ("remove base de dados grande… do mesmo tamanho"). A pequena de antes encaixa à
    ESQUERDA da linha curta (ordem de leitura), a de depois à direita/embaixo; linha pequena não termina em "o/de/no".
94. **Bug/glitch só no texto** ("só faz isso no texto, do texto meio que virando código, não na cara do malandro").
95. **Inserção no instante da palavra** (foguete decolando EM "lançado", não antes: "tem que ser no momento certo").
    Inserção que briga com o texto encaixado sai.
96. **Foco em quem fala dentro do plano de dois**: o quadro troca de rosto a cada troca de falante ("você colocou o foco no
    cara errado").
97. **Destaque com nome preso no rosto** na 1ª vez que cada um aparece falando ("um destaquezinho… traqueado, na pessoa em
    si, falando quem ela é"), só com o que eles dizem no episódio (nome, empresa, papel).
98. **Recorte da pessoa (logo atrás) em resolução cheia**: o fosco esticado 540×960 ficou "horrível". Recortar sujeito do
    Vision em 1920×1080 + suavização no tempo + "Refinar fosco suave" do After (o Pincel de rotoscópio não roda por script).
99. **Fim do corte fecha o pensamento** ("o corte acaba parecendo que ele ia falar mais coisa… tomar cuidado com tudo isso em
    todos") e o gancho não repete colado ("Parecia que a empresa era uma família" tocava duas vezes em 10 s).
100. **Sem música e sem efeito por enquanto**: sai só a voz tratada; som e música vão no Premiere depois ("parece que eu
    estou num filme de terror… não pense em sound effect nem música por agora").
101. **Encaixe pelos exemplos dele (26/10, `podcast/referencias/encaixe/`)**. O grande é UMA palavra (a de mais
    peso), Bebas ~370 px na cor CHAPADA pura (#CE0000, #22CE00), sem gradiente por cima. A pequena é Montserrat Regular
    branca, presa nas bordas da grande: só antes = em cima, centrada ("remove base de / DADOS"); antes e depois = em cima à
    esquerda e embaixo à direita ("remove / BASE / de dados"); com acento = a de cima se divide no acento ("isso é ´ um
    problema / SÉRIO", "para ´ fazer prototipação / RÁPIDA"; no Ó do começo, tudo à direita do acento). Espaço IGUAL em cima
    (base da pequena → topo da grande) e embaixo (pé da grande → corpo da minúscula; ascendente não conta).
102. **Glow sempre atrás, por camada duplicada**: a de cima limpa, a de baixo com o Deep Glow (texto, logo, ícone). Glow na
    própria camada deixou o vermelho "salmão".
103. **Tempo pelo SOM, não pela transcrição**: o Whisper põe a palavra dentro do silêncio anterior (o cartão do Lovable
    entrava 0,28 s antes de ele falar). Palavra que começa no silêncio passa a começar onde a voz sobe; destaque fica no
    mínimo 0,7 s na tela.
104. **VCR leve na volta do gancho** (27/10, podcast: "é até legal colocar um efeitinho de VCR bem leve, meio que em preto e
    branco, no começo, quando vai fazer esse riser, para dar essa sensação de que mudou"). Só no corte que abre com gancho
    (a 1ª parte vem de depois da 2ª no episódio, ou de mais de 30 s antes: `voz.volta`). Entra com o riser 2,4 s antes da
    volta, cheio 0,8 s antes, e some SECO no quadro da volta. Quase P&B (Tonalidade 85%), croma sangrando, texturas de fita
    do BadEdits fracas (28/20/16%), linhas 12%, faixa de tracking, grão. Fica embaixo da legenda, da palavra-chave e do nome.
    `ae/corte.jsx` (bloco "vcr").
105. **Antes de entregar, ler o fim de TODO corte na transcrição** (27/10, podcast: "'Não escute seus pais' acaba, apresentador falou
    30 anos, e não completa o assunto… tem que ver a conversa, pegar a transcrição… 'cara, eu acho que aqui faz sentido
    acabar'… não tem problema em estender um pouco mais, pelo menos para a pessoa completar o que ela tá falando"). Para cada
    corte: as últimas ~25 palavras e as ~60 seguintes do episódio. Estende se a frase ficou no meio ("nunca mais voltou para",
    "Só", "e", "Tudo", "piores") ou se a conclusão do raciocínio vem logo depois (como resolveram, "então, se tiver que
    investir…"). Para em respiro; quando a outra pessoa entra colada, o fim cai no vale de voz entre as duas (`fim_exato` no
    plano-cortes.json), porque é o fim do vídeo e a palavra seguinte nunca toca. Em 27/10: 9 de 31 estendidos.
    **A última palavra sai INTEIRA e a legenda dela termina de entrar** (28/10, podcast: "corta no meio da palavra
    'resolvido'"; "a última palavra também não sai inteirinha"; "a frase não se completa, contudo a animação nem se completa";
    "o apresentador ainda tá falando… vai concluir um pensamento e você corta… isso está acontecendo muitas vezes"). O `cortes.py`
    procurava o respiro 0,10 s depois do INÍCIO da última palavra e achava "silêncio" dentro do fim fraco dela. Conferir com
    `ferramentas/fins_conferencia.py` (texto antes/depois e voz no corte) e escolher o fim com `ferramentas/fim_novo.py`: o
    primeiro silêncio de verdade no mix depois da palavra, até ~0,95 s depois do início dela para a legenda ficar ≥ 0,5 s
    legível, sem chegar a 0,06 s da palavra seguinte. Sem respiro: vale de voz; se quem vem colado é OUTRA pessoa (a câmera
    está em quem terminou), `voz_ate` no plano: a voz some no vale e a imagem segue muda até o `fim_exato`. Se a mesma pessoa
    continua, estende até ela fechar o raciocínio (no "Me aposentei aos 40", até "a gente está construindo algo muito
    sólido", quando o Cris pega a palavra).
    **Colado, estica até a pausa** (28/10, 19h: "a pessoa acaba de falar, e você diminui o som e acaba o vídeo. É muito
    emendado. Se for muito emendado, não deve fazer isso. Estique um pouquinho mais"): baixar a voz em cima da fala seguinte
    só quando há respiro; se a fala vem colada, o fim vai para a próxima pausa de verdade (medir no áudio CRU, `fonte/<id>/voz.wav`
    ou o mix do episódio — a voz tratada do final.mp4 levanta o silêncio e engana a medida).
    **Refazer só o pedaço que falta** ("você não precisa refazer o vídeo inteiro, mas só completar a parte que está
    faltando"): `podcast/ferramentas/estende.sh <ep> <id>`. O After renderiza só a partir de um quadro-chave X
    antes do qual nada muda (`fim_dados.py`), e o começo vem copiado do vídeo velho.

## 30/10/2026 — anúncios do programa de aceleração com o apresentador em selfie (projetos/apresentador-viagem/olhar-de-fora e sair-da-bolha), retorno da v1
106. **Anúncio não pode sair "tão simples"** ("eu queria mais animações… tá bem simples, eu não queria algo tão simples"). A v1
    no molde dos vlogs (polaroid, fichas, ícones, números) foi reprovada como "ruim assim". O anúncio leva tela dividida e
    legenda encaixada espalhadas pelo vídeo inteiro (v2: 6 telas divididas e 6 encaixes em 74 s).
107. **Legenda e inserção = o encaixe dos exemplos dos cortes (podcast/referencias/encaixe/), TUDO BRANCO**
    ("sem o colorido verde, só tudo em branco: umas legendas em branco bonitinhas, onde uma faz sombra na outra"). Palavra
    grande em Bebas branca com sombra macia, pequenas em Montserrat branca com sombra curta caindo na grande; legenda corrida
    em Montserrat SemiBold −5% saindo do desfoque. Molde: `projetos/apresentador-viagem/montar_anuncio.jsx` (`bloco`).
108. **Tela dividida no lugar da polaroid** ("descer a tela, o rosto do apresentador para baixo e colocar a foto em cima, passando a
    foto… movimento lateral"): o vídeo inteiro desce (pré-comp VIDEO, 340 px) junto com o painel que entra de cima, mesma
    curva e mesmo tempo (nunca aparece vão); cada foto entra pela direita empurrando a anterior (pico com pico) e continua
    andando devagar para o mesmo lado; a legenda sobe para o pé do painel. Trecho de lista/entregáveis ("toda semana,
    visita técnica e o evento do cliente de consultoria") vira tela dividida com motion em cima (foto + título em Bebas letra a letra).
109. **Empresa citada = o logo dela** ("se falar o nome da empresa, dá para colocar o próprio logo"), em branco sobre o
    painel escuro, no instante da palavra (logos em `projetos/apresentador-viagem/logos/`).
110. **Texto que chegou fica parado** ("os textos estão se mexendo mesmo depois deles chegarem, tá esquisito"): nada de
    `flutua` em texto nem em peça de texto; quem anda é a foto do painel.
111. **Corte de depoimento abre com contexto** (30/10, cortes do colega: "os começos estão sem sentido, você não sabe de quem
    ele está falando… colocar alguma coisa falando 'eu entrei no programa de mentoria, eu fiz tal coisa'"). Gancho solto ("o programa de mentoria foi um
    divisor de águas", "mas ele está trazendo o maior parceiro") sem dizer quem fala e de quem fala não serve: abre com quem é
    ("colega Mori aqui, CEO e fundador da escola de programação") e o fato ("eu entrei no programa de mentoria"), ou com um gancho que já nomeia o apresentador.
112. **Emenda de corte não come palavra nem pega a vizinha** ("os cortes estão cortando o que ele está falando um pouquinho…
    no finalzinho tá ficando cortado"). Medido no 4849: a voz passa 0,25 s (mediana) a 0,4 s do fim que o Whisper marca. Borda
    no silêncio medido (< −42 dB por 80–100 ms), presa entre a palavra anterior e a seguinte; sem silêncio, no vale de energia;
    trechos seguidos na fala viram um trecho só; corte interno com `alto` −40, `antes` 0,18, `depois` 0,42. Ferramenta:
    `projetos/apresentador-viagem/cortes_colega.py` (imprime cada borda com as palavras de fora para conferir).
113. **Tela final de CTA "Saiba mais" (anúncio/corte do cliente de consultoria)** (30/10, cortes do colega: "o vídeo pausa e aparece o botão na
    tela. Aí alguém clica em Saiba Mais e aparece uma tela inteira com o logo do cliente de consultoria… muito foda, bem animada, bem bonita").
    4,6 s depois da última fala: o vídeo congela (remapeamento) com zoom lento, desfoque e escurecimento; "Clique em" palavra
    por palavra + botão branco com o chanfro da marca, "Saiba mais" e seta que respira; o cursor entra e clica (aperta 92%,
    brilho, onda); o botão toma a cor do fundo do cliente de consultoria e cresce acelerando até cobrir a tela (REGRAS-MOTION 28: clique vira
    passagem); logo branco do cliente de consultoria sai do desfoque, brilho verde atrás (camada duplicada) e luz que atravessa (CC Light
    Sweep). Som: swoosh no botão, clique, woosh na passagem, grave no logo; a música vai até o fim. `CTA` no projeto,
    bloco "cta final" em `projetos/apresentador-viagem/montar_anuncio.jsx`.
114. **Contexto de corte é FRASE INTEIRA, nunca pedaço** (30/10, 3º retorno: "do nada fala o nome do programa e corta… ele só fala um
    pedaço… não acaba a última frase"). "Final de dezembro de 2025, eu entrei no programa de mentoria." solto e emendado virou clipe; o certo
    foi "o apresentador me contou um pouco do programa dele, do programa de mentoria…" + "…eu entrei no programa de mentoria. E aí fizemos o onboard de primeira
    call em janeiro…". E o corte termina com o assunto fechado e a palavra inteira: o Whisper marca a palavra seguinte cedo
    (até 0,3 s), então a borda procura o vale de energia até ~0,3 s depois e tira a palavra de fora da legenda (`fora`).
115. **Fim de vídeo com CTA não para a pessoa do nada** ("muito seco… não precisa parar o colega do nada… pode ser mais
    suave"): o último trecho respira ~0,65 s depois da última palavra, o vídeo desacelera até parar (remapeamento com rampa,
    0,45 s antes do fim até 0,75 s depois), escuro e desfoque entram em ~1,1 s, e o botão só chega quando a imagem assentou.
    Fundo final em degradê = 16 bits + desfoque + grão (8 bits no H.264 mostrava as faixas: "dá para ver as dobradiças").
116. **Emenda de corte na PAUSA medida pelo Silero VAD, não só no volume** (30/10, 4º retorno: "é só esperar ele acabar de
    falar e cortar justamente quando ele para… não analisar só pelo volume, porque vai diminuindo e ainda não acabou"). O
    colega fala 91% do tempo sem pausa: borda só onde o VAD solta (< 0,5 por ≥ 60 ms); trecho que começa colado na frase de
    antes ("…programa de mentoria. E com certeza") faz o "começa desfazendo" — começar na pausa seguinte ("Com certeza…"). Fim antes da
    inspiração ("empresarial" + respiração = "o vídeo acaba no meio"). Abertura com a apresentação inteira ("Fala, galera,
    beleza? colega Mori aqui…"), que tem pausa de verdade. `vad10ms-4849.npy` + bordas forçadas em `cortes_colega.py`.
117. **CTA em cima do vídeo pronto, sem pausar** (30/10, CORTE colega.mp4: "enquanto ele tá falando, o vídeo vai
    escurecendo, aparece o botão Saiba mais, o cliente clica e abre o negócio do cliente de consultoria"): escurece (sem desfoque, a legenda é do
    vídeo) a partir do "Então…", botão no alto fora do rosto durante a última frase, clique e passagem depois que ele termina,
    tela do cliente de consultoria ~2,5 s além do fim. Só o fim é renderizado e colado no arquivo original. `projetos/apresentador-viagem/cta_video.jsx`.
118. **Corte de depoimento fecha com a PROVA, não com a decisão** (31/10, cortes do colega: "acaba do nada. 'Decidi dar um
    voto de confiança'… fica sem explicação. Aí tem que ter uma prova social: 'decidi dar um voto de confiança, e aí a gente
    dobrou o faturamento'… vê se todos os cortes têm sentido final"). Frase de decisão ou de começo ("entrei", "decidi", "o
    apresentador nos incentivou") pede o resultado depois, de preferência com número dito por ele: "divisor de águas" passou a
    fechar em "…aumentou uns 40% o faturamento… quem sabe não viram 60%", e "medida de ego" em "isso está trazendo proporções
    gigantescas para a escola de programação". Conferir o fim de todos os cortes da leva antes de entregar (regra 105).
119. **Leva de anúncios: conferir roteiro repetido** (03/11: "olha se não tem dois vídeos que eu copio repetida… o 'O que eu não
    sei' e o 'Sair da bolha' têm a cópia bem parecida… ele gravou de novo e está melhor"). Comparar as transcrições da leva
    (trechos iguais de 5+ palavras): 5733 × 5671 = 66%, dez trechos; os outros só repetem o fechamento. A regravação fica, a
    antiga vai para `antigos/` da pasta de entrega.

## 03/11/2026 (tarde) — retorno em áudio sobre os anúncios do programa de aceleração e os cortes do colega
120. **Anúncio começa na parte mais interessante; o começo repetido entre cortes sai** ("esse que começa igual… vê se todos estão
    começando assim e tira essa parte já. O anúncio tem que começar na parte mais interessante"). O "Fala, galera, beleza? colega
    Mori aqui…" abria três cortes: saiu do "divisor de águas" (abre em "o programa de mentoria foi um divisor de águas"), do "um milhão" (o
    gancho emenda direto em "Final de dezembro… eu entrei no programa") e do "medida de ego" (abre nos 40%). Exceção medida pela
    fala: quando o corte cita algo que só faz sentido sabendo quem fala, a apresentação entra DEPOIS do gancho ("deveria falar 'eu
    sou colega Mori e tal', porque ele já foi pulando da escola de tecnologia": no "vai em frente", "Cara, eu tive essa dúvida." +
    "colega Mori aqui, eu sou CEO e fundador da escola de programação." + "Sendo bem sincero…"). Sem o "Fala, galera, beleza?": a borda fica onde a
    transcrição do trecho isolado já não pega o "-za" nem come o "Ro" (1,62 s no 4849).
121. **Dois cortes com a mesma narrativa: fica um** ("medida de ego e maior parceiro, escolhe só um… vê o que tu acha que tá melhor,
    a narrativa"). Ficou o de prova concreta (40% de faturamento, "proporções gigantescas") e a música de que ele gostou; o outro vai
    para `antigos/`.
122. **A tela final completa o que a pessoa falou** ("o CTA tem que ser um complemento do que ele falou… 'se você também quer ter
    resultados assim como esse, clica no botão de saiba mais'. Não deixa só do saiba mais"; "a mesma lógica… em todos… pega o que ele
    falou e complementa"). Linha condicional do assunto do vídeo + "clique em" + botão "Saiba mais", até 3 linhas, palavra por
    palavra; o clique vem ~3,1 s depois do congelamento para dar tempo de ler (`CTA.linha` com `\n`, `clique` 3,1, `dur` 6,2).
    Ex.: "Se você quer aplicar o / mesmo método do colega, / clique em"; "Se a sua empresa ainda / depende de você, / clique em".
123. **Logo citado = o oficial COLORIDO e nítido** ("tem uns logos com falta de qualidade… coloca eles em
    colorido"). Arquivo do site da própria marca (cada uma com a largura medida do arquivo), num cartão
    com o chanfro do cliente de consultoria (branco; a cor do banner da própria empresa quando o logo é claro), nunca acima de 100% do
    arquivo. Logo branco de 342–533 px esticado para 640 era o que "faltava qualidade". `cartaoLogo` em `montar_anuncio.jsx`.
124. **"Sócio de várias empresas" mostra várias** ("devia colocar vários logos… só os logos que ele participou"): mosaico de cartões
    com as empresas que ele mesmo cita nos vídeos, um entrando depois do outro, na
    palavra "outros/outras". Nenhuma empresa que a fala não confirma.
125. **Tela dividida alterna: uma hora as imagens em cima, outra embaixo** ("vale brincar com a dinâmica"). Ímpares embaixo: o painel
    sobe do pé, o vídeo sobe 280 px (rosto das selfies entre y 280 e 1320), a legenda vai para o alto do painel e o escuro também.
126. **Gancho de lugar abre com o lugar** ("deveria começar com 'eu fui, estou aqui na China', e aí mete uma bandeira da China logo
    de cara"): o trecho do "Fui até a China" passou para o 1º segundo (blocos em ordem nova) com a foto da bandeira no painel.
127. **Capa de anúncio em vídeo: chamativa, estilo YouTube** ("um pouco sensacionalista… chamar atenção… uma parada de contradição
    que faz as pessoas querer saber o que esse cara vai falar"). Quadro REAL do vídeo com expressão forte, recortado (Vision) com
    contorno branco de figurinha, frase forte DELE em Bebas, uma palavra em caixa lima levemente torta, linha pequena em Montserrat,
    logo do cliente de consultoria no alto; título dentro de 900 px e acima da cabeça. Editável no Figma (`WCjG…`, página "Capas dos anúncios em
    vídeo do programa de aceleração"), PNG 1080×1920 em `capas/` da pasta de entrega.
128. **Frase da tela final: grande e direta, a fala dele como molde** (03/11, 2º retorno: "o texto ficou muito pequenininho e meio sem
    sentido. Tem que ser mais direto: 'Não quer cometer os mesmos erros que outras pessoas já cometeram? Clique em Saiba Mais.' —
    'Se você quer que sua empresa pare de depender somente de você.' — 'Você não precisa viajar o mundo para tal coisa. Clique em Saiba
    Mais.'"). Substitui o formato da 122: a frase do assunto em Montserrat Bold 78 (até 4 linhas, ≤ 900 px), pergunta direta ou
    "Se você quer…", e embaixo "Clique em" pequeno logo acima do botão; o clique em 3,6 s e a tela final com 6,7 s para dar tempo de
    ler (`CTA.frase` + `CTA.linha` no projeto). Pergunta direta aqui é dele, vale acima da ban list.

## 06/11/2026 — storyboard da collab canal de idiomas × apresentador (projetos/collab-idiomas), retorno em texto
129. **Sem sombra atrás dos textos** ("eu não quero sombras atrás dos textos"). Vale no lugar da "sombra macia" da regra 107
    neste vídeo; a leitura sobre a camiseta clara vem do degradê escuro no pé (regra 41), nunca de sombra no texto.
130. **Pessoa recortada no After, bem feito, com coisas passando ATRÁS dela** ("se você cortasse a pessoa no After, bem feito,
    para poder colocar as coisas atrás dele passando também"). Revê a regra 9 quando o recorte é bom: fosco em resolução cheia
    com suavização no tempo + Refinar fosco suave (regra 98); texto atrás da cabeça só com o pé das letras passando atrás do
    cabelo. Recorte que vaza em algum quadro tira a peça (regra 74).
131. **Encaixe COLADO** ("o 'você estaria' e o 'para essa conversa' estão muito longe do PREPARADO… não estão tão perto quanto
    poderiam estar"): as pequenas encostam na grande, com o mesmo vão mínimo em cima e embaixo (regra 101), sem respiro de
    parágrafo. O mapa da parede com o país acendendo ele aprovou ("legal, pode ser assim"); o CONFIDENCE com as três linhas
    empilhadas ele não gostou mas quer ver no render antes de decidir.

## 06/11/2026 (noite) — retorno da v2 da collab canal de idiomas (dois textos ditados)
132. **Legenda só em português** ("não precisa ter a legenda em espanhol e em português, só a legenda em português"): nos trechos
    em outro idioma a legenda É a tradução; palavra na língua dita na tela, não.
133. **Sem legenda dinâmica nesse vídeo** ("não gostei desse estilo… muita legenda dinâmica… legenda dinâmica para esse vídeo não
    precisa"): palavra grande encaixada só no gancho do começo; "você estaria preparado para essa conversa" pode ter destaque, mas
    EMBAIXO, nunca em cima da cabeça. Título no painel que repete a legenda sai ("novo cliente escrito na tela e na legenda"; "duas
    legendas: apresentar sua empresa e apresentar sua empresa em outro país") — regra 92 levada ao painel.
134. **A legenda mora num lugar só, embaixo** ("todas as legendas mantenham um local, senão tem que ficar buscando vários locais").
    Com inserção em cima ela pode subir para perto dela ("a pessoa vai olhar lá para cima"), e depois volta SUMINDO em cima e
    aparecendo embaixo ("não precisa descer dentro da tela") — nada de legenda deslizando junto com o painel.
135. **Texto atrás da pessoa saiu deste vídeo** ("não tá ficando realmente atrás dele, deixa esse lado"; "pelo cabelo dele se
    misturar com o fundo, não dá para recortar bem"): cabelo escuro sobre mapa escuro não recorta; a palavra sobe e fica na frente.
136. **Mapa sem borda e parado no país da língua** ("dá o zoom out demais… dá para ver o recorte embaixo"; "ele está falando inglês
    sobre os Estados Unidos, fica ali"): a câmera nunca mostra a borda da imagem do mapa (escala mínima em que o mapa cobre o
    painel) e, enquanto ele fala um idioma, fica no país dele. Fundo do mapa mais vivo; câmera do mapa "esquisita" → refazer.
137. **Lista vira cartão com ícone, no ambiente do painel** ("confidence no meio e embaixo várias bolinhas: apresentar suas ideias
    com um símbolo de ideias, explicar seu valor com um símbolo de valor, construir uma conexão de verdade…"; "deixar no ambiente
    3D… em português mesmo, dentro daquele ambiente do motion, da tela dividida"): a palavra-mãe no centro (em PT) e os itens em
    pílulas com ícone Lucide animado, nascendo na palavra, dentro do mesmo mundo do mapa.
138. **Nome da pessoa em cima da cabeça, rastreado** ("dá para colocar em cima da cabeça dele e fazer um tracking"); moeda e nome do
    idioma maiores ("o logo… muito pequenininho, não dá para ver; o English também").

## 10/11/2026 — reels do apresentador de frase-título no estilo do Hermes, retorno da v1 no After
139. **Copiar o estilo da referência não é copiar o tipo de imagem** ("eu não quero o quadro… naquele vídeo o cara usa quadro
    porque é o estilo dele, mas não necessariamente precisa ser um quadro para aparecer assim, inserção"). Pintura e gravura
    saíram (o Doré verde ele achou "legal até"); no lugar, vídeo real que mostra a frase (dinheiro, pessoa concentrada, pessoa
    pensando).
140. **Inserção aparece por máscara de bolas, nunca por opacidade linear** ("não é uma animação linear de opacidade. Ela vai
    começando com os cantos… várias bolas brancas com desfoque… faz a animação de opacidade numa bola, duplica até preencher a
    imagem e usa como máscara"). Fosco de controle feito de bolas brancas desfocadas, cada uma acendendo na sua vez, dos cantos
    para o centro; sai do mesmo jeito. Sem moldura nem borda em volta da inserção ("você colocou os quadros, mas não era preciso").
141. **Texto de inserção: a animação padrão, por palavra, subindo e saindo do desfoque** ("não gostei dessa animação tremida…
    pode ser que nem a minha que eu fiz, que sobe assim bonitinho, só que com desfoque"; "são bem ruins"). O tremido de máquina
    de escrever saiu; a cor verde e a ideia das inserções de texto ficaram ("muito legal, a ideia"). Vale para o gancho dele
    também (ganha o desfoque).
142. **Encaixe da tela tipográfica colado** ("'que você tem hoje' tá muito longe… colocar o 'mais importante' em cima e 'que
    você tem hoje' na direita, embaixo").
143. **Tela tipográfica com câmera andando** ("a câmera tá muito parada nessa parte"), não só o recuo lento do fundo.
144. **Legenda padrão: Montserrat SemiBold −5%, palavra por palavra** ("mudar essa fonte para uma fonte [Mont]serrat… espaçamento
    −5… animação por palavra, e não por frases inteiras"). A serifa (EB Garamond) por pedaço foi reprovada.
145. **"Muda o estilo" não é "tira"** ("o que eu tô falando não é para você tirar as inserções, é só para você mudar o estilo
    delas… essas aí do foco eu gostei, eu não falei para você tirar isso").
146. **Texto mora no ambiente e anda com a câmera** (10/11, v2: "eles mesmos se movimentavam junto com a câmera para o cenário…
    o texto realmente estava no ambiente… tudo para mim tem que ser assim, de texto"). Encaixe, palavra-chave e o gancho dele ficam
    presos na cena (filhos do rig), com o tamanho certo na tela no instante da palavra; conferir que o bloco inteiro fica na área
    segura enquanto aceso. Vale acima do "texto não cresce sozinho" (regra 4) quando quem cresce é a câmera.
147. **Foco de verdade: a palavra grande ATRÁS dele fica nítida e ele desfoca** ("a palavra 'foco' grande atrás dele… desfoca, deixa
    só a palavra focada… impressão de que o foco de câmera foi melhor; por isso eu fiz o recorte dele"). Desfoque de lente no vídeo e
    no recorte, não numa camada de ajuste por cima.
148. **Texto de inserção na fonte do gancho dele: Bebas Neue na grande, Montserrat Light nas pequenas, −5%** ("a frase-título… a fonte
    da inserção é diferente da primeira"; "não faz sentido essa fonte"). A palavra-chave em verde com Deep Glow numa cópia atrás, só
    nela. Sem palavra solta que não precisa ("não precisa colocar o 'a' na frente de 'atenção'"), bloco centrado, pequenas coladas
    (o "é o" longe do RECURSO foi reprovado), e a textura do fundo passando também por dentro das letras.
149. **Brilho é luz macia, nunca contorno** (10/11, v3: "o glow tá uma merda… muito forte… parecendo um outline esquisito… talvez
    diminuir a opacidade"). O Deep Glow na cópia agarrou na letra e virou contorno. Brilho = cópia atrás com desfoque largo (~20% da
    altura da letra) e opacidade ~38%, só na palavra de destaque.
150. **A cor do texto é a da luz da cena** ("o brilho tá diferente da cor da luz que tá nele… deixar a cor do texto mais parecida com
    a do que tá no apresentador"). Medir a luz colorida no vídeo (aqui o verde da luz lateral, matiz ~95°, #81D557 no claro) e usar no
    texto e no brilho, no lugar do hex da marca.
151. **Texto da tela tipográfica pega a textura** ("o texto é muito duro e a textura não se aplica realmente"): deslocamento
    turbulento sutil + mapa de deslocamento com o próprio papel + grão dentro da letra (receita em ae/biblioteca/foco-e-textura.md),
    e o papel do fundo com deslocamento turbulento lento ("para dar esse movimento na imagem do fundo"). Redemoinho, não.
152. **Foco: a palavra fica no fundo livre, não atrás do recorte** ("se desfoca o recorte, ele fica esquisito… não pode deixar a
    palavra atrás dele, literalmente… tem que deixar no fundo"). Desfoca o vídeo; o recorte some nesse trecho (por baixo é o mesmo
    vídeo) e a palavra, num canto que ele não cobre, fica nítida.
153. **Tela tipográfica: uma ideia por parada, a câmera viaja entre elas** ("primeiro 'Atenção'. Aí faz movimento de câmera para o
    recurso e depois vai para o 'mais importante que você tem hoje'… não deixe os três juntos porque tá feio"). Grande só a
    palavra-chave; o resto pequeno colado ("'mais importante' pequenininho embaixo, na direita de 'Recurso'").
154. **Sem glow no texto** (10/11, v4: "esquece esse glow no texto"). Substitui a 149 neste vídeo: nem Deep Glow nem cópia
    desfocada; a palavra-chave é só a cor (o verde da luz da cena).
155. **Texto grande no 16:9 dentro do reels** ("o texto está muito pequenininho, pode estar bem maior… o vídeo já está no formato de
    vídeos menores… a legenda fica maior que ele"). O quadro 16:9 entra a 56,25%: a palavra-chave da cena tem de ficar bem maior que
    a legenda (Bebas ~300 px no quadro ≈ 170 px no reels). Quando não cabe ao lado, passa ATRÁS dele ("pode parecer atrás dele"),
    em vez de encolher; o gancho dele também (encolher 23% foi reprovado: "vai ser maior").
156. **Pequena entre duas grandes fica centrada** ("o 'é' centralizado entre as duas palavras": DISTRAÇÃO / é a nova / POBREZA). E
    com antes e depois, "mais" em cima à esquerda e "que você tem hoje" embaixo à direita da grande (IMPORTANTE grande de novo).
157. **Deslocamento turbulento animado na imagem de fundo pedida** ("o turbulent displacement… na parte do turbilhão… para a imagem
    do fundo ficar meio que animada"): no Doré, não só no papel.
158. **Fundo da tela tipográfica mais claro** ("a parte de trás precisa estar mais clara").

## 11/11/2026 — final com o programa de aceleração do "frase-título" (2º retorno, só o CTA)
159. **Tela de reforço do "Comente X": a palavra escrita por extenso, tudo centrado no meio** ("'quer ter essa rede do seu
    lado' fica muito fraco… o CTA tem que aparecer centralizado, no meio, literal… tem que estar escrito 'comente EUA'…
    não adianta só aparecer o EUA no negocinho de comentário, senão a pessoa não entende"). Aprovado ("tá perfeito"):
    linha pequena com a promessa ("Se você deseja ter acesso a esse"), a palavra-mãe grande na cor de destaque
    (ECOSSISTEMA), a prova logo embaixo (os logos das empresas dos mentores, um por vez), "COMENTE EUA" em Bebas com só a
    palavra-chave na cor, e o campo de comentário do Instagram digitando a palavra e publicando, menor, embaixo. Tudo em
    x = centro e o bloco centrado na altura. `telaCTA` em `projetos/apresentador-reel-titulo/ae/montar.jsx`.

## 11/11/2026 — POV do programa de aceleração no formato dos anúncios de uma comunidade de referência (projetos/programa-pov), retorno da v1
160. **Frase fixa do POV: Montserrat BOLD, tracking −5%, linhas coladas** ("dá pra colocar uma outra fonte ou um pouco mais
    bold, e mais juntinha, o espaçamento, pra ficar melhor de ler e enxergar"). A SemiBold solta da v1 (cópia da ref) lia mal
    sobre o vídeo. Ficou Bold 59–62 px (o maior que cabe em 900 px), tracking −0,05 do corpo aplicado pelo prefixo (mantém o
    kerning), entrelinha 1,06× o corpo, sombra mínima. `projetos/programa-pov/v2/montar.py` (`texto`).
161. **Plano de gente com gesto feio sai** ("tirar o vídeo do cara que tá comendo unha kkkkk, vê um outro"): mão na boca,
    roendo unha, bocejo, cara de tédio. Antes de entregar, olhar o MEIO e o FIM de cada plano escolhido (a tira mostra o
    começo; o gesto veio no fim do 7994). Fecho bom = alguém apontando ou rindo para a câmera, como o POV da ref.
162. **Institucional de comunidade (estilo de uma comunidade de referência) com o apresentador narrando** (11/11, `projetos/programa-comunidade`): "um vídeo
    desse estilo, mas melhor, com o apresentador narrando, coloca só um CTA… mesma pegada do texto, só que sem ser no centro, um pouco
    mais embaixo, mas não tanto". Legenda = a frase do POV (Montserrat Bold −5%, regra 160) palavra por palavra, centro do bloco
    a 62% da altura; CTA único no fim (tela escurece, logo do programa de aceleração, "Se aplique para fazer parte / dessa comunidade de
    empresários"). Narração com a VOZ REAL dele quando existe a fala certa: podcast podcast de empresários #02 (2:12 e 3:32, sobre
    não ficar sozinho) + fala dele no evento de empresários (IMG_7893, em sincronia na tela). Plano tem de concordar com a frase: "a
    jornada não pode ser sozinha" sobre uma pessoa sozinha no celular (recorte vertical do café da manhã) foi trocado.
163. **Narração montada de falas reais: cada fala começa e TERMINA num respiro, e juntas formam um raciocínio** (11/11, retorno
    da v1 da comunidade: "as frases se cortam no meio: do nada cortam as frases. Ele não acaba de falar… só esse texto não faz
    sentido"). Na v1 eu cortei no vale de energia onde ele emendava ("…sozinho | e eu quero", "…sozinho | e acabe", "porque |
    a jornada"), e o "juntinhos" saiu "junto" (corte 0,5 s cedo). Regra: borda só em silêncio medido de ≥ 0,1 s dos dois lados,
    a última palavra conferida INTEIRA retranscrevendo o corte isolado em DOIS modelos (turbo e large-v3), e a ordem das falas
    contando uma ideia (por que existe → como é → quem está lá). E transcrever o mp4 final inteiro antes de mostrar.
164. **[REPROVADA em 11/11, ver 165: o CTA fixo o vídeo inteiro e o grade verde caíram] "Coloca só um CTA, mesma pegada do texto" = a frase FIXA do POV, não legenda** (11/11: "cadê o CTA que eu pedi nos vídeos
    normais, tipo 'Amor, cadê você, meus amigos empresários'… aplicar também para a comunidade"). O CTA ("Se aplique para fazer
    parte / dessa comunidade de empresários") fica parado o vídeo inteiro no estilo da regra 160, centro a 60% da altura; sem
    legenda corrida e sem tela final escura com logo ("esse CTA, que coisa horrível"). "Mais efeito, meio cinemático": curva de
    filme + tom quente + vinheta + grão, zoom lento contínuo em todo plano (zoompan sobre a fonte 4K, sem tremer), vazamento
    de luz REAL (Pexels 30042778, rajada de 2–3 quadros) com desfoque de ±0,07 s nas passagens de bloco, whoosh grave nelas.
    Armadilhas do ffmpeg: "screen" em YUV tinge tudo de rosa (misturar em gbrp); imagem com -loop entra a 25 qps e derruba
    quadros (passar -framerate 30); setpts=N na mistura embaralhou os planos. Conferir a contagem e o mapa quadro a quadro.
165. **CTA no FIM, cor natural e efeito de verdade no After** (11/11, retorno da comunidade v2: "você não fez nenhuma das
    mudanças, só colocou o vídeo normal… [o CTA] o vídeo inteiro, eu não quero isso… não color grade completamente esquisita,
    tudo meio verde… o final com o CTA [nos POV], você não colocou nenhum… pode usar o After"). O que passou a valer:
    - **CTA só no fim**, em todos os vídeos da campanha (POV e institucional): "Se aplique para fazer parte / dessa comunidade de
      empresários", Montserrat Bold −5% 53 px, centro a 60% da altura, palavra por palavra (sobe 22 px, desfoque 8 → 0, 0,065 s
      entre palavras), sobre o plano final do apresentador apontando (IMG_7976 de 29,7 a 33,3 s; o bruto abre o zoom em 33,6). No POV a
      frase sai (opacidade e recuo para 95%) no corte para o apresentador, o último plano cresce 4 batidas (3,37 s) e o CTA entra.
    - **Cor = a conversão do POV aprovado** (HLG sem tone map + `eq=contrast=1.05:saturation=1.12`), sem curva, sem colorbalance,
      sem vinheta. O `colorbalance rs=−0,02 gh=0,01 bh=−0,03` + curva + vinheta da v2 deixou a imagem 30% mais escura e oliva
      (média RGB 89/74/40 contra 123/105/72 no POV). Conferir a média RGB do mesmo plano contra o aprovado antes de entregar.
    - **"Mais efeito" = efeito que se vê** (zoom lento de 7% não conta): rig de dois nulos (CAM_A: estouro de zoom de 22–28% com
      giro de ±2° nas passagens, pico no corte, sobe x³ em 0,3 s e desce (1−x)⁵ em 0,5 s; CAM_B: punch de 5% nas palavras fortes e
      abertura recuando de 112%), motion blur em tudo, o plano do apresentador nascendo num cartão P&B de cantos redondos que cresce até
      passar do quadro (como os cartões da ref), vazamento de luz real tingido de quente cobrindo só parte do quadro, grão 3,5%.
    - **Legenda no estilo da ref**: blocos de sentido completo, palavra por palavra no tempo da fala (seletor de expressão por
      palavra), Montserrat SemiBold itálica 54 px a 61% com halo escuro largo (a 1ª cai numa parede branca); palavra-chave
      ("sozinho", "juntinhos", "humanizado", "30 e 100 milhões", "muito mais resultado") em EB Garamond Bold Italic 112 px.
    Molde: `projetos/programa-comunidade/ae/montar.jsx` (+ `v3/preparar.py`, `programa-pov/v3/preparar.py`).
166. **Legenda SIMPLES, a fonte da campanha; o efeito vai nas TRANSIÇÕES** (11/11, retorno da v3: "por que você colocou a legenda
    em itálico? … uma fonte que a gente nunca usou na nossa vida inteira? … essa sombra esquisita atrás dos textos… era para você
    melhorar as transições entre os vídeos. A legenda tem que ser simples… olha essa referência: é bem, bem simples"). Corrige a
    165: nada de itálico, serifa (EB Garamond) nem halo escuro largo. Legenda = Montserrat Bold −5% 50 px branca, sombra curta do
    POV (59%, 3 px, 8), a 61% da altura, cada palavra aparece quando é dita (só opacidade, 0,08 s). Fonte nova só com ok dele.
    Transição em TODO corte, variando (`TIPOS` em `programa-comunidade/ae/montar.jsx`): chicote lateral de 460 px (Motion Tile
    espelhado 200%, sem borda preta), zoom de 16%, zoom + giro de 6° (o zoom de 20% cobre os cantos), estouro de 28% nas passagens
    de bloco e o cartão do apresentador; pico no corte, sai x³ em 0,2 s e entra (1−y)⁵ em 0,34 s. Conferir borda preta quadro a quadro.
    **POV: "deixa toda hora ali embaixo"** = a v2 aprovada intacta (19,1 s, sem fecho novo) + o CTA fixo do 1º ao último quadro,
    Bold 53 px, centro a 62,5% (a 60% colava na 3ª linha do "amor"/"eua" e lia como um parágrafo só).
167. **CTA = TELA FINAL depois do vídeo, e o texto é "Aplique-se"** (11/11, retorno da v4: "aplique-se, APLIQUE-SE, não se
    aplique… é uma tela depois do vídeo, tá? Esquece isso de ficar insistindo… tela bonitona, cara, nada feio"). Corrige a 164,
    a 165 e a parte do POV da 166: nenhum CTA escrito por cima das imagens. O vídeo acaba (POV: a v2 aprovada inteira, 19,13 s;
    comunidade: 2 s do apresentador apontando depois da última fala) e entra a TELA FINAL de 3,5 s, cruzada com desfoque (0,5 s, blur
    0 → 45 com bordas repetidas). Tela no DS do programa de aceleração (dark azul): fundo oficial da capa do site (`consultoria/_ds/midia__programa-
    capa-fundo-mobile…webp`, luz azul no canto de cima à direita, longe da frase), logo do programa de aceleração branco 68 px, "Aplique-se para fazer
    / parte dessa comunidade / de empresários" em Inter SemiBold 78 px #F0F4FA alinhado na margem de 96, "Aplique-se" numa caixa
    #002BF5 com o chanfro do DS, linha #8A9EFF de 120 px que se desenha; bloco a ~44% da altura (fora dos 35% de baixo do Reels).
    Entrada: logo sobe 20 px, linhas sobem 36 px uma a uma, a caixa abre da esquerda, a linha se desenha. Comp "TELA FINAL"
    única, aninhada nos 4 vídeos (`telaFinal()` / `encaixaTela()` em `programa-comunidade/ae/montar.jsx`).
    **Atualização da 167 (11/11, v6): "só refaz o CTA… não faz o vídeo inteiro de novo".** Texto "Aplique-se para fazer / parte
    da comunidade", logo do cliente de consultoria (branco, `_ds/logos/primary__marca-primary-light.png`, 440 px) no lugar do programa de aceleração ("faz mais
    sentido"), botão "Saiba mais" (primary do DS #8A9EFF, texto #000936, chanfro, 420×100) com o clique: o cursor de mão
    (`exemplo-ate-agora/img/cursor-mao.png`, ponta do dedo em 109,56) chega, aperta (botão 95%) e abre um anel; o dedo cai à DIREITA
    do texto (no meio cobria o "mais"). Ajuste só no fim: renderizar no After só o trecho (`timeSpanStart` = fim − 0,5 s) e emendar
    no render inteiro que já existe com ffmpeg (trim + concat, som original); conferir a emenda pela diferença entre quadros.
168. **Tela final do cliente de consultoria é verde, não azul; frase inteira; "Clique em Saiba mais" escrito; mouse que clica e PARA**
    (11/11, retorno da v6: "por que tu cortou metade da frase?… por que tá azul?… ele clica e fica descendo para baixo… e por que
    não escrever clique em saiba mais?"). Tokens do hub (DS + diagnóstico): fundo #0C1C16, texto #F6FFE0, destaque/botão #AFF000
    com texto #0C1C16, hover #BAFF1F, raio 10, brilho verde 30% embaixo. Mouse: entra numa curva (Bézier, in-out), para, botão
    acende (hover), clica (mão 88%, botão 94%), anel, e fica parado. Nunca deriva depois do clique.
169. **"Cinemático" = efeito em TODO clipe: flash, film burn, light leak** (11/11: "as transições têm que ser em todos os clipes,
    bonitinho: transição de flash, light leak, film burn… o texto, a animação, um pouquinho mais suave… tem um cara falando em
    cima do apresentador, do nada"). Overlays reais do Pexels (`assets/overlays/pexels/burn/bruto`: 12987889 film burn laranja,
    12987890 queimado branco = flash, 12987891 queimado com borda de película, 12987888 textura riscada P&B em Luz suave 18% no
    vídeo todo), em Tela, girados 90°, envelope em seno em volta do corte (flash 0,17 s, burn 0,56 s), whoosh leve em cada corte.
    E o apresentador NUNCA aparece falando (boca mexendo) enquanto toca outra fala dele: lê como "outro cara falando em cima".
    Legenda: entrada por palavra em 0,24 s (sobe 10 px, desfoque 4 → 0) e saída de 0,12 s.
170. **Só o apresentador fala. Conferir o FALANTE de toda fala antes de usar** (11/11: "tem duas pessoas falando… é só o apresentador… se o
    áudio já tiver assim, apaga ele da face da terra… ele nem fala isso"). A fala do podcast #04 em 41:11 (mix 2470,90–2480,50,
    "Aqui no cliente de consultoria é muito humanizado…") é de OUTRO homem: F0 mediana 118 Hz contra 157 Hz (#02, 2:19) e 159 Hz (apresentador na câmera,
    IMG_7893). Nunca mais usar. Toda fala nova: comparar o F0 (librosa.pyin) com a do apresentador filmado antes de montar.
    Legenda no MEIO da tela (centro a 960). Tela final na identidade do podcast: degradê #070707 → #424242, logo do cliente de consultoria do podcast
    branco, título em Cormorant SemiBold (instância fixa `CormorantEstatico-*`), "Clique em Saiba mais", botão claro com o mouse.

## 11/11/2026 (noite) — v11 do "frase-título" (pedido ditado)
160. **Sem citar o vídeo de referência** ("no começo eles citam um vídeo de um cara que a gente usou como referência, e no
    final também é para tirar essa citação"). Saiu "Esses dias eu vi um cara falando isso" (corte no silêncio medido, 2,72–4,84
    do fonte, a câmera sai e entra no pico do mesmo zoom), o reel do @morning.tns nos dois lugares e o "depois de eu ver esse
    vídeo" do final. Ideia de referência entra como fala dele, sem crédito na peça.
161. **B-roll mostra a frase EXATA, não uma parecida** ("a parte do jantar em que aparentemente a pessoa está mexendo no Tinder…
    faz sentido, mas não é exato"). "Você tá num jantar com a pessoa e não tá vendo a pessoa" pede as DUAS pessoas à mesa e o
    celular entre elas (Pexels 7339512), não uma pessoa sozinha no celular. Quando os dois têm de aparecer, a janela fica menor
    no lado livre em vez de cortar um deles.
162. **Fala nova do apresentador sem gravação: voz clonada no ElevenLabs + vídeo no HeyGen Avatar IV** ("você vai usar o MCP do HeyGen
    para fazer o vídeo e a voz no ElevenLabs"). O HeyGen roda DENTRO do ElevenLabs (modelo `heygen-avatar4`), com um quadro do
    próprio clipe (olho aberto, mesmo enquadramento) + a tomada de voz; 17,96 s custaram 10.907 créditos ElevenLabs e a voz 287.
    Saiu no mesmo cenário, luz e enquadramento; a emenda com o clipe antigo cai numa frase nova ("E, cara…").

## 13/11/2026 (fim de tarde) — clones do apresentador no molde dos anúncios (projetos/apresentador-viagem/clones.py), retorno ao ver o paradoxo no After
171. **Foto da tela dividida CHEGA E PARA; a passagem varia** ("o negócio fica indo para a esquerda infinita… todas as imagens não
    param… não tem movimento diferente, é a mesma coisa"). Revoga o "continua andando devagar para o mesmo lado" da regra 108: depois
    de pousar, a foto só tem um zoom leve (4%). As passagens se alternam (direita, baixo, zoom, esquerda) e um gráfico que vira o próximo
    estado do mesmo gráfico (curva de adoção, barras do Taycan) troca NO LUGAR, cruzado curto, parado ("40 mil… e reseta, vai para a
    esquerda… coisa feia"). A deriva era também o que abria "borda preta no meio" da foto. `montar_anuncio.jsx` (bloco "passagem").
172. **apresentador nunca achatado: master com pixel quadrado** ("o apresentador tá literalmente achatado… as bordas que você amassou"). Vídeo do
    HeyGen em 16:9 cortado para 9:16 herdou SAR 1216:1215 e o After leu PAR 0,563 (vídeo espremido no meio, faixas pretas); o After
    ainda LEMBRA a leitura antiga do arquivo. `converter-heygen.sh` põe `setsar=1` e o `montar_anuncio.jsx` força `pixelAspect = 1`.
    Conferir a folha do render (largura toda) antes de mostrar.
173. **Depoimento: a resposta entra INTEIRA; o único corte é o respiro** (13/11, noite: "você cortou os respiros tudo errado, cortou
    os vídeos no meio… cortou os erros com as pessoas falando, você cortou metade das falas das pessoas. Vai direitinho"). A v1
    escolhia "as falas fortes" e emendava pedaços ("com outros olhos, | quanto vale o acesso"): pensamento cortado no meio. Agora:
    cada resposta da primeira à última palavra, sem a pergunta do entrevistador (atenção ao "Vai!" dele colado na 1ª palavra: o
    Whisper gruda no "Olá"); dentro dela só sai silêncio de >= 0,5 s confirmado pelo Silero VAD e pelo nível do som, deixando
    0,15 s depois da fala e 0,12 s antes da próxima, nunca a menos de 0,3 s do fim que o Whisper marca (ele erra o fim em até
    0,3 s; fala baixa engana o VAD). Conferir retranscrevendo o pronto em pedaços (a 1ª janela de 30 s às vezes alucina) e ler
    a legenda: nome próprio que o Whisper erra ("fator" = podcast) vai num dicionário de troca. Molde:
    `apresentacoes-cliente/_depoimentos/cortar.py` + `verificar.py`.
173b. **Depoimento que abre com gancho** (26/11, Paulo: "o que ele fala no final, que é o resultado dele, vai ser no começo do
    vídeo. A gente faz aquela jogadinha de fazer como se fosse um gancho mesmo… é só cortar a parte, fazer só esse comecinho e um
    vídeo normal depois"). Só a frase do resultado na frente ("Eu simplesmente dobrei meu faturamento em seis meses", sem o "Ah,"),
    com a jogadinha do gancho (regra 104 e REGRAS-SOM 29b: VCR leve subindo, voz de fita, riser dele com o pico no quadro da volta),
    e depois o vídeo aprovado INTEIRO, sem tirar a frase do lugar dela (regra 82). A etiqueta do nome entra quando ele se apresenta.
    Bordas do gancho medidas no envelope de 10 ms, não no Whisper (ele marcava o fim do "Ah," 0,1 s antes de a voz acabar).
    Armadilha medida: o `loudnorm` de uma passada, com a frase forte na frente, derruba 6 dB a apresentação que vem depois; o corpo
    passa sozinho pela cadeia e a voz do gancho é recortada desse corpo já tratado. VCR sem After: `gancho.py` (mesma receita e
    texturas do `corte.jsx`, linhas a 7% em cena clara para bater com a medida do podcast). Molde:
    `apresentacoes-cliente/_depoimentos/gancho.py <id> <pasta de trabalho> <saida.mp4> --linhas 0.07 --grao 0.012`.
174. **Foto de painel sem faixa escura na borda** (13/11: "essas bordas pretas, preciso arrumar"). Teto ou coluna escura na borda
    da foto vira "borda preta" dentro do painel da tela dividida. Antes de usar, medir as bordas (média < 32 numa faixa > 4% da
    altura) e trocar a foto (a "mentoria" com teto preto saiu; entrou "palco") ou recortar sem cortar cabeça.

## 14/11/2026 (madrugada) — retornos do professor v4 e do "Dia um, um dia" v2
175. **Texto em objeto cabe inteiro e se lê de primeira** (professor v4: "a caixa escrita 'cultura' não parece estar escrita 'cultura'…
    está para fora o 'a'… processos, não está nem escrito no negócio direito"). Palavra presa num objeto desenhado tem de caber na face
    dele com margem e ser lida sem esforço no tamanho do celular; conferir quadro a quadro enquanto o objeto se mexe. E a voz nunca corta
    no meio de palavra numa emenda ("a voz corta no meio").
176. **CTA só o que ele aprovou para AQUELE vídeo** (professor v4: "esse CTA do final, eu nunca aprovei ele em nenhum momento"). A tela
    "Aplique-se" (regra 167) vale para a campanha de comunidade; não vira padrão de todo anúncio. Vídeo novo: fechar como ele descreveu
    (no professor, "ele falando no final") e perguntar o CTA.
177. **Foto de post refeito em vídeo = a MESMA foto do post, inteira** ("Dia um" v2: "as imagens estão todas cortadas… nem sei se são
    as mesmas do vídeo… a música tá muito alta"). Conferir cada foto lado a lado com o card original (mesma imagem, mesmo assunto
    visível, sem cortar rosto), e música sob o card medida bem abaixo do nível de "trilha de fundo", não como protagonista.
