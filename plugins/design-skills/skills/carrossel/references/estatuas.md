# Estátuas do miolo

Biblioteca: `<carrossel>/assets/estatuas/*.webp` (recortadas, luz de cima à esquerda). Usar a biblioteca antes de
gerar. Estátua nova quando o sentido da tela pede (o objeto da história: proteína, tabuleiro, DVD, volante…).

## Pode / não pode

- **Só figura de corpo inteiro, com braço ligado ao corpo.** Busto segurando objeto é proibido ("essa estátua não tem
  braço e tem mão, não usa ela", 05/10): fora `busto-celular`, `busto-relogio`, `busto-tablet`, `busto-contrato`,
  `telefone`, `selfie`, `dinheiro`, `mao-*` soltas. Pedestal com busto: reprovado (30/09).
- **Cara de estátua clássica**: olho de pedra liso, traço grego/romano idealizado, cabelo esculpido.
- Objeto de hoje em cobre rose-gold (notebook sem logo, celular, controle, volante, monitor).
- Estátua sozinha na página: topo abaixo do fim do texto (~y 960); estátua que cruza emenda: o corte cai num ponto
  medido (tabuleiro, notebook, entre duas figuras).
- **Tamanho (07/10, ele aumentou no Figma as que eu pus):** em pé ~300 px de largura (750–930 de altura); sentada à
  mesa ou em grupo ~750–900 px. 180–200 px em pé = "muito pequeninha".
- Em filme de motion a estátua foi reprovada inteira (01/10); isto vale só para carrossel.

## Gerar (Magnific, Seedream 5 Pro, 2k, ~100 cr)

Refs: `rgZCVtWxtc` (cobre do headset) + `xS2a8K1jfW` (mármore creme) ou `jUAuDhmLD0` (estátua sentada) ou
`xS2EMm5jfW` (grupo). Modelo de prompt:
> Studio photograph of a classical [Greek/Roman] marble statue of [quem], [pose inteira], full figure, both arms
> complete and attached to the body, [objeto] in copper rose-gold, the same copper metal as the headset in reference
> image 1. Classical statue face with blank carved stone eyes and idealized ancient features. Carved in exactly the
> same warm cream marble and sculptural style as reference image 2. The whole statue is inside the frame, empty margin
> all around, nothing cut by the frame. Camera straight-on, long lens. Plain seamless light grey studio backdrop. Soft
> diffused daylight from the upper left, no harsh shadows. Real photograph of a real museum sculpture with tiny pores
> and faint beige veins, not CGI, no glow.

Depois: `images_remove_background` → `motor/aparar.py <png> <webp>` → `motor/desfranjar.py <webp>`.

## Já gerados (05/10)

proteina, menino-xadrez, go, xadrez-maquina, dupla-3pcs, gaveta, sofa-controle, volante, dvd, lead-celular (moça
digitando), frustrado (mão na testa no notebook). 08/10: caixa (saindo com a caixa, notebook e planta em cobre) e balanca
(mulher com balança de cobre, preço/valor). Da biblioteca antiga, de corpo inteiro: preocupado, sentado,
mesa-dormindo, mesa-relaxado, em-pe-contrato, em-pe-notebook, em-pe-telefone, atendente, ligacao-feliz, surpreso,
musas-banco, trio-dennys.

## Estilo preto e branco (07/10, refs dele: busto de pedra com VR e com celular)

Refs em `<carrossel>/assets/refs/estilo-pb/` (Magnific `CqybumeEEy` VR, `cpHeTzX0eP` celular). Biblioteca em
`assets/estatuas-pb/` (pensador, fone, notebook, curriculo, celular, cansado, atendente, ligacao) e capa
`assets/capas/altman-pb.webp`. Primeira peça: `pecas/p7-pb` (sala escura do começo ao fim, coluna `coluna-jonica-pb`).

- Seedream 5 Pro, 3:4, 2k, as duas refs como `image`. Prompt: "Black and white studio photograph of a classical Greek
  marble statue of [quem + gesto + objeto]. Bust cut at the waist, both arms complete and attached to the shoulders,
  the complete bust with both shoulders inside the frame and empty black space on the left and the right. Exactly the
  same photographic style as reference images 1 and 2: the same grey weathered stone with pores, chips and fine
  cracks, the same hard light from the upper left, the same pure black background, monochrome, high contrast, deep
  blacks, fine film grain. Classical statue face with blank carved stone eyes… Real photograph… not CGI, no text."
- Mulher sempre com túnica cobrindo o peito (saiu nua uma vez). Microfone duplo é defeito comum: conferir.
- Capa: Nano Banana Pro editando a capa aprovada do Altman (`eIKzsXGdqL`) com a ref VR: "change only the photographic
  style…"; a versão com pontinhos na pele foi descartada.
- Recorte: o bloco de pedra some no `remove_background`; cortar a imagem na base do objeto e apoiar na borda da página.
- Busto encosta num lado do quadro: o corte fica atrás da coluna ou na borda final do panorama, e o texto vai para o
  outro lado da página. Anel terracota atrás da cabeça funciona como auréola.
