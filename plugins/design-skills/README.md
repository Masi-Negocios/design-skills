# Design Skills

Estúdio de design e de vídeo para o Claude Code: 13 skills, 18 agentes, quatro ganchos e duas oficinas (vídeo e
carrossel). Landing page, site, marca, UX de plataforma, carrossel, reels com pessoa falando e filme de motion, com
tudo medido antes de mostrar.

Instalar: `/plugin install design-skills --marketplace Masi-Negocios/design-skills` (ou, no terminal,
`claude plugin marketplace add Masi-Negocios/design-skills` e `claude plugin install design-skills@design-skills`).

Depois de instalar, escreva **testar as design skills** para ver o que vem no pacote, **configurar o estúdio** para
preparar as suas pastas e, se for editar vídeo, a oficina de vídeo (Mac, `ffmpeg`, `node`, Python). Quando você pede
uma peça, o Claude mostra referências na conversa para você escolher, com o tom e a paleta da sua marca. Vídeo sai de dois jeitos: com o After Effects (melhor
acabamento) ou só com o Claude (mais fácil, com um resultado um pouco diferente, mais gráfico).

- `skills/` as skills (entram sozinhas pelo pedido)
- `agents/` a equipe que as skills convocam
- `hooks/` início de sessão, lembrete de vídeo e o ritual de aprendizado (desligam em `~/.claude/design-skills/config.json`)
- `oficina/video/` o motor de reels, os moldes de filme, as regras e as ferramentas de medição
- `oficina/carrossel/` o motor do carrossel panorâmico
- `ferramentas/anotar/` a camada de anotação por cima da página (plugin de Vite e servidor avulso)
- `workflows/estudio-marca.js` o projeto de marca em três fases com paralelismo
- `scripts/instalar.sh` o instalador que a skill `configurar-estudio` roda
- `estilos/` o catálogo de modelos e referências e as amostras em vídeo; `scripts/estilos.mjs` lista, grava e lembra a escolha

O que é seu (fichas de marca, leis próprias, acervo, projetos de vídeo) fica fora do plugin e sobrevive às atualizações.
Guia completo e licença na raiz do repositório.
