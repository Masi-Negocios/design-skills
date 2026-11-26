# Hex Creatives · "Bernie Madoff" (Instagram DeGwAnTCJqI) — análise completa

06/10/2026. Pedido dele: "um dos melhores estilos de edição que eu vi na minha vida… analisa ele inteiro de forma
impecável". Objetivo: fazer um vídeo nesse estilo com outra história, ligada a IA.

Como foi visto: 336 quadros em folhas a 4 qps (`quadros/f00…f80.jpg`, cada quadro com o tempo e a palavra que a voz
diz), ~300 quadros seguidos a 30 qps nos trechos de efeito; os 2.517 quadros passaram pela medição de script. Trechos quadro a quadro (`zoom/t-*.jpg`, `zoom/trans-*.jpg`) e recortes em resolução cheia.
Medidas por script: `cadencia.py` (movimento por quadro), `camera.py` + `planos.txt` (planos e zoom de cada um),
`palavras.json` (fala com tempo por palavra, mlx-whisper large-v3-turbo), Shazam no canal lateral, espectrograma
(`zoom/espectro*.png`). Fontes testadas em `fontes-teste/`.

---

## 1. Ficha

| | |
|---|---|
| duração | 83,9 s |
| formato | 16:9, 1916×1078, 30 qps cheios (todo quadro tem movimento; nada de 12 qps "on twos") |
| áudio | narração masculina em inglês até 72,5 s + depoimento real de 72,8 s ao fim; −14,1 LUFS, LRA 2,8 |
| autor | Hex Creatives (agência; legenda do post "Work with us → Book a call"), publicado em 05/10/2026 |

## 2. A história e por que ela prende

Fala transcrita (`fala.txt`), dividida nos atos que a edição respeita:

| tempo | ato | fala |
|---|---|---|
| 0,0–4,4 | **gancho com o fim contado** | "The man who ran the largest financial fraud in history was turned in by his own son." |
| 4,6–12,2 | tamanho do crime | "For 16 years, Bernie Madoff walked into his office every morning knowing the whole thing was a lie. $65 billion of it." |
| 12,4–22,6 | origem e subida | "He didn't start that way. He started with $5,000 earned lifeguarding as a teenager, built a legitimate firm, became chairman of the NASDAQ, one of the most respected names on Wall Street." |
| 22,9–38,3 | a virada e o truque psicológico | "Then somewhere along the way, legitimate wasn't enough. His investment fund was invitation only. You couldn't just give Bernie Madoff your money. You had to be chosen. He turned away clients, created waiting lists, made the wealthiest people in America feel lucky just to be considered." |
| 38,5–44,4 | o mecanismo numa frase | "He just deposited their money directly into his own bank account and paid old investors with new investors' money." |
| 44,8–50,2 | a queda | "2008 brings it down. The financial crisis hits. Everyone wants their money back at once." |
| 50,4–63,7 | **clímax de família** (paga o gancho) | "He calls his son Mark into his apartment… and tells him everything. It's all one big lie. Mark walks out and calls the FBI that same night. Bernie is arrested the next morning at his penthouse." |
| 64,0–72,5 | consequência trágica | "Two years later, on the exact anniversary of his father's confession, Mark Madoff takes his own life. His two-year-old son asleep in the next room." |
| 72,8–83,9 | **voz real, sem narrador** | "I just hear her say, oh my God… he's dead, Stephanie. He's dead." (pela fala, a Stephanie, viúva do Mark, em entrevista de TV) |

O que faz funcionar:

- **O gancho entrega o fim e esconde o como.** A primeira frase junta dois extremos (maior fraude da história × o
  próprio filho entregou). A promessa só é paga aos 58,3 s ("Mark walks out and calls the FBI"). São 58 s de retenção
  segurados por uma pergunta aberta.
- **Número concreto em cada ato:** 16 anos, $65 bilhões, $5.000, 2008, dois anos, dois anos de idade. Cada número vira
  tela própria (ver seção 4).
- **O truque psicológico ocupa o maior ato** (22,9–38,3, 15 s): exclusividade, lista de espera, "sentir sorte de ser
  considerado". É a parte que o público leva para casa e comenta.
- **A virada emocional vem do lado humano**, depois do dinheiro: pai, filho, neto dormindo no quarto ao lado.
- **O fim larga o espectador sem narrador, sem texto e sem chamada.** Depois de 72 s de corte a cada meio segundo, um
  plano só de 11 s com uma pessoa real chorando. O contraste é o soco.
- Ritmo de fala: 225 palavras em 72,5 s = **186 palavras/min**, nenhuma pausa maior que 0,46 s.
- Simplificação da narrativa: na história real foram os dois filhos (Mark e Andrew) que procuraram as autoridades. O
  vídeo escolhe um filho só porque o Mark é o que morre depois. Para o nosso vídeo, conferir cada fato na fonte antes
  (regra da história real).

## 3. Ritmo e montagem (medido)

- **251 trocas de imagem em 84 s.** Dessas, **110 são planos de verdade** (≥ 0,2 s) e **141 são quadros de transição**
  (clarão, negativo, chicote, foto de 1 quadro).
- Até 73 s: 109 planos, **0,57 s por plano em média**, mediana bem menor (muitos planos de 0,2–0,4 s). Depois disso, um
  plano único de 10,9 s.
- **O corte segue a voz, não a música.** 102 dos 109 cortes caem a menos de 0,2 s do início de uma palavra (62 a menos
  de 0,1 s; mediana da distância 0,01 s). Na batida da música (136 BPM estimado) caem 25 de 89, o mesmo número que o
  acaso daria.
- Regra prática que sai disso: **uma imagem nova por palavra de conteúdo** (substantivo, número, verbo forte). Palavra
  de ligação ("the", "of", "a") herda a imagem anterior.
- **Respiro em preto:** telas pretas só com texto entram nos momentos de peso (21,0 "one of the", 34,75 "made the",
  43,5 "with new investors", 49,75 "at once", 55,5 "and tells him everything", 59,5 "and calls the", 64,0–65,25
  "2 years later", 68,2 "MARK MADOFF", 70,5–73,0 "his two-year-old son… asleep in the next room", 73,0 "I just hear
  her say"). A densidade de telas pretas cresce no último terço: a edição esvazia conforme a história pesa.
- **Rajada de fotos:** em 0,00–0,33 s a foto do centro troca a cada quadro (10 fotos do Madoff em 10 quadros, empilhando
  com leve deslocamento) até assentar na ficha policial. Em 5,67–5,93 s, três fotos em 0,26 s antes do título.

## 4. Texto (o coração do estilo)

### Fontes (medidas por comparação, `fontes-teste/`)

- **Serifa itálica = EB Garamond Italic** (grátis). Bate o traço mais característico: o "h" itálico com a perna
  fechando para dentro, que lê como "b" ("be didn't start", 13,0 s). Peso médio, **espremida ~85% na horizontal** e com
  **tracking bem negativo** (as letras encostam). No "at Once" (50,0 s) o "O" é maiúscula floreada no meio da palavra.
- **Sem serifa = Helvetica Neue Bold**, minúscula, tracking apertado; empilhada com entrelinha ~0,85 ("it's / all /
  one / big / lie", 57,0 s).
- **Título = Helvetica Neue Bold Italic em caixa alta** ("BERNIE MADOFF" 6,0 s, "TO BE CHOSEN" 31,5 s, "FRIM" 18,5 s,
  que é erro de digitação deles para "FIRM").
- Todo texto é **branco com brilho** (glow largo e suave). Nenhum texto colorido, nenhuma caixa, nenhuma legenda de
  rodapé.

### Os cinco usos do texto

| uso | onde | como |
|---|---|---|
| **A. palavra dentro da cena** (o mais comum) | sobre a imagem, quase sempre na altura dos olhos ou em cima do rosto ("son" na testa do Mark 4,25; "his investment" atravessando os óculos 26,0; "the same son" nos olhos do Mark 53,5) | serifa pequena (~3–4% da altura do quadro) ou Helvetica Bold pequena |
| **B. frase espalhada** | as palavras da mesma frase ficam longe umas das outras, cada uma num canto livre da cena ("the … man … who" 0,5; "he … started … with" 14,0; "then / somewhere / along / the / way" em volta das duas cabeças 23,0–24,5) | posições fixas na tela; a câmera da imagem anda por baixo |
| **C. palavra gigante no preto** | "made the" 34,75 · "feel lucky" 36,75 (deformado em bojo) · "at once" 49,75 · "2 years later" 64,5 | serifa enorme (até 40% da altura), luz radial suave atrás |
| **D. número-evento** | "65" gigante sobre dinheiro caindo (10,75) · "16" em gráfico de círculos cinzas (4,75) · "2 0 0 8" dígito a dígito sobre a NYSE (44,75–45,1, um dígito a cada 3 quadros, cada um chega de tamanho grande e assenta) · "$$$$$$$$" (11,75) | sempre tela própria |
| **E. título com recorte** | "BERNIE MADOFF" 6,0 · "TO BE CHOSEN" 31,5 | pessoa recortada na frente, fundo escurecido e desfocado, nome entra **letra por letra** ao lado e passa atrás do cabelo; **linha branca de néon corre o contorno do corpo** em ~4 quadros e some |

Serifa e Helvetica se revezam de frase em frase. A serifa domina as frases dramáticas ("the largest financial fraud",
"feel lucky", "at once", "asleep in the next room"); a Helvetica domina as frases de ação e de fato ("know the whole
thing", "invitation only", "he just deposited", "takes own life").

### Como a palavra nasce (quadro a quadro)

- **A frase inteira é diagramada antes** e cada palavra é revelada no lugar final (em 55,5 s o "and" aparece sozinho
  já na posição que vai ocupar dentro de "and tells him everything", centrado com a frase completa). Nada reposiciona
  quando a palavra seguinte chega.
- **A palavra acende 0,05–0,3 s depois de ser dita** (medido: "largest" +0,09, "office" +0,27, "Mark" +0,05, "Madoff"
  +0,07). Nunca antecipa.
- **Entrada em 2–3 quadros** (~0,08 s): nasce desfocada e translúcida, fica nítida no 3º quadro (`zoom/t-his-office.jpg`,
  q218→q220 e q224→q226). Em vários momentos a entrada vem com **um clarão de brilho na própria palavra** que decai em 3
  quadros (q28 "the", q32 "largest", q1098 "feel lucky").
- As palavras **ficam paradas na tela** enquanto a imagem de baixo se mexe (a câmera é da imagem, não do texto).
- **Saída: o texto não sai sozinho.** Ele vai embora com o corte, ou estoura: o brilho da frase sobe ao máximo no
  último quadro (q2062 "MARK MADOFF", q1326 "with new investors") e o plano seguinte entra superexposto.

## 5. Transições (catálogo quadro a quadro, `zoom/trans-1.jpg`, `zoom/trans-2.jpg`, `zoom/t-abertura.jpg`)

| # | nome | onde | receita medida |
|---|---|---|---|
| 1 | **quadro em negativo** | 0,57 (q17 e q19), 3,97 (q119), 6,60 (q198), 22,25, 31,33 (q940), 44,27 (q1328), 61,73 (q1852) | 1 quadro com a imagem invertida, às vezes 2 intercalados com um normal; é a transição mais repetida |
| 2 | **estouro de brilho → plano superexposto** | 44,2 (q1326→1327), 68,73 (q2062→2063), 5,63 (q169) | o brilho do texto ou da imagem vai ao máximo no último quadro; o plano novo entra lavado de branco e volta ao normal em 1–2 quadros |
| 3 | **luz que cresce** | 8,2 (sol estourando, q245–249), 31,03–31,23 (poste acendendo, q932–937), 1,47 (centro do grid de notas) | um ponto de luz da própria cena cresce até lavar o quadro e o corte acontece no pico |
| 4 | **zoom radial (túnel)** | 8,47 (q254, azul), 18,27 (q548–549), 31,27 (q938) | CC Radial/Zoom Blur forte + superexposição, 2 quadros; o centro do túnel fica escuro |
| 5 | **chicote horizontal** | 47,50 (q1425), 58,43–58,50 (q1753–1755), 13,13 (q394) | borrão horizontal de 1–3 quadros; em 47,5 alterna borrado/nítido/borrado (q1425–1429) |
| 6 | **pisca (flicker)** | 7,20 (q216 lavado, q217 normal, q218 lavado, q219 normal) | o plano novo entra piscando 2 vezes entre lavado e normal |
| 7 | **bolha branca e faixa de glitch** | 4,00–4,10 (q120–123) | P&B → negativo → mancha branca desfocada → preto → plano novo com uma faixa horizontal deslocada sobre os olhos |
| 8 | **corte para preto curto** | 22,00 (q660–661), 64,03 (6 quadros de preto antes do "2") | 2 a 6 quadros pretos, às vezes com um fio de luz embaixo |
| 9 | **foto pequena que cresce** | 61,43–61,70 (q1843–1851) | foto num quadro menor no preto troca 2 vezes e cresce até tela cheia |
| 10 | **foco que puxa** | 33,6 (documento), 1,43 (q43) | desfoque total por 1–3 quadros e corte |

Não há fusão longa (crossfade) em lugar nenhum antes do depoimento. A única dissolução lenta é a saída final para o
preto em 83,5 s.

## 6. Câmera (medida em `planos.txt`)

- **Quase todo plano se mexe.** Dos 88 planos medidos com ≥ 0,3 s: 24 aproximam, 43 afastam, 21 parados (os parados são
  quase todos telas de texto no preto ou o depoimento).
- **Curva com freada forte:** o movimento acontece no começo e assenta. Ex.: 9,8–10,57 aproxima de 1,00 para 1,33,
  e 70% disso no primeiro terço (1,09 → 1,21 → 1,27 → 1,30 → 1,32 → 1,33). Afastar segue a mesma curva (4,7–5,63:
  1,00 → 0,71).
- **Revelação por afastamento:** em 42,0–43,3 a câmera sai do rosto do Madoff e revela a grade de rostos das vítimas
  (escala 1,00 → 0,55, começo lento, meio rápido, fim lento).
- **Cenários 3D de fotos:**
  - 0,0–0,6: quadro branco com 4 alfinetes vermelhos com sombra longa, foto no centro, palavras em volta;
  - 12,4–13,2: **parede curva (cilindro côncavo) de fotos** no preto; cada foto chega acesa de branco e assenta, a
    câmera gira devagar e sai com chicote (q372–394);
  - 50,5–51,5: fotos de família sobre mesa de madeira, com sombra, câmera aproximando;
  - 35,0–35,8: **grade de rostos famosos** (vítimas: Spielberg, Kevin Bacon, Larry King, Malkovich, Katzenberg, Elie
    Wiesel, Sandy Koufax…) montando célula por célula; célula vazia aparece pixelada antes da foto entrar;
  - 1,5–2,3: **grade de notas de dólar** no preto, células piscando branco ao acender.
- Gráficos de movimento feitos para o vídeo: "16" com círculos cinzas (4,75), lista "APPROVED / PENDING / REJECTED" e
  nomes de clientes enrolados numa esfera com olho de peixe (37,25–38,6).

## 7. Material (por que precisa de alguém MUITO famoso)

São 110 planos diferentes em 73 s. Isso só fecha com um acervo enorme sobre a pessoa. As camadas que eles usaram:

1. **Foto real:** anuário de escola, ficha policial, eventos de gala, família, o filho no escritório.
2. **Jornal de TV:** a saída do tribunal cercado de câmeras, a multidão na porta do prédio, o corpo saindo na maca, a
   tarja "MADOFF TWO YEARS LATER".
3. **Duas dramatizações da vida dele** (pela aparência dos atores: a minissérie com Richard Dreyfuss e o filme da HBO
   com Robert De Niro). É daí que saem os planos "de cinema" do Madoff no escritório, da confissão, do filho saindo.
4. **Filmes sobre o assunto, sem ser sobre ele:** O Lobo de Wall Street (DiCaprio jogando dinheiro do iate 29,25;
   enrolando nota 39,5), e um salva-vidas de piscina anos 80 que parece Stranger Things 3 (16,5).
5. **Banco de imagem genérico:** ponte ao amanhecer, prédios, Wall Street, NYSE, J.P. Morgan, carimbo, notas.
6. **Documento e manchete:** busca do Google com as manchetes (2,5), papel timbrado "Bernard L. Madoff Investment
   Securities", jornal "BLACK MONDAY", "Economic crisis".
7. **Depoimento real** gravado para TV (o fim).

A palavra decide o plano: "office" = prédio de escritório, "every morning" = sol nascendo, "lifeguarding" = salva-vidas,
"NASDAQ" = fachada da Nasdaq, "bank account" = J.P. Morgan. Literal, rápido, sem metáfora.

## 8. Acabamento (medido)

- **Preto esmagado:** preto das imagens em ~4 de 255 (mediana do percentil 0,5); branco das imagens puxado para ~201,
  só o texto vai a 255. Isso faz o texto ser sempre a coisa mais clara da tela.
- **Vinheta forte:** os cantos ficam com **53% da luz do centro** (mediana de 48 quadros).
- **Telas pretas com luz atrás do texto:** borda 0, centro 13–41 (um holofote radial suave atrás da frase).
- **Sem grão e sem papel:** desvio zero no preto, nada animado entre quadros. É o oposto da receita Vox (papel, grão,
  12 qps).
- **Textura de tela de TV** (listras verticais coloridas, período de 7,9 px) em **21 dos 109 planos**, sempre material
  de baixa resolução (jornal, a minissérie antiga, foto ampliada) e sempre **por baixo** do texto. Disfarça a resolução
  ruim e dá cara de "visto numa tela".
- Cor: cada fonte mantém a cor original (azulado no escritório, âmbar no sol, P&B nas fotos); o que unifica é o preto
  esmagado, a vinheta e o brilho do texto. Alguns planos levam halo/bloom nas altas luzes.
- Motion blur presente nos movimentos rápidos (chicotes, título deslizando, zoom).

## 9. Som

- **Música 1: "Succession (Main Title Theme)", Nicholas Britell** (Shazam no canal lateral, janela de 15 s, trecho ~21,8
  s da faixa). Toca de 0 a ~57,5 s, por baixo do gancho, da subida e do golpe. A escolha conversa com a história: a série
  é sobre um bilionário e os filhos.
- **Troca de música em ~57,5 s, exatamente no "It's all one big lie"** (a confissão). Shazam dá "Mad", de Puerto Rock, em
  57 e 60 s (duas janelas seguidas; conferir no ouvido).
- **Sirene** como efeito em 59–63 s ("calls the FBI… arrested"), visível como glissando no espectrograma.
- **No depoimento (72,8 s em diante)** a cama cai e fica só a voz dela.
- **Efeito sonoro é pouco:** só 16 dos 109 cortes têm transiente no canal lateral. Quem carrega o som é a voz contínua
  e a música. Não tem whoosh em cada corte.
- Mix final −14,1 LUFS, faixa dinâmica pequena (LRA 2,8): voz sempre na frente, música baixa e constante.

## 10. Receita para reproduzir (parâmetros)

1. Roteiro: gancho que conta o fim e esconde o como → tamanho → origem → virada com o truque psicológico → mecanismo
   numa frase → queda → clímax humano que paga o gancho → consequência → 10 s de voz real sem narrador. Fala a ~185
   palavras/min, pausas ≤ 0,5 s.
2. Transcrever com tempo por palavra; **cortar no início da palavra de conteúdo**; plano médio 0,5–0,6 s; uma imagem
   literal por palavra.
3. Texto: diagramar a frase inteira, revelar palavra a palavra 0,05–0,3 s depois da voz, entrada de 2–3 quadros (desfoque
   + opacidade, às vezes clarão de brilho). EB Garamond Italic espremida 85% com tracking negativo / Helvetica Neue Bold.
   Branco com glow largo. Na altura dos olhos ou espalhado na cena. Número e frase de peso ganham tela própria no preto
   com luz radial atrás.
4. Câmera em todo plano: zoom de 5–35% com freada forte (70% do movimento no primeiro terço).
5. Transições de 1–3 quadros: negativo, estouro de brilho → superexposto, luz que cresce, zoom radial, chicote, flicker.
   Sem crossfade.
6. Acabamento: preto esmagado (~4), altas da imagem em ~200, vinheta (canto 50% do centro), glow no texto, textura de
   tela só no material ruim, sem grão.
7. Som: música conhecida que comenta a história, trocada no ponto de virada; efeito só nos momentos-chave; −14 LUFS.

## 11. O que dá para trazer e o que pesa

- Dá para trazer tudo da linguagem: texto, corte na palavra, transições, acabamento e estrutura de roteiro. Nosso
  ferramental já cobre a transcrição por palavra (`bin/transcrever-mlx.py`) e o After por script.
- **O gargalo é o acervo.** Sem uma pessoa com centenas de fotos, horas de entrevista, jornal e dramatização, não sai
  110 planos em 73 s. A história escolhida tem que vir com esse material.
- **Direitos:** o vídeo deles usa trechos de filme, série e música famosa. No orgânico isso circula; em anúncio pago o
  Meta pode bloquear por direitos (Rights Manager). Decidir antes se o nosso vai para tráfego pago.
