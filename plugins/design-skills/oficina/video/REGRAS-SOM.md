# Regras de som (dele) — ler ANTES de mexer em efeito, música ou mixagem

Tudo o que ele já disse sobre som estava espalhado em `REGRAS-EDICAO.md` (22, 28), `REGRAS-MOTION.md` (25, 26) e
na memória. Agora mora aqui, com a frase dele e a data. Regra nova de som entra AQUI; se der para medir, vira
checagem em `bin/medir-som.py`.

Duas situações com regras opostas: no **reels com pessoa falando** a voz manda e o sound design tem de ser ouvido;
no **filme de motion** a música manda e efeito quase não entra.

## 1. Reels com pessoa falando

1. **Sound design tem de ser OUVIDO.** "Não tô escutando sound design nenhum" (28/09). Toda entrada que o olho
   percebe tem som:

   | o que acontece na tela | marca | som |
   |---|---|---|
   | troca de tela (abre/fecha box), entrada de título | `whoosh` | swoosh leve |
   | chip, bolha, botão, item surgindo | `pop` | pop curto |
   | item de lista, contador, digitação | `tick` | tique |
   | risco em cima do texto, descarte | `papel` | papel |
   | ênfase (soco de zoom), carimbo, selo | `impacto` | grave baixo |
   | dor, erro, custo | `erro` | aviso suave |
   | check, reunião marcada, conquista | `sucesso` / `moeda` | sino |
   | clique do cursor no botão | `clique` | clique |

   As peças do kit já marcam os seus (coluna "som" do `KIT.md`). Peça nova marca o dela com `som(t, tipo, vol)`.
2. **Nível medido, não chutado.** Faixa boa, na medida do `medir-som.py` (RMS do miolo do efeito contra o nível
   típico da voz): entre **−3 e −20 dB da voz**, com o pico do efeito abaixo do pico da voz. Calibrada nos 5 reels
   de 30/09, cujo som ele aceitou. Abaixo de −20 some debaixo da voz e da música; acima de −3 disputa com a fala.
3. **Swoosh leve, não "vento".** Ruído largo foi reprovado na v1 (28/09). Banda estreita, curto, sobe e some.
   O swoosh entra 0,12 s ANTES do instante marcado: o miolo dele cai em cima da troca.
4. **Nunca dois do mesmo tipo em menos de 0,4 s**: somam e estouram. O `som.py` descarta o segundo e o
   `medir-som.py` avisa que ele não tocou (trocar o tipo ou afastar a marca).
5. **Suave e de qualidade, nunca estourado.** Só entra som do catálogo com nota boa e sem "EVITAR"
   (`assets/sons/CATALOGO.md`). Cauda maior que 1,6 s é cortada com fade para não arrastar.
6. **Não repetir o mesmo arquivo seguido**: o `som.py` alterna entre os melhores de cada tipo
   (`assets/sons/padrao.json`; `projetos/<p>/sons-escolha.json` força arquivos por tipo naquele vídeo).
7. **Música bem abaixo da voz: `volume` −24** no projeto.json, `abaixa` 6 (a voz baixa a trilha por sidechain).
   −18 ficou "muito alta" (30/09); La Leçon foi a −26. Na medida: sob a fala, perto de **−20 dB da voz**;
   acima de −16 é alta.
8. **Não usar a mesma faixa em todos os vídeos** (28/09). O `BRIEFING.md` lista as já usadas.
9. **Música comercial costuma ser bloqueada em anúncio pago** (e toma Content ID): avisar sempre que ele escolher
   uma. Se ele não disser qual música quer, perguntar.
10. **Mix final: −14 LUFS, pico real ≤ −1 dBTP.** Nada mais alto que a voz.
11. Ele não quer preciosismo ("não precisa se preocupar tanto nos detalhes do som", 28/09): o que importa é
    ouvir os efeitos, a música não brigar com a fala e nada estourar. Passou na medida, segue.
12. **Áudio que ele mesmo editou (CapCut) entra EXATAMENTE como veio**: sem limpar, sem cortar, sem reprocessar
    (30/09, campanha: "tem parte bugada" quando mexi).

## 2. Filme de motion (sem pessoa falando, ou com locução)

13. **Só música, ou efeitos suaves e poucos.** No projeto de TCC os efeitos da biblioteca foram "lixo" (29/09) e o filme
    ficou só com a música. Efeito entra se ele pedir ou se a cena é de interface (clique, digitação, notificação),
    e baixo. Ganhos do mix do "Só você", sobre sons normalizados a −6 dBFS: clique −8 dB, pop −13, swoosh −14,
    digitação −18 (`exemplo-prompt-motion/audio/mix.py` é o molde).
14. **A música é a grade do filme.** Cortes e gestos de câmera caem no bumbo; entradas pequenas nos hi-hats.
    "Gostei da sincronização" foi o maior elogio (01/10, manifesto): ao refazer câmera, NÃO mexer nos tempos de batida.
15. **A grade de batidas se mede no áudio**, não no BPM anunciado: ajustar uma reta aos ataques do bumbo (o início
    do ataque, não o pico). A trilha "95,8 BPM" era 96,0 e a imagem chegava 50 ms atrasada no fim. Conferir também
    em que batidas o bumbo cai de verdade (no projeto de TCC, nas pares) e a fase do primeiro ataque (0,068 s no "Só você").
16. **Música nunca é sintetizada por código.** "Muito ruim" (01/10, a trilha feita em `trilha.py`). Trilha de filme
    é gerada (Magnific, ElevenLabs Music v2: 46 s custaram 920 créditos; pedir antes) ou vem dele.
16b. **Música não se gera. Nunca.** "As músicas que você gera são todas horríveis. Você pega músicas que já existem,
    que façam sentido com o vídeo" (02/10). Vale também para Magnific/ElevenLabs.
16c. **A música que ele indica é a faixa ORIGINAL, sozinha, do começo ao fim do vídeo.** "Loser" significava a "Loser"
    do Tame Impala inteira; a mistura do anúncio do Cortex (3 s de Loser + "Where Have You Been") foi "uma das piores
    músicas que eu já escutei na minha vida" (02/10). Não emendar faixas nem trocar de música no meio sem pedido.
16d. **Sincronizar com o desenho da batida, não só com a grade.** "A batida faz tan tanananan tan, é para ser
    sincronizado com a porra da música" (02/10). Medir os ATAQUES reais da faixa (librosa: onset com backtrack, os 25%
    mais fortes) e prender cada evento grande do filme num deles; a grade de batidas fica para os gestos menores.
    Escolher o trecho pelo mapa de energia: a peça nasce onde a música explode (na "Loser", 55,4 s, depois de um corte
    seco de silêncio). Ferramenta: `exemplo-reels-quem-somos/ae/audio/sync.json` é o molde da medição.
17. **A trilha tem de ter o gênero da peça.** Ele não curtiu a música do manifesto: "é um manifesto, é uma coisa
    diferente" (01/10). Antes de gerar, dizer em uma linha o clima e pedir o ok. Trilha nova para filme já animado
    vem no MESMO BPM e com bumbo em toda batida (96,0 no manifesto), senão a animação inteira tem de ser refeita.
18. **Fim morto**: marca parada com a música já apagada. Ou encurta, ou a câmera segue até o último quadro.
19. Locução: a voz pode ser isolada no Magnific (120 créditos; pedir antes). Mix em −14 LUFS, pico até −1 dBTP.
20a. **Sound design de filme de motion com grave (01/10, cliente de IA "Só você" v5).** "Você faz o efeito de câmera, a câmera
    mexendo: tem que ter um subwooferzinho atrás, bem clean, bem leve." "Eu quero subwoofer, aquele grave. Não faz o
    fino. Quero grave com presença." Vale para filme de interface e substitui o "quase sem efeito" da regra 13 quando
    ele pede sound design: todo gesto de câmera leva um sub limpo (senoide de 58 → 40 Hz com oitava e saturação leve,
    para aparecer em caixa pequena); corte e mergulho levam o woosh grave da biblioteca (`woosh-bass-3`, pico em 2,02 s)
    com o pico em cima do instante; clique e pop ganham um baque em 80–110 Hz por baixo; sino fino (`glass`, `ping`)
    sai. Molde: `exemplo-prompt-motion/audio/sound-design.py`. Medida do que saiu: 92% da energia abaixo de 120 Hz, pico
    −4,6 dBFS.
20b. **O som não se faz no After** ("não faz mais pelo After Effects, faz por aqui", 01/10): mix por script
    (Python + ffmpeg) e mp4 montado fora. **Nota dele para depois:** ele quer que eu aprenda a fazer sound design
    pelo Premiere; não agora.
20c. **Música se escolhe ouvindo, e quem ouve é ele** ("onde estão as músicas para escolher? me mostra", 01/10). Antes
    de gerar a faixa inteira: três trechos de 12 s em gêneros bem diferentes (240 créditos cada no ElevenLabs Music
    v2), cada um já montado em cima do começo do filme, na pasta de entrega. Só a escolhida vira faixa inteira. Duas
    faixas inteiras geradas no escuro (minimal e nu-disco) foram "sem vida", "pastel", "de elevador, de shopping".
    Pedir sempre energia desde o segundo zero e grave pesado; nunca "elegante", "minimal", "ambient".
20d. **Faixa gerada raramente vem com a estrutura pedida**: a phonk do "Só você" (40 s, 800 créditos) veio com 16 s
    de introdução quase vazia e o groove só de 16,07 a 35 s. Medir a energia por segundo ANTES de montar; se o groove
    não cobre o filme, editar (laço de 8 compassos emendado na batida medida, fim real da faixa, introdução como cama
    do fecho) em vez de gerar outra. Molde: `exemplo-prompt-motion/audio/editar-musica.py`. Avisar a ele onde ficam as
    emendas para conferir de ouvido.
20e. **Peça curta copiada de referência também vai na grade** (01/10, `exemplo-motion-2`). Antes do som, os tempos passam
    por uma tabela [tempo da referência → tempo do filme] que põe cortes e gestos principais na batida de 120 BPM
    (`js/warp.js`; cenas 5 a 18% mais rápidas ou lentas). A mesma tabela serve à página, ao After e ao
    `audio/sound-design.py`. Trecho de música já gerado e não usado pode entrar como opção provisória, dito como tal.
20f. **Som de texto entrando = só a receita do "implementa pra você"** (01/10, `exemplo-motion-2` peça 2 v3). "Eu gostei
    só do implementa pra você. Do outro é muito ruim, eu já reclamei. Não usa nunca mais esse som. E o do resto do
    texto é muito ruim, não usa nunca mais." O que tocou no "implementa pra você" (`exemplo-motion-2/audio/sound-design.py`,
    peça 2, q147 a q152): `whoosh-abafado-grave` passado por passa-baixa de 420 Hz, com o pico no trecho que abre, + sub
    de 58 → 40 Hz + `pop` cinco semitons abaixo com baque de 110 → 80 Hz + no fecho, 0,15 s depois, o baque grave
    (senoide 70 → 34 Hz + `impacto-grave-zumbido` em passa-baixa de 900 Hz). **Proibidos para sempre em texto:** o laço
    de teclado (`texto/texto-22-loop`, a "digitação"), o tique por letra e o `pop` sozinho por palavra. Texto que
    entra leva a receita acima (função `texto_entra()` no `sound-design.py` do projeto), uma vez por bloco, nunca por
    letra.
21a. **Som em tudo que se mexe** (01/10, retorno da v4 do `exemplo-motion-2`: "tá muito seco… meio igual… pode colocar
    som em tudo que se mexe… na parte da geração de imagens, onde aparece imagens, pode ter um somzinho das imagens
    aparecendo… do movimento entre as cenas… isso tudo é um sound design puro e verdadeiro"). Cada elemento que entra,
    sai ou anda ganha som, com hierarquia (principal forte, secundário baixo). Pan acompanha a posição na tela e anda
    quando o objeto anda. Estudo e receitas: `ESTUDO-SOM.md`; motor: `exemplo-motion-2/audio/v5/som5.py`.
21b. **"Eu gosto muito de notas com reverb."** Notas reais (piano, caixinha de música, sino, marimba) afinadas no tom
    medido da música, em sala longa (convolução Voxengo). Palavra-chave, anéis, contador, fotos e marca levam nota.
21c. **Música é faixa real, com copyright, escolhida por ele entre opções** ("pode pegar música que tem copyright, é
    só pra postar no Instagram"). Substitui a geração de trilha das regras 16, 20c e 20d para post orgânico. Quatro
    faixas de climas diferentes montadas no filme; o drop cai na virada da história; esticada para o BPM da grade sem
    mudar a altura; fim lavado no reverb. A C phonk que ele tinha escolhido foi reprovada ("eu odiei").
21c-2. **Música que todo mundo usa não serve** (01/10, reels do cliente de IA: "você repetiu a mesma música que está nos outros 200
    vídeos. Procura músicas novas que combinem com o vídeo"). "Marea" (Fred again..) caiu por estar em todo reels;
    também não repetir uma faixa já usada em outro filme dele. Com narração por cima, eletrônica instrumental (sem voz
    cantada, que briga com a fala). As listas de "em alta no Reels" são quase só pop com voz e meme.
    Fluxo:
    1. Baixar com yt-dlp.
    2. Medir com `assets/musicas/analisar.py`: BPM, tom e saltos de energia.
    3. Escolher o trecho que tem energia desde o começo e fica constante.
    4. Igualar o nível de cada faixa (a música a −13 dB da voz) para comparar só a música.
    5. Montar cada opção inteira no Premiere (`exemplo-reels-crm/premiere/opcao.sh <musica>`).
21c-3. **Música RECONHECÍVEL** (02/10: "a pessoa às vezes fica no vídeo só porque é a música que ela gosta"; as
    quatro instrumentais desconhecidas foram "ruins, esquisitas"). Opções = sucessos que qualquer um reconhece pelo
    gancho (Billie Jean, Get Lucky, Levels, Losing It), cortadas no trecho do gancho. Sob narração, a voz cantada sai
    com o Demucs (`--two-stems=vocals`, uns 3 s por trecho de 40 s; ambiente no scratchpad `sep/`).
21h. **Poluição sonora** (02/10, v4b: "uma poluição sonora que eu nunca vi... jogou os 400 sound effects no mesmo
    vídeo"). Os 110 gestos com som em 31 s (3,5 por segundo) foram demais. A regra 21a ("som em tudo que se mexe") não
    quer dizer um efeito por peça. Som vai nos gestos que contam a história: trocas de cena, cliques, notificação,
    reunião marcada, o aparelho tocando e a marca. Nada em texto, nada em peça pequena, nenhuma nota solta. Referência:
    uns 28 gestos em 31 s, efeitos a cerca de −16 dB da voz, cama a −11,5 dB da voz.
21m. **Texto que nasce palavra por palavra ganha um "plique"** (09/10, curso de edição v7: "no vídeo do cara tem um
    pliquezinho cada letrinha que aparece, eu queria isso também"). Exceção pedida à 21h ("nada em texto"): quando a
    referência faz assim, cada palavra que aparece leva um clique curto e quente NO QUADRO em que ela nasce. Medido na ref
    (moura.mp4): dois ataques a ~24 ms um do outro. Da biblioteca: `clique/clique-interface-curto.wav` (ataques a 3 e
    30 ms, 37 ms, centróide 2,9 kHz). Baixo (~−24 dB da voz na faixa da fala), tom variando ±2 semitons para não soar
    metralhadora, pan pela posição da palavra, faixa própria "Palavras" no Premiere. Molde: `curso-edicao/motion/audio/som.py`.
21i. **A receita do anúncio do Cortex** (02/10: "esse estilo de sound design é foda"; depois ele corrigiu a minha
    leitura: "tem música sim, tem várias músicas, inclusive conhecidas"). Estudo em
    `referencias/ads-alexzad0/ESTUDO-SOM-CORTEX.md`. A receita:
    - duas músicas conhecidas, uma na dor ("Loser", do Tame Impala) e outra a partir da virada ("Where Have You
      Been", da Rihanna);
    - a troca coberta por um golpe grave;
    - o drop cai quando o produto aparece;
    - a montagem corta na batida do drop;
    - música alta e grossa, e pouco efeito além dela.
    **Antes de dizer que um vídeo "não tem música", rodar o Shazam (shazamio, venv `scratchpad/shz`) em janelas de
    5 s da cama sem a voz.** Eu tinha concluído "só sound design de trailer" pelo espectrograma, e estava errado.
21j. **Filme narrado: efeito é detalhe, não principal** (02/10, campanha da escola de programação v2: "achei que tá muito alto em relação à
    voz, diminui um pouco os efeitos, eles são detalhes, não principal, e a música também... pra não ficar tão poluído
    sonoramente"; "eu gostei bastante"). O que ele aprovou baixando: efeitos com mediana −21 dB da voz (estava −17), trilha
    −21 dB da voz na fala (estava −18), ambiente −24 a −34. Ruído subindo antes do logo (`Reverse Flutter Riser`) não
    curtiu; o fim da música, sim. O som vai na sessão do Premiere, não só na mix por script.
    v3 (mesmo dia): "principalmente os do alarme, os que fazem muito agudo, são muito altos; os graves tão bons". O nível
    no meio (200 Hz–6 kHz) engana: alarme, estrelas, estática e glitch estavam a −13 a −19 dB da voz no meio, mas a −5 a −9
    no AGUDO (2,5–9 kHz), onde a fala tem pouca energia. Regra: teto de agudo, nenhum efeito acima de −15 dB do agudo da
    fala (`TETO_AGUDO` em `video-colagem/ae/som.py`); grave não entra no teto.
21k. **Filme narrado com música famosa: efeito ainda tem de ser ouvido** (07/10, Musk × OpenAI: "cadê o sound design? você
    só colocou a música, eu não escutei mais nada de efeito… pode ter uns efeitos baixinhos… só para dar um tira").
    - Com a trilha a −21 dB da voz na fala, efeitos com mediana −22 sumiram. A v2 foi para mediana −19 e grave +2 dB.
    - O teto de agudo da 21j (−15) derruba a −30 dB tudo o que é agudo por natureza (obturador, caneta, martelo de
      juiz). Para som que conta a história, o teto é −11, e para a caneta −8.
    - Medir quantos efeitos ficam abaixo de −27 dB (inaudíveis) antes de entregar.
21l. **Filme de motion com música famosa: abafado sim, nota aguda não** (07/10, clube de IA v7 → v8). "O som ficando abafado
    antes de ver a entrada da logo eu gosto, mas ficou meio paia… o resto ficou uma merda, só os swoosh ficaram
    melhorzinho… esses sons agudos tão estridentes… a música tá muito alta, deixa a música em −14 dB e o resto você adapta."
    - Abafado de verdade = passa-baixa ressonante de 24 dB/oitava (LadderFilter) fechando até ~260 Hz, estéreo fechando,
      a faixa indo para uma sala grande, e o próprio drop chegando em reverb reverso; abre inteira na batida. Na v7 o
      filtro parou em ~1 kHz de centróide e soou "paia"; na v8 chega a 170 Hz.
    - Fora: blip/clique transposto para cima, metal, nota solta, stutter da música, glitch. Fica a família aprovada
      (swoosh grave, sub, baque, clique quente abaixo de 700 Hz), tudo em passa-baixa de 7 kHz, agudo de cada efeito pelo
      menos 10 dB abaixo do agudo da música.
    - "Música em −14 dB" = o clipe da música em −14 dB no Premiere, à vista, e o export sai sem normalizar (deu −21,8 LUFS).
    - A virada cai na PALAVRA e no grave da faixa, não na batida da grade (v9: "quando fala go… é quando vem o grave, é pra
      fazer essa transição"). Se a palavra cai fora da virada, emendar a faixa dentro do abafado, no ataque de um golpe de
      808 + bumbo, por batidas inteiras (a grade continua valendo), e dizer a ele onde ficam as emendas.
21d. **Narração é permitida, se for boa.** ElevenLabs v3, voz brasileira, frase por frase no instante da palavra na
    tela; cama 8–9 dB abaixo da voz (medido no OtoCriativo: −8,5). Master −11 LUFS.
21e. **Premiere:** ele instala o Premiere e o som passa a ser montado lá (efeitos: Studio Reverb, EQ paramétrico,
    multibanda, Auto Ducking, Remix). Ponte: XML do Final Cut 7 com cada som em clipe (`audio/v5/sessao_premiere.py`).
21f. **Nada estourado** (01/10, reels do cliente de IA v4 do After: "o sound design tá uma merda... completamente estourado e
    fudido"; "a vibração do celular parecendo um idiota"; "faz no Premiere, tomando cuidado com o volume, com os efeitos").
    O que estourava, e o que substitui:
    - Saturação (`tanh`) no barramento de efeitos: proibida, e nenhum efeito passa por distorção.
    - `Limiter` do pedalboard: proibido em master e em barramento. É o limitador do JUCE, que comprime 4:1 tudo acima de
      −10 dBFS e põe ganho de compensação até 0 dBFS (medido em 01/10). No lugar dele, o master de
      `exemplo-reels-crm/audio/master4.py`: ganho fixo até o LUFS medido e teto de pico com antecipação de 2 ms. O
      loudnorm de uma passada também sai, porque bombeia.
    - Som do aparelho não se sintetiza (a "vibração" em 165 Hz). Celular tocando = arpejo de marimba afinado no tom
      da música, mais a vibração GRAVADA da Sonniss, baixa (−21 dB).
    Níveis medidos que valem para reels com narração (`exemplo-reels-crm/audio/medir4.py`), na faixa de 200 Hz a 6 kHz:
    | medida | valor |
    |---|---|
    | música contra a voz, na fala | −13 dB |
    | cama inteira contra a voz | −8,5 dB (igual ao Open Manager) |
    | efeitos contra a voz (mediana) | −15 a −18 dB |
    | efeito acima de −3 dB da voz | nenhum |
    | clipe com pico acima do pico da voz | nenhum |
    | master | −12 LUFS, pico real −1,9 dBTP, 0,03% das amostras no teto |
21g. **Premiere com o nível dentro do clipe.** O ganho de cada som, o abaixamento da música e dos efeitos sob a voz e a
    hierarquia saem medidos do script, assados em cada clipe. A voz entra já tratada (passa-alta e compressor). No
    Premiere vai só o acabamento (`premiere/efeitos4.jsx`: reverb de estúdio por tipo, texto seco), sem ganho de
    faixa. Clipe que leva reverb ganha 1,2 s de silêncio no fim, porque a cauda acaba com o clipe. A sequência criada a
    partir de um vídeo que já tem áudio põe esse áudio antigo na faixa 1: remover antes de exportar.
20. Vlog (pessoal): violão baixinho, uns 17 dB abaixo da voz, subindo só no fecho. Prompt de música com "church"
    é recusado pela política do gerador.

## 3. De onde vem o som (e o que custa)

21. **Efeito sonoro nunca é gerado.** "Existem sons já prontos e bibliotecas, vamos focar nas imagens na geração
    para não torrar os créditos" (29/09). Ordem: `assets/sons/` (91 sons catalogados com nota) → banco livre na
    internet, que ele liberou → só então perguntar.
22. **Música**: a que ele mandar; se não houver, perguntar. Gerar só com o ok dele e dizendo o custo antes.
23. Som novo que entra na biblioteca passa pela mesma medição do catálogo (clip, pico real, aspereza acima de
    6 kHz) antes de ser usado. Estourado ou áspero não entra.

## 4. Como conferir

```
.venv/bin/python bin/medir-som.py projetos/<p>      # ~2 s, escreve SOM.md
```

Diz, por efeito, o nível contra a voz e o veredito (ok, INAUDÍVEL, ALTO, ESTOURA); as marcas que não tocaram por
repetição; as entradas de tela sem som (troca de modo ou texto sem marca a menos de 0,5 s); a música contra a voz;
e o LUFS e o pico do mp4 final. `bin/conferir.py` já chama isto. Ajustes: `vol` na marca `som(t, tipo, vol)`,
arquivo em `sons-escolha.json`, música em `musica.volume` / `musica.abaixa` / `musica.inicio`. Refazer só o som:
`bin/fazer.py projetos/<p> --som` (não renderiza a imagem de novo).

Filme de motion: `ffmpeg -i final.mp4 -af ebur128=peak=true -f null -` e a grade de batidas contra os ataques
do bumbo (regra 15).

## 5. Armadilhas

- `apad` sem `-t` trava a mixagem do ffmpeg para sempre (projeto de TCC).
- Efeito sintetizado e som de biblioteca não se misturam no mesmo tipo: o `som.py` usa a biblioteca quando existe.
- Mexeu em `bin/mix.py`, mudou a montagem E a medição: é o mesmo arquivo de propósito.
- `loudnorm` de uma passada muda o ganho geral, não a relação entre voz, efeito e música: a medida das hastes vale.
- Eu não ouço o resultado. O que garante o som é a medida: nunca dizer a ele como "soou", dizer o que foi medido
  (nível de cada efeito contra a voz, música nas pausas, LUFS e pico).

## 13/10/2026 — música nos reels do colega (IMG_4638/4640/4641/4644 + clipe do caminhão)
22. **Música conhecida, que faça sentido com o vídeo** ("músicas de TikTok viral… que passem a ideia do que a gente está
    fazendo, e não só um monte de música aleatória"). Direito autoral não é problema para esses posts ("a gente já viu por
    vários edits com música, não cai"). Nem alta nem baixinha: sob a fala ficou a ~20 dB da voz (medido com a cadeia do
    mix.py), e a música abre +6 dB na tela final. Pedido dele: um dos vídeos com **"Confident" (Justin Bieber), só
    instrumental**. Sob a fala vai o instrumental (oficial ou Demucs); o gancho cantado só entra onde ele não fala (tela
    final; no clipe sem fala, a música inteira). Ferramenta: `projetos/trilha.py` (cama + início + gancho + laço + ganho).
23. **Retorno das músicas (13/10, mesmo dia):** "a única que ficou boa foi a do Confident… o resto ficou uma merda".
    Never Gonna Give You Up, Harder Better Faster Stronger, Money e Gas Gas Gas reprovadas ("não faz sentido nenhum").
    O estilo é o do **Confident**: hit de artista famoso, mais tranquilo e reconhecível (Travis Scott, trilha de série
    como Peaky Blinders, que ele já usou). Música-meme ou hino velho não serve. Entraram depois: goosebumps (Travis Scott,
    instr.) no 4640, tema de Succession no 4638, Gold Digger (instr.) no 4641; Beat It e Gold Digger ele liberou.
24. **Sound design dos reels: no Premiere, mais cheio que o de antes, mas não alto** (13/10). "Tá muito fraquinho… faz no
    Premiere" → camadas nos gestos da história (`projetos/som_premiere.py` + `som_premiere.sh`: hastes → sessão pela ponte
    → reverb por faixa → export → master −14). Na primeira passada ficou "um pouco alto": os efeitos ficam de −10 a
    −18 dB da voz tratada (ATENUA −3 no som_premiere.py). O resto ele aprovou ("fora isso, tá ótimo").
25. **Nada de "efeito de moeda" repetido** (13/10: "repetiu muito o efeito meio de moeda… muito feio, muito alto"). O
    `pop-brilhante` (o pop "de moeda") e o sino na tela final saíram; o que surge leva um clique/blob/plop simples e
    baixo (`pop/bottle.wav`, `pop/pop.wav`, −14 a −16 dB da voz). Pílula que fala de dinheiro = **caixa registradora**
    ("tipo um caixa, titim"): `sino/caixa-registradora.wav` (o "tim" a 0,48 s do início do arquivo cai na pílula).
    Impacto grave em pílula também saiu.
26. **Sem "tec tec": o clique técnico vira um blob suave; o resto mantém o seu som, mais baixo e variando** (14/10).
    1º retorno: "o tech tech… achei meio esquisito… um blob bem de boa, bem suavizinho, bem baixo"; "no movimento de câmera
    um swoosh bem baixinho, rápido"; "varia usando os mesmos sound effects… alterando o tom, a velocidade". 2º retorno, depois
    de eu trocar TUDO pelo blob abafado: "ficou faltando som em metade das inserções… as notificações do tablet, quando
    chega, não tem som nenhum… era para substituir, não tirar… abafado demais, não dá para escutar… é para ser suave…
    mais cinemático". Então: só `clique-tech`/`moderno`/`seleção`/`botão` viram `pop/bottle` (sem passa-baixa); notificação
    chegando = `notificacao-minimal-suave`/`clean-v1`; papel, alerta suave, digitação, conquista (hero + grave curto),
    carimbo (impacto grave), tentativa de ligação (`purr` subindo), dinheiro (caixa + `tink` agudo) ficam; TUDO que entra na
    tela tem som (linha, nó, bolha, cartão; sequência = rajada de pops subindo de tom); −15 a −18 dB da voz (+ ATENUA −3),
    tom/velocidade variando, leve estéreo. Câmera (swoosh de vento curto, −24) e passagens (−14) aprovadas: "as transições
    estão boas". `projetos/som_premiere.py` (TIPOS) + `SONS` de cada `gerar_dados_v3.py`.
27. **Digitação = o clique do teclado do iPhone, suave** (14/10: "a parte de digitar, você vai usar o efeito do próprio
    iPhone de digitação e bem suave; esse efeito de teclado está muito forte, está esquisito"). Um clique por letra no
    instante em que ela aparece (`texto/iphone-tecla.wav`; espaço = `iphone-tecla-espaco.wav`), −19 dB da voz (+ ATENUA),
    no máximo ~14 por segundo. Os loops `texto-22/23-loop` saíram. "Digitando…" do outro lado = 3 cliques.
28. **O mesmo gesto, o mesmo som dentro do vídeo** (14/10: "o do calendário, o efeito vai ser o mesmo que você usou naquele
    mesmo vídeo… na parte do 12, 44"). Coisas que enchem em sequência no mesmo filme (dias do calendário, pilhas) usam a
    mesma rajada de pops subindo de tom.

22. **Cada movimento com o seu som** (16/10, vinheta do cliente de IA no quarto: "o som de effect do [whoosh], eu achei muito
    parecido em todos, e eu achei que meio não encaixam tanto com o movimento… eu só arrumaria os [whooshes], os sons
    de movimento"). A v2 usava dois arquivos (`swoosh-vento-suave` e `swoosh-universfield`) com o tom trocado em todo
    gesto. O que entrou na v3 (`exemplo-quarto/scripts/som.py`, função `mov`):
    - Um arquivo diferente por tipo de movimento, tirado da Sonniss (`assets/sons/sonniss/CATALOGO-SONNISS.md`, pela
      duração, pelo instante do pico e pelo centroide):
      - mergulho: Airy Forceful Soft;
      - chicote: `org_short_R_to_L`, que já corre da direita para a esquerda;
      - vertical: Styrofoam Plank;
      - recuo: `wah_short`;
      - saída da tela: Doppler, forte no começo e se afastando;
      - mergulho na tela: Transition 066, crescendo até o fim.
    - O pico do arquivo cai no pico de velocidade do movimento. A janela vai do começo ao fim do gesto, e o volume
      segue o envelope do próprio gesto (sino).
    - O pan segue o lado para onde a imagem corre. Se o arquivo corre ao contrário, espelhar os canais.
    - Na câmera longa do quarto, um som de ar diferente por gesto grande (Airy Buffet, Wind Gust, Hollow Waver,
      Flabby Slow, Whip By, Swirl e Shudder); os gestos pequenos ficam sem som.
    - Ele também disse: "O resto eu vi que tem, que tava muito alto e eu não tava escutando". Os outros efeitos ficam
      como estão.

23. **Movimento limpo e suave, cliques leves no texto** (16/10, mesma vinheta, som v4: "tem dois efeitos meio sci-fi, high
    tech, um barulho esquisito… eu gosto de um efeito mais limpinho, mais suave, tipo os blobzinhos… pode até adicionar uns
    clicks bem suaves nos textos também").
    - Sai: passagem de ar com cara de ficção científica (`wah_short`, Doppler e "Rope" da Sonniss). Entram o
      `swoosh-vento-suave`, o `whoosh-abafado-grave` (passa-baixa em 1,5 kHz) e o `woosh-bass-4` (passa-baixa em 3 kHz),
      mais o blob quando um objeto pousa.
    - Texto: o clique por palavra (`clique-interface-curto`, −30 dB) foi testado no mesmo dia e REPROVADO: "tem um
      tiquezinho demais atrás… parece até um relógio… essa parte eu não gostei". Com a voz a 3 palavras/s, o clique vira
      tique-taque. Continua valendo a regra de 01/10: nada de som por palavra nem por letra; as palavras-chave ficam com o
      blob.

## 27/10/2026 — cortes do podcast podcast de empresários (apresentador)
29. **Riser bem suave na abertura do corte** ("é interessante ter um riserzinho bem suave. Nada muito expressivo, mas
    para criar atenção"). Entra no começo, na primeira fala do gancho, baixo, por baixo da voz.
29b. **O riser é o DELE, só no corte com gancho, com o pico na volta** (27/10, 2º retorno: "esse riser que você colocou não
    faz sentido nenhum… parece mais um som de filme de terror"; "eu te mandei um riser que eu gosto… tem que estar bem
    encaixado com o corte. Tem que ser bem no momento mais alto do som, no corte, que é quando volta"; "não é em todo o vídeo
    que tem que ter o riser… é só no vídeo que a gente corta e tem o começo"). Arquivo: `riser/reverb-agudo-esticado`
    (Reverb Agudo Esticado do EditorPro), sobe até 4,0 s e cai seco: esse instante vai no quadro da volta do gancho. Nível:
    −8 dB da voz no último segundo da subida, agudo 10 dB abaixo do agudo da fala. Na mesma janela a trilha abafa (passa-baixa
    650 Hz) e abre inteira na volta. O swell da Sonniss (`swell_mixed_002`) está reprovado. Pesquisa (27/10): o riser vem ANTES
    do momento, cresce e para seco nele; um por vídeo. `podcast/ferramentas/som_premiere.py`.
    Voz no VCR (27/10, mesmo dia: "quando estiver no meio, no VCR, pode adicionar um efeitinho na voz, tipo vídeo antigo,
    também, mas nada muito forte"): banda de TV/fita 280 Hz–4,2 kHz, flutter de ~2 cents, chiado 38 dB abaixo, 70% molhado
    no cheio, some em 20 ms na volta (`ferramentas/som.py`).
30b. **Trilha: música famosa de filme, calma e inspiradora, em todos os cortes** (27/10: "eu gostei das três músicas do 'O
    cara deu a vida'… principalmente a do Interstellar… tem que ser músicas famosas assim… nada muito animado"; "a música você
    pode colocar em todos os reels"). Aprovadas por ele: Cornfield Chase (a favorita), Time, Experience. Do mesmo tipo,
    entraram sem ele ouvir antes (avisado): Day One, Una Mattina, Nuvole Bianche, Arrival of the Birds, On the Nature of
    Daylight, Solas. As tensas (House of Cards, Hand Covers Bruise, Mind Heist) não foram escolhidas.
    **Sem repetir demais** (27/10, mesmo dia: "está repetindo muito a trilha. Eu gosto muito de Interstellar, mas às vezes
    repetir muitas vezes não é bom… se você conseguir achar outras"): com 31 cortes, cada faixa no máximo 2 vezes no lote
    (o ideal é 1 por episódio), nunca em cortes vizinhos. Pasta: `assets/musicas/podcast/`.
    **Pianinho de enchimento, não** (27/10, 18:45, depois da rodada de 19 faixas): "das músicas que você colocou, não gostei.
    Das outras que a gente já tinha usado, eu gostei… é só um pianinho, um negocinho que não cria nada no vídeo. Tá lá só
    para preencher buraco, não dá sentido". REPROVADAS: Day One, On the Nature of Daylight, Arrival of the Birds, Una
    Mattina, Solas, Nuvole Bianche, First Step, Flight from the City, One Summer's Day, Married Life, Feather Theme, River
    Flows in You, Comptine, Fly, Tennessee, Mia & Sebastian. Vale a música que CRIA alguma coisa no vídeo: tema famoso que
    cresce, com tensão ou subida (o tipo de Cornfield Chase, Time, Experience), não piano solto de fundo.
    **A pegada certa** (27/10, noite): "músicas de filmes famosos que têm essa pegada são boas, tipo a da Interstellar, do
    Oppenheimer. Às vezes, até um Peaky Blinders tá para jogar… só para dar esse tic-tic". Trilha de filme ou série famosa
    com pulso e tensão (o tique-taque de Mountains, as cordas em ostinato de Oppenheimer, o clima de Peaky Blinders).
    De Peaky Blinders, só versão instrumental: canção com letra briga com a fala, mesmo com a trilha baixa.
    **Repetição** (27/10, noite): "evitar repetir a mesma música no mesmo episódio do podcast… os outros cortes, acho
    que pode repetir, já não tem tanto problema". Dentro de um episódio, cada corte com uma faixa diferente; entre
    episódios, a faixa pode voltar. Ele quer mais faixas nessa pegada no rodízio ("a gente tem que buscar mais músicas").
30c. **A trilha não sobe por cima da voz: nivelada do começo ao fim** (28/10, podcast: "a música do Interstellar… do 1
    minuto até 1:06, mais ou menos, dá uma subida num pico muito grande de volume. É da música mesmo, e aí ela acaba passando
    por cima do resto"; "essa questão da música começar no volume e aumentar muito no final acontece em vários vídeos"). A
    Mountains subia 25 dB no órgão; Red Right Hand, Time e Experience, 7–10 dB. O `som_premiere.py` nivela a faixa antes de
    qualquer conta: envelope de 2 s na ponderação K do LUFS contra a mediana, −24 dB no pico, +6 no trecho fraco, desce em
    0,3 s e volta em 1 s; o −18 dB da voz vale sobre a faixa nivelada. Medida: trilha na fala a cada 4 s dentro de ±3 dB.
    **Reprovadas (28/10)**: Supermarine (Dunkirk), "essa música com esse tic, tic, tic de fundo" → trocada em todos os 7
    cortes que a usavam; Lux Aeterna no "Virou empresa esse ano" e In Motion no "Vergonha no primeiro produto" ("eu não
    gostei desta música"; nos outros cortes elas ficam até ele dizer). Entraram (sem ele ouvir antes, avisado): Fission
    (Oppenheimer, 115 s), Like a Dog Chasing Cars (The Dark Knight, 25 s), Intriguing Possibilities (The Social Network, 0),
    The Imitation Game (5 s).
    **Retorno das 4 (28/10 23h)**: Fission "ficou um bicho esquisito" e Intriguing "também não gostei" → reprovadas;
    Imitation Game "até foi, combinou"; Like a Dog ele não chegou a ouvir (fica). In Motion também reprovada no "Marmita
    debaixo do braço" ("essa é muito ruim"). No lugar, as 3 do short que ele mandou ("Steal these viral songs",
    youtube.com/shorts/LiErJXjGTh0A), no trecho exato que o short usa (achado por correlação com o áudio do short):
    Feeling Blue (Caleb Arredondo, sax, 34 s), GONE, GONE / THANK YOU (Tyler, The Creator, 277 s, parte "Thank You"),
    Blade Runner 2049 (Synthwave Goose, 0 s). Pegada que ele quer: música VIRAL de reels, "que você já ouviu mas não sabe
    o nome", não trilha de filme estranha.
30. **Trilha de fundo em todo corte, escolhida pelo tema** ("não dá para deixar só os caras falando… fica sem graça para
    caramba"; "um vídeo que é um pouco mais contrário, se coloca uma música; um vídeo que é outro, faz outra"; "algo meio
    inspiracional, um negócio meio nessa pegada"). Corte polêmico ou contrário leva uma trilha mais tensa; história de
    superação, uma inspiracional. Bem abaixo da voz (regra 7 e regra 22), sem repetir a mesma faixa em cortes vizinhos.
31. **O clique das inserções é clique de MOUSE de verdade, e o mesmo em todos os vídeos** ("o som de clique que você fez
    é mais um bloop do que um clique de mouse mesmo… cria algo como se fosse um clique de mouse mesmo, mas aí você segura
    isso para todos os outros vídeos"). O `clique/clique-interface-curto` do ep01 (−24 dB, tom ±2 st, passa-baixa
    7 kHz) soou como bloop. Trocar por um clique de mouse real da biblioteca, sem o passa-baixa que abafa, e usar esse
    mesmo arquivo nos cortes de todos os episódios. Aqui ele PEDIU um clique por palavra de inserção (26/10), ao
    contrário da vinheta de 16/10 (regra 23).
    **Aprovado** (27/10): "o clique novo que você colocou é isso mesmo que eu estava procurando" = `clique/mouse-press.wav`
    (mouse gravado da Sonniss 2017, SoundFxwizard Textrobot), −24 dB da voz (a grande −21), tom ±1 st, sem passa-baixa.

## 30/10/2026 — anúncios do programa de aceleração com o apresentador (projetos/apresentador-viagem, som_vlog.py)
- **Inserção encaixada leva o clique dos cortes** ("só coloca nas legendas dinâmicas… as grandonas, não as normais… o
  sonzinho do vídeo dos cortes que a gente colocou"): a receita do `podcast/ferramentas/som_premiere.py`,
  clique de mouse gravado (`clique/mouse-press.wav`) em cada palavra da inserção no instante em que ela nasce, −24 dB da voz
  com tom ±1 st, a palavra grande um tom abaixo a −21; dois cliques a menos de 70 ms viram um. Legenda normal fica sem som.
  O "tink" das fichas NÃO é esse som (eu confundi "vídeo dos cortes" com o vídeo dos cards).
- **O nível do clique dos cortes (−24 pequenas, −21 grande) é o certo também com música** (30/10). Ele descreveu "um clique no
  vai, um no quebrar, um no é e um no sério" só para dizer como era; eu achei que estava baixo, subi para −9/−6 e ficou "muito
  alto… o clique tava bom antes, eu não reclamei". Descrição dele não é reclamação: conferir se já está assim e não mexer.
- **Música de corte tem de se ouvir do começo ao fim** (30/10, cortes do colega: "a música tá uma merda, não estou escutando
  nada… começo a escutar no meio do vídeo"). A −21 dB da voz e com introdução baixa (Cornfield, Feeling Blue) ela sumia. Faixa
  NIVELADA (`som_vlog.py --nivela`: envelope de 1,5 s puxado para o p75 da própria faixa, de −8 a +14 dB, suavizado em 1 s) e
  `--sob 15` (15 dB abaixo da voz sob a fala, +5 nas pausas). Conferir ouvindo o começo do corte, não só a média.

## 03/11/2026 — retorno dos anúncios novos do programa de aceleração (5733/5737/5738) e dos cortes do colega
- **A fala termina com fade out, nunca seca** ("em vez de dar um corte seco na fala, no final… um efeito de fade out da fala";
  "abaixando a voz no finalzinho, para não ficar esse corte tão seco"). `som_vlog.py` apaga a voz no fim da última parte em
  cosseno, a partir de 0,15 s antes de a última palavra se apagar (energia), com 0,3 a 0,7 s de rampa (`--sem-fade-voz` desliga).
- **Ruído de fundo da selfie: limpar a voz, sem deixar a seco** ("muito difícil de escutar o apresentador, tem muito ruído de fundo…
  diminuir um pouco esse ruído, sem piorar muito a qualidade da voz"). Medido no 5738 (voz só 3,8 dB acima do ruído): MossFormer2
  48k (ClearerVoice, local) com 18 dB do ruído original devolvido por baixo = ruído −18 dB e confiança da transcrição igual à do
  original (0,941 × 0,938); limpo 100% piorou (0,918, 10 palavras duvidosas); DeepFilterNet 3 com limite 12/18 dB ficou atrás
  (0,931–0,935). `projetos/apresentador-viagem/limpa_voz.py` + `som_vlog.py --voz-limpa limpa`. Medir antes: gravação limpa (5661,
  22,6 dB) não ganha nada e fica como está.
- **Músicas**: Losing It no "o erro mais caro" REPROVADA ("está muito ruim"); Billie Jean "melhorzinha". No lugar entrou o tema
  de Succession (do drop, 20,7 s).
- **`--nivela` sobe introdução de bateria solta em até 14 dB**: a Billie Jean abre só com bumbo e ficou do volume da voz nos
  4 primeiros segundos. Começar a faixa depois da introdução (5,2 s) e conferir a música contra a voz a cada 2 s.
- **Tela final do anúncio**: a música sobe só 2 dB depois da fala (`--cta-sobe 2`), não os 5 das pausas.
- **Música de anúncio: priorizar o que está EM ALTA** (03/11, 17:05: "tenta priorizar ou sempre dar uma buscada, ver o que tá em alta
  de música, pra gente usar essas músicas… de repente, fala 'meu, ritmo do vídeo', mas tenta fazer isso"). Antes de escolher, ler as
  listas da semana (Reels/TikTok: SocialPilot, Buffer, Metricool, tokchart) e pegar as que cabem debaixo de fala (sem voz via Demucs,
  conferido na 2ª passada). Em 03/11: End of Beginning (Djo, de 36 s), Hold On, We're Going Home (Drake, 19 s), Loser (Tame Impala,
  11 s), Sunshine instrumental (Twista, 20 s). Música natalina e meme das listas não servem.
- **Billie Jean saiu do "até onde o dono aguenta"** ("tira essa música de Michael Jackson daqui"). Não usar Michael Jackson nesses
  anúncios.
- **Retorno das músicas em alta (03/11, mesmo dia):** "o do erro mais caro e o que eu não sei estão bons" (Loser, End of Beginning);
  no "dono aguenta", Hold On, We're Going Home REPROVADA ("eu não conheço a música"). Em alta não basta: tem de ser reconhecível
  por ele. Entrou Everlong (Foo Fighters, em alta nos Reels de "como começou × como está", sem voz, de 11 s).

## 10/11/2026 — reels do apresentador de frase-título (trilha de filme sob voz de clone, contínua)
- **"Não estou escutando música nenhuma"**: medi a trilha no espectro inteiro (−15 dB da voz) e ela saiu a −29 LUFS contra −14,4
  da voz. Trilha de filme tem o peso no grave, que a caixa do celular não toca; com a voz contínua e sem respiro, sumiu. O nível
  se decide na faixa de 200 Hz a 6 kHz (a do celular) e se CONFERE no arquivo pronto separando a música da mistura (voz da fonte
  ajustada por mínimos quadrados, o resto é a música) e medindo as duas em LUFS. Ficou em −10 dB da voz na faixa do celular
  (música a −24/−27 LUFS com a voz a −14,5). Script: `projetos/apresentador-reel-titulo/som/opcao.py <faixa> <início> <saída> [dB]`.
- **Retorno do som v6 → v7** ("no começo os subtítulos da inserção não têm clicks, som de flash nas transições, som do movimento
  da câmera, nas inserções de texto lá do papel esse som tá esquisito, queria algo mais grave, mais suave… achei que tá muito
  simples… olha os vídeos que te enviei como ref"). Medido nas refs com Demucs (`referencia/estilo/som/analise-som.txt`): o Hermes
  põe whoosh BRILHANTE no pico de cada clarão (5–10 kHz, 0,3–0,55 s, de −4 a +8 dB da voz) e baque médio nos socos; Tahacreate e
  Creative Kings marcam cartela de texto com impacto grave e macio (centro 200–350 Hz). Ficou assim: clarão = Sword Slide Swish
  (Sonniss) −5/−8 dB + woosh-bass-4 por baixo; câmera = whoosh curto no pico de cada gesto que se vê, com pan; soco = impacto grave
  + percussão média; clique de mouse em TODA palavra de inserção da cena, inclusive o gancho dele (a animação Apple Style do Flex
  solta uma palavra a cada 0,15 s desde o início da camada: ler a expressão para achar o tempo); tela de papel = baque grave (Deep
  Thud) + pop grave filtrado na palavra grande e pop grave baixíssimo nas pequenas, nada de clique.

## 11/11/2026 — final com o programa de aceleração do "frase-título" (vídeo novo emendado no fim)
- **Voz de outra gravação se iguala na faixa do celular (200 Hz–6 kHz), não no espectro inteiro.** O vídeo novo do apresentador
  veio 7,4 dB mais alto e com mais médio: igualado pelo espectro inteiro, ficou ainda 5 dB acima da parte 1 na faixa que o
  celular toca. Medir o p75 da fala na banda nas duas partes e conferir no mix pronto (`som/hastes-v9.py`, `nivel()`).
- **Faixa que acaba no fim do vídeo antigo continua por emenda na batida**: a "Can You Hear the Music" acaba de verdade aos
  101,5 s dela (a última batida é 101,26), que era o fim da v8. A emenda fica nessa última batida (48,26 s do vídeo, debaixo do
  grave longo do POBREZA) e volta para a batida que faz o fim real da faixa cair de novo no último quadro (42,21 s da faixa).
  O `TOT` do arquivo (110 s) inclui 8 s de cauda em silêncio: medir a energia antes de contar com o fim.

## 11–12/11/2026 — voz do clone no motion "programa de aceleração nos EUA" (papel)
- **Voz mais lenta se gera mais lenta, nunca se abre silêncio** (11/11, v6: "minha narração vem com um ruído de fundo bem
  perceptível; quando esse ruído para, dá para ver um corte na voz"; o corte comeu o "s" de "empresários").
- **Nem alongar a pausa com o próprio ruído** (12/11, v7: "a voz não tá boa, cortada. Tá para ver que tá cortada. Tem que ter
  vírgula, tem que ter pausas… essas palavras entre as frases para poder dar certo"). A tomada do clone entra INTEIRA, sem edição.
  O ritmo vem do texto: vírgula + `[pause]` em cada troca de cena e palavras de ligação entre as frases ("uma comunidade de
  empresários, onde existe um sócio de empresa conhecida… onde você pode fazer network"). O filme segue os tempos da voz (pausas medidas por
  `programa-eua-motion/papel/audio/pausas.py`), nunca o contrário.
- **Nem `[pause]` marcado** (12/11, à tarde, v8: "essas pausas estão esquisitas. Eu prefiro, em vídeo, ter pausas, ter flexões de
  palavras… eu coloco palavras e tudo isso para completar os espaços vazios"). O vazio entre as frases se preenche com PALAVRA de
  ligação falada, numa fala corrida: "e que, dentro dela, ainda existe…", "e, além disso…", "e lá é onde você pode…", "e ainda…",
  "e tudo isso…". Só vírgula, nenhuma tag de pausa (sai ~3,1 palavras/s, pausas de 0–0,3 s só nas vírgulas, e o filme segue).
- **Anúncio: o CTA é FALADO** ("se você deseja ter acesso a esse ecossistema, clique em saiba mais. Tem que falar, entendeu?").
  A tela "CLIQUE EM SAIBA MAIS" com o botão acompanha a fala, não substitui.
- **Entre tomadas, a que tem o piso das pausas igual ao da fala** (−49 a −52 dB da fala). Tomada em que a pausa cai para −70 dB
  tem o mesmo defeito do corte (o ruído some e volta). Medir antes de escolher.

## 13/11/2026 — paródia de desenho com narração (anúncio "apresentador, o professor da empresa perfeita")
- **Paródia de abertura: o som é o da referência, e ela pode não ter música** ("olha o comercial das meninas super poderosas, não
  tem música, só os efeitos, aí você pode usar os mesmos parecidos"). Medido com Demucs na abertura (`ads-professor/
  refs-abertura/video/`): baixo a −70 dB até 19,5 s (a trilha só entra quando as meninas aparecem); um efeito por ação. Na faixa do
  celular, contra a voz: brilho −10, chocalho −4, harpa −8, caldeirão −8,5, vidro −2, entorna −4, golpe "Chemical X" +1, explosão +7,5.
  A Wipe Out da v1 saiu. Script: `montagem/montar.py` (função `efeito`, alvo em dB da voz) + `medir-efeitos.py`.
- **Teto de agudo com narrador grave**: o Charon tem 7 dB menos agudo que um narrador comum (agudo −13,9 dB da própria faixa, contra
  −6,7 do narrador original). O teto da 21j/21k medido contra o AGUDO da fala derrubou brilho e vidro em 16–20 dB (inaudíveis). Com voz
  grave, o teto vai contra a voz na faixa do celular: agudo do efeito até −14 dB (−8 no momento-chave, −10 na explosão), cama −20,
  que é a proporção da própria abertura (brilho, chocalho, harpa e golpe ficam de −13 a −16 lá).

## 16/11/2026 — reel de personagem (papel impresso, voz do clone do apresentador)
- **Som suave, sem grave nas transições** ("o som tá muito grave em algumas coisas, principalmente em transições. Eu quero som
  suave"). Saíram baque grave, golpe, whoosh grave e papel. Transição = sopro suave com passa-alta em 250 Hz, −18 dB da voz, o
  pico do som no pico da transição, arquivo variando a cada troca.
- **Palavra que aparece = o clique padrão** (`clique/mouse-press.wav`, regra 31), −24 dB da voz (grande −21), tom ±1 st, no
  quadro em que a palavra nasce. Lápis por palavra (v5) e lápis corrido (v4) foram reprovados: "muito alto… não dá a sensação de
  escrevendo… esquisito".
- **Riscado só no grifo, com cara de spray de tinta** ("usar o som de riscado só para as palavras grifadas… tipo um som de spray
  de tinta"). Jato contínuo de spray (gravação livre, `reel-personagem/audio/sfx/spray.wav`, 7,0–10,4 s), passa-banda
  1,5–11 kHz, com a duração do grifo; nível decidido no AGUDO (2,5–9 kHz) contra o agudo da voz, −19 dB.
- **Armadilha de medida:** som mais curto que a janela de 50 ms (o clique tem 0,05 s) devolveu medida vazia e ganho de +90 dB.
  Medir som curto em janelas de 5 ms.
