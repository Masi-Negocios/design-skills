---
name: gosto-design
description: Leis de composição visual e de front-end aprovadas ou reprovadas na prática com este usuário, ao longo de dezenas de landings, decks, dashboards e apps. Use SEMPRE que for criar, redesenhar, revisar ou polir qualquer interface (landing, hero, seção, card, grid, deck, dashboard, formulário), escolher tipografia, cor ou espaçamento, montar animação, ou julgar se um visual "ficou bom". Vale para qualquer marca ou cliente. Consulte antes da primeira linha de layout, e de novo antes de entregar.
---

# Gosto de design

Uma memória estética de verdade: cada lei aqui nasceu de um elogio específico ou de uma bronca real do autor do
pacote (o "ele" dos textos), ao longo de dezenas de peças. Não são "boas práticas" genéricas. É o ponto de partida:
o que VOCÊ aprovar ou reprovar entra nas suas leis, em `~/.claude/design-skills/leis/`, e vale acima da base.

**Duas obrigações:**
1. Ler antes de compor qualquer tela. Reler antes de dizer "pronto".
2. Fazer o conhecimento crescer: elogio ou bronca de quem usa vira lei em `~/.claude/design-skills/leis/`
   (`references/protocolo.md`). Antes de compor, ler a base daqui E as leis de quem usa, se a pasta existir.

Regra de marca (nome, paleta, logo, tom de um cliente específico) **não mora aqui** —
mora na skill `marca`. Trabalho de cliente carrega as duas. E quando o pedido é um projeto
inteiro (marca nova, reposicionamento, campanha), quem conduz é a skill `estudio`: ela
decide *o que* dizer, e estas leis decidem *como* a tela e montada.

A **arquitetura da página** também não mora aqui: a ordem das seções, a oferta e o
caminho da conversão vêm da skill `landing`; rotas, navegação e conteúdo de um site de
várias páginas vêm da skill `site`. Elas decidem *o que a página faz*; estas leis
decidem *como a tela é montada*.

## Onde está cada coisa

| Preciso de… | Arquivo |
|---|---|
| montar a tela: grid, vazio, tipografia, hierarquia, foto, estados | `references/composicao.md` |
| saber o que NUNCA fazer; catálogo de rejeições reais | `references/anti-slop.md` |
| animação, performance, armadilhas de motor | `references/movimento.md` |
| de onde vêm ícone, textura, fonte, componente, referência | `references/fontes.md` |
| como mostrar e validar o trabalho | `references/entrega.md` |
| escrever copy (e falar com ele) sem cara de IA | `references/voz.md` |
| como uma lei nova entra aqui | `references/protocolo.md` |
| landings reais já dissecadas | `references/acervo/INDICE.md` (base) e `~/.claude/design-skills/acervo/` (as suas) |
| as leis de quem usa (valem acima da base) | `~/.claude/design-skills/leis/*.md` |
| o estilo que a pessoa escolheu para a marca (referência, tom, cor, paleta) | bloco "Escolhas de estilo" de `~/.claude/design-skills/marcas/<slug>.md` (skill `escolher-estilo`) |

---

## As 12 leis que mais pegam

1. **Nenhuma linha órfã em grid.** Conte itens × colunas em TODO grid antes de
   entregar. Resto 1 → o último vira faixa cheia; resto 2 → viram meio a meio.

2. **Vazio precisa de régua.** Coluna de título nunca é um h2 solto num mar de branco.
   Fórmula: label de contexto + h2 display + parágrafo de apoio + um elemento vivo
   (CTA, contador, stat, controle). Quatro camadas, sempre.

3. **Toda lista vira metáfora espacial.** Bullet point é derrota: colunata, timeline,
   ledger, barras, degraus, órbita. Mas **procure na biblioteca antes de inventar a
   forma** — componente já aprovado vence diagrama novo, mesmo o bonito.

4. **Números são prova, não texto.** Stat citado dentro de parágrafo é desperdício:
   vira display gigante com count-up no scroll, com a fonte da prova ao lado.

5. **CTA nunca flutua.** Botão de oferta mora DENTRO de um card com borda, fundo e
   contexto (preço, prazo, o que acontece ao clicar). Nunca sozinho numa faixa vazia.

6. **Luz tem origem.** Gradiente ou glow em fundo escuro nasce ancorado numa BORDA
   (`at 20% 0%`, `at 80% 100%`) ou no objeto da cena. Mancha radial solta = rejeitada.

7. **Imagem nunca mostra borda quadrada.** Ou recorte com fundo transparente, ou
   máscara de fade. Em toda foto com gente, o rosto centralizado no frame —
   conferido renderizado, não no código.

8. **Texto é fluido, e o herói respeita a ALTURA.** Nada de `text-lg` fixo: todo nível
   em `clamp()`, corpo com piso de 17px. O herói compacta por `max-height`
   (860/740/680) para preço e botão nunca saírem da primeira dobra no notebook.

9. **Altura fixa é bug esperando acontecer.** Grid de fotos usa `aspect-[3/2]`, nunca
   `h-52`. Conteúdo variável usa `min-h` + flex. Ao alargar o container, escale o
   conteúdo junto — senão abre deserto.

10. **Nada aparece nem some seco.** Todo elemento condicional tem entrada E saída
    animadas. Movimento é acionado por scroll ou interação — nunca loop de fundo
    infinito (trava máquina fraca).

11. **Nada inventado de cabeça.** Forma, textura, ícone e gradiente vêm de fonte real
    (pack profissional, gerador, asset sob medida) ou de ideia aprovada ANTES de
    existir. Decorativo desenhado "na intuição" é a origem de todo AI slop.

12. **Referência que ele manda aponta UMA coisa — e quase nunca é a cor.** Separe se
    ele está apontando composição, mecânica ou cor. Paleta aprovada só cai quando ele
    manda derrubar.

---

## O teste final, antes de dizer "pronto"

- [ ] Contei itens × colunas em cada grid — nenhuma linha órfã
- [ ] Nenhuma coluna de texto solta num vazio sem as 4 camadas
- [ ] Todo número relevante em display, não enterrado em parágrafo
- [ ] Todo CTA ancorado num card de contexto
- [ ] Todo gradiente nasce numa borda ou num objeto da cena
- [ ] Nenhuma borda retangular dura em imagem; todo rosto centralizado
- [ ] Nenhuma altura fixa em conteúdo variável
- [ ] Tipografia em `clamp()`, corpo ≥17px — medido renderizado em 390 e 1920
- [ ] CTA dentro da dobra medido em 1920×1080, 1440×700, 1366×768, 1280×720
- [ ] Validado em **390 · 1280 · 1366×768 · 1920** (ele usa zoom alto: útil ~650–720px)
- [ ] Nenhuma animação de fundo em loop; `prefers-reduced-motion` desliga tudo
- [ ] Roda sem GPU dedicada, em notebook fraco e em screen-share
- [ ] Console limpo + typecheck passando + screenshot conferido
- [ ] Se é peça de cliente: checklist da skill `marca` também rodado

Um item falhando é entrega incompleta, não detalhe.
