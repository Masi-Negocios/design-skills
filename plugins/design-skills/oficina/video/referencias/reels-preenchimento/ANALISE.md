# Reels de referência: edição com preenchimento generativo e legendas "diferentes" (05/10/2026)

Mandados por ele como "o nível de edição que eu quero". Arquivos nesta pasta; folhas em `analise/`.

## Reel 1 · DeC-xCeMrS6 (28 s, "Raw / Edited", portfólio de editor)
Pares de ~2 s cru → ~2 s editado. O que a edição faz (segundo exato no reel):
- **Quadro aberto por preenchimento generativo** (2,0 s, 10,3 s, 14,0 s): a pessoa sentada fica menor e o estúdio/cenário
  continua em volta; o espaço que sobra (em cima) recebe a tipografia.
- **Palavra gigante ATRÁS da pessoa** (10,5 s "sell", 18,2 s "LEG", 14,2 s "Life"): a pessoa recortada passa na frente da letra.
- **Tipografia mista:** palavrinhas leves em volta ("Make … better", "Nobody cares what you") + a palavra-chave pesada e
  colorida + às vezes um script ("Looking", "Day", "California"). Caixas em pílula/balão ("This one tip").
- **Entrada:** a palavra vem desfocada com brilho forte e assenta nítida (2,5 s "Scripts" vermelho), quadradinhos de glitch
  em volta, letras do "BOMB" uma a uma (6,8 s).
- **Cartões flutuando** com desfoque de profundidade: fotos de galeria, ícone de app com "?", cartão com selo (3,0 s, 11,5 s, 22,5 s).
- **Troca de luz/cor do fundo** (6,2 s noite quente; 22,2 s verde-oliva; 26,2 s azul): a pessoa recortada sobre fundo regradeado.
- **Passagens:** chicote com borrão (6,0 s, 14,75 s), negativo de 1 quadro (10,0 s), a cena encolhe e vira cartão (15,0 s),
  a câmera sobe revelando o cartão de cima (11,5 s).

## Reel 2 · DaFaIEGIFvx (45,5 s, "Before / After", o "depois" ao lado)
Uma tomada de cabeça falante (podcast, microfone), sem corte de cena; tudo é camada por cima:
- **Legenda em cacho:** UMA palavra grande com brilho ("look", "think", "animations") e as pequenas espalhadas em volta,
  atrás do microfone; a grande entra DESFOCADA e foca (34,2 → 34,6 s).
- **Neon** com rabisco à mão em volta ("nothing like what i see on insagram", 2,2 s) e **zoom fechado no rosto deixado de lado**.
- **Blocos de ícone 3D** (losangos com "?") que pulam na batida (4,6–5,4 s).
- **Capítulos:** fundo marinho, número gigante apagado ("1", "2", "3"), ícone com brilho e o título (5,8 s, 20,4 s, 30,2 s).
- **Fundo muda de cor por trecho** (roxo → vermelho em 17,8 s).
- **Lista em botões** que entram desfocados de baixo e empilham ("vignette / blurs / aberration / noise / posterize", 37,4–40,2 s).
- **O vídeo encolhe numa moldura** com objetos 3D flutuando (olhos, 9,4–11,0 s).

## Teste feito (colega, DJI_0005) · `<oficina>/projetos/colega-preenchimento/`
- Nenhum vídeo do colega tem câmera parada (medido: o DJI_0005 deriva até 140 px). Solução: rastrear a câmera (ORB no teto e
  janelas) e estabilizar no quadro estendido (`mundo.py`); o preenchimento generativo foi feito no Photoshop por script
  (`plate/gerar.jsx`, `syntheticFill`).
- Máscara do colega pelo Vision (`bin/mascara.swift`, sai em 540x960) → texto atrás dele no After.
- Montagem no After por script (`ae/`), som em `som/mixar.py`. Entrega: `colega-teste-v1.mp4`.
