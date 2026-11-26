# Anti-slop — o catálogo de rejeições

"AI slop" é o visual que denuncia que ninguém decidiu nada: formas genéricas, gradientes
sem origem, decorativos que existem só para preencher. Repetir qualquer item daqui é
regressão.

---

## A regra de ouro

**Antes de criar QUALQUER visual do zero** — fundo, forma, gradiente, elemento
decorativo, ilustração — apresente a ideia + uma auditoria honesta de se vai ficar bom, e
**espere aprovação**. Forma inventada de cabeça é proibida.

Isso não vale para layout (grid, espaçamento, hierarquia): esses você resolve sozinho
seguindo `composicao.md`. Vale para o que é *decorativo e inventado*.

---

## Rejeitados nominalmente

Cada um já foi feito, mostrado e reprovado:

| item | por quê |
|---|---|
| dot-grid de pontinhos | decorativo genérico, não diz nada |
| gradiente-mancha que "começa do nada" | luz sem origem na cena |
| blobs radiais soltos | mesma doença, forma orgânica aleatória |
| glifos monoline inventados | ícone desenhado à mão em vez de pack |
| zeros cortados / formas que se cruzam em números outline | tipografia feia em display |
| flashlight (brilho radial seguindo o cursor) | removido de um site inteiro, não reintroduzir |
| herói com grade de linhas, pixels/quadradinhos flutuando e retângulos soltos (um deles cruzando o texto) | "esses quadradinhos de fundo e esses retângulos... cara de vibe code". A estética da marca (pixel) fica no rótulo do topo e em um ou dois detalhes; o fundo leva só luz vinda da borda *(08/10, plataforma de vagas)* |
| linha de microdetalhes embaixo do botão ("Gratuito · Publicação imediata · Contato direto") | "esses muitos detalhes... foda-se": o botão e o título bastam; prova vai em caixinhas no topo, uma vez *(08/10, plataforma de vagas)* |
| claridade radial (degradê azul ou verde) no alto do herói, mesmo ancorada na borda | "é o suco, a nata da nata do vibe code". Fica só a linha fina de luz sob a barra *(08/10, plataforma de vagas)* |
| luz em pontilhado de pixel (dither de Bayer) no alto do herói | "gostei da iniciativa, mas achei muito feio... esse efeitinho ali em cima é esquisito". Trocado por uma linha fina de luz na borda de cima que se desenha do centro para fora uma vez ao abrir, com a claridade nascendo dela *(08/10, plataforma de vagas)* |
| brilho de fundo e sombra dura no hover em tema claro | "não ficam tão bons no tema claro... cara de vibe code". No claro, hover = borda na cor da marca, sem brilho, sem salto, sem sombra; no escuro ele aceitou o brilho que já existia *(08/10, plataforma de vagas)* |
| gradiente vertical "lavado" (escuro→cor→escuro) | rejeitado 2×, sem ancoragem |
| foto em card quadrado emoldurado | prefere recorte apoiado em linha-base |
| fonte mono de verdade em número display | "números com esse negócio esquisito, muito feio" |
| serif de display em número grande | serif com personalidade compete com o dado — número quer grotesk limpa |
| skyline genérico de outra cidade | erro factual |
| listona em grid para coleção grande | tem que ser navegável (coverflow) |
| letra vazada (texto transparente/`mix-blend` mostrando o fundo animado por dentro do bloco de destaque) | "ficou meio difícil de ler": texto do bloco é cor sólida *(07/10, clube de IA)* |
| grifo/marca-texto atrás da palavra de destaque (faixa colorida que corre sob o título) | "tem muita cara de vibe code"; destaque é a própria letra na cor *(15/09)* Exceção: print real lido dentro de filme (tweet, anúncio), onde o marca-texto acompanha a narração e ele pediu (06/10, PRINT LIDO em `movimento.md`) |
| display condensado caixa-alta (Bebas) no meio de título em grotesk pesada | a grotesk 800 pesa mais e o destaque some; caixa alta ao lado de caixa baixa desalinha. Condensada só em display que vive sozinho *(15/09)* |
| pedaço dos motions da própria marca colado dentro de filme de história (chat, cards, bolinha do N) | "ficou esquisitasso, a ideia não é essa": a virada para a empresa usa B-roll real de empresário, e a marca aparece só no fecho *(06/10)* |
| metáfora com quantidade na copy desenhada com poucos itens ("100 buracos" com 6 buracos) e buraco que não parece buraco (mancha escura numa faixa, retângulo num bloco) | "a conta está errada; não precisa ser 100, mas tem que ter mais". A forma tem que parecer a quantidade (≈30 covas espalhadas, só algumas com nome) e o objeto tem que ser lido sem legenda: buraco = abertura num TAMPO em perspectiva, com a parede do fundo clara e o fundo escuro, e o corte na face mostra a profundidade *(05/10)* |
| rotulozinho em caixa alta espaçada em cima de todo título (eyebrow), etiqueta de capítulo no canto e "Proposta comercial" escrito na lâmina | "títulozinhos em cima... sacanagem"; "as pessoas sabem que é uma proposta comercial". O título se basta *(05/10, exemplo-proposta)* |
| cor de destaque espalhada por tudo (eyebrow, etiqueta, fio, estação, título inteiro) | "é só o sal". Mas a v2 com ZERO cor foi "sem sal demais, sem cor nos textos". Medida que passou: o trecho forte de cada título na cor + a frase-chave do apoio em semibold na cor + número de prova; o resto neutro *(05/10)* |
| bússola lateral do deck: traço que cresce quando a lâmina muda e nome do capítulo aparecendo no hover | "cresce do nada, cresce do nada... tem uns escritos ali, eu não quero isso". Deck conduzido sem navegação lateral; basta a barra de progresso fina no pé *(05/10)* |
| capa só com a frase num tamanho único | "só um texto largado". Presença vem da hierarquia do próprio texto: a promessa (número) vira o objeto gigante da capa, o resto em tamanho de título *(05/10)* |
| seta feita de traço + ponta desenhada à mão, ou ponta em cima de um fio | "a seta é um risco do nada, tem metade para baixo", "toda torta". Seta é ícone do pacote (lucide `ArrowRight`), sozinha no vão e centrada na altura do que liga *(05/10)* |
| linguagem do feed (faixas de papel, estátuas, colunas, Anton em caixa alta, papel texturizado) numa apresentação comercial | "isso não é um carrossel, é uma apresentação comercial: simples, bonito". Deck para cliente usa a fonte de texto da marca, fundo liso e foto real *(05/10)* |
| metáfora espacial forçada em lista curta (4 requisitos viraram colunata segurando uma viga) | "entendi sua ideia, mas ficou forçado, coisa horrível". Lei 3 vale para lista que tem forma própria (tempo, proporção, sequência); 3–4 itens curtos pedem só ícone + título + frase *(05/10)* |
| foto de gente com a cabeça cortada no topo do quadro | corte único para várias fotos decapita quem tem a cabeça mais alta: enquadrar cada foto pela própria cabeça (mesma folga em cima) *(05/10)* |
| trocar o objeto pedido por um "parecido" que já existe (headset no lugar de celular no ouvido) | pedido literal de imagem não se aproxima: gera-se o pedido ou pergunta-se *(15/09)* |
| "tech" como placa, chip, cabo e metal abrindo a estátua | "parecem mais robôs do que tecnologia futurista", e perdem o realismo de foto. Futuro é luz fina dentro do material, não máquina exposta *(15/09)* |
| fade/dissolve no pé ou na borda de imagem e estátua (máscara em gradiente) | "feio pra porra, a ideia é burra", pedido "um bilhão de vezes": a imagem aparece INTEIRA, apoiada na base da seção; se não cabe, sobe a dobra. Derruba a "máscara de fade" da lei 7 *(15/09)* |
| banner de plataforma com estátua ("robôs") e o título escrito pela plataforma em branco no pé | "que porra essa… tira essa porra… tem um texto bosta. Põe um texto bonito, como se fosse uma arte mesmo". Banner é arte TIPOGRÁFICA com o texto dentro dela: rótulo em mono, título display grande com UMA palavra no acento, botão, e do lado um elemento só em pixel/retícula de fonte real (ícone do pixelarticons, logo do Simple Icons). Refs: Vercel Ship, Next.js Conf, NLW, Supabase LW, Bun *(29/10, DevCourse)* |
| capa ou arte de card em fundo preto dentro de uma interface escura | "não gostei do preto, queria que as capas fossem cinzas". Fundo da arte um degrau ACIMA do cartão (#2B2E31 sobre #292C2E–#1F2224), luz da cena no acento; véu de leitura por cima também cinza, nunca `from-black` *(29/10, DevCourse)* |
| pedestal/base de busto que o gerador inventa embaixo da figura | "busto esquisito embaixo": pedir a figura cortada nas bordas da composição, sem plinto *(15/09)* |
| serif itálico de apoio no título ("dentro e fora da igreja" em Instrument Serif) | "essa fontezinha com letra meio cursiva... fica com cara de vibe code". Destaque em título se faz com peso/tamanho da MESMA família *(25/09, marca de moda)* |
| LP de evento/curso com cara de golpe: faixa "ÚLTIMO LOTE • INGRESSOS LIMITADOS", letreiro correndo com o nome do evento ou do lote, botão pulando, hover que vira outra cor (verde num site laranja), "EM BREVE…" gigante no lugar de palestrante, ícone 3D holográfico/neon de IA | "parece que é uma página de golpe, mano… isso tudo não existe"; "imagens muito de IA, muito feias". Urgência só em dado real (data, vagas) dentro do cartão do CTA; hover desce um degrau da MESMA cor; vaga a anunciar é cartão pequeno; ícone de IA vira foto real do evento *(22/10, LPs do cliente de consultoria)* |
| grotesk expandida no eixo máximo (Archivo wdth 125) como display | "muito esticada, esquisita". Para moda ele pediu Bebas Neue ou Montserrat *(25/09)* |
| layout "quadradão": card com borda + sombra em tudo (categorias em grade de caixas, card de lançamento, caixa de compra) | "não gosto desse estilo quadradão". Moda editorial separa por plano de cor, espaço e linha fina; caixa só onde há ação *(25/09)* |
| paleta de marca de loja virtual (petróleo + cobre) num site que devia ser campanha | para moda cinematográfica ele quer preto, branco e cinza chumbo *(25/09)* |
| redesenho que troca o site dele por um passeio guiado: capítulos travados no giro, 3 projetos escolhidos por mim e o resto num visor, fonte da curadoria (Bricolage) no lugar da dele, microcopy inventada ("esse aqui eu montei na unha") | "você conseguiu estragar meu portfólio". Site existente se melhora a partir do conteúdo, da fonte e do texto que já são dele; o efeito novo entra como camada OPCIONAL ("entrar na pasta"), e todo o acervo continua acessível *(12/10, portfólio)* |
| cards de uma coleção em tamanhos diferentes (proporção do arquivo) numa roda 3D, um atravessando o outro | "tem que manter tudo no mesmo formato": coleção navegável usa um card só (capa recortada no card, peça inteira dentro do projeto) *(12/10, portfólio)* |
| metáfora do feed reaproveitada na landing sem a legenda do post (carro sobre bicicleta ao lado de "pede, espera, corrige") | "tira a van de bicicleta, que ideia de louco, isso não faz sentido". A metáfora do post vive da headline dele; fora dela vira imagem solta. Na LP, imagem de metáfora só entra se a relação com o texto da dobra for lida sem explicação *(21/10, LP do MBA de IA)* |
| logo desmontado para animar (blocos separados, a variante do avatar com o ponto solto, ponto quicando como bola) | "se você olhar o logo mesmo, ele não é desse jeito: as duas formas são juntas e a bola encosta". O logo anima INTEIRO, com a geometria do arquivo oficial completo: revelação por recorte, contorno que se desenha, a gota que acende. Nunca trocar a variante nem abrir peças *(21/10, LP do MBA de IA)* |
| linha/grafismo com razão só formal ("é o desenho dos caminhos da marca") | "essas linhas não têm sentido nenhum, qual é o sentido que você buscou?". Grafismo que corre pela página precisa contar a frase da copy (na works: os fios saem da gota = a capacidade multiplicada). Se não dá para dizer em uma frase o que ele conta, sai *(21/10, LP do MBA de IA)* |
| sombra de objeto recortado tirada da foto por luminância | "a sombra tá esquisitassa, faz você mesmo uma sombra realista": a extraída sai manchada e com o fundo do post junto. Sombra de objeto pousado se FAZ: contato curto e firme (≈3/5 px, desfoque 3, 40%) + difusa longa (≈12/20 px, desfoque 16, 25%), na direção da luz da foto (`works-mba-lp/_tratamento/peixes.py`) *(21/10)*. 2ª volta no mesmo dia: "sombra cortada embaixo, pode estar mais projetada" → tela com FOLGA antes de deslocar (np.pad) e uma 3ª camada longa (≈36/64 px, desfoque 22, 17%). 3ª volta, a que passou: "carinha de photoshop, luz vindo de lado" = sombra PROJETADA, não difusa: a silhueta deslocada para o lado da luz (56/22 px em 1000, desfoque 9, 30%) + contato curto (2/3 px, desfoque 2, 28%); gerar 3 variações lado a lado e escolher pela direção do brilho que o objeto já tem. Traço desenhado na página ganha o mesmo `drop-shadow` |
| emenda entre um traço desenhado e o mesmo traço na foto (linha CSS encostada na linha do anzol da imagem) | "a dobra da linha do peixe ainda dá pra ver", mesmo com cor e largura medidas. Apaga-se o trecho da foto e a página desenha o traço INTEIRO até um ponto natural de junção (o olho do anzol) *(21/10)* |
| peça de divulgação com texto trocado pelo meu, bloco copiado da referência que ele não pediu (linha de números de app de corrida) e letra pequena com área sobrando | "ficou uma merda de arte… não precisa colocar tempo, perguntas nem respostas. Só maior, que não tá bem aproveitado o espaço". Texto = as palavras dele, enxugadas; da referência entra só o que ele apontou; título encaixado na largura útil (linhas da mesma largura) *(04/11, story do projeto de TCC)* |

---

## Os 12 sinais de "site feito por IA"

Nenhum é proibido isolado. O problema é a **combinação**: 5+ juntos e a página vira
template.

1. Gradiente roxo/azul no hero
2. Hero centralizado: headline + subhead + 2 botões (primary + ghost)
3. Três cards de features com ícone + título + parágrafo
4. Logos cinzas de clientes em linha ("Trusted by")
5. "1.000+ times usando"
6. CTA "Comece agora" / "Get started free"
7. Depoimento com foto redonda + nome + cargo
8. Pricing em 3 colunas com "Mais popular" no meio
9. FAQ accordion no final
10. Rodapé de 4 colunas: Produto / Empresa / Recursos / Legal
11. Uma única sans neutra (Inter e parentes) em tudo
12. Tudo `rounded-2xl` + `shadow-lg`

### O que a discussão de 2026 acrescentou (pesquisa de 09/09/2026, a pedido dele)

O consenso de quem escreve sobre "AI slop web design" hoje repete os 12 acima e acrescenta
quatro tells que são mais difíceis de ver porque não estão no layout:

13. **A tipografia é o tell mais rápido, e a saída mais rápida.** Inter (e parentes
    neutras) em tudo entrega a página na primeira linha; trocar a família por uma com
    personalidade é a mudança que sozinha muda a leitura da página inteira. Antes de
    mexer em qualquer outra coisa, pergunte que tipo esta marca tem.
14. **A caixa cinza em volta de todo card.** Citada como o tell nº 1 isolado. Quando todo
    bloco de conteúdo está dentro de um retângulo com fundo, borda e sombra iguais, a
    página vira formulário. Alterne: alguns blocos sem caixa, separados só por espaço ou
    por uma linha.
15. **A barra colorida de 3-4px na lateral esquerda do card.** Apontada como "o tell mais
    confiável" de todos. Não usar, nem como acento de hover.
16. **Movimento sem intenção.** Ou nada anima, ou tudo anima com o mesmo fade de 0,3s, e
    hover que não faz nada. Motion genérico denuncia tanto quanto layout genérico: cada
    entrada precisa de uma razão (o que chega primeiro, o que tem peso, o que espera).

Também citados: modo escuro permanente como reflexo (não como decisão), neon ciano/violeta
sobre escuro com borda brilhante no card, e ritmo de espaçamento idêntico em toda a página
(mesmo padding, mesmo raio, mesma altura de card do topo ao rodapé).

*Fontes: 925studios "AI Slop Web Design (2026)", vibecodekit "AI Slop Design", Venngage
"What Is AI Slop in Design", MindStudio "Claude Design: avoid AI slop".*

## Semelhança não é pecado — cópia sem transformação é

Ele corrigiu isso explicitamente: *"às vezes é necessário saber roubar como um artista. Não
só roubar a ideia, mas transformar em algo seu, adicionar as suas características. Fazer igual
mas fazer algo melhor dentro disso."* (30/08, citando Austin Kleon).

A régua, então, é diferente conforme o material:

| o que | régua |
|---|---|
| **repertório visual** (referência, mecanismo, estrutura de campanha alheia) | semelhança é permitida e esperada — o que se julga é **se foi transformado e se ficou melhor**. Extrair a mesma coisa do mesmo objeto, com a mesma paleta e o mesmo papel da foto, é cópia; extrair **outra coisa** do mesmo objeto é ofício |
| **frase, slogan, tese verbal** | continua valendo o corte seco: repetir a frase de um concorrente é vexame, e frase não se "transforma" — ou é sua ou é dele |

Purismo de originalidade custa caro e entrega pouco. O que derruba um trabalho não é parecer
com algo bom: é parecer e ser pior. *(origem: reprovação de uma rota de identidade que repetia
item por item uma campanha da Nike — o problema não era a referência, era não ter nada dentro)*

### O tell de escrita: o travessão

**Nunca use travessão (`—`) em texto de tela.** Virou assinatura de texto gerado por IA:
quem lê reconhece na hora. Onde ele apareceria, use vírgula (a frase continua), ponto (a
ideia fechou) ou dois-pontos (o que vem depois explica). Vale inclusive quando o travessão
veio no material do cliente: aponte e troque. *(30/08, regra geral; já valia na escola de finanças)*

**"Copy literal" não exime o travessão.** Deixei nove travessões no site do cliente de consultoria porque a
copy era "literal do site no ar", e ele lembrou na primeira olhada. Literal é o que se diz,
não a pontuação: trocar `—` por vírgula/ponto/dois-pontos não muda palavra nenhuma, e a
regra vale ANTES de qualquer fidelidade ao material. *(03/09, segunda vez na mesma marca)*

**O teste do "isso parece template?"** Olhe a tela: *se eu trocar o logo e as cores, isto
vira o site de qualquer outra empresa?* Se sim, não há decisão de design ali. Ache UMA
coisa que só faz sentido para este produto (uma metáfora, um dado, um objeto real, uma
forma que vem do conteúdo) e deixe ela carregar a composição.

---

## Onde o gosto se separa do default

Não são regras rígidas, é a direção que tira a peça do template:

- **Cor:** máximo 3 principais + neutros. Uma delas puxada de algo não-digital (tinta,
  terra, comida, têxtil, cinema, arquitetura). Dark mode é **redesenhado**, não invertido.
- **Tipografia:** peso com variação real (300→900), tracking negativo em display grande
  (`-0.02em` a `-0.04em`), line-height apertado em display (0.9–1.05) e generoso no corpo
  (1.6+).
- **Layout:** nem tudo centralizado. Assimetria intencional, uma quebra de grid, raio de
  borda não-uniforme, whitespace generoso E desigual.
- **Copy:** headline com voz, não fórmula. Microcopy de botão que diz o que acontece.
  Número real ou nenhum.
- **Textura:** grão/noise sutil (opacity 0.03–0.08) vence fundo chapado. Ícones formam
  sistema (um pack só). Emoji nunca como ícone funcional.
- **Detalhe:** `::selection` na cor da marca, favicon de verdade, 404/loading/empty state
  pensados. É onde se vê que alguém decidiu.

---

## Relight e recorte de retrato

**Peça chroma key, não o fundo da paleta.** Para integrar foto de estúdio a um palco
escuro, gere o relight (rim light quente + fill frio, rosto e pose intocados) sobre
**fundo chroma verde puro** e extraia por dominância de canal + despill. Pedir "fundo
navy #01011C" parece atalho e não é: removedor de fundo não separa roupa escura de fundo
escuro, e sobra um bloco mais claro atrás do sujeito — exatamente o defeito que se queria
corrigir. *(16/08, duas gerações até acertar)*

Duas coisas decidem se o recorte vai aparecer, e nenhuma é o modelo de IA:

1. **Alfa em RAMPA, nunca binário.** Máscara binária + blur deixa degrau na silhueta. O
   alfa sai de uma rampa linear sobre o quanto o verde domina o pixel
   (`score = g - max(r,b)`; fundo puro acima de ~60, sujeito puro abaixo de ~18, meio-tom
   entre os dois). **Mas a rampa sozinha não basta:** o modelo pinta um halo do fill light
   que não é verde e passa como corpo. A receita que funciona é **silhueta ∩ chroma** — um
   removedor de fundo sobre a MESMA imagem chroma acerta o contorno (inclusive roupa
   preta, que ele erra em fundo escuro) e decide ONDE pode haver sujeito; a rampa decide
   COMO a borda desvanece. Nunca chavear o halo por regra de cor sobre o corpo (`b - r > 34`
   comeu pedaços da camiseta nos ombros).
2. **Escolha a foto pela ROUPA, não pela pose.** Sobre palco escuro, sujeito de roupa
   escura funde com o fundo e quem desenha a silhueta é o rim light — recorte invisível. A
   mesma pessoa de blazer claro tem contorno de alto contraste, e aí qualquer imperfeição
   de 1px aparece. *(17/08 — "tá dando pra ver um pouco o recorte dele")*

**Remoção automática de fundo come objeto escuro em fundo escuro.** Quando acontecer,
recomponha manualmente com máscara em 1 canal (`b-w`) + join; composite e resize em
pipelines separadas.

---

## Armadilhas de asset

**Imagem gerada nasce com FUNDO PRETO CHAPADO — recorte por alfa, não por máscara.**
Estátua, produto ou qualquer render de IA sobre preto vira um RETÂNGULO visível quando
entra numa página escura: o preto do arquivo (#000) é mais escuro que o preto da página
(#0b0b0c) e a borda aparece. Máscara de CSS não resolve, piora: corta em linha reta. O
recorte certo é alfa por luminância, `alfa = smoothstep(lum / ~22)` — o preto puro fica
transparente e os meios-tons compõem exatamente na cor do fundo, sem halo. Vale para
qualquer fundo chapado; o limiar sai do percentil 25 da luminância. *(09/09 — "dá pra
ver onde ele acaba, tem uma margem preta esquisita")*

**Recorte de fundo CLARO chapado: a chave por cor fura o sujeito por dentro.** Pele clara e
brilho de unha têm quase o tom do cinza do fundo, e a rampa de alfa abre buracos na mão sobre
o escuro. Erodir o alfa inteiro (MinFilter) piora: picota a pele em pontilhado. O que funciona:
a rampa decide só a BORDA de fora; dentro da silhueta cheia (sólido + buracos pequenos
preenchidos + fechamento de 9px, protegendo a contra-forma grande) o alfa é 1; na borda, pixel
claro e sem saturação é fundo preso no pelo e perde alfa. *(15/09, mão com o N: 3 tentativas;
`exemplo-sdr-ia/_tratamento/recortar.py`)*

**Compressão de gradiente escuro.** Nunca comprimir agressivo: abaixo de ~q90 ele bandeia
e mancha em tons profundos. Fundo de gradiente = q95 (ainda barato: ~60KB em 1920w).

**Logo de terceiro monocromatizada.** `brightness-0 invert` só funciona em logo com fundo
**transparente**. Logo institucional distribuída em bloco colorido vira um retângulo
branco chapado na fileira de parceiros, e ninguém percebe até olhar o render. Confira o
modo do arquivo (`RGBA` com alpha real) antes; se não existir versão transparente, a logo
entra sem filtro ou não entra. *(10/08)*

**Ícone de marca via `simple-icons`: versão FIXADA.** O pacote perde marcas por takedown
jurídico (Microsoft/Xbox/LinkedIn na v13; Amazon e Disney+ sumiram até a v16) — um
`npm update` cego quebra o build ou some com logos em silêncio. Fixe a versão exata e
confira cada slug importado contra o `index.d.ts` novo antes de qualquer upgrade. *(19/08)*

**Fonte de título que ninguém carregou.** `fontFamily.display` apontando para fonte que
não está no projeto derruba a página inteira no fallback: `['Bebas Neue', 'Oswald',
'Impact']` sem `@fontsource` = **tudo em Impact**. Uma regra `.font-display` no
`@layer base` não corrige — a utility do Tailwind ganha. Toda família citada no config
tem que estar importada; confira renderizado (`getComputedStyle(h1).fontFamily`).
*(08/08 — "essa fonte dos títulos não dá pra ler")*

---

## Slop de produto (o que quebra a confiança, não só o visual)

**Tela ligada por flag, mas sem porta de entrada.** Ligar a feature não faz ninguém
chegar nela: uma tela de calendário existia, funcionava e era inalcançável porque o único
botão que a chamava vivia numa variação lateral do fluxo. Ao ligar uma tela, **grepe quem
chama a função de entrada** e liste TODOS os caminhos que deveriam levar até lá. E o
inverso: recurso novo entra em **todas as variações** da mesma tela, não só na que você
abriu para editar. *(13/08)*

**CTA de conversa que não diz para que serve a conversa.** "Quero falar com um
especialista" é convite vazio — o lead lê "vão me vender algo". O botão diz **o que
acontece na conversa** e **quem manda na agenda**: "Uma conversa para entender seu momento
e o que faz sentido pro seu próximo passo. Você escolhe o dia e o horário." Nomeie o
resultado para o usuário, não a ação para a empresa. *(13/08)*

**Tela de confirmação que afirma mais do que o sistema garante.** "Reunião confirmada!"
com data, hora e nome num ticket bonito, enquanto o evento nunca foi criado e o convite
nunca saiu — a tela mentiu com convicção, e ficou bonita mentindo. Elemento de
confirmação só afirma o que a resposta do servidor devolveu NAQUELE momento; link, sala,
código entram condicionados ao dado (`{meetUrl && ...}`), nunca como texto fixo prometendo
que "vai chegar". Quando o passo seguinte depende de um sistema que pode falhar calado, a
tela precisa de um segundo caminho (o link ali, o número, o e-mail). Prometer entrega
futura é o único caso em que capricho visual piora o produto. *(14/08)*

**"Tá muito cara de Claude Code."** A bronca de 09/09, sobre uma landing de agente de IA.
Os três culpados, na ordem em que ele apontou: (1) o **mock de conversa de WhatsApp** —
bolhas cinza num cartão claro, o print que toda landing de IA usa, e o nosso ocupava a
metade nobre do herói; (2) **fundo chapado** — cor sólida em 11 mil pixels de altura lê
como template, e uma telha de textura de 4 kB já desfaz isso; (3) **a promessa repetida em
oito seções** — abas por segmento, diferenciais em lista, comparativo e trilha dizendo a
mesma coisa. A página encolheu de 13 para 10 seções e melhorou. Quando ele disser que está
com cara de IA, procure primeiro estes três, não a tipografia. *(09/09)*

**Textura NUNCA sai de algoritmo meu.** Em 09/09 assei uma telha de "mármore" em ruído
procedural e repeti a 640px: a emenda apareceu, o veio virou padrão de labirinto e ele
chamou de nojento, com razão. Textura é FOTO — Higgsfield/Magnific quando é sob medida
(2 créditos, pedir antes), fffuel/haikei quando é forma. E ela entra em `cover`, sem
repetição: telha pequena de material natural sempre denuncia a emenda. O mesmo vale para
ornamento: a greca que desenhei em SVG de 56x14 e repeti no eixo X saiu serrilhada e com
cara de clip-art. Ornamento de época se usa em arquivo real ou não se usa. *(09/09)*

**Sublinhado colorido atrás da palavra do título lê como marca-texto de Word.** Foi a
saída que inventei para o dourado que não contrastava, e ele reprovou junto com o resto.
Destaque em faixa clara se faz por VALOR (título no azul médio, palavra-peso na tinta
cheia), não por cor de acento nem por caneta marca-texto. *(09/09)*

**Oito logos de cliente, cada uma dentro do seu cartãozinho branco arredondado.** É a
assinatura de template. Logo de cliente pousa direto no fundo, em uma cor só, e quem
separa é o espaço. *(09/09)*


## Selo de seção e nota manuscrita: enfeite, não conteúdo

*"Você vai remover todas essas coisinhas… está muito horrível. Pode remover todas essas,
porra."* Ele varreu de uma vez os dois enfeites que a página tinha colecionado:

- **rótulo de seção** em caixa alta minúscula com tracking largo antes de cada título
  ("PARA EMPRESAS QUE QUEREM MAIS", "NOSSA ABORDAGEM", "IA NÃO É FUTURO");
- **nota de mão** em fonte manuscrita com setinha apontando a figura ("A próxima década é de
  quem sabe usar IA", "Grandes resultados nascem de grandes parcerias").

Nenhum dos dois diz nada que o título já não diga: são textura fingindo informação. Frase que
o cliente escreveu de verdade (dado, prova, oferta) fica; frase que a página inventou para
parecer cheia, sai. **Ao remover, tirar junto o que ficou órfão** — a margem superior do
título que existia para descolar do selo, a `@font-face` da manuscrita (51 kB que ninguém
escreve mais) e o componente sem import. *(16/09)*

**Em infográfico e cartaz vale dobrado** (30/10/2026, cartaz ODS 16): *"você coloca 'trabalho de tal, tal, tal'
pequenininho embaixo… ninguém vai colocar aquilo ali… A ideia do infográfico é ser utilizado para um certo motivo."*
Saem crédito do projeto, "Estação 1", "Partida", "Sentido…". A leitura tem quatro níveis: título enorme → número de cada
bloco em display → uma frase → a ação (onde pedir ajuda) como bloco mais forte do pé. Fonte dos dados fica, numa linha legível.

## Fundo fixo com a página passando por cima (reprovado 22/09/2026)
*"Não gosto do fundo parado que o site vai passando em cima, a ideia é ser algo contínuo."*
Canvas ou imagem em `position:fixed` atrás do site inteiro está proibido. O fundo é PARTE da
página: uma camada absoluta do tamanho do documento, com luzes assadas perto de cada seção
atravessando as fronteiras, que rola junto e tem paralaxe própria (anda mais devagar que o
texto). E nenhuma seção pinta retângulo de cor, nem por classe utilitária: na escola de programação o
`.escuro{background}` herdado por um palco 3D voltou a desenhar a dobra depois de todas as
seções terem perdido o fundo. Padrão: `escola-lp/parts/js/00-fundo.js`.

## Storyboard de motion em quadro estático genérico (reprovado 02/10/2026)
Quadro de storyboard com mancha de luz radial atrás de tudo, pílula salmão, cartão cinza arredondado igual em toda cena e
tudo centrado no mesmo layout foi chamado de "cara de Claude nojenta", e ele avisou que "não vai transmitir movimento".
Para filme de motion, o storyboard é um **animatic**: a página do filme rodando no visual final, rascunho renderizado
(1 amostra, segundos) e a folha de quadros. Quadro desenhado só serve para composição de peça estática.
**Repetido em 24/11 (reel dos 10 cursos, ID caramelo do apresentador):** quadros montados com o layout do KV (foto do apresentador de
capa, etiqueta, contador, mancha de canto e assinatura em toda tela) = "tá com cara de IA pra caralho… é um carrossel,
velho"; metáfora desenhada por mim (fila de quadradinhos com "1º" gigante) = "muito Claude". KV de peça estática entra no
vídeo só como paleta, letra e textura, e o protagonista é o material real (a página do curso) em movimento.

## Vídeo de história: três reprovações de 05/10/2026
- Personagem gerado à parte e colado na cena (cor, luz e grão nunca casam por curva de percentil).
- Palavra-chave em tinta preta chapada na tela: o papel em Multiplicar não aparece nela e ela não mora no mundo.
- Mergulho/zoom para dentro de um objeto como troca de cena ("horrível"): andar de lado com algo passando perto da lente.

## Colagem impressa que não é impressa (story do Bezos v1, reprovado 07/10/2026)
"Tá muito ruim… não tem nada a ver com o que eu te mandei." Reprovado: prato fotográfico gerado visto de cima com
recorte frontal colado nele (perspectiva briga) · a "retícula" que a IA pinta na imagem (xadrez falso) · tela de celular
digital limpa no mundo de papel · careta de raiva gerada num rosto real ("repulsivo"). **Lei:** em colagem estilo
sanji/Vox, composição frontal por frase e TODO elemento pelo mesmo processo de impressão (apagar a retícula da IA,
reimprimir com AM ~5,6 px de tela medido contra a ref, CMYK fora de registro; UI montada antes de imprimir). Emoção forte
= rosto neutro + caneta vermelha. Processo: `videos-historias-ia/04-bezos-telefone/prep/imprimir.py`.

## Família de páginas com o mesmo esqueleto (cliente de consultoria, 23/10/2026)
Quatro LPs de submarcas no mesmo Section System (canvas cinza, painel com chanfro, cartão cinza, mesma grade) só com a
cor trocada: "as páginas estão bem parecidas… podem ter mais diferenças entre elas". Junto: "muito texto… pode ser mais
blobs" e "eu não leria isso". **Lei:** DS compartilhado dá cor, fonte e grão; a COMPOSIÇÃO é de cada página (ponta a
ponta, faixa clara entre escuras, painel). Bloco = uma frase grande + até 2 linhas; parágrafo longo vira a frase mais forte.

## Redesenho que apaga o detalhe vivo do original (cliente de consultoria, 23/10/2026)
"Perdeu os detalhes dourados", "você perdeu alguns detalhes… o logozinho fica rodando… lá tem mais detalhe, ele é
animado", "no outro tem mais interatividade". Ao refazer uma página que ele chamou de bonita ou cujo detalhe ele citou,
inventariar ANTES o que é vivo no original (cor de destaque, moldura, giro de logo no is-active, ciclo de diagrama,
mockup com hover) e manter, só limpando o que ele reprovou (glow, tamanho, quebra). DS monocromático não vence o
dourado que ele elogiou.

## Forma-assinatura só na primeira peça (cliente de consultoria, 23/10/2026)
O chanfro da marca só no primeiro box (como o DS mandava) e o resto em "blob normal", sem ele na navbar nem nos botões:
"as formas não fazem tanto sentido… isso perde um pouco da identidade visual". **Lei:** a forma-assinatura da marca
(chanfro, corte, canto) é padrão de FAMÍLIA: toda seção, cartão grande, barra do topo e botão a carregam (tamanho
proporcional: seção 32, cartão ~18–24, botão ~10); só peça minúscula (chip, avatar, pílula) fica sem. Mesmo que o
manual diga "só na primeira".

## Botão em gradiente dourado (evento de empresários, 23/10/2026)
O gradiente de 3 paradas do botão original (#FFCE91 → #FFBB6E → #D78538) foi "muito feio, me incomoda": botão é cor
CHAPADA (o tom claro da escala), e o hover desce um degrau chapado. O dourado em gradiente fica para texto/numeral.

## Capa dissolvendo no cartão e acento que vira contorno (DevCourse, 29/10/2026)

- **Capa que vira cinza em degradê dentro do cartão** é o mesmo fade reprovado da tabela (2ª vez): "muito feio…
  pode ser literalmente uma divisória". A capa termina num fio (`border-r`/`border-b`), o cartão é cinza chapado,
  sem mancha de glow no canto e sem faixa verde no topo. *(bloco "continue de onde parou")*
- **Barrinha de acento por `inset` shadow num item arredondado** segue o raio do canto e lê como borda em volta
  ("aparece uma border em volta do bloquinho"). Item ativo de menu = só o véu da cor.


## Armadilha: classe própria vence o utilitário do Tailwind v4 (05/11/2026)
CSS escrito fora de `@layer` ganha de QUALQUER utilitário (eles moram em `@layer utilities`). `.chat-notas { display:
grid }` + `className="chat-notas lg:hidden"` = a faixa aparecia no computador. O "some/aparece por tamanho" de uma classe
própria vai no próprio CSS dela (media query), ou a classe entra em `@layer components`.

## "Dossiê" desenhado tem cara de Claude (storyboard do Park Jin Hyok, 16/11/2026)
Etiqueta preta em caixa alta espaçada, carimbo com moldura, letra de mão com setinha, cartão inventado (ordem de
pagamento, currículo de linhas) e peça flutuando com fita em fundo vazio: "essas fontes diferentes, esse barrado com
quadrado em volta… cara de Claude". **Lei:** peça de história usa o material REAL enchendo o quadro (documento, foto em
retícula), o marca-texto na linha verdadeira, UMA família de letra impressa no mesmo papel, e a MESMA fibra do papel por
cima de tudo. Dado que não tem documento vira infográfico só de retângulo, círculo, linha e texto. Método dele: a
primeira ideia é a que o Claude faria; descartar e pensar a segunda.

## Ícone dentro de caixinha com contorno (23/11/2026, LP de evento fechado)
Ícone de linha dentro de um quadrado com borda fina e fundo translúcido ("chip de ícone") foi reprovado com print:
"esquece esses outline assim". Ícone vai solto, na cor de destaque, alinhado ao texto que acompanha.

## "Pegada de <tema>" virou enfeite temático parado (LP de evento com tema de corrida, 25/11/2026)
Pórtico de luzes de largada no lugar do objeto do herói + zebra na trilha + quadriculado nas faixas: "bem podrinho… só esses
faróis… sacanagem, essas linhas… muito esquisito". Pedido de clima de um tema = o OBJETO-SÍMBOLO real em 3D com o movimento que
conta a ideia (aqui: carro chegando em velocidade, drift, a rolagem faz ele sair), numa abertura. Ícone do tema espalhado pela
página como decoração estática é slop, mesmo sendo "real".
