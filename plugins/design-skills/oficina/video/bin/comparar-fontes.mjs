/* comparar-fontes.mjs — desenha a mesma frase em cada família candidata,
   com a caixa alta na MESMA altura da referência, para bater de olho.
   uso: node bin/comparar-fontes.mjs <recorte-referencia.png> <saida.png>  */
import { chromium } from 'playwright';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { readFileSync, writeFileSync } from 'node:fs';

const ref = resolve(process.argv[2]);
const saida = resolve(process.argv[3] ?? 'comparacao-fontes.png');
const CAP = 200;   // altura da caixa alta medida no original

const familias = [
  ['Anton', 'anton.ttf', 400, 'Oswald', 'oswald.ttf', 200],
  ['Oswald', 'oswald.ttf', 700, 'Oswald', 'oswald.ttf', 200],
  ['BarlowCond', 'barlow-cond-black.ttf', 900, 'BarlowCondL', 'barlow-cond-light.ttf', 300],
  ['Antonio', 'antonio.ttf', 700, 'Antonio', 'antonio.ttf', 100],
  ['Bebas', 'bebas.ttf', 400, 'Oswald', 'oswald.ttf', 200],
  ['AtendenteXC', 'sofia-xcond.ttf', 900, 'AtendenteXC', 'sofia-xcond.ttf', 200],
  ['BigShoulders', 'bigshoulders.ttf', 900, 'BigShoulders', 'bigshoulders.ttf', 200],
  ['LeagueGothic', 'leaguegothic.ttf', 400, 'Oswald', 'oswald.ttf', 200],
  ['SairaXC', 'saira-xcond-black.ttf', 900, 'SairaXCL', 'saira-xcond-light.ttf', 300],
  ['RobotoCond', 'roboto-cond.ttf', 900, 'RobotoCond', 'roboto-cond.ttf', 200],
];

const dir = pathToFileURL(resolve('assets/fontes') + '/').href;
const faces = familias.flatMap(([a, fa, , b, fb]) => [[a, fa], [b, fb]])
  .filter((v, i, arr) => arr.findIndex((w) => w[0] === v[0]) === i)
  .map(([n, f]) => `@font-face{font-family:'${n}';src:url('${dir}${f}');font-weight:100 900;}`).join('\n');

const refB64 = readFileSync(ref).toString('base64');

const html = `<!doctype html><meta charset="utf-8"><style>
${faces}
body{margin:0;background:#2a2a2e;color:#fff;font-family:sans-serif;width:1080px}
.bloco{position:relative;height:420px;border-bottom:2px solid #555;background:#3a3a40}
.bloco .nome{position:absolute;left:10px;top:8px;font:20px monospace;color:#ffd978}
.forte,.fraca{position:absolute;left:0;right:0;text-align:center;white-space:nowrap;line-height:1}
.forte{top:60px;text-shadow:9px 11px 0 rgba(0,0,0,.5)}
.fraca{top:290px;color:rgba(255,255,255,.85)}
img{display:block;width:1080px}
</style><body>
<img src="data:image/png;base64,${refB64}">
${familias.map(([a, , pa, b, , pb]) => `
<div class="bloco"><div class="nome">${a} ${pa} / ${b} ${pb}</div>
<div class="forte" data-fam="${a}" data-peso="${pa}">QUANTO</div>
<div class="fraca" data-fam="${b}" data-peso="${pb}" data-cap="145">VOCÊ GASTA</div></div>`).join('')}
</body>`;

const b = await chromium.launch();
const page = await b.newPage({ viewport: { width: 1080, height: 800 } });
const htmlPath = resolve('assets/fontes/_comparacao.html');
writeFileSync(htmlPath, html);
await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'load' });
// @font-face só baixa quando alguém usa a fonte: força a carga de cada peso
await page.evaluate(async () => {
  const pedidos = [];
  document.querySelectorAll('.forte,.fraca').forEach((el) =>
    pedidos.push(document.fonts.load(`${el.dataset.peso} 100px '${el.dataset.fam}'`)));
  await Promise.all(pedidos);
  await document.fonts.ready;
});
// acerta o font-size de cada linha para a caixa alta bater a altura pedida
const medidas = await page.evaluate((CAP) => {
  const out = [];
  document.querySelectorAll('.forte,.fraca').forEach((el) => {
    const fam = el.dataset.fam, peso = el.dataset.peso, cap = Number(el.dataset.cap || CAP);
    const c = document.createElement('canvas').getContext('2d');
    c.font = `${peso} 100px '${fam}'`;
    const m = c.measureText('H');
    const capRatio = m.actualBoundingBoxAscent / 100;
    const fs = cap / capRatio;
    el.style.font = `${peso} ${fs}px '${fam}'`;
    if (el.classList.contains('forte')) {
      c.font = `${peso} ${fs}px '${fam}'`;
      out.push(`${fam} ${peso}: font-size ${fs.toFixed(0)}px  QUANTO=${c.measureText('QUANTO').width.toFixed(0)}px (ref ~610)`);
    }
  });
  return out;
}, CAP);
console.log(medidas.join('\n'));
await page.screenshot({ path: saida, fullPage: true });
await b.close();
console.log('->', saida);
