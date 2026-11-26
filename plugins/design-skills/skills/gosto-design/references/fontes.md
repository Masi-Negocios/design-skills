# Fontes — de onde vêm ícone, textura, componente e referência

Nada de forma inventada de cabeça (`anti-slop.md`). Tudo o que entra numa peça vem de uma
destas origens.

---

## Assets brutos (grátis, uso comercial livre)

Fundo, textura e forma SVG. **Extraia o SVG e troque as cores pela paleta da campanha** —
nunca a cor de fábrica:

- **fffuel.co** — o mais usado: mesh, blobs, grão, padrões, ondas, halftone
- **haikei.app** — blobs, ondas, formas em camada
- **bgjar.com** — fundos SVG prontos
- **pattern.monster** — padrões geométricos repetíveis
- **svgrepo.com** — acervo grande, boa parte CC0
- **commons.wikimedia.org** — domínio público (mapas, bandeiras, símbolos)

**Ícones:** `lucide-react` é o padrão instalado nos projetos. Um pack só por peça — ícone
de dois packs misturados denuncia. Nunca desenhar ícone à mão, nunca pedir para IA
"desenhar um ícone".

**Logo de terceiro sem cor de marca (creme no escuro, escuro no claro): recolorir o SVG, não usar filtro de CSS.** O
filtro não chega ao Figma nem ao After. Regras que quebraram na primeira passada (24/11): tirar o `fill` que já existe na
raiz antes de pôr o novo (atributo duplicado = SVG que não abre); o quase branco (#FFFFFE da Salesforce) vira a cor do
FUNDO para manter a letra vazada, a não ser que o logo inteiro seja branco. Script: `apresentador-reels-id-laranja/01-cursos-ia/acervo/logos_mono.py`.

**Logo de marca de terceiro:** `simple-icons` com **versão fixada** (o pacote perde marcas
por takedown), ou o SVG oficial do site da própria instituição. Nunca IA desenhando logo
de terceiro. Logo usada como `mask` com `url(...)` montada no JS vai **entre aspas**
(`url("${src}")`): o Vite embute SVG < 4 kB como data URI e, sem aspas, a máscara quebra e a
marca vira retângulo chapado (7 de 17 logos, sem erro no console). *(05/10, exemplo-proposta)*

**SVG do lucide-static colado inline: limpar `width`/`height` SÓ da tag `<svg>`.** Uma regex que tira
esses atributos do arquivo inteiro apaga o tamanho dos `<rect>` internos, e o ícone sai mutilado e sem erro no
console (`sheet` virou "₸", `calendar-check` e `workflow` perderam a caixa). *(14/10, exemplo-iscas)*

**Foto:** acervo próprio primeiro, tratado (duotone, relight) se precisar. Stock genérico
é o último recurso e quase sempre errado.

**Gerado sob medida:** Higgsfield (imagem, vídeo, 3D, áudio) e Magnific (upscale, relight,
remoção de fundo). Gastam crédito — **consultar custo antes e pedir permissão**.
Referência de ordem de grandeza: imagem 2k/high ≈ 7 créditos · 1k/medium ≈ 2 ·
remoção de fundo ≈ 1.

---

## Componentes e libs

**Base (escolher uma):** shadcn/ui · Radix (headless) · Base UI · Park UI · Ariakit
**Camada visual:** 21st.dev (agregador) · Aceternity UI · Magic UI · Motion-Primitives ·
Origin UI · cult-ui
**Motion:** GSAP (o padrão daqui) · Lenis · Number Flow · Vaul · Sonner · Embla · CMDK
**Data viz:** Recharts · Visx · Tremor · D3 + Observable Plot · Nivo

> **O aviso que vem junto:** Aceternity e Magic UI estão saturadas. **Um efeito por
> página**, com a cor trocada. Usar dois ou três é como o template se anuncia.

**Porte o comportamento, não o código.** Nas duas vezes em que ele mandou um componente do
21st.dev (uma caixa de prompt, um carrossel 3D), o registry deu 403 e o original mantinha a
GPU acesa — o que quebra a regra de rodar em notebook fraco. Reimplementar em GSAP foi o
caminho certo nas duas.

---

## Tipografia

**Foundries pagas (quando o projeto banca):** Pangram Pangram · Klim · Grilli Type ·
ABC Dinamo · OH no Type · Sharp Type · Commercial Type · Colophon

**Grátis com caráter:** Geist · Mona/Hubot Sans · Fraunces · Instrument Serif ·
Bricolage Grotesque · Schibsted Grotesk · JetBrains Mono

Regra: toda família citada no `tailwind.config` tem que estar importada (`@fontsource` ou
link), e conferida renderizada. Número display sempre em grotesk limpa.

**A fonte da marca ganha da curadoria.** Se a skill `marca` do cliente define uma família,
ela vale mesmo que a curadoria acima diga que a fonte "tem cara de template".

**Família é a do DS, literal: parente não conta.** Antes do primeiro título, abrir o arquivo de tokens do cliente e
usar a família nomeada ali. Inter Tight no lugar de Inter foi "a fonte tá errada… você não seguiu as regras do design
system" (23/10/2026, storyboard do evento do cliente de consultoria): o olho dele vê a diferença de largura. No After, gerar a instância
estática da família certa (`fontTools.instancer`) em vez de usar a que já está instalada.

---

## Referência e inspiração

**Award e curadoria:** Awwwards · FWA · CSS Design Awards · Httpster · Land-book ·
Lapa Ninja · SiteInspire · Godly · Refero · Cosmos.so · Are.na · The Brand Identity

**Pessoas e estúdios:** Rauno Freiberg · Emil Kowalski · Bruno Simon · Jhey Tompkins ·
Brittany Chiang · Locomotive · Active Theory · Resn · Anton & Irene · Hello Monday

**Já aprovados por ele (isto é lei, não sugestão):**
- **examples.motion.dev** — mega-menu ✔ · copy-button (o tato do botão) ✔ ·
  curtains-clip-wipe (cortina de transição) ✔ · carousel-coverflow (coleção) ✔
- **demos.gsap.com** — perspective tilt com cursor ✔ · image-sequence · text masking ·
  velocity skew · magnetic button · pinned panels
- **gsap.com (home)** — texto revelando no scroll, como referência de *técnica*: o site
  deles é artístico demais para uso institucional
- **Estilo 3D aprovado** — tipografia chrome/vidro + painel canelado holográfico + rocha,
  com a luz nascendo de onde o objeto está

Referência nova entra pela skill `dissecar-referencia` e vira ficha no `acervo/`.

---

## Checklist antes de usar qualquer coisa daqui

- [ ] A licença permite uso comercial
- [ ] As cores foram trocadas pela paleta da campanha
- [ ] Um efeito por página, não três
- [ ] Se é logo de terceiro, é o SVG oficial (ou slug de versão fixada)
- [ ] Se é foto com gente, o rosto está centralizado no frame
- [ ] Nenhuma imagem mostra borda quadrada dura
- [ ] Roda sem GPU dedicada (isso mata WebGL decorativo)
- [ ] Gradiente escuro comprimido a q95 (abaixo disso bandeia)
- [ ] Se gastou crédito de IA, o custo foi consultado e autorizado antes

---

## Objeto antigo, foto de museu (CC0)

**Met Museum Open Access** (`collectionapi.metmuseum.org`, `isPublicDomain=true`,
`departmentId=13` = arte grega e romana): bustos, cabeças, bronzes, elmos, ânforas em foto
de estúdio, alta resolução, sem licença a pagar. É a fonte para o motivo "estátua clássica"
antes de gastar crédito de IA — a geração só entra para pôr o objeto de tecnologia na mão
da estátua. Peça vem com id, título, data e crédito: guarde os três no projeto. *(03/09,
site do cliente de consultoria)*

**Foto de museu é BASE, não entrega.** Ele viu as estátuas CC0 na página e disse: "gostei,
mas só estão ali porque você pegou da internet; não tem sentido por trás, não parece feito
pela gente". A peça só vira nossa quando o OBJETO DA TESE entra nela (o celular na mão do
busto, o VR na cabeça, o headset): edição por imagem-para-imagem (nano_banana_pro,
2 créditos cada, "mantenha a estátua exatamente como está e esculpa o objeto no mesmo
mármore") sobre a foto CC0 importada por URL. Três de três saíram boas de primeira. *(03/09)*

**Recorte com rembg: sem alpha matting, e não no modelo padrão.** O matting pede 1,9 GB
mesmo a 1400px (pymatting aloca 250M índices) e o modelo padrão (`bria-rmbg`, ~1 GB) falha
em carregar em seguida ("bad allocation"). `new_session('isnet-general-use')` (176 MB) +
blur de 0,8px só no alfa resolve mármore sobre fundo de estúdio na primeira. Objeto largo
e detalhado (coroa de folhas) vira borrão em P&B — escolha peça com silhueta. *(03/09,
três tentativas)*

**Estátua nua gerada: a virilha é LISA, nunca coberta.** Ele reprovou genitália em
mármore duas vezes e a "sunga de fio" uma ("não precisa sunga, é só ser liso, como
manequim"). Em imagem, `nano_banana_pro` obedece "smooth and featureless, no cloth, no
band". Em vídeo é armadilha cara (~230 créditos em 06/09): quando a estátua se levanta,
Seedance esculpe genitália mesmo com o prompt proibindo e mesmo sem palavra anatômica;
`video_edit` recusa o clipe como NSFW; Kling 3.0 recusa a geração inteira como NSFW
(quatro vezes). O que resolveu foi ESTRUTURAL, não vocabulário: (1) último quadro cortado
acima do quadril, porque a borda de baixo do quadro anterior tinha um vestígio de forma que
servia de âncora; (2) no prompt, "o mármore termina na borda quebrada e ela nunca muda;
tudo abaixo é fibra; a nuvem de filamentos cobre o quadril enquanto as pernas se formam";
(3) o que sobrou (1 s) saiu com zoom de pós ancorado no topo. Regra: onde o quadril cruza o
quadro, resolver no enquadramento. *(06/09 e 07/09, cliente de IA)*

**Logo de terceiro dentro de imagem/vídeo gerado: entra como referência, nunca à mão.**
Folha 2048×1152 com os SVGs oficiais (Wikimedia/site) em cada cor, um por célula com o
nome embaixo, passada como `image_references`; `nano_banana_pro` e Seedance reproduziram
OpenAI, Claude, Grok e Gemini exatos. Cuidado: o modelo tende a copiar a FOLHA inteira com
legenda se o prompt não disser "espalhados em profundidade, nunca em fila". Upscale de
vídeo 720p→2K no Higgsfield (`bytedance_video_upscale`, preset `aigc`) custou 0,3 crédito:
gere teste em 720p e suba depois. *(06/09 e 07/09)*

## Keyframes em cadeia (imagem gerada que vira cena)

Quando uma sequência de quadros gerados tem que ser o MESMO lugar, cada quadro nasce **do
anterior** como referência de imagem, nunca todos do mesmo quadro-mãe: gerando quatro
keyframes a partir do mesmo quadro do filme, o salão saiu diferente em cada um e ele viu na
hora ("os outros pilares estão vazios e diferentes, a disposição está diferente"). A cadeia
custa o mesmo e mantém o cenário. *(08/09)*

**Cena de marca com o objeto sozinho é vinheta, não história.** Os keyframes do logo sendo
montado foram elogiados e reprovados no mesmo fôlego: "as imagens tão boas, mas até agora
eles só estão fazendo a logo, preciso contar mais história". Cena precisa de gente fazendo
alguma coisa, do ANTES (o problema) e do DEPOIS, com o mesmo enquadramento nos dois.
*(08/09)*

## Armadilhas do MCP do Higgsfield (08/09)

- `generate_video*` às vezes **recomenda um preset em vez de submeter** o job
  (`Preset "IN THE DARK" was recommended`). Reenviar com `declined_preset_id` igual ao id
  que veio no erro.
- Submeter 4 vídeos num batch devolveu **"Out of credits on ultra (monthly) plan"** com
  1.015 créditos na conta. Reenviar o item sozinho passa.
- Custo medido do `seedance_2_5`: **6,5 créditos por segundo em 720p e 9 em 1080p**,
  qualquer modo. Gerar em 720p e upscalar depois é o caminho barato (foi o que ele escolheu
  no filme 1).

## Fonte de referência se identifica por PROPORÇÃO medida, não por palpite

*"Você só jogou a fonte ali. É a diferença de espaçamento entre letras e o tamanho delas que conta."*

Como achar a fonte (e o tracking) de um print de referência, em três medidas:
1. no print, medir **largura da linha ÷ altura de maiúscula** (binariza, acha as faixas de linha, mede);
2. renderizar a mesma frase nas candidatas e medir a mesma razão (`measureText` + `actualBoundingBoxAscent`);
3. a diferença entre as duas razões é o **tracking** que falta.

Medido em 16/09 num cartaz: referência **5,97**; Anton solta **6,53**; Bebas **6,45**; Oswald 700 7,6;
Archivo Black 12,5. Ou seja, era Anton com `letter-spacing: -0.04em` — nenhuma fonte "pura" dava aquilo.

Duas coisas que vêm junto:
- **hierarquia dentro do título**: a referência tinha três corpos na mesma frase (0,60 / 1,00 / 0,52 da
  maior). Título de cartaz não é uma linha só grande, é uma linha que domina e outras que apoiam.
- **português tem acento e a referência em inglês não**: a entrelinha de 0,85 do modelo vira colisão de
  cedilha com acento agudo. O piso se mede contando faixas de tinta na captura — no caso, 1,14 (ou
  0,1em de margem entre as duas linhas). *(16/09)*

## Bibliotecas de componentes que ele indicou (22/09/2026)
- **reactbits.dev** (BlurText, SplitText, GradualBlur, Strands, RippleDistortion, WarpText,
  Liquid Metal): ele manda o snippet e diz "é bonito pra caralho". Regra: NÃO instalar; ler a
  mecânica e portar para GSAP/CSS/WebGL puro no projeto (GradualBlur virou 3 camadas de
  backdrop-filter mascaradas; BlurText virou blur(12px)→0 no motor de reveal).
- **cult-ui** (border beam button, edge blur, terminal animation): mesma regra. O border beam
  é conic-gradient + máscara de anel + `--feixe` girado por GSAP, só com o botão na tela.

- **Armadilha de prompt (Seedream 5 Pro, 22/09):** "upper 35% plain wall (room for text)"
  virou uma FAIXA branca chapada colada em cima da cena, cortando a cabeça da pessoa. Para
  reservar espaço, descrever o que existe ali ("dark wall", "dark glass transom") sem falar
  em texto; de noite funciona sozinho. Se vier a faixa: `images_crop auto` tira, e o
  `images_expand` NÃO resolve (expandiu para baixo e devolveu 896 px).

## Recorte de roupa: birefnet, não isnet (24/09/2026)
Camiseta branca em fundo branco: o `isnet-general-use` deixa o miolo translúcido e come a barra,
e fechar buracos da silhueta não salva. `birefnet-general` (rembg, ~1 GB, ~20 s/foto na CPU)
recortou peça branca, cabide e cabelo certo de primeira. Rodar em lote em segundo plano e montar
o site enquanto isso; CoreML no onnxruntime compila por minutos e não compensa. *(marca de moda, 299 fotos)*

## Produto real em vídeo gerado: início = fim, e o modelo que não redesenha (25/09/2026)
Camiseta com estampa de texto no vento: Kling 2.5 (barato) deu vento tímido e reescreveu "marca de moda" como
"RNACH" na segunda metade. Seedance 2.5 com a MESMA foto como primeiro e último quadro manteve a estampa
legível no pico da rajada e idêntica no fim; de brinde, o take repousa nas duas pontas (bom para scrub).
Conferir o texto da peça ampliando 3 quadros (pico, meio da volta, último) antes de pôr no site. *(marca de moda)*

## Recorte de gente: Magnific `images_remove_background` (3 créditos) ganha do rembg (25/09/2026)
Cabelo crespo com birefnet + meu pós-processo (fechar buracos, erodir) saiu com halo branco serrilhado
("recorte do cabelo do moleque bem feio"). O removedor do Magnific devolveu cabelo macio sem halo, na
mesma resolução do original. Regra: gente e cabelo → Magnific; rembg só para peça plana em lote grande.

## Botão de controle e tecla = PromptFont (02/10/2026)
Símbolo de PlayStation/Xbox/Nintendo/teclado (✕ ○ △ □, L1 R1 R2, direcional com a direção acesa) vem da PromptFont
(Shinmera, SIL OFL, release v1.10 no GitHub; `glyphs.json` dá o código de cada um, ex. R1 U+21B1, ✕ U+21E3, direcional
←↑→↓ U+219E–21A1). Nunca desenhar o botão à mão. Armadilha: o `getbbox` do PIL devolve a caixa do em (tudo 150 px), não a
tinta; recortar pelo alfa (`getchannel('A').getbbox()`) e dar folga de ~35 px para o brilho não cortar na borda da camada.
*(campanha da escola de programação, código HESOYAM de PS2)*

## Recorte e som (05/10/2026)
- Recorte de várias pessoas numa imagem: o SAM do Magnific devolve UMA instância por chamada (mesmo com 6 caixas); recortar
  local com BiRefNet (`marca-moda/.venv-rembg`, `new_session('birefnet-general')`) numa caixa por pessoa.
- Som do Pixabay: a busca não traz o mp3; a página do item traz (`firecrawl_scrape` rawHtml → `cdn.pixabay.com/download/audio/…mp3`).

## Pin do Pinterest: firecrawl recusa, curl resolve (08/10/2026)
`firecrawl_scrape` devolve "we do not support this site" para pinterest.com e a API `pidgets` dá "not permitted".
O HTML do pin com user-agent de Safari (`curl -sL <pin> -A "...Safari/605.1.15"`) traz a imagem cheia em
`https://i.pinimg.com/originals/...` (grep); o primeiro `originals` que não é do avatar é o do pin. O link de origem
está em `"link":"http...`. Nunca abrir pelo Claude in Chrome (é o PC do chefe).
**24/10:** o primeiro `originals` veio o MESMO nos dois pins (`d5/3b/01/...png`, um ícone de degradê, não o pin). O certo
é a `<meta property="og:image">` (`/736x/<hash>.jpg`), trocando `736x` por `originals` no mesmo hash. Abrir a imagem
antes de usar.

## Google Fonts em TTF para PIL e @font-face local (24/10/2026)
`curl "https://fonts.googleapis.com/css2?family=Nome+Da+Fonte"` SEM `-A` devolve links `.ttf`; com user-agent de
navegador antigo devolve `.woff` (o PIL não abre). No zsh, laço `for u in $lista` não quebra a lista por espaço: usar
um curl por linha ou `${=lista}`.

## Tela de produto gerada sai com texto invertido: conferir de perto (13/10/2026, Apple Watch da LP do cliente de IA)
O Nano Banana Pro pôs o mostrador do Apple Watch de CABEÇA PARA BAIXO ("60:01") nas duas variações, mesmo com a
foto oficial de referência. Todo display/tela com texto em imagem gerada é conferido em zoom antes de entrar.
Conserto sem gastar crédito quando só a orientação está errada: girar 180° só o vidro, com a máscara = retângulo
mínimo do vidro (cinza < 18, fechamento 25 px) encolhido a 90% ∩ a própria máscara girada, borda suavizada.
Espelhar a imagem inteira NÃO resolve texto de cabeça para baixo.

## Produto Apple em 3D = o USDZ oficial do apple.com (14/10/2026, MacBook da vinheta do curso de edição)
- **Onde achar:** as páginas de produto da Apple trazem o arquivo do "ver em realidade aumentada". Com o user-agent
  do iPhone, `curl -sL <página> | grep -oE '[^"]*\.usdz'`.
- **O que vem:** modelo fiel, tela com UV de 0 a 1 e variantes de cor (no `pxr`, `SetVariantSelection`).
- **Antes de inventar:** isso vem antes de modelar ou gerar aparelho. Importa direto no Blender.

## Mídia de WordPress: baixar guardando o ano/mês do caminho (22/10/2026, LPs do cliente de consultoria)
`wp-content/uploads/AAAA/MM/` repete nome de arquivo entre meses (`02.webp` era retrato em 2026/10 e foto do hotel em
2026/09; `Prancheta-4` era símbolo em 08 e logo do C6 em 09). Salvar pelo `basename` sobrescreve calado e a página nova
sai com a foto errada. Salvar como `nome__AAAA-MM.ext` (ou espelhar a árvore) e conferir `uniq -d` dos nomes antes.

## Recorte vindo de PDF: a transparência original vence a máscara por limiar (29/10/2026)
Refazer o recorte separando "preto que encosta na borda" (limiar + flood fill) deixou a mão e a caixa do Imaginarium
SERRILHADAS (ele: "tomar cuidado com os recortes mal feitos"). A mesma peça já existia com a smask do PDF
(`fitz.Pixmap(doc, xref)` com máscara → PNG RGBA): borda limpa, manga inteira. Ordem: alfa original > Magnific/rembg >
limiar. Antes de mascarar, procurar a versão RGBA (`public/elementos/` no portfólio).

## Referência como `style` copia os gráficos dela para dentro da foto (04/11/2026, story do projeto de TCC)
O Seedream 5 Pro com a referência (corredores + rota neon + números) como `style` desenhou os painéis de app em verde
DENTRO da foto e puxou o azul dela: fundo inutilizável (100 cr). Para fundo fotográfico, gerar só pelo texto ("clean
photograph: no text, no numbers, no graphics, no interface overlays") e montar os gráficos da referência por fora, em
camada editável. E dizer o custo da resolução que vai rodar: o mesmo modelo em 2K custa mais (GPT 2.5: 40 → 65).

## Deck do Google Slides: baixar o PPTX, e o texto assado volta a ser texto (06/11/2026, planejamento 2027)
`docs.google.com/presentation/d/<id>/export/pptx` (e `/export/pdf`) baixa sem login quando o link está aberto;
`ppt/media/` traz as imagens no tamanho original e `ppt/slides/_rels` diz qual vai em qual lâmina (a última `p:pic` é a
de cima). Lâmina achatada em imagem: transcrever o texto e recortar a foto ACIMA do nome impresso (rosto intocado).
Letra impressa encostando num objeto: inpaint deixa mancha e vinheta deixa fantasma; copiar a borda do próprio objeto
ao longo da inclinação dela e recortar pela FORMA (polígono dos cantos, desfoque de ~1,4 px).

## Objeto 3D sem crédito = ícone Lucide extrudado no Blender (11/11/2026, capas da área de membros do programa de aceleração)

Gerador deslogado ou sem ok de crédito → objeto 3D do ícone Lucide real (não desenho nem IA). Roteiro em
`consultoria/_entrega/capas-membros/` (`cena.py`, `unir.py`): SVG do `lucide-react` → `picosvg` (traço vira
preenchimento) → `skia-pathops` (união dos paths, senão as faces se sobrepõem) → curva 2D no Blender com
extrude + bevel → ciclorama. Armadilhas que custaram renders:
- `cog` e `coins` saem quebrados na união: usar `settings` e `circle-dollar-sign`. Conferir a folha de ícones unidos antes de renderizar.
- AgX deixa objeto branco cinza: usar `Standard` com exposição −0.2.
- `spread` numa luz de área concentra a energia e estoura o objeto.
- Luz-chave clareando o chão compete com o objeto: resolver com `light_linking.receiver_collection`
  (chave, frente e contorno só no objeto, luz da parede só no ciclorama). Material separado para o chão cria uma linha de horizonte.
- Metal sem nada para refletir sai preto: softboxes de emissão invisíveis à câmera (`visible_camera=False`) ligadas só
  ao objeto; a face da frente reflete o que está à ESQUERDA-baixo da câmera (calcular o espelho). Sombra no chão = luz
  de cima ligada só ao ciclorama (o objeto continua bloqueando).

## Ampliar foto pequena de pessoa: Real-ESRGAN em Python, nunca o binário ncnn (13/11/2026, foto do convidado 888 px)
`<oficina>/ferramentas/esr/realesrgan-ncnn-vulkan` devolveu blocos desalinhados no rosto (emenda de tile). O que funcionou:
`<oficina>/ferramentas/esrgan/esrgan.py` (`<oficina>/.venv`, MPS) ×4 → reduzir à metade → misturar 45% com o Lanczos
do original (sem isso a pele fica de plástico). Comparar o rosto lado a lado com o original antes de recortar.

## Paleta de produto sem marca: sai de estudo sobre o USO, não de site de paleta (15/11/2026, Estuda-ai)
Pedi paleta "do canal" e fui caçar no Canva: "no canva não, caralho, não precisa ser rosa, pesquisa sobre cores de estudo
e cores agradáveis e monta". Produto sem manual de marca ganha paleta derivada de pesquisa sobre a tarefa (estudo/prova:
azul favorece encarar a tarefa, Mehta & Zhu 2009; vermelho piora teste on-line, Gnambs 2010/2015 → erro em tom suave, não
vermelho), com a fonte citada no comentário dos tokens e AA medido nos dois temas. Cor que ele "gosta" vira acento, não base.
