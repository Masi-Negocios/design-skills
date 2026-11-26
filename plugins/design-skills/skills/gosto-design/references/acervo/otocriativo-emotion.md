# OtoCriativo "eMotion" (CENDAP, Open Manager) — https://www.otocriativo.com.br/#/projeto/cendap

**Segmento:** reels de produto digital (motion UI com locução) · **Estudado em:** 01/10/2026
**Veredito em uma linha:** a fala dita a imagem, palavra por palavra; a tela nunca congela, e cada troca nasce
de uma forma da cena anterior. Estudo completo e medidas em `<oficina>/referencias/otocriativo/ESTUDO.md`.

## Ideia forte
Cada palavra-chave da locução é a tela naquele quadro: texto gigante pousando 0–4 quadros antes da sílaba,
cercado de palavras pequenas e pílulas, sobre fundo claro de uma cor só.

## Hero
Pergunta-gancho de 3 s cujas palavras viram cena uma a uma ("De forma.." → inundação vermelha "Rápida!" →
cartão "Clara" → explosão 3D escura em "complicação"). O "Conheça a X" chega aos ~4 s.

## Espinha
gancho (3 s) → "Conheça a X" → uma funcionalidade por frase, uma cena por frase → "Tudo isso integrado…" →
assinatura → URL sozinha → símbolo, com a música subindo 14 dB quando a voz sai.

## Truque técnico
Alight Motion no iPad (chaves, borrão de movimento nativo, desfoque e zoom radial), telas no Figma, som no
GarageBand. Sete transições repetidas: inundação de cor (3–4 quadros), a tela vira cartão, forma vira o
próximo elemento (círculo → "." de "ponto"), maré diagonal, desfoque até o branco, chicote com borrão
direcional, zoom radial no golpe. Texto deriva de 0,7 a 1,4% de escala/s depois de pousar. Três
profundidades por cena (bokeh na frente, assunto, linhas finas atrás).

## Tipografia e cor
Uma sans geométrica em vários pesos; hierarquia dentro da frase (palavra de ligação pequena, chave gigante,
pílula). Cor da marca + branco + a mesma cor diluída; fundo claro 93–100% do tempo; um único momento escuro.

## Roubar
1. A palavra-chave da fala vira a tela, no quadro dela, com as palavras de ligação pequenas ao redor.
2. Toda troca sai de uma forma que já está em cena (o círculo vira ponto, a cruz vira fundo, o cartão encolhe).
3. Som: a cama da música a −8,5 dB da voz, e não a −20. O riser sobe 0,8 s até o pico visual. Thump no começo
   de cada inundação. Ding e clique de interface. A música abre quando a voz sai.

## Não copiar
A mão-cursor e os assets dele, o "contador de px" do Figma como muleta em toda peça, e o master a −10 LUFS
sem testar no nosso fluxo. As cores e as fontes vêm da marca do cliente, nunca das dele.
