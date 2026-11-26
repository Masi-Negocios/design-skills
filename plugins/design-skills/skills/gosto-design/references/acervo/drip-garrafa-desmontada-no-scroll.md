# DRIP, garrafa desmontada no scroll (Short "Can you believe Claude did this?") — youtube.com/shorts/A2b8F0IdbVo

**Segmento:** produto físico (garrafa UV-C) · **Estudado em:** 05/09/2026
**Veredito em uma linha:** o modelo Apple AirPods: produto gira, se desmonta e a página troca de cor, com etiqueta + número pinados ao lado.

## Ideia forte
Cada atributo do produto vira um movimento do objeto: "Sleek" (gira), "Stainless 600ml" (tampa sobe), "Long lasting" (tampa flutua), "USB-C" (macro da tampa), "5000 mAh" (ícone de carga em roxo sobre a tampa), "99%" (fundo vira azul UV). O escuro do herói (0 s) vira bege (1,4 s) e azul (10 s).

## Hero
Garrafa deitada em superfície escura, título "The Future of Hydration". A luz muda no primeiro scroll: o próprio fundo anuncia que a página é uma cena.

## Espinha do scroll
7 capítulos em 11 s de vídeo: um par etiqueta + valor por capítulo, alternando lado esquerdo/direito. Sem seção de texto longo.

## Truque técnico
Sequência de imagens pré-renderizada (3D) em canvas, scrub com GSAP ScrollTrigger; a cor de fundo é tween de CSS sincronizado ao mesmo progresso. A UI (ícone de carga) é overlay HTML, não está no render.

## Tipografia e cor
Grotesca, etiqueta pequena + número grande. Fundo muda por capítulo (escuro → bege → azul) e é isso que marca o ritmo.

## Roubar
- O par etiqueta + número pinado ao lado do objeto, um por capítulo, alternando lados.
- Fundo que muda de cor com o progresso: capítulo novo sem cortar a cena.
- Overlay HTML por cima do render para o que precisa ser nítido (ícone, número).

## Não copiar
- Sete capítulos em sequência única pesa; para o cliente de IA, dividir em cenas de 5 s com pontes.
- Fundo claro no meio: o cliente de IA é escura; a mudança pode ser de temperatura, não de claridade.
