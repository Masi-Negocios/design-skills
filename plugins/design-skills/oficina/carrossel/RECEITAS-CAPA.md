# Receitas da capa do carrossel do cliente de IA

Execução que funcionou (e o que falhou) na capa com rosto famoso virando estátua. A regra de marca mora em
`<casa>/marcas/exemplo.md`; aqui fica só o como. Saiu da ficha da marca na faxina de 06/10/2026.

## Rosto: a receita que vale (v4/v5, 05/10)

1. Nano Banana Pro EDITANDO a capa aprovada do Altman v3 (Magnific `eIKzsXGdqL`) como ref 1 e a foto real frontal da
   pessoa como ref 2: "Replace the man in image 1 with the man from image 2… keep everything else exactly the same".
   Sai o mesmo efeito, o mesmo enquadramento e o rosto centralizado.
2. A troca traz os cachos do Altman junto. Depois dela, editar a imagem SÓ com ela mesma como ref, trocando o cabelo de
   mármore pelo corte real (careca → crânio liso de busto romano careca; curto → curto). Repetir a ref da capa traz o
   cacho de volta.
3. Conferir os 5 rostos lado a lado ANTES de mostrar. Rosto rachado ao meio ou casca de ovo: refazer só ele.

Reprovadas: busto separado + junção em Python (v3, "parece ovos", rosto de perfil e deslocado); gerar do zero com a capa
do Altman como ref de estilo (o Zuckerberg saiu Altman ruivo); mármore forte com divisa visível; pele rachada no rosto
todo com mosaico de lascas ("casca de ovo").

## Enquadramento

- Recorte cheio 1792×2400 na MESMA posição da capa do Altman (rx -195, ry -181, rw 1451). Medir pela largura da cabeça
  falha com careca (cabeça estreita = rosto gigante).
- Rosto sangra no chão e na borda direita: conferir base > 1440 e direita > 1080.
- Boca nunca atrás da 1ª faixa (y 888); o queixo pode encostar.

## Capa → página 2

- O círculo de dentro da capa invade a página 2 como forma cheia (lente de ~160 px com o traço). O render fotografa a
  capa pronta e estende a coluna de pixels da borda (`motor/continuar_capa.py`); o rosto se dissolve no fundo nos
  últimos 120 px ANTES da emenda. Molde em `motor/capa.js`.
- Texto da página 2 nunca em cima da lente (x < 200 nas linhas do círculo).
- Nicho na emenda E come a página vizinha a partir de x 553.

## Faixas e tipografia

- Peso medido na capa dele (01/10): Anton 136 px, tracking -0.03em, contorno de 3 px, padding 4/22, faixas se
  sobrepõem ~7 px com a de cima jogando sombra na de baixo. Centradas no eixo x≈550, retas.
- Até 11/12/13 letras por linha na faixa (senão encolhe).
- Acento do Anton (Í, É) na 2ª linha bate na letra de cima: entrelinha ≥ 1,14 ou quebrar para a palavra acentuada
  ficar na 1ª.

## Montagem

Carrossel de história: `motor/montar_hist.py` + `motor/roteiros_hist.py`. Histórias e fontes em `historias/`.
