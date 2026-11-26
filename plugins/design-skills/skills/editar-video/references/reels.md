# Reels com pessoa falando: o ciclo rápido

Meta para um vídeo de 45 s: filme inteiro na mão dele em menos de 15 minutos, contando o plano.
Antes de tudo: `REGRAS-EDICAO.md`, `REGRAS-SOM.md` §1 e `KIT.md`. Não abrir `motor.js` nem `kit.js`.

## 1. Preparar (um comando)

```
cd <oficina>
.venv/bin/python bin/preparar.py ~/Downloads/IMG_0000.MOV --tema neutro       # ou o tema da sua marca
```

Sai `projetos/img0000/BRIEFING.md`: a fala com o tempo de cada palavra, o que foi cortado, possíveis retakes, as
zonas livres pelo rosto, onde o branco solto não lê, e a música. É a única leitura do planejamento.

- Vídeo em duas partes do iPhone: converter CADA parte sozinha (`ffmpeg -i parte.MOV -vf fps=30 …`) e só depois
  emendar com concat (regra 29). Preparar o arquivo emendado.
- O briefing acusou retake ou tropeço: ouvir o trecho (transcrever isolado), pôr `inicio` / `remover` no
  `projeto.json` e rodar `bin/preparar.py projetos/<p> --recortar`. Na dúvida, não corta (regra 19).
- Preencher no `projeto.json`: `nome` (`marca_pessoa-ou-tema_assunto_IMGxxxx`), `fortes`, `trocas` novas e
  `musica` (`volume` −24, `abaixa` 6). Sem música definida: perguntar a ele e seguir sem ela enquanto isso.

## 2. Planejar (o plano é o cabeçalho do `cenas.js`)

Não existe mais `PLANO.md` solto: o plano é o comentário que abre o `cenas.js`, e a cena vem logo abaixo.

```js
/* IMG_0000 — quem é, onde gravou. Rosto y 480–1296; alto livre até y ~330; branco no alto: NÃO lê (placa/chip).
   Box: 28% do vídeo, 2 blocos (15,5–23,2 · 33,0–fim). Música: faixa X, início 118,0, −24.
   Linguagens (uma por inserção, sem repetir): título em placa com risco · lista com ✓ · chip riscado ·
   ênfase · botão com clique · ligação + fecho.
   Perguntas para ele: (1) … */
```

Decisão, frase por frase:

| a frase é | tratamento | peças |
|---|---|---|
| morna (contexto, ponte) | só legenda | — |
| gancho, promessa, palavra-soco | texto em tela cheia no alto | `titulo` (com `placa` se o branco não lê), `manchete`, `chips`, `enfase` |
| lista, passos, antes × depois, conversa, números, garantia | box | `listaChecks`, `painel`, `fluxo`, `antesDepois`, `conversa`, `chamada`, `contador`, `anel`, `garantia` |
| chamada para ação | botão com clique, fecho | `botaoLink`, `fecho` |
| pergunta de seguidor | caixinha do Instagram, até o fim | `caixinha` |

Orçamento que reprova quando estoura:
- box em no máximo 45% da duração, blocos de 3 a 7 s, e pelo menos 2,5 s de tela cheia entre dois boxes;
- cada linguagem de inserção uma vez só no vídeo (regra 13);
- texto de tela cheia no alto, nunca sobre rosto; texto sempre branco; margem de 90 px; fica ao menos 1,2 s e
  sai quando a fala daquilo acaba (`fimDaFrase`);
- todo texto na tela é literal da fala. O que não é vira pergunta no cabeçalho.

## 3. Escrever o `cenas.js`

Molde: `projetos/img4390/cenas.js`. Peças e assinaturas: `KIT.md`.

- Tempos no tempo ORIGINAL (os do briefing). Saída antes de entrada no mesmo lugar: `antes(tEntrada, 0.3)`.
- O que entra num box começa depois que ele formou (`i + 0,6 s`); o que estava em tela cheia sai antes de ele abrir.
- Decoração dentro do texto: `riscar(dentro, t)`. Círculo à mão só em palavra de uma linha.
- Nada de `onUpdate`: `cadaQuadro(fn)`.
- Sobreposição proposital leva `data-sobre="1"`.
- Peça nova que serve para outro vídeo vai para o `kit.js` com comentário de uma linha em cima, e depois
  `node bin/kit-doc.mjs`. Peça nova marca o próprio som (`som(t, tipo, vol)`, tabela em `REGRAS-SOM.md`).

## 4. Fazer (um comando)

```
.venv/bin/python bin/fazer.py projetos/<p>
```

Verificador → render → montagem → conferência. Se o verificador acusar qualquer coisa ele PARA antes do render:
corrigir a cena e rodar de novo. O caminho do mp4 aparece assim que a montagem acaba.

## 5. Conferir e corrigir

Ler `CONFERENCIA.md` e abrir as folhas que ele lista, na ordem (`references/conferencia.md`). Corrigir o que achar:
imagem → `fazer.py` de novo; só som → `fazer.py --som`.

Uma passada de conferência e entrega. Segunda rodada só para defeito que ele veria.

## 6. Entregar

```
.venv/bin/python bin/entregar.py projetos/<p>
```

Mensagem para ele: o caminho, as inserções que entraram (uma linha), as perguntas abertas.

## Ajuste numa edição já entregue

1. `cp projetos/<p>/cenas.js projetos/<p>/cenas-vN.js` (a anterior fica guardada).
2. Mudar SÓ o que ele pediu. Ajuste de música ou de nível: `projeto.json` + `fazer.py --som`.
3. `fazer.py`, olhar a folha do trecho mexido, `entregar.py` (a entrega anterior vai sozinha para
   `versoes-anteriores/`).
4. O retorno trouxe regra nova: escrever em `REGRAS-EDICAO.md` ou `REGRAS-SOM.md` antes de fechar.

## Armadilhas que já custaram rodada

- **Selfie com teto claro**: branco solto no alto dá 1,4–3,1:1. Só peça com fundo próprio; branco solto no box.
- **Duas câmeras (bolha)**: `"pip": { "rect": […], "ate": t }`; o rosto detectado na parte da bolha é o do canto,
  então fixar `MODOS.cartao` (ct, s) medindo só a parte selfie. A bolha não cresce no começo.
- **Caixinha gravada no vídeo**: o alto é dela; o resto desce; no box o cartão corta abaixo dela (`ct ≥ 535`).
- **Manchete que cala a legenda** junto de outro texto: `calar: false` + opacidade 0 do bloco no corte, senão é
  briga de tween.
- **Legenda repetindo o título**: texto dinâmico cala a legenda (`calar`/`mudo`); a legenda não repete o que o
  texto já mostrou.
- **Vários vídeos**: um por vez, do começo ao fim. Não abrir cinco frentes.
