# Regras de motion (dele) — ler ANTES de montar ou revisar qualquer filme de motion

Vale para todo filme feito de animação: página GSAP renderizada (`exemplo-ia-liga`, `exemplo-manifesto-motion`,
`projeto-tcc/motion`), projeto no After (`ae/`) e as inserções de motion dentro de um reels. Tudo aqui saiu de
retorno direto dele, com a frase dele entre aspas e a data. Regra nova entra AQUI; se der para medir, vira
checagem em `bin/grafico-velocidade.mjs`. As regras de reels com pessoa falando continuam em `REGRAS-EDICAO.md`
e as do After em `ae/REGRAS-AE.md`.

O objetivo dele (01/10/2026): que eu edite como um editor de motion. Esta base não pode se perder de uma
sessão para a outra; quem revisa lê este arquivo inteiro antes de olhar o vídeo.

## 1. Câmera: gráfico de velocidade

1. **Todo movimento de câmera tem gráfico de velocidade.** "Ficou lento. Não tem nenhum tipo de gráfico de
   velocidade aplicado no movimento. Vai devagar." (01/10, v2 do manifesto). O gesto é a curva do After com
   influência forte: sai rápido, pico cedo, cauda longa. Medida que funciona: `G(.5, .9)` (cubic-bezier
   .5, 0, .1, 1), pico a 32% do tempo e 3,7 vezes a velocidade média, duração de 0,5 a 0,85 s. A curva medida
   no reel de referência tem pico em 29% e 3,8 vezes a média.
   Reprovado: interpolação "suave" genérica entre chaves (PCHIP, smoothstep, sine), porque a velocidade sai
   quase constante; e deslize linear longo (a câmera descia 860 px em 1,3 s na mesma velocidade).
2. **O pico cai em cima da batida** (trilha) ou da palavra (locução). O gesto começa antes: `início = batida −
   pico × duração`.
3. **A câmera nunca para.** "Eu não gosto da câmera parada", "a câmera não deve parar nunca" (01/10, v1).
   Entre dois gestos ficam a cauda do primeiro e uma continuação lenta (uns 30 px de tela por segundo) até o
   pico do seguinte. Os dois se intercalam como os dois nulos do rig dele: o gesto seguinte começa antes de
   o anterior acabar.
4. **Continuidade de sentido em todo movimento.** "A sombra faz pro lado, para e depois vem pro meio. Ela tem
   que continuar ainda pro lado, não pode parar do nada e depois ir pro meio. Tem que ter essa continuidade em
   todos os movimentos." (01/10). A continuação segue o MESMO sentido do gesto. Inverter só com um gesto novo
   e forte; volta lenta nunca. Vale para câmera, sombra, objeto e escala (a marca final assentava de 1,5 para
   1 e depois crescia devagar: mesmo defeito).
5. **Transição entre ambientes termina no pico e começa no pico.** "As transições de câmera têm o seu gráfico
   de velocidade. Às vezes, para fazer uma transição, ela tem que terminar no pico e começar no pico da outra.
   Isso é muito importante." (01/10). O plano que sai acelera (curva só de entrada, `u³`) e o corte vem em cima
   do pico; o que entra começa no pico e freia (`1 − (1 − u)⁴`), no mesmo sentido e com a mesma velocidade.
   Conta para casar: `n × deslocamento ÷ duração` igual dos dois lados (em px de tela; zoom em log × 1.100).
   Pares que casam: chicote para o lado com chegada pelo mesmo lado; atravessar (cresce acelerando) com o
   próximo nascendo pequeno e crescendo; recuar (encolhe acelerando) com o próximo nascendo grande e assentando.
   No projeto de TCC ele aprovou 0,28 s de saída e 0,42 s de entrada.
6. **Não existe troca seca entre duas ideias.** "Ele só muda, pisca para o Humanos + IA. Não tem transição
   nenhuma." (01/10). Ou é pico com pico (regra 5), ou os dois lados do corte são a mesma imagem (a célula
   "3X" é um ladrilho da colagem; o ponto coral é o avatar da lista; o círculo que fecha é o ponto da onda).
7. **Tudo é um plano, num ambiente só.** "Na câmera 3D, tudo é um plano. É tudo no mesmo ambiente, não são
   lugares separados. Digamos que tenha quatro blocos, 1, 2, 3 e 4, e você quer ir do 1 para o 4: você vai ter
   1, 2, 3 e 4 como uma coisa só. Você tira o zoom do 1 e leva para o 4." (01/10). O que vem depois mora ao
   lado, embaixo ou dentro do que está na tela, e o fundo do próximo plano já existe no mundo do atual (o
   chicote termina em cima da cor de chegada). Sem parallax nesse tipo de filme. Pode ter corte e mais de uma
   câmera, uma acaba e a outra começa, desde que a regra 5 valha.
8. **Zoom pelo centro do elemento, em linha reta.** Trocar de âncora no meio do caminho é "zoom meio torto:
   primeiro para o meio, depois vai pro lado" (01/10).
9. **Sem tremer a tela.** O impacto fica no elemento que chega.
10. **O tom do fundo não muda entre planos vizinhos sem motivo** (ele viu a diferença entre #1B1915 e #282420).
27. **A câmera entra no elemento; o elemento não cresce.** "Não é para a bola dar o zoom: é a câmera que entra na
    bola." (01/10, "Só você"). O ambiente seguinte mora DENTRO do elemento, em escala pequena, e a câmera mergulha.
28. **Clique vira passagem.** O botão clicado toma a cor do fundo da cena seguinte e a câmera dá zoom dentro
    dele; só então as coisas aparecem (pedido dele para "Ligar para quem não respondeu" e o botão de enviar).
29. **Nem toda troca precisa de zoom.** Chegar até um texto gigante: "não precisa ser um zoom, pode ser só um
    corte" (01/10). Corte seco vale quando os dois lados são a mesma ideia; entre duas ideias continua a regra 6.
30. **Relance com fundo e figura diferentes a cada 0,5 s é feio** ("imagens feias para cacete", 01/10). Vários
    exemplos = um ambiente só (uma parede, uma mesa de cartões) e a câmera saltando de um para o outro.
30b. **Troca lateral, morph que não incha** (06/10, "Até agora", cópia do Reception.ai): "se você vir a transição do
    outro, é lateral, então fica um pouco melhor"; "achei meio devagar demais a parte do gradiente que cresce no meio,
    ficou meio esquisito". Na ref, toda troca é a câmera correndo de lado (saída acelera, entrada nasce no pico e freia)
    com os blocos varrendo do mesmo lado; forma que cresce no meio devagar (campo encolhendo em 0,7 s, cartões fundindo
    num bloco alto) lê como defeito. O que a ref faz: o círculo fecha em 0,2 s e segura; a fusão estica para os lados e
    afina na linha; o mergulho abre uma janela atrás da bola e a bola vira o avatar. Conferir CADA troca lado a lado com a
    ref no mesmo instante antes de entregar (`exemplo-ate-agora/ferramentas/lado.py`).
30c. **Sem corte seco na bola, glow e degradê limpos** (06/10, "Até agora" v2): "só um corte seco feio" quando o círculo
    vira a bolinha com o N: o círculo ENCOLHE até a bola (mesmo elemento), objetos em volta são engolidos, o N acende.
    "Esse glow em volta da bolinha está muito mal feito": halo claro com alfa sobre o escuro vira disco marrom; glow é luz
    SOMADA (`lighter`), cor quente saturada, queda gaussiana colada na borda. "Só um brilho no meio esquisito dá pra ver
    onde começa": luz de cartão nasce na borda (canto de cima), queda gaussiana, fio claro na aresta, nada pesado. Fundo
    de conversa parado é "seco": linhas grossas (arcos de anel) girando devagar atrás. Objetos de exemplo combinam com o
    tema da cena (atendimento → headset, telefone, sininho).
10b. **Gesto por batida não pode virar balanço, e a cena precisa de folga para a câmera andar** (23/10, cliente de consultoria v2, medido
    por revisor independente no mp4). Três rodadas: (a) gestos presos às palavras com deriva lenta = patamares chatos de
    5–7% da largura/s ("tranco e depois desliza"); (b) um gesto por batida em direções alternadas = 12% de mediana, mas o
    alvo sobe e desce 240 px a cada 2 s (vai e volta, fere a regra 4); (c) um sentido só por cena = sem balanço, mas o
    movimento cai para ~5% quando o conteúdo enche o quadro. A causa de fundo é de LAYOUT: sem voltar, a câmera só anda o
    tanto que a cena deixa (folga lateral + faixa de dolly). Ao montar a cena, reservar ~30–40% de folga no sentido em que
    a câmera vai andar (texto e peças num caminho, não ocupando o quadro todo) e uma faixa de dolly de ~1,5–1,8× com o
    texto ainda legível no fim. Medir no mp4 a velocidade E a direção (a mediana sozinha não mostra o vai e volta).
    Como a v3 resolveu (23/10, `evento-motion/ae/v3/`): cada frase é um PLANO composto para o quadro e os planos
    ficam num caminho (túnel em z, trilho lateral, fila), o próximo mais adiante no mesmo sentido; frases vizinhas
    perto uma da outra (a troca não pode exigir 800 px em 0,15 s); a câmera do agente `motion` passa pelos planos com
    mediana ~16% da largura/s, letra principal ≥ 100 px. Conferir com `medir/enquadra.mjs` antes de montar.
11. Desfoque de movimento vem do render (média de subquadros, obturador de 180°), com mais amostras onde a
    velocidade é alta: 16, 32 acima de 3.000 px/s, 48 acima de 9.000. Nunca blur animado por tween.

## 2. Texto

12. **Texto entra por palavra**, no instante em que é dita ou na batida. O bloco é ancorado pela base: a linha
    nova nasce sempre no mesmo ponto e as antigas sobem antes. (01/10, exemplo-ia-liga)
13. **O objeto não desce para dar lugar ao texto.** "O negócio continua no centro, o resto do texto pode ir
    para cima." Empurrão com folga e volta virou "bum, bum, bum, dá uma travada".
14. **Só entra em tela o que a locução diz.** Frase de apoio inventada sai ("não faz sentido", "ele não fala isso").
15. **Elemento secundário não disputa com o texto**: notificação fica parada e acende no lugar, uma por palavra.
16. Texto não deriva sozinho; quem se move é a câmera, com a cena inteira (projeto de TCC, lei 1).
17. Detalhes que ele cobra: frase de mensagem começa com maiúscula; "3X" e não "3x" (o x menor que o 3
    incomoda); legenda com respiro do número; duas linhas do mesmo bloco centradas juntas ("+300 / EMPRESAS");
    nada colado na borda do quadro ("Humanos" perto da borda); nenhum texto cinza ou transparente.

31. **Texto mora na cena** (30/09, campanha: "os textos dinâmicos dentro do vídeo estão muito bons, eu quero todos
    assim"). Em filme com cena desenhada, a palavra vive no ambiente (acima da cabeça, na lateral livre, atrás do
    objeto, etiqueta, neon que acende) no tempo exato da palavra dita. Legenda grande por cima foi "muito feia":
    só pequena e suave, e só onde não der para pôr texto na cena. Palavra atrás da cabeça fica ilegível.
32. Cena SÓ de texto = tipografia cinética: cada palavra anima no tempo exato da fala. Push-in contínuo no texto
    foi "esquisitinho" (01/10).
33. Brilho de texto sobe com fade junto com a opacidade. Máscara ou clip com `shadowBlur` vaza antes da palavra e
    corta quando ela entra; acento aparecendo antes da letra é o mesmo defeito.
34. Risco atravessando a frase em cor de destaque foi "muito Claude" (30/09): o que sai recua ou apaga.
35. Texto solto nunca desfoca; texto preso a um objeto desfoca junto com ele quando o foco muda.
35b. **O bloco de destaque nasce COM a palavra e cresce palavra a palavra, do tamanho exato dela** (23/10, cliente de consultoria v1: o
    bloco nascia antes e maior, um retângulo vazio que "tá com cara de vídeo editado pelo Claude"). Largura medida por
    palavra (`blocoPalavras` em `evento-motion/ae/v2/src/08-texto3d.jsx`); nunca um bloco do trecho inteiro de uma vez.
36. **Palavra nunca aparece do nada** (10/10, anúncio Gerar v1: "tá tudo uma merda… o texto só aparece do nada, ele
    não tem uma animação de opacidade… tem que ser junto com o verde, e tem que ter animação mais suave"). Cada
    palavra: opacidade 0→100 no mesmo instante em que nasce lima, sobe e cresce com bounce (chave curta + expressão
    de inércia de `03-ref.jsx` do anúncio v13) e esfria para o branco devagar. Cópia "seca" da referência não serve.
37. **Nada de tudo indo para o lado** (10/10: "os textos estão sem bounce, tá só indo pro lado"). Linha fica parada
    no lugar da frase inteira (sem recentrar) e as trocas de cena variam: mergulho, zoom out, giro, vertical,
    lateral, sempre pico com pico. Gráfico de velocidade "duro" = curva curta de chave; usar gestos Hermite (`camK`).
38. **Câmera no meio do vídeo e fundo vivo** (10/10: "tá sem movimento de câmera, de zoom in, zoom out, no meio do
    vídeo"; "o background está muito simples"). Toda cena tem câmera andando (zoom in ou out, giro leve), não só o
    corte. Fundo chapado reprovado: o do anúncio v13 (degradê da noite ao roxo, luz larga que anda, paralaxe, grão,
    aberração pela velocidade da câmera).
39. **Elemento de apoio tem origem e destino** (10/10: "o renderizado passou uma seta no meio do nada… a seta tem
    que ter mais movimento, pode ser mais fluido"). A seta nasce de um objeto, faz caminho curvo e leva o olho (e a
    câmera) até o próximo texto. O que ele elogiou no mesmo filme: o botão Gerar carregando e as faíscas do "pronto".
50. **Nada some do nada: a saída também tem opacidade, e a troca pode ser por blur** (11/10, Gerar v2, "tá muito
    melhor": "o Gerar… só some do nada, não tem uma animação de opacidade. O vídeo pronto também… de entrada tem, mas
    o de saída ainda não tem… e tem a transição por blur também"). No corte as duas cenas se CRUZAM: quem sai
    continua andando 0,1 s depois do corte (a câmera segue na velocidade do pico) e vai de 100 a 0; quem entra já
    existe 0,1 s antes (a câmera chega na velocidade de entrada) e vai de 0 a 100; no corte as duas estão na metade.
    Por cima, um ajuste de desfoque em sino (0 → ~36 no corte → 0, ±0,17 s). Molde:
    `curso-edicao/motion/trafego-gerar/ae/src/80-saidas.jsx` (+ `gEntra`/`gSai` que continuam fora do trecho).
51. **Mouse aponta para ↖ e anda no sentido em que aponta** (11/10: "o mouse… tá invertido, pode fazer ao contrário
    nesses do click"). Ponteiro de marca que aponta para ↗ não serve de cursor: espelhar em x em volta da ponta.
52. **Ferramenta citada na fala vira a logo oficial, animada** (11/10: "na parte do Claude e do After Effects, coloca a
    logo do Claude e a logo do After… não precisa escrever After Effects… faz ela animadona, bonitona"). Logo da SVG
    oficial (nunca redesenhada), em vetor no After (`trafego-gerar/ae/logos_para_ae.py`), na língua do filme: estoura
    com a inércia, chega girando como mola, nasce num clarão que esfria para a cor dela, anel e faíscas na cor dela,
    brilho por baixo e nunca parada. Nome comprido (After Effects) sai e fica só a logo; nome curto (Claude) fica.
52b. **Categoria citada também vira logo: mostrar, não só falar** (21/10, storyboard do MBA de IA: "use mais logos… você fala
    muito, mas você não mostra… se fala sobre IA, por que você não coloca o logo do Claude, do Gemini"). "IA" na fala =
    as logos reais das IAs (ChatGPT, Claude, Gemini…) entrando em volta da palavra; "CRM, planilha, WhatsApp" = as logos
    das ferramentas no palco. SVG oficial (Simple Icons/site), ladrilho de app com a cor da marca, estouro com inércia e
    boia. Ferramenta específica que a copy não nomeia é ilustrativa: dizer isso a ele.
52c. **Linha que liga nasce COM o que ela liga, e fica atrás** (21/10, works v1: "as linhas aparecem primeiro que o projeto…
    ficam ligadas no nada", "a linha fica em cima e depois embaixo", "dá para ver o começo delas… muito padrão, muito
    uniformes"). Conector de objeto que entra voando = caminho por expressão preso ao objeto (`linhaPresa`): cresce junto
    com o voo. Fio decorativo começa escondido atrás da origem e termina FORA do quadro; dezenas, cada um com cor, força,
    largura e atraso próprios (`fiosLeque`). Todo conector mora atrás de todos os nós e cartões da cena (`atras()`).
    Molde: `works-mba-motion/ae/src/06-pecas-mba.jsx`.
    25/11 (programa de aceleração cine): "quando dá o zoom out, na parte esquerda dele dá pra ver o começo… quando ele tira o zoom
    dessa parte dos mentores… dá para ver o finalzinho delas. Eu também não quero isso." E na ref "elas vêm na diagonal, saindo um
    pouquinho do quadro… estão no ambiente 3D". Linha decorativa ou de gráfico: as duas pontas ficam fora do MAIOR quadro da cena (contar
    o recuo máximo da câmera e a profundidade da linha: meia largura visível = 540 × (f × 2666 + z) / 2666), atravessa na diagonal e
    pode girar no espaço (X/Y) para ter perspectiva.
52d. **Voo 3D sobre captura de página foi reprovado** (21/10, works v1: "essa parte da página descendo, mano, ficou muito
    ruim, pode cortar"). Página real só entra de frente, em peça (cartão, palco), nunca deitada com a câmera descendo.

## 3. Objetos

18. Lista de perguntas de lead tem de PARECER mensagem: balão, hora, ✓✓, e chegar como quem envia.
19. Sombra longa é extrusão do contorno (um quadrilátero por aresta); cópias empilhadas saem "pixelizadas". Ela
    acompanha o objeto e gira para um lado só.
20. Forma que fecha em círculo não pode ser cortada pela própria caixa (`clip-path: inset(... round ...)`).
21. Onda de voz é gerada (barras com envelope de sílaba), não um desenho torto.
22. Imagem e estátua aparecem inteiras, sem fade no pé.
23. Objeto estacionado fora do quadro, esperando a vez, aparece quando a câmera passa por ele (o ✓ parado em
    x −900 surgiu no meio do chicote): fica invisível até a própria entrada.
24. Cada pedido da lista dele é conferido item por item no quadro antes de entregar (projeto de TCC, lei 10).

24b. **Nada pisca: peça nasce e some fora do quadro ou de um jeito que se vê** (23/10, cliente de consultoria v2: "as coisas estão piscando…
    alguns cards aparecem e desaparecem do nada… no palco as coisas piscam cinza"). Medido: silhuetas de cartão do fundo com
    janela de vida ligando e desligando no meio do quadro; casca do morph VAZIA por 0,3 s entre o conteúdo velho e o novo;
    retrato que nasce cinza e só depois recebe a foto. Peça de fundo existe o filme inteiro (ou a cena inteira) e sai porque a
    câmera passa; no morph o conteúdo acompanha a forma (escala junto, troca cruzada de no máximo 3 quadros); foto já nasce
    com a foto.
24c. **Retrato em círculo contém a cabeça inteira** (23/10, cliente de consultoria v2: "bolinhas com as cabeças tudo cortadas"): centro do
    círculo no rosto, com folga acima do cabelo; medir a caixa do rosto em cada foto antes de recortar.
24d. **Linha que liga leva a bolinha NA PONTA** (23/10, cliente de consultoria v2: "a linha vai, depois vem a bolinha… uma bola no meio delas,
    só existindo ali, não liga direito"). O pulso é a cabeça da linha enquanto ela cresce; nó parado sem função sai.
24e. **Texto de filme narrado não é legenda** (23/10, cliente de consultoria v2: "a legenda tá esquisita"): frase pequena encostada num objeto,
    palavra nascendo cinza (opacidade + desfoque) = legenda. O certo (ref Addx/ServiceUp): frase centrada e grande, sozinha
    ou com UM objeto, palavra-chave na cor de destaque, número gigante quando a fala diz número, palavra nasce cheia (pop
    com inércia, sem estado cinza).

36. **Movimento com sentido.** Efeito colado só para "ter movimento" vira ruído (fitas, ícones girando, letras
    balançando: "paia, tava melhor antes, bugado", projeto de TCC v3). Nem tudo se mexe, mas nunca tudo parado.
37. Mosaico de pontos que vira imagem: sem imagem intermediária aleatória nem etapa de pixel; os pontos já nascem
    com a cor da cena certa e ela aparece nítida (01/10).
38. Colagem em camadas: o recorte SAI do fundo (a cama fica vazia), o que está atrás do recorte não pode ficar
    furado, e o que apoia em outro objeto vai na mesma profundidade. Método em `gosto-design/references/movimento.md`
    ("Colagem 2,5D") e `video-colagem/cenas/c04-5h/`.
39. Figura gerada (estátua, pessoa) tem a anatomia conferida antes de entrar em cena ("a mulher não tem braço e
    tem duas mãos", 01/10).

## 4. Som
Regras completas em `REGRAS-SOM.md` (seção 2). As duas que mandam:

25. Filme de motion leva só música, ou efeitos suaves e poucos; efeito de biblioteca estourado é "lixo".
    Mix em −14 LUFS, pico até −1 dBTP. Cortes e gestos no bumbo.
26. Sincronia com a música foi o que ele mais elogiou ("gostei da sincronização"): não mexer nos tempos de
    batida ao refazer a câmera.

## 4b. Ideia e processo

40. **Copiar o formato de uma referência não autoriza copiar a promessa dela.** O "Só você" copiou o filme da
    Base44 e saiu com a promessa de ferramenta de prompt ("parece que você tentou copiar o negócio GPT", 01/10).
    Antes de roteirizar, escrever em uma linha a promessa REAL do cliente e conferir cada cena contra ela.
    Estética idem: gradiente líquido "parece do GPT"; o fundo vem da marca (`<casa>/marcas/`).
41. **O primeiro render inteiro vai para ele assim que sai**, mesmo em rascunho (After: `aerender -RStemplate
    "Configurações de rascunho"`, 1 min para 44 s). Revisão e polimento são a v2.
    25/11 (programa de aceleração na estética do Pinterest): fiz v1 → v4 de polimento sem mostrar e ele cortou: "Só fazer esse ajuste
    agora não. Deixa eu ver antes de você ajustar." Depois do primeiro render limpo de defeito grave (borda dura, clarão tampando,
    texto cortado), MOSTRA; ajuste de gosto (cor, peso da seleção, tamanho do flare) espera ele ver.
42. Cópia fiel de uma referência: uma cena por vez (2 a 3 s), original visto em tamanho real quadro a quadro,
    movimento medido por registro de imagem, comparação por diferença antes de mostrar. Método e armadilhas em
    `desafios/responda2/` e na memória `feedback_copia_fiel_motion`.
43. Quando o pedido dele por voz é ambíguo, a leitura menor é a certa ("tira o sero" = tirar só o "o"), e
    reclamação não é pedido: "alguns textos dão uma derivada pra baixo sozinhos" era defeito, não desejo.

42b. **"Tem que destrinchar todos os efeitos"** (01/10/2026, `exemplo-motion-2`). Cópia fiel não é acertar o tempo das
   cenas: é listar e medir CADA efeito da referência antes de montar. A primeira versão das duas cópias batia no
   tempo e errava nos efeitos; a dissecação quadro a quadro achou, entre outros: palavra que entra seca no quadro exato
   (a minha entrava um quadro depois, com fade); clique que aperta só a palavra (o meu apertava a tela inteira);
   degradê que vira no hover e desvira no clique; cursor inclinado com relevo; anéis que nascem do centro; zoom que gira
   na ponta da pílula; palavra que recua para dentro de uma janela fixa. Rotina obrigatória:
   - referência em TAMANHO REAL, poucos quadros por folha, e recorte ampliado do detalhe (folha de miniaturas esconde tudo);
   - para cada coisa que mexe, perguntar QUEM mexe: medir um elemento vizinho que deveria ficar parado (as letras cinza
     ao lado da palavra clicada decidiram que era a palavra, não a câmera);
   - medir em número o que dá: caixa por quadro, matiz das pontas de um degradê, centro e desvio de uma mancha, degraus
     de cor numa linha e numa coluna para achar anéis; tabela por quadro vira chave;
   - entrada de elemento: conferir o PRIMEIRO quadro em que ele aparece e se já está inteiro (opacidade cheia);
   - comparar sempre lado a lado no mesmo quadro, e no fim medir a diferença quadro a quadro (`dif-ae.py`).
   Molde das ferramentas: `exemplo-motion-2/` (`folha-ref.py`, `zoom.py`, `lado.py`, `satmap.py`, `momentos.py`, `lado-ae.py`,
   `dif-ae.py`) e a tabela "Efeito por efeito" do README de lá.

44. **Storyboard antes de produzir** (02/10: "antes de tudo, eu quero que você gere um storyboard, como se fez no
    projeto do colega, para ver e decidir as cenas junto, em vez de você só sair fazendo e eu ter que ficar
    corrigindo"). Página local com: a copy literal, a ideia, a música com a linha do tempo em batidas, a grade e a área
    segura, e um quadro desenhado por cena com texto, câmera, transição e som. Só depois do ok dele vira filme.
    Moldes: `video-colagem/storyboard/`, `exemplo-reels-quem-somos/storyboard/`.
45. **Vídeo "quem somos" é explicativo, literal** (02/10): mostra o que a empresa é, o que faz e onde faz. Não é
    vídeo de conversão: nada de abrir com a dor e resolver ("não é a ideia de apresentar um problema e resolver;
    a ideia é apresentar todos os problemas que a gente resolve").

46. **"Faz no After" quer dizer no After.** O filme "quem somos" feito em página foi "horrível" e "nada a ver com a
    referência" (02/10): fundo chapado, sem profundidade, sem brilho, sem vidro. A linguagem SaaS das referências dele é:
    fundo vivo com luz (manchas quentes respirando, anéis, grão), interface de vidro flutuando em profundidade com
    desfoque de foco da câmera, brilho nas peças de destaque, um elemento que vira o próximo (morph) e física de verdade.
47. **A bolinha que pinga** ele gostou como ideia e achou mal feita (02/10): o pingar tem de ter peso (antecipação,
    amassar no contato, gravidade de verdade) e ficar suspenso quando a música prende a respiração.

48. **Ler OU acompanhar, nunca os dois ao mesmo tempo** (03/10, "quem somos" v2: "não tem como ler os textos ao mesmo
   tempo e prestar atenção no que tá acontecendo"). Cada cena alterna TEMPO DE LEITURA (a frase sozinha, grande, ~96 px,
   presa à câmera, só a bolinha mexendo perto dela, o resto parado ou apagado a ~20%) e TEMPO DE AÇÃO (interface, física,
   sem frase). Frase curta (até 6 palavras por bloco), segurada até dar para ler; menu/rótulo que não é a frase, sai.
49. **Tudo cabe no quadro 9:16 enquanto acontece** (03/10): se a ação pula entre colunas/painéis, todos estão na tela ao
   mesmo tempo (o funil em arco largo deixava a bolinha "sem dar para trafegar"). Elemento principal centralizado.

## 5. Como conferir (o revisor roda isto antes de aprovar)

A página do filme expõe `irPara(t)`, `DURACAO`, `sonda(t)` (câmera `{x, y, z}` e parâmetros de objeto em px) e
`cortes()`. Molde: `exemplo-manifesto-motion/js/filme.js` (`camera()`, `G()`, `sai()`, `entra()`, `cruz()`).

```
cd <pasta do filme>             # com o servidor local no ar
node <oficina>/bin/grafico-velocidade.mjs http://127.0.0.1:<porta>/?render
```

Ele imprime e reprova por: (a) parada, abaixo de 14 px/s por 0,1 s ou mais; (b) plano sem gráfico, pico menor
que 2,5 vezes a mediana; (c) corte descasado, um lado no pico e o outro não, ou diferença maior que 2,5 vezes;
(d) vai e volta, parâmetro que inverte e segue devagar para trás. Desenha `capturas/velocidade.png`: abrir e
olhar, tem de ter um pico em cada batida marcada e nenhum patamar chato comprido.

Depois, no mp4 final (não em capturas soltas):
- `python bin/parado.py <video>`: trechos quase parados medidos pela diferença entre quadros;
- tira de quadros em cada corte, 0,3 s antes e 0,3 s depois, passo de 1 quadro: procurar piscada, cor de fundo
  que salta, objeto que some de um quadro para o outro, rastro serrilhado;
- áudio: `ffmpeg -i final.mp4 -af ebur128=peak=true -f null -`.

Filme sem `sonda()` (antigo) não está dispensado: medir no mp4 com `parado.py` e as tiras, e apontar no
relatório que o gráfico de velocidade não foi medido.

### O que a ferramenta NÃO vê (o revisor mede no quadro)
Aprendido na primeira revisão independente (01/10, manifesto v3: a ferramenta aprovou com zero apontamentos e o
revisor achou seis defeitos graves no vídeo):
- **Tempo de leitura.** Cada ideia precisa ficar inteira e nítida por pelo menos 0,4 s. "mais leads qualificados" e
  "Humanos + IA" ficavam 0,13 s cada: a transição existia, mas a frase continuava piscando. Contar os quadros.
- **Margem de 90 px.** Texto e peça que importa não encostam na borda nem são cortados por ela em nenhum quadro,
  inclusive durante o zoom (o recuo a partir de um elemento fora do centro joga o texto para o canto: o elemento do
  zoom mora no centro do que vem depois).
- **O que anda por tween ou por `clip-path`** não aparece na `sonda()`: pôr em `c.obj` tudo o que se move (ponto que
  desliza, janela que fecha, colunas) para o vai e volta e a parada serem medidos também ali.
- **Tamanho na tela não pode encolher, parar e crescer** de um plano para o outro (o ponto coral virava avatar 45%
  maior): quem herda uma forma herda o tamanho dela.
- **Quadro fantasma no corte.** Se o corte cai dentro do obturador de um quadro, o render mistura os dois planos num
  quadro só. A troca de plano fica sempre entre dois quadros: `corte(t) = (round(t × 30) − 0,5) / 30`.
- **Rastro serrilhado** em peça que anda por tween: o número de amostras do render não pode depender só da câmera
  (base de 32).
- **A grade de batidas se confere no áudio**, não no BPM anunciado: ajustar uma reta aos ataques do bumbo (início
  do ataque, não o pico). A trilha "95,8 BPM" era 96,0 e a imagem chegava 50 ms atrasada no fim.
- **Fim.** Marca parada com a música já apagada é fim morto: ou encurta, ou a câmera segue recuando de verdade.

## 6. O que ele já aprovou (não desfazer)

- exemplo-ia-liga v2: "tá top". Mergulho na tela do aparelho, parede de aparelhos, texto por palavra.
- projeto de TCC: corte de zoom no pico, palavras por máscara, fundo contínuo como fita, só música.
- Manifesto: sincronia com a música, "atende / qualifica / agenda", ícones com sombra, entrada da marca,
  "Vença a próxima década" e a chegada da marca final.
- "Só você" v1 (01/10): a cena "cliente de IA atendendo" (conversa + estátua atendente + anel, com brilho nos anéis), a mesa
  de cartões ("legal"), "Conecte com WhatsApp / Agenda / CRM" ("bem legal"), a fonte.
- campanha: cena 04 em colagem 2,5D ("perfeito"), textos dentro da cena, transição `estatica` para a TV ("encolhe"
  foi reprovado duas vezes: não voltar).
- Manifesto montado no After (01/10): "a animação tá perfeita, não vi um erro, as transições foram muito boas". É a
  câmera da v3 (`js/filme.v3.js`). A música ele não curtiu muito ("é um manifesto, é uma coisa diferente").

## Quique travado (02/10/2026, reels do cliente de IA v4 no After)

O que ele disse: "No bounce de algumas coisas, tá bem esquisito, bem travado". Medido no vídeo
(`exemplo-reels-crm/revisao/curva.py`, `borda.py`; tabela completa em `revisao/REVISAO-v4.md`).

**Como o Open Manager faz**
- Cada gesto dura de 5 a 9 quadros, com a velocidade em sino.
- O exagero continua o movimento, sem parar nele.
- Depois de pousar, o objeto segue mudando: escala, altura e uns 20–60 px de deriva.
- A forma anda enquanto morfa.

**O que travou no nosso**
- Saltos de um quadro (38 → 314 px).
- Velocidade zero em cada chave do quique.
- Etapas de 0,08–0,3 s.
- Objeto cravado no centro.
- Patamares de 0,25–0,4 s sem mudar nada.

**Regras**
- A curva de entrada não pode jogar mais de uns 35% do caminho no primeiro quadro.
- Gesto principal de 0,3 a 0,6 s.
- O quique é uma curva contínua: uma expressão de mola amortecida sobre o valor, não chaves com velocidade zero.
- Nada fica idêntico por mais de 3 quadros.
- Medir com `curva.py` contra a referência antes de entregar.

## Personagem de cliente animado em recorte (13/11/2026, professor da empresa perfeita v3 — REPROVADO)
53. **O personagem é o desenho dele, inteiro.** "Pescoço desgrudado, todo bugado, braço segurando todo esquisito, não parece a imagem
    que eu te enviei, a pessoa toda quadrada, ele fica pingando" (13/11). Corpo e braços desenhados por mim em vetor ao lado do rosto
    gerado, e cabeças de outro desenho trocadas quadro a quadro para fazer a boca, foram "uma das coisas mais horríveis". Pose de cena =
    o mesmo desenho aprovado, gerado na pose (desenho aprovado como referência); peça separada só onde não aparece emenda; boca só
    com a mesma cabeça registrada no pixel. Conferir um quadro de cada plano em tamanho real antes de mostrar.
54. **Paródia de abertura precisa dos efeitos dela**: "não tem um efeito direito, não se parece nem um pouco com o das Meninas
    Superpoderosas" (13/11). Estrutura copiada sem os efeitos (brilho, vidro, líquido, fumaça, luz) lê como slide de formas chapadas.
    Como foi refeito (v4, `consultoria/ads-professor/v4/`): uma pose inteira gerada por cena sobre verde chapado
    (`chroma.py`), objeto em que algo entra cortado em duas metades (caldeirão: borda de trás atrás do remo, líquido e frente na
    frente), boca redesenhada sobre o próprio rosto, e checagem automática de que nenhuma borda de recorte entra no quadro.
    **Entre as duas metades vai SÓ o que entra no objeto** (16/11, v5: "o apresentador tá passando a perna por dentro do caldeirão"): o
    boneco inteiro ficou entre a borda de trás e a frente, e a perna da frente cobria a borda de trás, como se entrasse na boca do
    caldeirão. Certo: corpo atrás do caldeirão inteiro; o remo recortado da mesma pose (`v5/remo.py` → `mexe-remo.png`, mesmos
    pinos) é a única camada entre as metades. Conferir no quadro se a borda de trás aparece inteira onde o corpo passa.

## 13/11/2026 · reel NVIDIA "Coincidência demais?" (cliente de consultoria, voz do clone do apresentador) · retorno da v2
"Achei que a edição do vídeo tá muito simples: movimento de câmera esquisito. Tá com cara de IA… a lupa, quando passa, não tem
efeito. O vídeo não tem efeito nenhum, background duro. O Jensen Huang fica cortando ali os braços dele. Esse texto tá aparecendo
do nada… esse estilo de legenda também achei que tá uma bosta… na hora de juntar as peças, achei meio esquisito. O Coincidência
parece reto, mas o box está de lado, ficou cortado. Secreto acontece a mesma coisa… dá para ser muito melhor."
53. **Objeto citado na fala faz o que ele é**: lupa que passa AMPLIA o que está embaixo (lente de verdade), não é um ícone que desliza.
54. **Fundo nunca duro**: névoa que anda, luz que respira, poeira em profundidade (paralaxe), peça grande desfocada lá atrás.
    Cartão chapado sobre cor lisa = "cara de IA".
55. **A foto vai DENTRO do box: só a cabeça pode passar por cima; braço, ombro e laterais NUNCA saem** (14/11, retorno da v4:
    "as fotos não estão recortadas dentro dos boxes… a cabeça pode sair por cima, mas os braços e as laterais nunca saem, em nenhum
    caso"). Na v2 o braço era cortado reto pela lateral; a v4 deixou sair, e as duas estão erradas. O certo: escala e altura do
    recorte calculadas para a largura da pessoa caber no cartão em toda linha visível (corte embaixo no pé do cartão, na altura
    do peito se preciso), e a cabeça sobrando por cima.
56. **Grupo girado gira junto**: caixa, texto e borda de carimbo/etiqueta/faixa com a MESMA rotação (bug da v2: caixa a -9 graus,
    texto reto). Conferir no quadro.
57. Texto de vídeo com a voz do apresentador segue REGRAS-EDICAO 91 e 107 (desfoque + opacidade + subida curta, nunca quique; legenda
    corrida branca em Montserrat SemiBold saindo do desfoque) também em filme de motion; a legenda cala quando a tela já mostra a
    mesma palavra (REGRAS-EDICAO 92).
