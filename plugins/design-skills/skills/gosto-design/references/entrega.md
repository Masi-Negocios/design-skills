# Entrega — como o trabalho visual é mostrado e validado

## Roda local, na máquina dele

Trabalho visual se entrega subindo o dev server (`npm run dev` → `localhost:PORTA`) e
mandando a URL. **Nunca** publicar em host externo — artifact, preview em nuvem, tunnel —
para "mostrar mais rápido": isso manda o trabalho dele para fora sem permissão. Externo só
com autorização pedida na hora. De quebra, rodando local dá para **medir renderizado**, o
que mockup publicado não permite. *(09/08 — "aonde que você subiu essa merda e roda local
no meu computador? você subiu no Claude?")*

## As telas onde tem que passar

**390 · 1280 · 1366×768 · 1920.**

Ele usa zoom alto: a altura útil real gira em ~650–720px. "Acima da dobra" é menos do que
você imagina. O CTA (ou preço + botão) é medido renderizado em 1920×1080, 1440×700,
1366×768, 1280×720 e 1024×640 — `getBoundingClientRect().bottom <= innerHeight`, não a
classe do Tailwind.

Tem que rodar **sem GPU dedicada**, em notebook pequeno, em celular e em **screen-share**.
Screen-share é o caso mais cruel: o encoder de vídeo compete com a animação.

## Antes de dizer "pronto"

- [ ] Console limpo
- [ ] Typecheck passando
- [ ] Screenshot conferido com os olhos (não só o build verde)
- [ ] Checklist do `SKILL.md` rodado inteiro

## Medir, não confiar

Três coisas que só aparecem renderizadas e já enganaram:

- fonte que caiu no fallback → `getComputedStyle(h1).fontFamily`
- reveal preso em `opacity: 0` → contar `[data-reveal]` com `data-gsap-bound` vs `.is-in`
- borda reta atrás de recorte → `img.style.filter='none'` no console

**Aba em segundo plano congela o `requestAnimationFrame`** — e isso imita perfeitamente o bug
de reveal preso. O screenshot volta com os elementos em `opacity: 0.27`, `clip-path` pela
metade, e a leitura óbvia (e errada) é "a animação travou". O motor está certo; o navegador é
que não desenha frame em aba que não está na frente. Antes de julgar um layout por captura,
**desligue o motor**: `ScrollTrigger.getAll().forEach(t => t.kill())`, force `.is-in` e limpe
os estilos inline. Aí o que você vê é o layout, não o meio da animação. *(30/08 — diagnostiquei
como reveal preso e fui atrás da lei do `:not(.is-in)`, que não tinha nada a ver)*

Mesma causa, segundo sintoma: **`loading="lazy"` também não dispara em aba de background** — as
imagens voltam da auditoria com `naturalWidth: 0` e parecem quebradas, mesmo com o servidor
respondendo 200. Antes de caçar caminho errado, force: `img.loading='eager'; img.src = img.src`.

Screenshot com Lenis: role até o fim (dispara os reveals), volte ao topo e espere ~1,5s
antes de capturar a dobra.

**Clique de auditoria é `locator.click()`, nunca `mouse.click(x, y)`.** `boundingBox()` devolve
coordenada relativa ao viewport: se a seção está fora da tela, o clique cai no vazio e a
demo parece quebrada quando o defeito é do teste. `locator.click({ position: { x, y } })` rola
até o elemento e acerta o ponto. Se precisar mesmo do mouse cru, chame
`scrollIntoViewIfNeeded()` antes e releia a caixa. *(03/09)*

**Item de grid/flex não encolhe sozinho.** Bloco de código, tabela ou `<pre>` dentro de um
card empurra a página inteira em 390 (`scrollWidth` 566 num viewport de 390) porque o filho
nasce com `min-width: auto`. `min-w-0` no item + `max-w-full` no elemento largo, e o
`overflow-x-auto` volta a funcionar. Confira sempre com
`document.documentElement.scrollWidth > clientWidth` em 390, não só com o olho. *(03/09)*

## Padrão: lab comparativo

Quando a decisão é entre ferramentas, abordagens ou versões, não escreva parecer — monte um
lab: **a mesma tarefa implementada nos N candidatos, lado a lado, na mesma página**, com um
instrumento medindo o que está em disputa (peso do bundle, velocidade quadro a quadro,
linhas de código) e um veredito curto escrito por seção, embaixo da prova. O que vale é o
número reproduzível (`npm run peso`, `npm run validar`), não a impressão. Exemplo pronto para
clonar: `<pasta de trabalho do autor>/lab-motion/`. *(03/09)*

**`wrangler pages deploy dist` da raiz do projeto sobe a pasta `functions/` junto** — e
com um binding D1 ainda de placeholder no `wrangler.toml` o deploy inteiro falha
(`Invalid database UUID`), mesmo que o site estático esteja perfeito. Enquanto o backend
não existe de verdade: copiar `dist/` para uma pasta sem `functions/` e publicar de lá.
E `og:image` precisa ser URL absoluta — WhatsApp e LinkedIn não resolvem `/og.jpg`.
*(03/09, republicação do programa do cliente de consultoria)*

**`element.screenshot()` do Playwright fotografa ANTES dos gatilhos de scroll.** Ele rola
até o elemento e captura no mesmo instante: seta com `data-tracar` sai como um ponto,
contador sai em "0%" ou no valor de partida, `data-reveal` abaixo da dobra sai preso. Não é
bug da página, é do teste. Peça que depende de scroll se julga rolando como pessoa (passos
de ~35% da altura, 500ms cada) e lendo o estado depois (`strokeDashoffset`, texto do
contador, `opacity`), nunca pela captura do elemento. *(04/09, curva e fluxo do site da
cliente de consultoria: as setas "não desenhavam" e os números "não contavam" só na foto)*

## Ler o anti-slop ANTES de montar, não depois da bronca

Em 09/09 quebrei duas regras que já estavam escritas há semanas: **foto em card
emoldurado** (tabela de rejeições nominais) e **travessão em texto de tela** (o tell de
escrita). As duas passaram porque eu li o acervo DEPOIS de apanhar, não antes de montar
a tela. O custo foi três rodadas de retrabalho numa página só.

Regra de processo, antes da primeira linha de layout de qualquer peça:

1. Ler `anti-slop.md` inteiro. É curto e é uma lista de coisas que ele JÁ reprovou.
2. Rodar a lista dos **12 sinais de site feito por IA** contra o que se vai montar e
   contar quantos a tela terá. A landing da atendente de IA tinha 8 de 12 quando ele disse "cara de
   vibe code": herói centralizado com dois botões, três cards de feature com ícone, logos
   cinzas em linha, depoimento com foto, FAQ accordion, rodapé de quatro colunas, uma sans
   só, tudo `rounded` com `shadow`. Nenhum é proibido; oito juntos são o template.
3. Varrer `—` no texto de tela antes de mostrar. `grep -n "—"` nos arquivos de copy leva
   dez segundos e ele acha em dez também.

*(09/09, depois de "já vi que você não está lendo as regras")*


## Troca de paleta se confere por PIXEL, não por grep de hex

Depois de virar a identidade de um projeto, `grep` nos hex antigos diz que está tudo
limpo e a tela continua com a cor velha em três lugares que o grep nunca alcança: cor
escrita à mão dentro de `canvas` (`ctx.fillStyle = 'rgba(46,204,113,…)'` sobreviveu à
virada inteira), luz dentro de um **vídeo** ou de uma textura, e a cor dentro da própria
**imagem** gerada (uns óculos verdes num mármore).
O que funciona: capturar a página rolando e varrer os PNG procurando a matiz que não
deveria mais existir — para verde/ciano, `max(g,b) - r > 26 && max(r,g,b) > 60` numa
amostragem de 2 em 2 px acusa a caixa exata em segundos. O que está dentro de arquivo se
resolve regerando ou deslocando a matiz no shader (`mix(cor, acento, luzFria)` guardando a
luminância); o que está no código vira token.
No mesmo espírito, forma se confere medindo: um script que compara a proporção do arquivo
com a da tela em toda imagem, canvas e figura, nas quatro larguras, pega o esticado que o
olho deixa passar em seção cheia de texto. *(16/09, "você vagou tudo… analisa tudo
direito")*

## Animação de vídeo por rolagem só existe se o SERVIDOR deixa buscar

Para comandar `video.currentTime` pela rolagem, a fonte precisa ser buscável, e quem decide
isso é o servidor: só há busca com `206 Partial Content`. Medido em 16/09: **Vite responde
206** (por isso funciona no dev), **`python -m http.server` responde 200** e **Cloudflare
Pages também responde 200, sem `Accept-Ranges`**. Sem busca, o take congela no primeiro
quadro — `video.seekable` vazio, `seeking` preso em `true`, `currentTime` voltando a 0 a cada
escrita, **sem erro no console, sem falha de rede e com `readyState` 4**.

Conserto: baixar o arquivo por `fetch`, virar `URL.createObjectURL(blob)` e apontar o `src`
para ele — servido da memória, é buscável em qualquer host. Sai o `<source>`; a escolha de
codec (HEVC com alfa no Safari, VP9 no resto) passa a ser feita com `canPlayType`.

Regra de entrega que vem junto: **testar o BUILD servido, não só o dev**, antes de dizer que
a animação funciona. `npx vite build && python -m http.server` no `dist` revelou o defeito
antes de o cliente ver. *(16/09, defeito que só apareceu depois de publicar)*

## `dist` velho mente: a porta pode estar servindo a versão de ontem

Ele apontou defeitos ("recorte mal feito", texto errado) que **já não existiam no código**: a
porta servia `dist/` por `http.server` e o build estava quebrado havia horas, então a página
no ar era de ontem — sem nada indicando isso. Antes de julgar o que está na tela, conferir se
a porta é dev server ou build estático (`lsof -iTCP -sTCP:LISTEN -P | grep 56`) e, se for
estático, rodar `npx vite build` primeiro. *(16/09)*


**A mesma porta pode ter DOIS servidores.** O Vite subiu em `0.0.0.0:5174` sem erro de `--strictPort` porque outro projeto ouvia em `[::1]:5174`; o Chromium resolveu `localhost` para o IPv6 e a medição inteira fotografou o outro site ("Olá, Fulano!"). Em servidor de comparação, usar `--host 127.0.0.1` e a base `http://127.0.0.1:PORTA`, e conferir o `h1` da primeira medida antes de confiar no lote *(08/10, plataforma de vagas)*.

**Antes e depois justo.** Para comparar uma rodada, subir o original do zip numa porta livre (com link para o mesmo `node_modules`) e rodar o MESMO medidor nas duas versões, mesmas rotas e mesmo banco. Erro de console que só aparece na cópia (403 de arquivo por link de pasta) é da montagem, não do app: tirar da tabela e dizer por quê *(08/10)*.

## Contraste se mede contra o PIOR fundo, e o culpado costuma ser um token só

Varredura de um app inteiro acusou 259 pares abaixo de AA, e **três cores** respondiam por
todos: quase tudo era o token terciário (label, número de item, legenda). Cinza "discreto"
fica em 2,9–4,4:1 e texto de 12–15px precisa de 4,5.

Duas coisas que o script precisa fazer, senão mente: **subir na árvore até o primeiro fundo
realmente opaco** (`alpha > 0.85` — parar no primeiro `background-color` dá transparente e
o cálculo sai errado) e comparar contra o **pior** fundo do tema, que não é o fundo da
página e sim a superfície levantada (o `papel-3` de card e chip). A correção não se faz no
olho: rampa de claro/escuro preservando o matiz até bater **4,6** (folga sobre 4,5).
Roda antes de mostrar a tela. Pronto para clonar: `estudos-faculdade/_auditoria/`.
*(20/09)*

## `URL.pathname` engole o caminho quando a pasta tem espaço

`new URL('./tiros/x.png', import.meta.url).pathname` devolve `.../MINHA%20PASTA/...` e o
Playwright grava numa pasta fantasma: o script diz "capturado", a auditoria passa verde e
não existe screenshot nenhum para olhar. **Pasta com espaço no nome é comum** (a do autor tinha), então isso vale para qualquer script de medição: caminho em disco sai de
`fileURLToPath(new URL(rel, import.meta.url))`, nunca de `.pathname`. *(20/09)*

## Screenshot de página inteira para em 16.384 px

O `fullPage` do Chromium corta em 16.384 px de altura (limite de textura): numa landing de
25 mil px, o fim sai BRANCO e parece página quebrada. Página alta se fotografa por dobra
(`element.screenshot` com rolagem antes) ou em faixas de `clip`. *(22/09)*

## Token usado e nunca definido falha em silêncio

`oklch(var(--brand-raw) / .3)` com `--brand-raw` inexistente invalida a declaração inteira,
sem aviso: o brilho simplesmente não aparece e ninguém percebe. Na escola de programação um glow ficou
meses assim. Antes de entregar: listar todo `var(--x)` do CSS e conferir que cada um tem
definição. *(22/09)*

## Anúncio de Instagram: área segura antes de mostrar *(ele levantou em 22/09)*

Feed 4:5 (1080x1350): nada da interface cobre a arte. Stories 9:16 (1080x1920): texto e logo fora dos 14% de cima
(270 px, perfil) e dos 20% de baixo (384 px, "Saiba mais"); se a peça for rodar em Reels, fora dos 35% de baixo (672 px,
legenda). Nos stories não desenhar botão: o Instagram já põe o dele. Conferir com as faixas pintadas por cima, não no olho.

## Conferir CORTE, não só console (23/09/2026)
A conferência que eu rodava — console limpo, reveal preso, rolagem horizontal — não via o
defeito que ele apontava toda rodada: a **aresta reta** onde uma figura, uma sombra ou um
efeito termina de repente. Agora existe um detector (`scripts/cortes-fig.mjs` + `.py` no
escola-lp, portável): fotografa cada dobra, recorta a caixa de cada `<img>`/`<canvas>` e
procura aresta reta DENTRO dela. Filtra três falsos positivos, e é isso que o torna útil:
- a barra fixa do topo, que passa por cima de qualquer figura;
- a borda da moldura que corta DE PROPÓSITO (o primeiro ancestral com `overflow` escondido
  **que seja maior que a figura** — a caixa do efeito líquido tem o mesmo tamanho e não conta);
- bordas dentro da própria foto (a barra de um print de app, por exemplo).
Sobrou zero = a entrega pode sair.

## `<input type="date">` no Chromium do Playwright ignora `locale`

Mesmo com `locale: 'pt-BR'` no contexto, o campo de data mostra `mm/dd/yyyy` (segue o idioma do
sistema). Não é bug da tela nem motivo para trocar o componente: no Chrome em português aparece
`dd/mm/aaaa`. Julgar só largura e alinhamento do campo na captura. *(27/09)*

## Produção longa: mostrar o primeiro render inteiro na hora em que ele existe

Em filme de motion (ou qualquer peça que leva mais de 30 min), o primeiro render do começo ao fim vai para ele
assim que sai, mesmo em rascunho, com uma linha dizendo o que ainda falta ("rascunho em 1080, sem desfoque; o final
sai em 10 min"). Revisão independente e polimento rodam DEPOIS, por trás, e viram v2. Segurar a entrega esperando o
revisor terminar é o erro. *(01/10: "uma hora já de trabalho, achei que você era rápido"; o rascunho inteiro existia
aos 47 min e o final aos 60, e eu ainda estava esperando o revisor.)*

## Playwright com `isMobile` continua respondendo `(hover: hover)` (04/10/2026, projeto de TCC)
Na captura de 390 apareceu o texto "Passe o mouse…" e o JS ligou o comportamento de mouse: o emulador não troca a media
query de ponteiro. O que é só de mouse condiciona também pela largura (`(hover: hover) and (pointer: fine) and
(min-width: 760px)`, no CSS e no `matchMedia`), senão a prova de celular mede o comportamento errado.

## Textura de referência baixada já passou pela compressão: medir a nossa no mesmo ponto (05/10/2026)
Vídeo de Instagram chega a ~4 Mbps (VP9): retícula, grão e mancha medidos nele já são pós-compressão. Antes de
comparar, comprimir o nosso render no mesmo bitrate e medir de novo (FFT na banda da retícula, desvio da alta
frequência). Retícula de 8 px em 1080p perde só 2–6% a 4 Mbps; grão aleatório a cada quadro custa bitrate (177 Mbps
no master com crf 12): o arquivo de entrega sai a 12 Mbps com `-tune grain`.

## Padrão: storyboard que toca (05/10/2026)
Todo storyboard da regra 44 vai com o animatic (`<oficina>/ferramentas/animatic/`, duas linhas no index) e,
antes de mandar, uma folha de 24 quadros do `?render`. No primeiro uso o animatic pegou três defeitos que o quadro
parado escondia: manchete da porta se lendo de trás para frente, legenda branca sumindo na cena clara da manhã e
mensagem às 23:41 dizendo "hoje às 8h". MP4 do animatic com `node bin/animatic.mjs <url>` (30 s para 45 s).

## Script Node em pasta com espaço: `fileURLToPath`, nunca `new URL(import.meta.url).pathname` (07/10/2026)
O `pathname` vem com `%20`: o Playwright do `busca-tiktok.mjs` gravou numa pasta nova com `%20` no nome (o `screenshot` cria a pasta sozinho, sem erro). Todo `.mjs` deste workspace resolve a própria pasta com `dirname(fileURLToPath(import.meta.url))`.

## Playwright sem janela esconde barra de rolagem (09/10/2026)
O Chromium headless desenha barra sobreposta: `offsetHeight − clientHeight` dá 0 mesmo com `::-webkit-scrollbar` aplicado.
Zero ali não prova que a barra sumiu nem que apareceu. Prova de "barra sempre visível" = elemento desenhado (trilho/marcador)
medido no print, ou o estilo calculado (`getComputedStyle(el).scrollbarWidth`).

## Playwright: `networkidle` nunca chega com `fetch(..., { keepalive: true })` (21/10/2026)
O Chromium não avisa o fim do pedido `keepalive` ao Playwright: o `goto` estoura 30 s mesmo com o servidor gravando certo.
Página que manda dado sozinha (formulário, rastreio) se mede com `waitUntil: 'load'` + espera pelo elemento, e o que
foi gravado se confere direto na API, nunca pelo "ficou ocioso".


## Conferir o publicado no WebKit, não só no Chromium (cliente de consultoria, 23/10/2026)
O `overflow-x: clip` no body segura no Chromium e NÃO no Safari do iPhone: uma entrada animada que desloca peças ±48 px
para o lado fez o Workshop rolar 18 px de lado só no iPhone (o medidor em Chromium dizia lateral 0). Toda seção própria
leva `overflow-x: clip` (só o eixo x, a sobreposição vertical continua) e o publicado passa por WebKit em iPhone 13
(scrollWidth − innerWidth = 0, vídeo tocando). Vídeo em Cloudflare Pages entra por blob (Pages não atende Range).

**Mostrar no celular (mesma rede):** Vite com `--host 0.0.0.0` e a URL `http://<ipconfig getifaddr en0>:PORTA`.
Se o front chama a API por `http://localhost:3333`, no celular isso é o próprio celular e o login quebra: pôr a
base da API relativa (`VITE_API_URL=/api/v1`) passando pelo proxy do Vite, e testar o login pelo IP antes de
mandar o link *(29/10, DevCourse)*.


## Revisar acervo: "repetida" e "faixa preta" se confirmam olhando (29/10/2026, portfólio)
- **Foto parada + a animação dela não é duplicata a apagar às cegas, e variação de cor não é repetida.** Ele: "o
  primeiro é uma imagem, o segundo é o vídeo que eu fiz… deixa só a peça animada"; NOT HANGOVER rosa/roxo "são três
  sabores, peças diferentes". Hash perceptual acha o par; a decisão é: foto + vídeo da mesma peça → fica o vídeo;
  sabores/cores → ficam todos.
- **Faixa preta: tarja é preto CHAPADO (luminância ≈ 1, desvio ≈ 0); fundo escuro de arte fica em ~10 com textura.**
  Limiar "< 12" marcou 17 falsos de 19. Vídeo se mede no arquivo inteiro (`cropdetect` com `reset=0`), nunca num
  quadro: cena escura vira "tarja" falsa.

## Apresentação se confere apresentando (06/11/2026, decks do programa de aceleração)
Rolar a página não mostra o que quem apresenta vê. `apresentacoes-cliente/_scripts/percorrer.mjs` aperta → (PageDown no
celular), espera a coreografia e fotografa cada parada em 1366×768 e 390; folha de contato de todas. Foi o que achou a
lâmina que não cabia, o logo fixo em cima do título e a foto na proporção errada, que a rolagem contínua escondia.

## HTML → Figma pela captura (`generate_figma_design`): três perdas silenciosas (13/11/2026, comparativo de culturas)
- `clip-path` não chega ao Figma: o chanfro sumiu. Fazer o corte com um quadrado da cor do fundo girado 45° dentro de caixa `overflow:hidden`.
- A Inter do Figma é mais larga: texto de largura fixa requebra uma linha a mais e encavala. Antes de capturar, travar as linhas
  (`<br>` + nowrap, medindo palavra a palavra dentro de um `<span>`) e gerar o PNG no MESMO modo. Botão apertado ainda corta → `resize` no Figma.
- Conferir o screenshot do Figma lado a lado com o PNG antes de dizer que está lá.

## Servidor de dev que grava arquivo dentro da raiz do Vite (17/11/2026, diagnóstico na call)
- API local que guarda dados em JSON dentro do projeto faz o Vite recarregar a página inteira a cada gravação: o estado da
  tela some e o screenshot do Playwright estoura o tempo. Pôr a pasta em `server: { watch: { ignored: ['**/_dados/**'] } }`.
  Sintoma para reconhecer: o mesmo GET dispara duas vezes logo depois de cada PUT.

- **Pedido em etapas ("primeiro a LP, depois os criativos"): a etapa 1 rodando e medida = mandar o link NA HORA, antes de
  abrir a etapa 2.** *(21/11, evento fechado: "espera os criativos, me manda o link do site primeiro")*

## Ele pode estar no celular (Remote Control): entrega é LINK que abre no telefone (24/11/2026)
"Não tô conseguindo visualizar… eu tô com o remote control, não tô no meu Mac." Caminho local, `open -R` no Finder e anexo do chat
não chegam a ele. Entregar por página privada no claude.ai (Artifact) com o arquivo publicado ao lado. O Artifact não serve `.zip`
e o `downloads.save` não aceita `.mp3/.ogg`: o ZIP se monta na própria página (JSZip 3.10.1 do cdnjs) e sai pelo `downloads`.
O conector do Google Drive daqui está na conta de OUTRA pessoa (Chaidys): não serve para entregar a ele.
