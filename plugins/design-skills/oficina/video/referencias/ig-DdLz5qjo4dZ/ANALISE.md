# Referência de nível de edição · max.vfx (instagram.com/p/DdLz5qjo4dZ, 07/10/2026)

Mandada por ele como "esse é o nível de edição que eu quero". Pediu atenção a:

- aberração cromática pequena nos textos;
- animação com bounce, bem suave;
- lens blur com aberração cromática na ida para a inserção;
- textura no fundo.

A paleta do cliente de IA não precisa mandar na edição. Ele se importa com a capa, e a capa ele faz por fora.

Arquivo: `ref.mp4` (36,2 s, 1080x1920, 30 qps). É um post de portfólio: o vídeo editado roda num cartão inclinado
("After"), com o cru menor ao lado ("Before"), sobre fundo verde texturizado. Tudo abaixo foi medido DENTRO do cartão
(recorte 620x1125 em x 380, y 295; o cartão está a ~0,57 da escala real). Folhas em `analise/`.

## Estrutura (9 cenas pelos cortes do ffmpeg)

| tempo | o que é |
|---|---|
| 0,0–2,3 | pessoa + número "3" neon azul gigante no peito + "3 motivos…" |
| 2,3–6,5 | inserção escura: losango "1" de vidro preto, depois cartão de vidro com gráfico verde subindo e % contando (1% → 60%) |
| 6,5–13,0 | pessoa; legenda palavra por palavra; pílula vermelha com o valor contando (17K → 86K → 147K… muda de vermelho para laranja, amarelo e verde) |
| 13,0–15,7 | inserção escura: losango "2", cartão de vidro azul aceso |
| 15,7–17,7 | pessoa; palavras soltas; fumaça branca sobe de baixo e cobre tudo |
| 17,7–22,5 | inserções claras: fundo branco com sombra de janela em diagonal, cartões de foto com espessura (3D), título serifado itálico entrando letra a letra, etiqueta vermelha |
| 22,5–28,4 | pessoa + dois cartões de foto pequenos flutuando em volta |
| 28,4–32,5 | inserção escura: losango "3", casinha 3D que fica vermelha, selo "SALE" |
| 32,5–36,2 | pessoa + imagens 3D flutuando em cima |

Ritmo: pessoa e inserção se alternam a cada 2 a 6 s; capítulos numerados (1, 2, 3) em losango de vidro.

## Ida e volta da inserção (lens blur + aberração)

- **Saída da pessoa:** 5 a 6 quadros em que o quadro inteiro desfoca, num desfoque de lente crescente. O texto desfoca
  junto e sobe alguns px, e as bordas ganham franja vermelha e ciano. Depois vem o corte seco para a inserção (q 64–69 → 70).
- **Entrada da inserção:** fundo quase preto, e o objeto central (losango) nasce desfocado e foca em uns 8 quadros, girando
  levemente em Y.
- **Saída da inserção:** o conteúdo desfoca em 5 a 6 quadros, com franja cromática forte no texto branco, e corta seco.
- **Volta para a pessoa:** entra MUITO desfocada e um pouco maior, e foca em 3 a 4 quadros (q 196 → 200), assentando a escala.
- Não há chicote nem deslizamento: a passagem é foco (sai de foco → corte → entra em foco).
- Para o branco: fumaça branca (elemento de estoque) sobe de baixo e cobre o quadro em ~5 quadros.

## Texto

- Legenda da pessoa: Montserrat-like fina (peso ~400), branca, pequena, na altura do peito, centralizada.
- **Palavra por palavra:** cada palavra nasce cinza (~50%), desfocada, uns 12 px à direita e 15 px abaixo (escala do
  cartão; ~20/26 px em 1080), e sobe até o lugar em 5 a 6 quadros, clareando. A linha re-centraliza suavemente quando
  entra palavra nova (o bloco desliza para a esquerda).
- Destaque: segunda linha em negrito vermelho com brilho, e pílula vermelha brilhante com o número branco.
- **Aberração cromática:** franja vermelha e ciano de 1 a 2 px no branco e mais forte no vermelho. Fica sempre um
  pouco, e estoura na entrada e na saída.
- Brilho: o vermelho e o neon vazam um halo largo e suave (glow) sobre a pessoa.

## Bounce (medido)

Pílula do preço, altura do vermelho por quadro, a partir de 8,567 s:
46 → 78 → 93 → 103 → 105 (pico entre os quadros 4 e 8) → 92 → 85 → 82 (assenta no quadro 13, em 9,00 s).

- Ultrapassagem de ~28%, um único quique, sem voltar abaixo do tamanho final.
- Chega rápido (4 quadros), segura o pico e assenta devagar (5 quadros).
- Nasce com borrão horizontal (desfoque de movimento) e o número conta enquanto cresce.

## Textura e acabamento

- **Inserção escura:** preto com poeira, riscos e um facho de luz vertical suave (textura de grunge/filme), não chapado.
- **Inserção clara:** branco com sombra de janela/persiana em diagonal (luz de gobo) passando devagar.
- **Pessoa:** cor com contraste alto e sombras puxando para ciano; pele quente; nitidez alta; vinheta leve; franja
  cromática nas bordas do quadro (queda invertida: zero no centro, mais forte nas bordas).
- **Interface:** cartões de vidro escuro com borda acesa e gráfico neon (verde, azul), ícones 3D (losango, casa).

## Como reproduzir no After (o mapa)

| ref | After |
|---|---|
| lens blur na ida e na volta | camada de ajuste com `ADBE Camera Lens Blur` (raio 0 → ~40 em 5 q, ease-in; volta 40 → 0 em 4 q, ease-out) + escala 100 → 104 na saída e 106 → 100 na volta |
| franja cromática | "Desvios cromáticos para VR" ou três cópias R/G/B deslocadas ±2 px (Alternar canais), mais forte quando o blur sobe; queda invertida no quadro |
| palavra por palavra | UM texto por frase, animador (posição +20/+26, opacidade 45%, desfoque 8) com Seletor de expressão por palavra no tempo da fala, 6 q |
| bounce da pílula | escala por chave assada: 0 → 128% em 4 q, segura 3 q, 100% em 5 q, sem passar abaixo; borrão de movimento ligado |
| texturas | grunge/poeira e luz de janela de pack real (nada desenhado), em Adicionar/Multiplicar, andando devagar |
| glow | `ADBE Glo2` no texto vermelho e na pílula (limite baixo, raio largo) |
