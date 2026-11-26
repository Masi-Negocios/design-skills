# KIT — cola do motor v4 (gerado por `node bin/kit-doc.mjs`; não editar à mão)

Gerado em 2026-10-02 a partir de `src/v4/kit.js` (40 funções) e `src/v4/motor.js`.
Quem planeja ou escreve cena lê ESTE arquivo, não o código. Só abra `kit.js` na linha indicada se precisar do mecanismo de uma peça.

## Como um `cenas.js` é escrito

- Um arquivo por projeto: `projetos/<p>/cenas.js`, que define `window.CENAS = function () { … }`.
- **O cabeçalho do arquivo É o plano**: um comentário com o enquadramento medido, o contraste e a lista de linguagens usadas (uma por inserção, sem repetir).
- Todo tempo é o tempo ORIGINAL da fala (o do `BRIEFING.md`). O motor converte para o filme cortado.
- `tl` é a timeline (GSAP, pausada). `tl.to(alvo, {...}, t)` com `t` em tempo original.
- Saída que antecede uma entrada no mesmo lugar: `antes(tEntrada, 0.3)` (0,3 s antes, contados no filme JÁ cortado).
- Nada de `onUpdate`: o que depende do quadro vai em `cadaQuadro((t) => …)`.
- Sobreposição proposital (carimbo, leque): `data-sobre="1"` no elemento, senão o verificador acusa.
- A legenda sai sozinha da transcrição. Texto dinâmico cala a legenda (`calar: true` na peça, ou `mudo(i, f)`).

## Motor: o que as cenas chamam

| chamada | o que faz |
|---|---|
| `box(i, f)` | a filmagem vira cartão embaixo entre `i` e `f`; o alto fica para a arte. Dispara whoosh. Entre dois boxes, ≥ 2,5 s de tela cheia |
| `modo(t, 'cartao'\|'cheio', dur)` | a mesma troca, um lado só (box que vai até o fim do vídeo) |
| `MODOS.cartao` | `{ ct, cb, cl, cr, s, y, raio }` do cartão. O motor calcula `ct` e `s` pelo rosto; fixe à mão se houver caixinha/bolha (`ct ≥ 535`) |
| `PLACA` | o estado da filmagem (`s`, `x`, `y`, `ox`, `oy`, `sat`, `luz`). Punch-in de abertura: `tl.fromTo(PLACA, { s: 1.1 }, { s: 1, duration: 1, ease: 'chega' }, 0.02)` |
| `camada(pai, { i, f, prof })` | camada com vida entre `i` e `f`; pais: `elFrente` (por cima de tudo), `elAtras` (reprovado para texto) |
| `mudo(i, f)` | cala a legenda padrão nesse intervalo (uma legenda só, regra 8) |
| `fimDaFrase(t)` | instante em que a frase que contém `t` acaba (+ folga): é quando o texto sai (regra 7) |
| `antes(t, d)` | `d` segundos antes de `t` no filme cortado |
| `som(t, tipo, vol)` | marca de efeito: `whoosh pop tick papel impacto erro moeda sucesso clique riser`. As peças já marcam os seus; ver REGRAS-SOM.md |
| `batida(t, a)` | impulso de câmera nas camadas (desligado para texto: `textoParado`) |
| `enfase(t)` | soco de zoom + flash de 2 quadros na filmagem |
| `semPunch(i, f)` | desliga o punch-in do jump cut nesse trecho |
| `pip(t, 'grande'\|'box')` / `semPip(t)` | vídeo de duas câmeras: a bolha vira cartão e volta (`"pip": { "rect": […], "ate": t }` no projeto.json) |
| `peca(el)` | registra o elemento para o motion blur medido (as peças do kit já fazem) |
| `cadaQuadro(fn)` | roda `fn(tOriginal)` a cada quadro (contador, rolo, flutuação) |
| `el(tag, cls, pai, html)` · `svg()` · `no()` · `palavras(pai, texto)` | montagem de DOM/SVG para peça nova |
| curvas | `'chega'` entrada (rápida e assenta) · `'sai'` saída · `'ae'` travessia · `'mola'` com passada |

## `projeto.json`

```jsonc
{ "video": "/…/IMG_0000.MOV", "fps": 30, "obturador": 0.6,
  "tema": "exemplo",            // "neutro" para marca que não é exemplo
  "nome": "marca_pessoa-ou-tema_assunto_IMG0000",   // nome do arquivo entregue
  "trocas": { "Node": "exemplo" },   // correções do transcritor (valem na legenda)
  "fortes": ["IA", "closer"],     // palavras que a legenda destaca
  "inicio": 1.05,                 // corta o tropeço do começo
  "remover": [[8.8, 12.84]],      // retake/erro conferido no áudio
  "manter": [[20, 24]],           // silêncio que NÃO pode sair (vídeo no monitor)
  "legendaY": 1575, "legendaYBox": 1580,
  "pip": { "rect": [688, 33, 359, 477], "ate": 30 },
  "musica": { "arquivo": "/…/faixa.mp3", "inicio": 25.9, "volume": -24, "abaixa": 6 } }
```

## Peças do kit

Colunas: onde vive · som que dispara sozinha · linha no `kit.js`.

### `riscar(dentro, t, { cor = DOR, esp = 7, dur = 0.3 } = {})`
risco que atravessa a frase: mora DENTRO do texto, então sai junto com ele (a v3 deixava o risco no pai e ele ficava parado quando o texto saía)  
_som: papel · kit.js:101_
```js
riscar(ls[1], 6.34, { esp: 10 });
```
_uso real em img4390_

### `cortar(dentro, t, { dur = 0.5 } = {})`
corte: a palavra é fatiada na diagonal e as duas metades se separam — no lugar do risco, que ficou "muito cara de Claude" (01/10, 4373). A metade de baixo é uma cópia parada da palavra já assentada; as duas saem juntas.  
_som: whoosh · kit.js:126_
_nunca usada num cenas.js atual: conferir no código antes de planejar com ela._

### `adesivo(pai, filho, { t, fim, rot = -8, borda = 7 })`
adesivo: elemento recortado como figurinha (contorno branco + sombra), que entra estalando — o 💩 que censura a boca no palavrão (01/10, 4373). O contorno mora num miolo, porque o rastro do motor ocupa o filter de fora.  
_som: pop · kit.js:148_
```js
const fig = adesivo(cam, coco, { t: B0, rot: -8 });
```
_uso real em img4373_

### `botaoFluido(pai, y, t, { texto = 'SAIBA MAIS', clique = null } = {})`
botão fluido: o mesmo botão do "saiba mais", mas nasce de uma pílula que abre do centro, o texto sobe de dentro, um brilho atravessa e o cursor chega em arco ("pode mudar o padrão… mais fluido, mais bonito", 01/10)  
_som: pop, clique · kit.js:164_
```js
const { b, cur } = botaoFluido(cam, 1060, 24.35, { texto: 'SAIBA MAIS', clique: 25.1 });
```
_uso real em img4373_

### `box(i, f)`
box: a filmagem vira cartão entre i e f  
_sem som próprio · kit.js:211_
```js
box(25.9, 33.0);
```
_uso real em img4373_

### `tituloPeito(linhas, fim, { y = 230, tam = 170, calar = true, x = null, w = null, alinhar = 'center', atras = false } = {})`
título no peito, em tela cheia (abaixo do rosto, acima da legenda). linhas: [{ txt, t, tipo:'fino'|'forte', verde }] ; sai em `fim`  
_tela cheia · som: whoosh · kit.js:215_
**Atenção:** opção `atras` REPROVADA (regra 9); o queixo passa de y 1400: prefira `titulo()` no alto.
```js
tituloPeito([
  { txt: '100%', t: 8.3, tam: 210, verde: true },
  { txt: 'editado por IA', tipo: 'fino', t: 9.1, tempos: [9.1, 9.7, 10.1] },
], 12.6, { y: 1330 });
```
_uso real em img4410_

### `iconePalavras(itens, fim, { y = 225 } = {})`
cadeia de ícone no peito: um ícone num quadrado verde que vira o próximo, com a palavra do lado trocando junto  
_tela cheia · sem som próprio · kit.js:248_
_nunca usada num cenas.js atual: conferir no código antes de planejar com ela._

### `conversa(msgs, fim, { cab = 'Atendente IA' } = {})`
conversa de WhatsApp da IA (dentro do box)  
_box · som: pop · kit.js:274_
```js
conversa([
  { t: 21.1, ia: true, txt: 'Oi! Conseguiu avaliar o orçamento que enviamos?' },
  { t: 21.85, ia: false, txt: 'Ainda não. Fiquei com dúvida no prazo de entrega.' },
  { t: 22.45, ia: true, txt: 'Posso te explicar o prazo agora. Quer que eu reserve a produção?' },
], antes(23.35, 0.35));
```
_uso real em img3574_

### `garantia(t)`
garantia: 3 MESES → receita/eficiência/custos (setas) → selo. t = { em, tres, meses, encolhe, receita, eficiencia, custos, sai, selo, fim }  
_som: impacto · kit.js:303_
```js
garantia({ em: 36.88, tres: 37.0, meses: 37.22, encolhe: 38.2, receita: 38.78, eficiencia: 39.28,
           custos: 40.42, sai: antes(42.24, 0.38), selo: 42.24, fim: 43.4 });
```
_uso real em img3574_

### `botaoLink(pai, y, t, { tam = 1, clique = null, texto = 'CLIQUE NO LINK ABAIXO', voo = [220, 260] } = {})`
botão "clique no link abaixo" com cursor que clica  
_som: pop, clique · kit.js:375_
```js
botaoLink(cam, 300, 41.8, { texto: 'SAIBA MAIS', clique: 42.5 });
```
_uso real em img4387_

### `fecho({ t, botao: tb, frases = [], texto, clique = null }, fim)`
fecho no box: wordmark + botão + frase final  
_box · som: impacto · kit.js:413_
```js
fecho({ t: 36.5, botao: 36.85, texto: 'SAIBA MAIS', clique: 38.4, frases: [
  { txt: 'as vendas só subindo', tempos: [36.82, 37.08, 37.48, 37.64] },
] }, 39.65);
```
_uso real em img4373_

### `duvidas(tempos, virar, sai, { pontos = [[170, 265, 1], [455, 228, -1], [750, 270, 1]], selo = false } = {})`
selo: '?' café num círculo pêssego (fundo claro, onde o branco some); vira ✓ café  
_som: pop · kit.js:436_
**Atenção:** `selo: true` REPROVADO (regra 34: nada de "?" em traço).
```js
duvidas([31.66, 31.86, 32.16], 32.95, 35.4);
```
_uso real em img3574_

### `moedaExemplo(t)`
moeda → pausa → N do cliente de IA → wordmark → (N → iA), no peito  
_tela cheia · som: moeda, impacto · kit.js:461_
```js
moedaExemplo({ moeda: 15.96, pausa: 16.45, n: 17.3, exemplo: 18.35, woff: 19.8, ia: 20.2, iaSai: 20.55 });
```
_uso real em img3574_

### `marcaPeito(t, { y = 235 } = {})`
marca no peito: wordmark do cliente de IA e, se pedir, o N que vira iA  
_tela cheia · som: impacto · kit.js:500_
```js
marcaPeito({ exemplo: 22.22, woff: 22.85, ia: 23.1, iaSai: 23.9 });
```
_uso real em img3575_

### `listaChecks(linhas, fim, { y0 = 380, passoY = 170, tam = 104, cor = ACENTO, icone: d = IC.check } = {})`
lista com ✓ dentro do box. linhas: [{ t, txt }] ; cab = elemento opcional  
_box · som: pop · kit.js:524_
```js
listaChecks([
  { t: 16.38, txt: 'LIGA' },
  { t: 17.58, txt: 'QUALIFICA' },
  { t: 19.50, txt: 'AGENDA DO CLOSER' },
  { t: 20.74, txt: 'ATUALIZA CRM' },
  { t: 22.04, txt: 'TUDO AUTOMÁTICO' },
], antes(23.2, 0.35), { y0: 235, passoY: 128, tam: 88 });
```
_uso real em img4390_

### `lugar(txt, t, fim, { y = 250, x = null } = {})`
etiqueta com pino de mapa (lugar apontado na paisagem)  
_som: pop · kit.js:557_
```js
lugar('tá no cafezinho', 5.14, 6.05, { y: 1150 });
```
_uso real em img4387_

### `trocaPalavras(itens, fim, { y = 360, tam = 280, atras = false, calar = true, cresce = true } = {})`
palavras que se substituem no mesmo lugar (uma sai antes da outra entrar). itens: [{ t, txt, fino?: 'linha fina acima', verde?, risco?: t }]; atras: passa por trás da pessoa  
_sem som próprio · kit.js:576_
**Atenção:** opção `atras` REPROVADA (regra 9).
```js
trocaPalavras([
  { t: 19.58, txt: 'PROMETENDO', tam: 190, corte: 20.05 },
  { t: 22.90, txt: 'PROVE', tam: 280 },
], 24.1, { y: 1010 });
```
_uso real em img4373_

### `mesa(txt, t, fim, { y = 1560, tam = 230, cor = TINTA, rot = 64, atras = true } = {})`
texto deitado na mesa, em perspectiva (atrás da pessoa: o pé dela pisa por cima)  
_som: impacto · kit.js:589_
**Atenção:** REPROVADA (regra 10: nada de texto deitado na mesa).
_nunca usada num cenas.js atual: conferir no código antes de planejar com ela._

### `chips(itens, fim, { x = 60, y0 = 230, passoY = 140, lado = -1, pilha = true, centro = false } = {})`
chips empilhados que entram de lado com giro (outra linguagem que não a lista). itens: [{ t, txt, icone?, risco?: t, destaque? }]  
_som: pop · kit.js:604_
```js
chips([
  { t: 16.38, txt: 'vindo no cafezinho', risco: 16.95 },
  { t: 18.20, txt: 'procrastinando', risco: 18.95 },
  { t: 19.62, txt: 'segue o roteiro', icone: IC.check, destaque: true },
], antes(21.2, 0.3), { y0: 200, passoY: 118 });
```
_uso real em img4387_

### `chamada({ t, atende, agenda, fim, nome = 'Atendente de IA', calar = true })`
tela de ligação da IA: tocando → atendida (cronômetro) → vira "reunião agendada"  
_som: pop, sucesso · kit.js:634_
```js
chamada({ t: 26.3, atende: 27.98, agenda: 31.6, fim: antes(33.0, 0.2), nome: 'SDR · exemplo', calar: false });
```
_uso real em img4373_

### `titulo(linhas, fim, { y = 1250, estilo = 'mascara', calar = true, placa = false, livre = false, seco = false } = {})`
título centralizado, branco, com uma de duas entradas: 'tracking' — letras chegam espaçadas e desfocadas e se juntam (o "SDR IA DO BRASIL" dele) 'mascara' — cada linha sobe de dentro de uma fenda (track matte do After) linhas: [{ txt, t, tam, fino? }] ; y = topo do bloco  
_som: whoosh · kit.js:669_
```js
titulo([
  { txt: 'essa mesa inteira aqui', fino: true, t: 6.60, tempos: [6.60, 6.78, 7.08, 7.54] },
  { txt: 'VAZIA', t: 7.80, tam: 230 },
], fim, { y: 230, estilo: 'tracking', placa: true, livre: true, seco: true });
```
_uso real em img4373_

### `enfase(t, { forca = 0.07 } = {})`
ênfase numa palavra: soco de zoom (1,07) + flash de 2 quadros  
_som: impacto · kit.js:728_
**Atenção:** só nos momentos fortes (regra 18).
```js
enfase(22.95);
```
_uso real em img4373_

### `circular(alvo, t, { cor = ACENTO } = {})`
círculo desenhado à mão em volta de um elemento (pêssego), sai junto com ele  
_sem som próprio · kit.js:737_
**Atenção:** só em palavra de UMA linha (regra 26).
_nunca usada num cenas.js atual: conferir no código antes de planejar com ela._

### `fluxo(passos, fim, { y0 = 230, passoY = 92, x = 250 } = {})`
fluxo: passos ligados por uma linha que desce desenhando (dentro do box). passos: [{ t, txt }]  
_box · som: tick · kit.js:751_
```js
fluxo([
  { t: 21.90, txt: 'LIGA' },
  { t: 22.42, txt: 'QUALIFICA' },
  { t: 23.80, txt: 'MARCA REUNIÃO' },
  { t: 25.38, txt: 'ATUALIZA O CRM' },
], antes(26.95, 0.35), { y0: 250, passoY: 120 });
```
_uso real em img4387_

### `contador({ t, de = 0, ate, fim, fino, y = 1000, tam = 300, dur = 1.1 })`
contador grande (rola de A a B com curva) + linha fina embaixo  
_som: tick · kit.js:783_
```js
contador({ t: 33.95, de: 0, ate: 10, dur: 0.7, fino: 'segundos', fim: antes(35.72, 0.3), y: 250, tam: 300 });
```
_uso real em img4387_

### `manchete(itens, fim, { y = 1280, tam = 120, calar = true } = {})`
manchete: palavras entram no tempo da fala, quebram em linhas centralizadas (≤ 900 px); palavra com * ganha barra pêssego que desliza por baixo. itens: [{ t, txt, quebra? }] ; txt '*X' = destaque  
_som: whoosh · kit.js:809_
```js
manchete([{ t: 1.32, txt: 'SEU' }, { t: 1.78, txt: 'COMERCIAL' }, { t: 2.14, txt: 'TÁ', quebra: true }, { t: 2.30, txt: 'UMA' }],
  B1, { y: 940, tam: 150, calar: false });
```
_uso real em img4373_

### `anel({ t, ate = 100, sufixo = '%', rotulo, fim, y = 980, r = 190 })`
número dentro de um anel que se desenha (progresso)  
_som: tick, sucesso · kit.js:839_
```js
anel({ t: 39.26, ate: 10, sufixo: '', rotulo: 'segundos, a Atendente te liga', fim: antes(40.95, 0.35), y: 250, r: 170 });
```
_uso real em img4381_

### `antesDepois({ t, t2, antes, depois, fim, y = 300 })`
antes × depois: dois cartões lado a lado (no box)  
_box · som: whoosh, pop · kit.js:872_
```js
antesDepois({ t: 6.95, t2: 9.4, antes: { rot: 'O VÍDEO', val: '9', sub: 'minutos' }, depois: { rot: 'A IA EDITOU EM', val: '7', sub: 'minutos' }, fim: antes(10.45, 0.32) });
```
_uso real em img4412_

### `iconeCentral(itens, fim, { y = 250 } = {})`
ícone grande no centro que vira o próximo, com o nome trocando embaixo (no box). itens: [{ t, icone, txt }]  
_box · som: whoosh · kit.js:896_
```js
iconeCentral([
  { t: 7.70, icone: IC.fone, txt: 'LIGA' },
  { t: 8.72, icone: IC.qualifica, txt: 'QUALIFICA' },
  { t: 10.00, icone: IC.chat, txt: 'MANDA WHATSAPP' },
  { t: 11.40, icone: IC.refresh, txt: 'FAZ FOLLOW-UP' },
  { t: 12.44, icone: IC.crm, txt: 'JOGA NO CRM' },
  { t: 22.20, icone: IC.agenda, txt: 'AGENDA DO CLOSER' },
], antes(23.75, 0.35), { y: 250 });
```
_uso real em img4381_

### `sequencia(pasta, { t, fim, de = 1, ate, fpsSeq = 30, x = 540, y, tam = 330, calar = true })`
sequência de PNG com alfa tocada quadro a quadro (emoji animado etc.). pasta relativa a src/v4, quadros 00001.png…; toca de `de` até `ate` no ritmo do filme cortado; entra com mola em t, sai em fim  
_som: pop · kit.js:929_
_nunca usada num cenas.js atual: conferir no código antes de planejar com ela._

### `busca(itens, fim, { y = 250, resposta = null } = {})`
barra de busca: a pergunta é digitada no tempo da fala (gancho "qual é a melhor…?") e a resposta (opcional) chega como 1º resultado embaixo. itens: [{ t, txt }] ; resposta: { t, txt, sub }  
_som: pop, tick, sucesso · kit.js:963_
_nunca usada num cenas.js atual: conferir no código antes de planejar com ela._

### `lembranca(pasta, { t, fim, n, fpsSeq = 15, y = 215, w = 400, h = 440, chip, tChip, risco })`
lembrança: cartão (levemente inclinado) com um trecho do próprio vídeo tocando — quadros jpg extraídos numa pasta — e um chip embaixo, riscado se pedir. Callback: "esse tipo de SDR…" → o vendedor do começo  
_som: whoosh, pop · kit.js:1020_
```js
lembranca('../../projetos/img4373/lembranca', { t: 34.14, fim: 35.8, n: 16, y: 175, w: 400, h: 440,
  chip: 'mesa de SDRs vazia', tChip: 34.6 });
```
_uso real em img4373_

### `painel(itens, fim, { y0 = 225, w = 700, h = 112, gap = 18 } = {})`
painel: cada tarefa entra como cartão aceso (pêssego) na hora em que é dita e assenta escuro com ✓ — a IA "ligando" as funções uma a uma (dentro do box). itens: [{ t, icone, txt }] ; uma coluna (em 2 colunas o texto estourava o cartão: "FAZ FOLLOW-UP", "ATUALIZA A CRM" cortados — reprovado 30/09)  
_box · som: pop · kit.js:1061_
```js
painel([
  { t: 9.76, icone: IC.qualifica, txt: 'QUALIFICA' },
  { t: 10.54, icone: IC.fone, txt: 'LIGA PRO LEAD' },
  { t: 11.32, icone: IC.refresh, txt: 'FAZ FOLLOW-UP' },
  { t: 12.64, icone: IC.check, txt: 'RESOLVE TUDO' },
  { t: 13.58, icone: IC.crm, txt: 'ATUALIZA A CRM' },
], antes(14.6, 0.35), { y0: 225 });
```
_uso real em img4391_

### `caixinha({ t, fim = null, titulo, texto, y = 194, calar = null, gravada = true })`
caixinha de perguntas do Instagram — cópia MEDIDA da do vídeo da criadora de referência (IMG_3577, 720 px → ×1,5). Pedido dele (30/09): "tem que ser igualzinho, não pode ter diferença nenhuma". Medidas: 768 px de largura em x 156, topo 194, raio 23; cabeçalho 111 px #23282F, título SF Pro (system-ui) 600 34,98 px branco; corpo branco, texto SF Pro 400 49,86 px / 55,5 px #1f2023, 55,5 px de respiro em cima e embaixo. Parada como no Instagram: aparece já pronta (sem animação de entrada). gravada (padrão): mora NA filmagem até o fim do vídeo — anda com a placa (cartão, zoom, ênfase) e com o punch-in do jump cut, como se tivesse sido gravada. Ele (30/09): "se some depois, dá pra saber que não é uma caixinha de perguntas". No box o cartão corta abaixo dela (MODOS.cartao.ct ≥ 535), como no 3577.  
_box · sem som próprio · kit.js:1098_
**Atenção:** cópia exata da caixinha do Instagram; fica até o fim (regra 32).
```js
caixinha({ t: 0.76, titulo: 'Atendimento com IA', texto: 'Qual é a melhor IA para atendimento?', calar: [0.76, 4.1] });
```
_uso real em img4381_

## Blocos de montagem (para peça nova)

- `caixa(pai, { x = null, y, w = null, cls = '', html = '', tam, peso, cor, alinhar = 'center' })` — um bloco de texto posicionado; o de fora vive (deriva), o de dentro entra (kit.js:50)
- `letrasEntram(alvo, texto, t, { passo = 0.035, dur = 0.55, de = 140, giro = 0 } = {})` — título que entra letra a letra, de baixo, com rastro (kit.js:64)
- `frasePorPalavra(alvo, texto, tempos, { de = 40 } = {})` — frase fina que entra palavra a palavra, cada uma na sua hora (kit.js:76)
- `sair(alvos, t, { y = -120, s = 1.15, dur = 0.32, passo = 0.02 } = {})` — sai: sobe, cresce e borra (o rastro vem do motor) (kit.js:86)
- `icone(pai, d, { tam = 120, cor = '#fff', traco = 9, x = 0, y = 0 } = {})` — ver código (kit.js:89)

Peça nova que serve para outro vídeo vai para o `kit.js` com um comentário de uma linha em cima (é dele que esta cola sai).

## Ícones (`IC.nome`)

`doc` · `chat` · `check` · `duvida` · `x` · `mais` · `vezes` · `menos` · `igual` · `fabrica` · `cursor` · `setaBaixo` · `video` · `fone` · `engrenagem` · `pino` · `refresh` · `user` · `olho`
