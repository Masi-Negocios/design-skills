/* ---------------------------------------------------------------
   kit-doc.mjs — gera KIT.md: a cola do motor v4 e do kit.

   Planejar ou escrever cena NÃO exige ler motor.js (825 linhas) nem
   kit.js (1.031): em 30/09 cinco planejadores ficaram 50 min lendo
   os dois e não escreveram plano nenhum. Esta cola sai do próprio
   código (assinatura + o comentário que antecede cada peça + o som
   que ela dispara + um uso real tirado de um cenas.js), então não
   envelhece: rode de novo sempre que mexer no kit.

   uso: node bin/kit-doc.mjs
   --------------------------------------------------------------- */
import { readFileSync, writeFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const kit = readFileSync(join(RAIZ, 'src/v4/kit.js'), 'utf8');
const motor = readFileSync(join(RAIZ, 'src/v4/motor.js'), 'utf8');

/* funções de topo: nome, assinatura, comentário colado em cima, corpo */
function funcoes(src) {
  const linhas = src.split('\n');
  const out = [];
  for (let k = 0; k < linhas.length; k++) {
    const m = linhas[k].match(/^function ([A-Za-z_]\w*)\((.*)\) \{/);
    if (!m) continue;
    // comentário imediatamente acima (bloco ou linhas //)
    let c = [], j = k - 1;
    if (j >= 0 && linhas[j].trim().endsWith('*/')) {
      while (j >= 0) { c.unshift(linhas[j]); if (linhas[j].includes('/*')) break; j--; }
    } else {
      while (j >= 0 && linhas[j].trim().startsWith('//')) { c.unshift(linhas[j]); j--; }
    }
    const coment = c.join(' ').replace(/\/\*+|\*+\/|^\s*\/\/|={3,}/g, ' ').replace(/\s+/g, ' ').trim();
    // corpo: até a chave que fecha na coluna 0 (ou a mesma linha, se for de uma linha só)
    let fim = k;
    if (!/\}\s*$/.test(linhas[k]) || linhas[k].split('{').length !== linhas[k].split('}').length) {
      fim = k + 1;
      while (fim < linhas.length && linhas[fim] !== '}') fim++;
    }
    out.push({ nome: m[1], args: m[2], coment, corpo: linhas.slice(k, fim + 1).join('\n'), linha: k + 1 });
  }
  return out;
}

/* um uso real de cada peça, do cenas.js mais recente que a chama */
const projetos = readdirSync(join(RAIZ, 'projetos'))
  .map((p) => join(RAIZ, 'projetos', p, 'cenas.js')).filter(existsSync)
  .sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs);
const fontes = projetos.map((f) => ({ f, txt: readFileSync(f, 'utf8') }));
function exemplo(nome) {
  const re = new RegExp(`(^|[^\\w.])${nome}\\(`);
  for (const { f, txt } of fontes) {
    const ls = txt.split('\n');
    const k = ls.findIndex((l) => re.test(l) && !l.trim().startsWith('//') && !l.trim().startsWith('*'));
    if (k < 0) continue;
    // a chamada inteira: até os parênteses fecharem (no máximo 9 linhas)
    let bloco = [], abre = 0;
    for (let j = k; j < Math.min(ls.length, k + 9); j++) {
      bloco.push(ls[j]);
      abre += (ls[j].match(/\(/g) || []).length - (ls[j].match(/\)/g) || []).length;
      if (abre <= 0) break;
    }
    const rec = Math.min(...bloco.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length));
    return { de: f.split('/').slice(-2, -1)[0], cod: bloco.map((l) => l.slice(rec)).join('\n') };
  }
  return null;
}

const sonsDe = (corpo) => [...new Set([...corpo.matchAll(/som\([^,]+,\s*'(\w+)'/g)].map((m) => m[1]))];
const onde = (f) => {
  const t = (f.coment + ' ' + f.corpo).toLowerCase();
  if (/dentro do box|no box\b|\(no box\)/.test(f.coment.toLowerCase())) return 'box';
  if (/modo\(|box\(/.test(f.corpo) && f.nome !== 'box') return 'abre box';
  if (/tela cheia|no peito|sobre o vídeo/.test(t)) return 'tela cheia';
  return '';
};

/* reprovadas ou restritas por ele: aparecem marcadas para ninguém planejar com elas */
const VETO = {
  mesa: 'REPROVADA (regra 10: nada de texto deitado na mesa)',
  tituloPeito: 'opção `atras` REPROVADA (regra 9); o queixo passa de y 1400: prefira `titulo()` no alto',
  trocaPalavras: 'opção `atras` REPROVADA (regra 9)',
  circular: 'só em palavra de UMA linha (regra 26)',
  duvidas: '`selo: true` REPROVADO (regra 34: nada de "?" em traço)',
  caixinha: 'cópia exata da caixinha do Instagram; fica até o fim (regra 32)',
  enfase: 'só nos momentos fortes (regra 18)',
};

const pecas = funcoes(kit);
const util = new Set(['lerArquivo', 'caixa', 'letrasEntram', 'frasePorPalavra', 'sair', 'icone']);
const L = [];
L.push('# KIT — cola do motor v4 (gerado por `node bin/kit-doc.mjs`; não editar à mão)', '');
L.push(`Gerado em ${new Date().toISOString().slice(0, 10)} a partir de \`src/v4/kit.js\` (${pecas.length} funções) e \`src/v4/motor.js\`.`,
  'Quem planeja ou escreve cena lê ESTE arquivo, não o código. Só abra `kit.js` na linha indicada se precisar do mecanismo de uma peça.', '');

L.push('## Como um `cenas.js` é escrito', '',
  '- Um arquivo por projeto: `projetos/<p>/cenas.js`, que define `window.CENAS = function () { … }`.',
  '- **O cabeçalho do arquivo É o plano**: um comentário com o enquadramento medido, o contraste e a lista de linguagens usadas (uma por inserção, sem repetir).',
  '- Todo tempo é o tempo ORIGINAL da fala (o do `BRIEFING.md`). O motor converte para o filme cortado.',
  '- `tl` é a timeline (GSAP, pausada). `tl.to(alvo, {...}, t)` com `t` em tempo original.',
  '- Saída que antecede uma entrada no mesmo lugar: `antes(tEntrada, 0.3)` (0,3 s antes, contados no filme JÁ cortado).',
  '- Nada de `onUpdate`: o que depende do quadro vai em `cadaQuadro((t) => …)`.',
  '- Sobreposição proposital (carimbo, leque): `data-sobre="1"` no elemento, senão o verificador acusa.',
  '- A legenda sai sozinha da transcrição. Texto dinâmico cala a legenda (`calar: true` na peça, ou `mudo(i, f)`).', '');

L.push('## Motor: o que as cenas chamam', '',
  '| chamada | o que faz |', '|---|---|',
  '| `box(i, f)` | a filmagem vira cartão embaixo entre `i` e `f`; o alto fica para a arte. Dispara whoosh. Entre dois boxes, ≥ 2,5 s de tela cheia |',
  '| `modo(t, \'cartao\'\\|\'cheio\', dur)` | a mesma troca, um lado só (box que vai até o fim do vídeo) |',
  '| `MODOS.cartao` | `{ ct, cb, cl, cr, s, y, raio }` do cartão. O motor calcula `ct` e `s` pelo rosto; fixe à mão se houver caixinha/bolha (`ct ≥ 535`) |',
  '| `PLACA` | o estado da filmagem (`s`, `x`, `y`, `ox`, `oy`, `sat`, `luz`). Punch-in de abertura: `tl.fromTo(PLACA, { s: 1.1 }, { s: 1, duration: 1, ease: \'chega\' }, 0.02)` |',
  '| `camada(pai, { i, f, prof })` | camada com vida entre `i` e `f`; pais: `elFrente` (por cima de tudo), `elAtras` (reprovado para texto) |',
  '| `mudo(i, f)` | cala a legenda padrão nesse intervalo (uma legenda só, regra 8) |',
  '| `fimDaFrase(t)` | instante em que a frase que contém `t` acaba (+ folga): é quando o texto sai (regra 7) |',
  '| `antes(t, d)` | `d` segundos antes de `t` no filme cortado |',
  '| `som(t, tipo, vol)` | marca de efeito: `whoosh pop tick papel impacto erro moeda sucesso clique riser`. As peças já marcam os seus; ver REGRAS-SOM.md |',
  '| `batida(t, a)` | impulso de câmera nas camadas (desligado para texto: `textoParado`) |',
  '| `enfase(t)` | soco de zoom + flash de 2 quadros na filmagem |',
  '| `semPunch(i, f)` | desliga o punch-in do jump cut nesse trecho |',
  '| `pip(t, \'grande\'\\|\'box\')` / `semPip(t)` | vídeo de duas câmeras: a bolha vira cartão e volta (`"pip": { "rect": […], "ate": t }` no projeto.json) |',
  '| `peca(el)` | registra o elemento para o motion blur medido (as peças do kit já fazem) |',
  '| `cadaQuadro(fn)` | roda `fn(tOriginal)` a cada quadro (contador, rolo, flutuação) |',
  '| `el(tag, cls, pai, html)` · `svg()` · `no()` · `palavras(pai, texto)` | montagem de DOM/SVG para peça nova |',
  '| curvas | `\'chega\'` entrada (rápida e assenta) · `\'sai\'` saída · `\'ae\'` travessia · `\'mola\'` com passada |', '');

L.push('## `projeto.json`', '', '```jsonc',
  '{ "video": "/…/IMG_0000.MOV", "fps": 30, "obturador": 0.6,',
  '  "tema": "exemplo",            // "neutro" para marca que não é exemplo',
  '  "nome": "marca_pessoa-ou-tema_assunto_IMG0000",   // nome do arquivo entregue',
  '  "trocas": { "Node": "exemplo" },   // correções do transcritor (valem na legenda)',
  '  "fortes": ["IA", "closer"],     // palavras que a legenda destaca',
  '  "inicio": 1.05,                 // corta o tropeço do começo',
  '  "remover": [[8.8, 12.84]],      // retake/erro conferido no áudio',
  '  "manter": [[20, 24]],           // silêncio que NÃO pode sair (vídeo no monitor)',
  '  "legendaY": 1575, "legendaYBox": 1580,',
  '  "pip": { "rect": [688, 33, 359, 477], "ate": 30 },',
  '  "musica": { "arquivo": "/…/faixa.mp3", "inicio": 25.9, "volume": -24, "abaixa": 6 } }', '```', '');

L.push('## Peças do kit', '',
  'Colunas: onde vive · som que dispara sozinha · linha no `kit.js`.', '');
for (const f of pecas) {
  if (util.has(f.nome)) continue;
  const ex = exemplo(f.nome), sons = sonsDe(f.corpo), lugar = onde(f);
  L.push(`### \`${f.nome}(${f.args})\``);
  const meta = [lugar, sons.length ? 'som: ' + sons.join(', ') : 'sem som próprio', `kit.js:${f.linha}`].filter(Boolean).join(' · ');
  L.push(`${f.coment || '(sem descrição no código: escrever o comentário de uma linha acima da função)'}  `, `_${meta}_`);
  if (VETO[f.nome]) L.push(`**Atenção:** ${VETO[f.nome]}.`);
  if (ex) L.push('```js', ex.cod, '```', `_uso real em ${ex.de}_`);
  else L.push('_nunca usada num cenas.js atual: conferir no código antes de planejar com ela._');
  L.push('');
}
L.push('## Blocos de montagem (para peça nova)', '');
for (const f of pecas.filter((p) => util.has(p.nome) && p.nome !== 'lerArquivo'))
  L.push(`- \`${f.nome}(${f.args})\` — ${f.coment || 'ver código'} (kit.js:${f.linha})`);
L.push('', 'Peça nova que serve para outro vídeo vai para o `kit.js` com um comentário de uma linha em cima (é dele que esta cola sai).', '');

const ic = kit.match(/const IC = \{([\s\S]*?)\n\};/);
if (ic) {
  const nomes = [...ic[1].matchAll(/^\s*([a-zA-Z_]\w*):/gm)].map((m) => m[1]);
  L.push('## Ícones (`IC.nome`)', '', nomes.map((n) => '`' + n + '`').join(' · '), '');
}
writeFileSync(join(RAIZ, 'KIT.md'), L.join('\n'));
console.log(`KIT.md: ${pecas.length - util.size} peças, ${L.length} linhas`);
