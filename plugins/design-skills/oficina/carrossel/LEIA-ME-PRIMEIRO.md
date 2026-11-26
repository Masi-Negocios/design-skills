# Oficina de carrossel: leia antes

Aqui está o MOTOR do carrossel panorâmico (uma composição larga fatiada em páginas 1080×1440, com elementos atravessando
a emenda) e as receitas de capa. O `README.md` descreve o sistema inteiro como o autor usa.

O que vem: `motor/` (montador, render, tratamento de imagem, CSS base e de elementos, gerador para o Figma), o
`README.md` e as `RECEITAS-CAPA.md`.

O que NÃO vem, porque é de cada marca: a capa molde, as estátuas e colunas, as texturas, os prints, as peças prontas
(`pecas/`) e os roteiros de exemplo do autor apontam para imagens que não estão aqui. O motor lê tudo de `assets/`:

    assets/exemplo-wordmark.svg     o wordmark da sua marca (o nome do arquivo é o que o motor procura)
    assets/capa-original.jpg        a capa molde
    assets/estatuas/  colunas/  texturas/  continuacao/  prints/  fontes/

Monte a sua biblioteca seguindo as receitas (as texturas de papel do autor são CC0, do ambientCG; as figuras são
geradas com referência, e isso gasta crédito: o Claude pede antes). A paleta, o CTA e os números aprovados vêm da ficha
da SUA marca (skill `marca`), não dos exemplos em `motor/roteiros_*.py`.
