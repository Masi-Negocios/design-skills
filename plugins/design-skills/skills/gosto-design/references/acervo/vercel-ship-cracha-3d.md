# Vercel Ship — crachá 3D do evento — https://vercel.com/blog/building-an-interactive-3d-event-badge-with-react-three-fiber

**Segmento:** conferência de tecnologia · **Estudado em:** 14/10/2026 (post técnico + discussões)
**Veredito em uma linha:** a inscrição vira um objeto pessoal: um crachá pendurado num cordão com física, arrastável,
com o NOME da pessoa, que ela compartilha; a mecânica de evento mais copiada da internet.

## Ideia forte
O ingresso é um objeto físico na tela, com o nome de quem se inscreveu. Status + compartilhamento orgânico.
## Truque técnico
React Three Fiber + Rapier (corda com juntas físicas), modelo do crachá em GLB, nome em Text3D, textura do cordão; em
2025 deixaram a pessoa desenhar o próprio crachá com IA. Custo: WebGL + física, pesado para notebook fraco e para o
celular (no celular, versão 2D).
## Roubar
1. O fim do formulário entrega um crachá com o nome (prêmio + propaganda: baixar/postar).
2. O objeto obedece ao mouse (arrastar, balançar) e assenta: micro-momento memorável sem loop.
## Não copiar
O 3D em tela cheia no herói em máquina fraca; no celular vira imagem 2D com o nome.
