# Estilos

O que a skill `escolher-estilo` mostra na conversa, na hora em que a pessoa pede um vídeo, uma arte ou uma landing. Não
existe página para isso: é uma lista no chat, completada por uma busca na internet feita na hora.

| arquivo | o que é |
|---|---|
| `estilos.json` | o catálogo: áreas, os dois jeitos de fazer vídeo, as paletas que vêm no pacote e os estilos |
| `previas/` | a amostra de cada modelo que tem uma (imagem e vídeo curto, cada arquivo abaixo de 1 MB); `scripts/estilos.mjs amostra <id>` abre |

## Os dois tipos de estilo

- **modelo** (`"tipo": "modelo"`): tem molde ou manual dentro do pacote. `manual` e `molde` apontam para arquivos reais
  (`<plugin>/…`, `<oficina>/…`, `<carrossel>/…`); o `scripts/gerar.py` da raiz acusa se algum não existir.
- **referência** (`"tipo": "referencia"`): um vídeo ou site de terceiros que o autor estudou. Tem a análise escrita
  (`manual`), o link do original (`origem`) e, quando a execução passa por um modelo, `levaA`. O original não vem.

Em vídeo, `caminho` diz por onde o estilo sai: `after`, `claude` ou os dois.

## Prévia

Só modelo tem amostra, e ela vem sempre de um vídeo do autor: um trecho curto (3 a 8 s, sem áudio) cortado onde não
aparece a marca do cliente, nem nome de empresa, nem rosto de quem não é do estúdio. O filme tipográfico tem o mesmo
trecho nos dois caminhos (`filme-pagina` em página, `filme-after` no After), para comparar.

Referência de terceiros não tem imagem nem vídeo aqui: só o nome, a análise e o link. A legenda diz sempre o que a
pessoa está vendo.

Para trocar uma amostra: corte o trecho com o `ffmpeg` (`-an`, 854 px de largura no deitado, `-crf 29`), salve com o
mesmo nome em `previas/`, ajuste a `legenda` no catálogo e rode `python3 scripts/gerar.py`.

## O que é de quem usa

Nada aqui se edita depois de instalado (some na atualização). A referência de quem usa (a que ela mandou ou a que
escolheu da busca na internet) entra com `node scripts/estilos.mjs adicionar …` e fica em `~/.claude/design-skills/estilos.json`; a escolha fica em
`~/.claude/design-skills/escolhas.json` e no bloco "Escolhas de estilo" da ficha da marca.
