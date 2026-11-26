# Filme de motion (sem pessoa falando)

Manifesto, anúncio animado, abertura, trailer. Antes: `<oficina>/REGRAS-MOTION.md` INTEIRO, `REGRAS-SOM.md` §2
e o arquivo da marca (`<casa>/marcas/<cliente>.md`, seção de filmes se houver).

## Antes de desenhar qualquer coisa

1. **A promessa do cliente em uma linha**, e cada cena conferida contra ela (regra 40). Copiar o formato de uma
   referência não autoriza copiar a promessa dela.
2. **Só copy aprovada** (landing, deck, site). Frase de apoio inventada sai. Nomes e horários de tela são ilustrativos.
3. **A trilha vem primeiro.** Ela é a grade do filme. Ele manda a faixa, ou eu proponho o clima em uma linha, digo
   o custo e gero com o ok dele. Nunca sintetizar por código. Medir BPM e fase no áudio, pelos ataques do bumbo.
4. **Formato decide o mundo**: 16:9, 1:1 (2160²) e 9:16 pedem composições diferentes. Trocar de formato depois é
   recompor os mundos, avisar antes.

## Onde fazer

| caminho | quando | molde |
|---|---|---|
| página GSAP renderizada | padrão: rápido de iterar, medido por ferramenta | `exemplo-manifesto-motion/` |
| página e depois After | ele quer o `.aep` para mexer | `exemplo-manifesto-motion/ae/` (ver `after.md`) |
| direto no After | ele pede "faz no After" | `exemplo-prompt-motion/` (ver `after.md`) |
| 3D de verdade + DOM | objeto 3D em cena (aparelho, produto) | `exemplo-ia-liga/` (WebGL e CSS3D sob uma câmera) |

## Filme em página: a estrutura

- `index.html` + `js/filme.js`. A página expõe `irPara(t)`, `DURACAO`, `sonda(t)` (câmera `{x, y, z}` e tudo o
  que se move, em px) e `cortes()`. Timeline GSAP pausada; o tempo é seek.
- Linha do tempo escrita em **batidas**: `B(k) = fase + k × período`. Nada em segundos soltos.
- **Um mundo só.** O que vem depois mora ao lado, embaixo ou DENTRO do que está na tela (escalas aninhadas), com o
  fundo de chegada já existindo no mundo de saída. Montar o mundo encaixado antes de animar.
- **Câmera** (`camera()` de `exemplo-manifesto-motion/js/filme.js`):
  - `.vai(pose, batida, duração)`: gesto `G(.5, .9)`, pico a 32% do tempo em cima da batida, 0,5 a 0,85 s;
    o resto vira continuação lenta no MESMO sentido até o pico do gesto seguinte (uns 30 px/s);
  - `.sai(desloc, t0, corte)`: acelera (`u³`) e corta no pico; `.entra(desloc, t0)`: nasce no pico e freia
    (`1 − (1 − u)⁴`), mesma velocidade e sentido de quem saiu;
  - corte sempre entre dois quadros: `corte(t) = (round(t × 30) − 0,5) / 30`;
  - a entrada do conteúdo começa 0,12 a 0,14 s ANTES do corte, senão o plano nasce vazio.
- **A câmera entra no elemento** (o elemento não cresce); clique vira passagem; zoom reto pelo centro do elemento.
- **Texto** por palavra na batida ou na fala, bloco ancorado pela base, objeto parado. Cada ideia inteira e nítida
  por pelo menos 0,4 s. Margem de 90 px em todo quadro, inclusive durante o zoom.
- Tudo o que se move por tween ou `clip-path` entra em `c.obj` da `sonda()`, senão a ferramenta não mede.
- Render: Playwright quadro a quadro com subquadros (obturador de 180°; 16 amostras, 32 acima de 3.000 px/s, 48
  acima de 9.000; base 32 para peça que anda por tween). `node render.mjs`, uns 5 min para 27 s.

## Ordem de trabalho

1. Trilha e grade de batidas medidas.
2. Roteiro em batidas: uma linha por plano (batida · o que se vê · de onde a câmera vem e para onde vai).
   Storyboard (regra 44) no molde de `exemplo-reels-quem-somos/storyboard/` (`CENAS` com `a`, `b`, `q(t)`; `BAT`; `DUR`),
   já com o **animatic**: duas linhas no `index.html` e ele toca com a música, cada peça do quadro entrando numa
   batida, a agulha correndo na linha do tempo. Ele aprova as cenas E o ritmo antes de eu produzir.
   ```html
   <script src="<caminho relativo até a oficina>/node_modules/gsap/dist/gsap.min.js"></script>
   <script src="<caminho relativo até a oficina>/ferramentas/animatic/animatic.js" data-musica="<trilha>"></script>
   ```
   Peça entra na ordem em que `q()` desenha (peça 0 no corte, uma por batida); `batidas: [0, 2, 3]` na cena muda a
   ordem, `anim(tl, pecas, B)` dá coreografia própria. Servir a pasta por http (o `fetch` da marca não roda em
   `file://`). MP4 para mandar a ele: `node bin/animatic.mjs <url>` (fica ao lado do storyboard).
3. Mundo montado e parado, conferido em capturas (`node espiar.mjs b "0,4,8"`).
4. Câmera, plano a plano, com o gráfico aprovando (`grafico-velocidade.mjs`).
5. Texto e objetos nos tempos.
6. **Render de rascunho e mostrar a ele.** Não segurar esperando polimento.
7. Conferência (abaixo), correção, entrega em `<salvos>/<dia> nome/` (com música, só música se houver
   efeitos, e mudo quando ele for montar por cima).

## Conferência (barata, sem agente)

```
cd <filme> && node <oficina>/bin/grafico-velocidade.mjs http://127.0.0.1:<porta>/?render
python <oficina>/bin/parado.py saida/final.mp4
ffmpeg -ss A -t .6 -i saida/final.mp4 -vf "scale=320:-1,tile=9x2" corte-A.jpg     # cada corte, quadro a quadro
ffmpeg -i saida/final.mp4 -af ebur128=peak=true -f null -                           # −14 LUFS, pico ≤ −1 dBTP
```

O gráfico reprova parada, plano sem pico, corte descasado e vai e volta. Abrir `capturas/velocidade.png`: um
pico em cada batida em que algo acontece, nenhum patamar comprido.

O que a ferramenta NÃO vê e eu meço no quadro (seção 5 de `REGRAS-MOTION.md`): tempo de leitura de cada frase,
margem até a borda durante o zoom, forma que encolhe e cresce entre planos, quadro fantasma no corte, rastro
serrilhado, batida contra o bumbo no áudio, fim morto. E a lista do que ele já aprovou naquele filme (seção 6):
confirmar que nada foi desfeito.

## Cópia fiel de uma referência

Oito cópias foram reprovadas por olhar o original em folha pequena. O método que funcionou
(`<oficina>/desafios/responda2/`):
1. Uma cena por vez, 2 a 3 s, aprovada antes da próxima.
2. Original em tamanho real, quadro a quadro, naquele trecho.
3. Movimento medido: registro de imagem entre quadros (ORB + RANSAC) → uma matriz de câmera por plano; onde o
   rastreio engana (troca de letra, colunas em sentidos opostos), a câmera sai das bordas medidas. Zerar a rotação
   que vier de borrão. Elemento solto ganha tabela por quadro.
4. Cor por conta-gotas e tamanho de cada elemento em proporção do quadro.
5. Comparar por diferença de imagem e com os dois vídeos empilhados em movimento antes de mostrar.
6. Não acrescentar efeito que a referência não tem (se ela não tem motion blur, a cópia também não).

Ferramenta genérica para os passos 1, 2 e 5 (`<oficina>/bin/comparar.mjs`, 05/10):
- `--cenas` corta a referência nas cenas reais (detecção de corte do ffmpeg, limiar 0,18; clarão de menos de 0,2 s
  não abre cena). É a lista "uma cena por vez".
- Sem flag, abre a página: os dois vídeos andam no relógio da referência (a cópia acompanha pela velocidade), ←/→
  quadro a quadro, `l` laço na cena, `z` lupa que segue o mouse nos dois ao mesmo tempo (o recorte ampliado da 42b),
  `2` diferença, `3` cebola, `4` cortina, `,` `.` desloca a cópia um quadro (acha o atraso de 1 quadro). Embaixo
  das cenas, a curva da diferença: o morro é onde a cópia foge.
- `--dif` dá o mesmo número em texto (média por cena, 10 piores quadros) para eu conferir sem abrir nada.
- Para capturar no Playwright: `?q=120&modo=dif&z=2`, `await irPara(q)` espera os dois vídeos assentarem.
- Diferença alta não reprova cópia que troca conteúdo e cor de propósito; aí vale a lado a lado e a cortina.
  Cópia com tempo remapeado (`warp.js` do `exemplo-motion-2`) não casa quadro a quadro.

## Colagem 2,5D (cenas geradas)

Mecanismo aprovado ("perfeito", `video-colagem/cenas/c04-5h/`): imagem gerada com planos separáveis → máscara de
cada elemento → fundo limpo atrás de cada recorte → câmera 2,5D com dois nulos → VCR e grão em pós. Textura de
retícula por cima de foto foi reprovada. Passo a passo e as três broncas (recorte que fica no fundo, camada de trás
furada, objeto que descola de onde apoia) em `gosto-design/references/movimento.md`, "Colagem 2,5D". Geração de
imagem: agente `engenheiro-de-prompt` (o que já existe entra como referência, rascunho barato antes do final,
rosto real nunca gerado sem foto de referência).

Vídeo gerado como material: fundo chapado vira alfa pelo método de `exemplo-manifesto/_tratamento/alfa_video.py`; se a
câmera se mexeu ou não, decide o bbox da silhueta por quadro, nunca a folha de contato.

## Armadilhas

- Animatic (`animatic.js`) com destaque em `<span>` de fundo (bloco lima da works): o texto entra por palavra mas o fundo
  do span fica visível antes. CSS do storyboard: `.anm-tela .hl { background: none }` e o fundo em `.anm-tela .hl > span`.
- `visibility: visible` no filho escapa do pai escondido: esconder cena com `display: none`.
- Tween `yoyo` que começa antes de o anterior acabar deixa fantasma na tela.
- Crase dentro de comentário em template literal de shader quebra o build.
- Vídeo dirigido por scrub precisa de resposta 206 (Range): carregar como blob.
- Objeto estacionado fora do quadro aparece quando a câmera passa: invisível até a própria entrada.
- Texto gigante com a câmera acima de 1.500 px/s não se lê: a câmera chega antes e só acompanha o fim.
