# Heidelberg Materials CCUS — https://ccus.heidelbergmaterials.com/en/

**Segmento:** institucional industrial (captura de carbono) · **Estudado em:** 08/09/2026 (reel da Altra, `instagram.com/p/DcBqy4MRv0L`, e o site no Playwright)
**Veredito em uma linha:** uma nuvem de partículas só que vira, uma após a outra, garrafa, globo, mapa, frasco, lâmpada, corrente e anel; a matéria é a mesma, o objeto muda com o scroll.

## Ideia forte
"Uma coisa leva a outra" literal: o mesmo sistema de partículas brancas sobre fundo verde se rearranja no objeto de cada capítulo (o que a empresa captura, onde, o que vira). Não há corte, não há fade: as partículas se dispersam e se reagrupam. Reversível pelo scroll.

## Hero
Abertura em tela clara com o símbolo da marca dentro de uma folha, que vai crescendo até virar a "janela" para o mundo verde de partículas; um cartão branco ("Our CCUS mission") entra por cima com um interruptor.

## Espinha do scroll
Página com scroll próprio (Lenis, `scrollHeight` 0): abertura → cartão de missão → sequência de objetos, cada um com cartão/etiqueta ao lado; o áudio muda por capítulo (16 arquivos MP3 carregados).

## Truque técnico
Nuxt + Three.js + GSAP + Lenis. Modelos GLB (`intro_particles`, `token`, `level1`, `level1_object`, `icons`), matcaps em KTX2 (verde claro/escuro, branco), WASM. As partículas são amostradas da superfície de cada modelo e interpoladas entre alvos conforme o progresso; matcap dá o brilho. Custo: GPU o tempo todo (partículas + pós); não é para máquina fraca, e o site é pesado (16 MP3, 5 GLB, WASM).

## Tipografia e cor
Uma sans geométrica, cartões brancos sobre o verde. Verde de marca em três matcaps; partículas brancas.

## Roubar
1. **A continuidade da matéria.** O objeto novo nasce da matéria do anterior. No nosso caso a matéria é a fibra sage: o que se materializa nas cenas nasce das fibras, nunca "aparece".
2. **Cartão/etiqueta por objeto**, ao lado, com um controle vivo.
3. **Reversível**: subir o scroll desfaz a formação.

## Não copiar
- Partículas em tempo real com Three.js: fora para notebook fraco e screen-share. O mesmo efeito vem pré-renderizado no filme (as fibras do Seedance) e o site só troca quadro.
- Áudio por capítulo, WASM, GLB de megabytes.
- Scroll sequestrado sem altura de página.
