# Levar um carrossel pronto para o Figma, editável (07/10/2026)

Primeira vez: P13, P7 e P14 (arquivo `7rwi5zOy3rkRvtbtdUniYD`, página "Padrão do cliente de IA · P13 · P7 · P14"). O painel do Figma
saiu igual ao render (comparado lado a lado) e com tudo que ele edita solto: texto, faixas, estátuas, rostos, colunas,
prints, logos. Antes de qualquer `use_figma`: carregar a skill `figma:figma-use`.

## Como fica no Figma

- Um frame por carrossel = o panorama inteiro (N × 1080 por 1440), com **fatias** `P13-01…` prontas para exportar em
  PNG 1x. Título acima do frame dizendo como exportar.
- Por baixo, `fundo · NN`: imagem travada de cada página com o que não muda (salas, anéis, disco, linha do horizonte,
  fundo da capa e a continuação dela na página 2).
- Por cima, na ordem do HTML: `capa · rostos e luz` (rostos + luz laranja em soft light + sombra do pé), `textura da
  capa`, faixas (auto layout, uma camada de texto por cor, contorno de 1,5 px por fora no Anton, textura de papel em
  soft light), estátuas e colunas (sombra como drop shadow), textos (Anton/Montserrat com `textCase UPPER`, cor por
  trecho), notas, rosca/ciclo (SVG), grade, prints girados, logos (SVG) e `grão (travado)` em overlay 16%.

## Passo a passo

1. `node motor/render.mjs <peca>` (gera a continuação da capa) e conferir.
2. `node motor/extrair_figma.mjs <peca>` → `figma-p13-p14-p7/figma/<peca>/camadas.json` + `fundo-NN.jpg`.
3. `python3 motor/gerar_figma.py <peca> "<SIGLA · nome>" <y>` → `chamada-01.js` (~25 mil caracteres) e
   as imagens em PNG no tamanho de uso. Trocar `__PAGE__` pelo id da página (criar a página antes, numa chamada só).
4. Mandar a chamada no `use_figma` (o código vai inteiro no parâmetro; ler o arquivo e colar).
5. Listar os retângulos reservados (preenchimento cinza 35%) com id e nome; somar `_textura · papel` (fica escondido).
   Casar nome → arquivo (`arquivos.json`) e subir com `upload_assets` em lotes de até 60, **POST de bytes crus**
   (`enviar.py`; multipart renomeia a camada).
6. Acabamento numa chamada: `motor/acabamento_figma.js` (textura de papel nas faixas TILE 0,78 SOFT_LIGHT, grão TILE 1
   travado, textura da capa TILE 1,6, fundos travados, seta da capa em terracota).
7. `get_screenshot` do frame (maxDimension 4000) ao lado do `saida/<peca>/panorama.png`.

## Armadilhas que já morderam

- Figma desconectado: pedir para ele rodar `/mcp` → figma → Authenticate (fica salvo). Link de OAuth colado no chat
  expira em minutos e o código chega vencido (08/10).

- Texto com ícone dentro (legenda com quadradinho, rótulo da nota em flex): a posição x vem dos glifos do próprio
  texto, não da caixa, e só dos nós de texto que não estão num filho de bloco (`extrair_figma.mjs`).
- Sombra da coluna estava no fundo achatado E como drop shadow: esconder `.coluna-sombra` no fundo.
- Rosca: círculo com tracejado vira traço pontilhado no Figma; o extrator troca por arco (`path`).
- Rosto espelhado (`data-flip`): o PNG já sobe espelhado.
- Faixa da capa no Figma cresce para a direita quando ele edita (auto layout); no HTML ela é centrada em x 550.
