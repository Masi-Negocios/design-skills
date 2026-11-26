# OtoCriativo (Matheus de Souza, "Oto"): estudo dos reels CENDAP e Open Manager

Estudado em 01/10/2026. Fontes: os dois MP4 baixados do Vimeo (1440×2560, 30 fps), a página do estúdio
(otocriativo.com.br) e as medidas abaixo. Tudo o que está em `analise/` foi gerado por script e pode ser
refeito: `fluxo.py` (movimento por quadro), `ritmo.py`, `curva.py`, `tira.sh` (tiras quadro a quadro),
`transcrever.py`, `som.py`, `som2.py` (hastes do Demucs), `zoom_som.py`, `sinc.py`.

## Como ele faz (dito por ele na página)

- **Alight Motion no iPad Air (chip M)**, com Apple Pencil. Todo o visual sai dali: motion, design e ilustração.
  Nenhum plugin.
- **O design das telas nasce no Figma** antes de animar, já na tipografia e na cor da marca.
- **O sound design é feito no GarageBand**, mixado em fone AKG, com o áudio embutido no projeto. Ele tem um
  acervo próprio de efeitos (vende um pack, "em breve").
- **A narração é de narradora profissional, refinada no ElevenLabs** ("base humanizada").
- O processo é sempre o mesmo: roteiro, storyboard, design, animação e som. O estilo "eMotion" leva 14 dias
  por vídeo e custa R$ 1.500.
- **O roteiro resolve o gancho em cerca de 3 s.** O resto do vídeo fala do produto. Nos dois reels a
  pergunta-gancho termina em 3,4 s e 3,7 s.

## Números

| | CENDAP | Open Manager |
|---|---|---|
| duração | 50,6 s (fala até 42,3) | 41,4 s (fala até 34,6) |
| cartão final sem fala | 8,3 s | 6,8 s |
| narração | 122 palavras, 2,9 por segundo | 95 palavras, 2,75 por segundo |
| quadros parados (diferença < 0,3) | 18%, quase todos no cartão final | 20% |
| trecho parado mais longo antes do fim | nenhum ≥ 0,2 s | 0,63 s |
| eventos visuais (picos de energia) | um a cada 0,80 s (mediana) | um a cada 1,03 s |
| zoom contínuo (escala mudando) | 73% dos quadros | 70% |
| pan lateral sustentado | 2% | 1% |
| luminância média | 221 (fundo claro) | 237 |
| música | 137 BPM | 125 BPM |
| loudness do mix | **−10,0 LUFS, LRA 2,1** | **−10,8 LUFS, LRA 3,3** |
| cama (música + efeitos) contra a voz, na fala | −8,5 dB | −8,6 dB |
| cama depois que a voz acaba | sobe 2 dB | **sobe 14 dB** |

## Imagem: o vocabulário dele

1. **Cada palavra-chave da fala vira o texto da tela, no quadro em que é dita.** Ele não usa legenda. A
   palavra pousa entre 0 e 4 quadros antes da sílaba. Medido: "rápida" é dita no quadro 50 e o vermelho
   inunda a tela em 51–54. "Simples" é dita no 255 e pousa no 251. "Praticidade" é dita no 750 e a cruz
   entra no 750. "ERP" é dito no 162 e pousa no 158. "Integrado" é dito no 805 e o painel sobe em 802–806.
2. **Há hierarquia dentro da frase.** As palavras de ligação são pequenas e a palavra-chave é gigante.
   Exemplos: "Um" pequeno e "ERP" enorme com a pílula "Completo"; "Onde tudo é" pequeno em cima de "simples"
   grande; "De forma.." pequeno. As etiquetas em pílula (Orçamentos, Funil de Vendas, CRM) orbitam a palavra.
3. **As letras entram por escala e por subida.** "Rápida!" nasce com as letras da direita menores e mais
   baixas, que crescem até a linha de base em cerca de 10 quadros. "CENDAP" entra com a entreletra aberta
   ("C E N D A P") e fecha até o logotipo. "Medicina" cresce com contador de px ao lado (723, 738, 753…),
   como se fosse arrastada no Figma, com guias e alças de caixa.
4. **Nada fica parado.** Depois de pousar, o texto continua mudando de escala devagar, de 0,7 a 1,4% por
   segundo (medido em "Tudo isso" e "Entram automaticamente"). É lento o bastante para não ser lido como
   zoom, mas a tela nunca congela.
5. **Ele tem sete transições e repete as mesmas.**
   - **Inundação de cor:** a tela branca vira vermelha em 3–4 quadros, partindo de uma forma que cresce
     (CENDAP 51–54).
   - **A tela vira cartão:** a cena cheia encolhe num cartão de canto redondo que sai pela diagonal, e o
     próximo cartão vem atrás (de "Rápida" para "Clara", quadros 64–68).
   - **Uma forma vira o elemento seguinte.** O círculo vermelho de "simples" encolhe até um ponto, e o ponto
     vira o "." de "ponto" (quadros 262–283). A cruz do "Mais +" cresce até ser o fundo de "Praticidade".
     Isso é um match cut de forma.
   - **Painel diagonal ou maré:** um bloco de cor sobe de baixo, inclinado, e carrega a frase seguinte
     ("Integrado com"; o azul que sobe do formulário para "Entram automaticamente").
   - **Desfoque de foco:** os elementos saem desfocando e clareando até o branco, e a cena seguinte chega do
     desfoque para o foco ("Funil" saindo, "Em uma única" saindo, os ícones 3D do CENDAP entrando).
   - **Chicote com borrão:** a entrada é rápida, com borrão direcional forte, em 1 a 2 quadros (o "ERP"
     chega borrado na horizontal; o celular entra girando).
   - **Zoom com borrão radial nos golpes:** "DIFERENCIAL" é repetido e radiado no quadro 824.
6. **Cada cena tem três profundidades.** Há elementos na frente desfocados (bokeh de ícone, pílula ou
   coração), o assunto em foco no meio e, atrás, círculos finos de linha. É isso que dá o ar "líquido": a
   profundidade de campo está sempre mudando.
7. **A interação conta a história.** Uma mão-cursor clica, arrasta e aponta (o mesmo cursor aparece nos dois
   vídeos). O clique dispara a próxima coisa.
8. **Objetos 3D entram como produto real:** celular, iPad, laptop e ícones 3D brilhantes (coração, pílula,
   cruz) com profundidade de campo. Há um único momento escuro e dramático: a explosão de luz vermelha 3D em
   "complicação" (quadros 80–97). É o contraste que vende o resto.
9. **A paleta tem uma cor só, mais o branco.** CENDAP usa vermelho, branco e rosas, que são o vermelho
   diluído. Open Manager usa azul, branco e azuis claros. O fundo é claro em 93–100% do tempo. Uma família
   sans geométrica em vários pesos.
10. **O fecho segue a ordem assinatura, URL e logo.** A frase final ("Você no controle de tudo", "Seu
    parceiro ERP para vender mais"), depois a URL sozinha no centro por cerca de 2 s, depois o símbolo
    sozinho e o fade. A música sobe nesse trecho.

## Som

1. **A voz manda, e a música é alta.** Durante a fala, a cama fica só 8,5 dB abaixo da voz, bem mais perto do
   que os −20 dB que usamos nos reels com pessoa falando. A música é animada (125–137 BPM) e tem energia
   constante do primeiro segundo ao fim.
2. **A música abre quando a voz sai.** No Open Manager ela sobe 14 dB depois da última palavra: é sidechain
   forte. O fecho tem um riser, um golpe no logo e uma cauda de cerca de 1,5 s até o silêncio (Open Manager
   38,5 s).
3. **A imagem não corta na batida.** Os golpes visuais caem na batida menos do que o acaso (13% contra 27%
   esperados). Quem marca o tempo da imagem é a fala.
4. **O efeito acompanha o gesto, não o corte.**
   - **Riser:** sobe por cerca de 0,8 s e tem o pico no clímax visual. A explosão 3D do CENDAP tem um riser de
     2,5 a 3,3 s e o pico na mesma hora do pico de movimento (3,3 s).
   - **Whoosh curto:** vem logo depois da troca de cartão (CENDAP 7,95–8,1 s).
   - **Grave seco (thump):** no começo de uma inundação ou maré (Open Manager 11,0 s, quando o azul começa a
     subir).
   - **Sons de interface:** ding de notificação quando aparece "Sua consulta foi agendada" (um tom de ~2 kHz
     em 7,0–7,4 s), apito descendente na chamada de vídeo (32–33 s) e cliques do cursor.
   - **Nível:** os efeitos ficam baixos, por dentro da música. No espectro eles quase não se separam da cama.
     Por isso o conjunto soa "imersivo" e não estourado.
5. **O master é quente:** −10 LUFS, com faixa dinâmica de 2–3 LU. Fica bem comprimido e soa alto no celular.
   Nosso padrão é −14.

## Roteiro

Os dois reels seguem o mesmo esqueleto:

1. Pergunta-gancho de 3 s ("Precisa marcar uma consulta de forma rápida, clara e sem complicação?" / "Sua
   empresa ainda usa várias ferramentas…?").
2. "Conheça a X" em ~4 s.
3. Uma funcionalidade por frase, com uma cena por frase, cada uma com uma palavra-chave visual.
4. "Tudo isso integrado com…" ou "Você no controle de tudo".
5. Assinatura, URL e logo.

Ele não gasta tempo com a dor do cliente: o gancho É a dor, em forma de pergunta.

## O que bate e o que contradiz as nossas leis (decidir com ele)

Confirma:
- **Câmera nunca parada** (REGRAS-MOTION 3).
- **Forma que vira o próximo elemento** (regra 6, "o círculo que fecha é o ponto da onda"). Ele faz o mesmo
  com o círculo que vira o "." de "ponto".
- **Pico com pico na troca** (regra 5).
- **Texto por palavra no tempo da fala** (regra 12).
- **Só entra em tela o que a locução diz** (regra 14).

Contradiz:
- **Regra 32 (push-in contínuo no texto foi "esquisitinho") e regra 16 (texto não deriva).** Ele deriva o
  texto, mas a 0,7–1,4% de escala por segundo. O nosso que foi reprovado era provavelmente mais rápido. Hipótese a
  testar: ficar abaixo de 1,5%/s.
- **Regra 35 (texto solto nunca desfoca).** Para ele, o desfoque do texto é a transição de saída mais usada.
- **REGRAS-SOM (música a −20 dB da voz; mix a −14 LUFS).** Num filme de motion com locução, ele põe a cama a
  −8,5 dB e masteriza a −10 LUFS. A regra de −20 nasceu em reels de pessoa falando, que é outro formato.
- **Regra 25 (cortes e gestos no bumbo).** Com locução, ele corta na palavra e ignora a batida. A regra 2 já
  prevê isso ("ou na palavra, para locução").

## Como reproduzir aqui

| dele | nosso equivalente |
|---|---|
| Alight Motion (chaves + curvas) | página GSAP renderizada quadro a quadro (`editor-video`) ou After por script |
| borrão de movimento nativo | média de subquadros, obturador de 180° (já temos, REGRAS-MOTION 11) |
| desfoque de foco / bokeh | `filter: blur()` animado por camada (nítido → 0 no foco) ou Camera Lens Blur no After |
| zoom com borrão radial | shader de radial blur no canvas, ou CC Radial Fast Blur no After |
| celular, iPad e ícones 3D | foto oficial do aparelho (lei: produto real = foto oficial) + tela do cliente de IA encaixada por homografia; ícones 3D gerados |
| mão-cursor | o cursor dele é um asset de mão (vetor); usar o nosso, não o dele |
| GarageBand + acervo de SFX | `assets/sons` + catálogo do sonoplasta; riser, whoosh, thump, ding e clique da biblioteca |
| ElevenLabs sobre locução humana | voz do Magnific/ElevenLabs (ou gravação dele) |

Caminho (decidido em 01/10): nada de comprar arquivo. Piloto refeito no nosso pipeline, cena a cena, medido:
`<oficina>/desafios/oto-piloto/` (2,8 s do CENDAP, diferença média 1,9 de 255; ver o LEIA-ME de lá).

## O que o piloto mostrou

- **O "líquido" do traço é o efeito Echo.** Um ponto anda e deixa cópias atrás dele, todas com a mesma cor e o mesmo tamanho; só a opacidade cai da cabeça para a cauda. Isso corrige a hipótese de que o ar líquido vinha só da profundidade de campo.
- **Quase nada tem borrão de movimento.** Íris, texto e pétala são nítidos. O borrão por subquadros criou anéis em degrau e foi tirado.
- **Algumas camadas andam em degraus de 2 a 3 quadros**: o círculo escuro e o anel branco.
- **As letras entram em 3D** ("intuitiva" vem deitada em rotateX 81°) e assentam com estica e encolhe: escala vertical 1,27 → 1,0, e a escala das palavras passa do alvo (1,14) e volta a 1,0.
- **Uma forma vira a próxima, e a fala marca os tempos.** O fundo vermelho fecha em círculo, vira o ponto, e o ponto puxa "ponto"; depois "ao" e "Direto" saem de trás.

## Arquivos de análise

- `analise/*-folha-1s.png`: um quadro por segundo.
- `analise/c-t0*.png` e `analise/o-t0*.png`: tiras quadro a quadro das transições.
- `analise/*-fluxo.csv`: movimento por quadro (diferença, fluxo óptico, zoom, giro, luminância).
- `analise/*-palavras.json`: fala com o tempo de cada palavra.
- `analise/*-espectro.png`, `*-other.png` e `zoom-som.png`: o som desenhado, com as trocas de tela marcadas.
- `analise/hastes/` e `analise/hastes4/`: voz, bateria, baixo e resto separados pelo Demucs (ambiente em
  scratchpad/sep; para refazer: `python -m demucs -n htdemucs`).
