# Carrossel do cliente de IA (panorâmico)

Carrossel feito como UMA composição larga (N páginas × 1080 por 1440) e fatiado depois. Elementos
atravessam a emenda entre páginas de propósito, e cada página continua de pé sozinha.

## Rodar

```
python3 motor/preparar.py        # capa no 3:4, coluna aparada, texturas em faixa única
python3 motor/continuar_capa.py  # borda da capa estendida para a página 2 (pixels reais)
node motor/render.mjs 4-formas-gpt           # saida/4-formas-gpt/panorama.png + 01..07.png
cd saida && python3 -m http.server 5790   # http://127.0.0.1:5790/ver.html (simula o arrastar)
```

A capa fica em `assets/capa-original.jpg` (copiada em 30/09; o macOS às vezes bloqueia ler o arquivo do WhatsApp em
Downloads, então sempre copiar para dentro do projeto).

## Sistema

- **Formato:** página 1080×1440 (3:4). Panorama = N × 1080 de largura. A capa original é 4:5 (1122×1402):
  entra escalada pela altura (×1,0271) e cortada 36 px de cada lado.
- **Horizonte:** y = 676, a linha horizontal que já existe na capa (y 658 no original). Título pousa nela
  (classe `na-linha`), corpo e comando começam embaixo. O fio atravessa o carrossel e marca as estações.
- **Coluna na emenda = troca de sala** (linho ↔ titânio). A coluna vai do teto ao chão e esconde a troca.
  Ela come a 1ª ou a 6ª coluna da grade, alternando lado página a página.
- **Arco ou disco na emenda = dupla.** As duas páginas vizinhas falam da mesma coisa (01|02, 03|04). A dupla tem UMA
  estátua, no meio, centrada na emenda e cortada por ela (ponto medido: cabeça, notebook).
- **Texto encosta na pilastra:** coluna à esquerda → alinhado à esquerda; coluna à direita → classe `dir` com `--xd`
  (borda direita). Estátua de página sozinha entra antes das colunas no HTML para ficar atrás do fuste.
- **Só cruza emenda:** coluna, coluna tombada, arco, disco e o fio, sempre centrados na emenda.
  Texto nunca cruza (o render avisa `TEXTO CRUZANDO EMENDA`).
- **Textura:** papel fotografado CC0 do ambientCG (Paper001 = dente, Paper002 = fibras) em faixa única do
  tamanho de 8 páginas, sem repetição, DENTRO das salas (fundo e formas). Por cima de tudo só o grão fino.
  Número em Anton com a textura recortada na letra (tinta impressa).
- **Luz:** vem de cima à esquerda em tudo. Sombra de figura = a própria silhueta (drop-shadow), nunca elipse.
- **Tipo:** Anton (título e número, caixa alta, entrelinha ≥ 1,04 por causa do acento) + Montserrat estática.

## Peças

| peça | eixo da variação | páginas | capa |
|---|---|---|---|
| `4-formas-gpt` | original: colunata em toda troca de sala | 7 | Altman (arte dele) |
| `var-a-claude` | pilastra vira PEDESTAL com busto na emenda | 6 | Dario Amodei |
| `var-b-whatsapp` | UMA pilastra só, separa sem IA × com IA | 6 | Zuckerberg |
| `var-c-mitos` | pilastra DIFERENTE: quebradas + tombada, tudo terracota | 5 | Altman |
| `var-d-nvidia` | padrão de COR conta o tempo (escuro → terracota → claro) | 8 | Jensen Huang |

**Capa molde** (`capa-fundo`, `capa-riscos`, `capa-rosto`, `.faixa` no base.css): as faixas são sempre iguais;
muda o rosto (famoso ligado ao tema, meio estátua) e o texto. Fundo e anéis entram 360 px na página 2 e somem.
Rosto famoso = editar a foto real frontal no Nano Banana Pro (ver skill marca/exemplo.md).

## Biblioteca de assets

| asset | origem |
|---|---|
| `colunas/coluna-jonica.png` | Seedream 5 Pro, ref = mármore das estátuas da identidade (100 cr) |
| `colunas/coluna-tombada.png` | Seedream 5 Pro, ref = a coluna de pé + mármore (100 cr) |
| `estatuas/selfie.webp`, `musas-banco.webp`, `telefone.webp` | Seedream 5 Pro, INTEIRAS (busto com base, banco no chão), refs = estátua antiga + mármore (100 cr cada) |
| `estatuas/fone.webp`, `sentado.webp`, `mao-tablet.webp` | recortes do exemplo-deck |
| `colunas/coluna-quebrada.webp`, `pedestal.webp` | Seedream 5 Pro, ref = a coluna jônica |
| `capas/dario|zuckerberg|altman|jensen.webp` | rostos meio estátua (Seedream; Zuckerberg editado no Nano Banana Pro + upscale) |
| `estatuas/busto-contrato|busto-tablet|busto-relogio|busto-celular|mesa-dormindo|mesa-relaxado|mao-gpu.webp` | Seedream 5 Pro, inteiras |
| `texturas/tex-dente.png`, `tex-fibras.png` | ambientCG Paper001/Paper002 (CC0), `preparar.py` |
| `capa-continuacao.png` | gerada de `continuar_capa.py` (círculo do arco medido: centro 756,580 r 487 no original) |

## Pendências

- copy é rascunho (CTA "Link na bio" e "plano pago" a confirmar)
- roteiro em JSON → panorama (automação) depois que a linguagem for aprovada
- exportar PSD em camadas pelo Photoshop para a equipe editar

## Carrosséis de história (05/10/2026)

12 telas com virada de conversão, gerados por dados: texto em `motor/roteiros_hist.py`, montagem em
`motor/montar_hist.py` (`python3 motor/montar_hist.py [id]`), render normal. Capa com fundo na cor da
tela 2 (`data-fundo` no `capa.js`). Receitas, regras e o que foi reprovado: skill `carrossel`
(`<plugin>/skills/carrossel/`). Histórico das rodadas: `historias/ROTEIROS.md`; fatos: `historias/FONTES.md`.
