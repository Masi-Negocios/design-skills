// Renderiza um carrossel panorâmico e fatia em páginas.
// Uso (da pasta <carrossel>/):  node motor/render.mjs 4-formas-gpt [--guias]
// Saída: saida/<peca>/panorama.png (N*1080 x 1440) e saida/<peca>/01.png ... NN.png (1080x1440)
import { chromium } from 'playwright';
import { readFileSync, mkdirSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { homedir } from 'node:os';
import { resolve } from 'node:path';

const peca = process.argv[2];
if (!peca) throw new Error('uso: node motor/render.mjs <peca> [--guias]');
const guias = process.argv.includes('--guias');
const raiz = resolve('.');
const marca = readFileSync('assets/exemplo-wordmark.svg', 'utf8');
const W = 1080, H = 1440;

const b = await chromium.launch();
const pg = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
const erros = [];
pg.on('console', (m) => { if (m.type() === 'error') erros.push(m.text()); });
pg.on('pageerror', (e) => erros.push(String(e)));
await pg.goto(`file://${raiz}/pecas/${peca}/index.html`, { waitUntil: 'load' });

const n = await pg.evaluate(() => parseInt(getComputedStyle(document.documentElement).getPropertyValue('--n')));
await pg.setViewportSize({ width: n * W, height: H });

const preparar = () => pg.evaluate(async ({ marca, guias }) => {
  document.querySelectorAll('.marca').forEach((el) => { el.innerHTML = marca; });
  await document.fonts.ready;
  await Promise.all([...document.fonts].map((f) => f.load().catch(() => {})));
  // título de arte não reflui: se passar da largura combinada, o corpo desce até caber
  for (const el of document.querySelectorAll('[data-cabe]')) {
    const max = +el.dataset.cabe;
    let fs = parseFloat(getComputedStyle(el).fontSize);
    while (el.scrollWidth > max && fs > 20) { fs -= 1; el.style.fontSize = fs + 'px'; }
  }
  const imgs = [...document.images].filter((i) => i.isConnected && getComputedStyle(i).display !== 'none');
  await Promise.all(imgs.map((i) => (i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; }))));
  const quebradas = imgs.filter((i) => !i.naturalWidth).map((i) => i.getAttribute('src'));
  const fontes = [...document.fonts].map((f) => `${f.family} ${f.weight} ${f.style}: ${f.status}`);
  if (guias) document.body.classList.add('com-guias');
  // texto que invade emenda: nenhum bloco de texto pode cruzar uma divisa de página
  const W = 1080, cruza = [];
  for (const el of document.querySelectorAll('.titulo, .corpo, .nota, .numero, .marca, .verdade, .mito')) {
    const r = el.getBoundingClientRect();
    if (Math.floor(r.left / W) !== Math.floor((r.right - 1) / W)) cruza.push(el.textContent.trim().slice(0, 40));
  }
  return { quebradas, fontes, cruza };
}, { marca, guias });
let rel = await preparar();
const dir = `saida/${peca}${guias ? '-guias' : ''}`;
mkdirSync(dir, { recursive: true });
// capa molde: fotografa a capa pronta, estende os pixels da borda dela para a página 2 e recarrega (igual à "4 formas")
if (await pg.evaluate(() => !!document.querySelector('.capa-rosto'))) {
  await pg.screenshot({ path: `${dir}/_capa.png`, clip: { x: 0, y: 0, width: W, height: H } });
  execSync(`python3 motor/continuar_capa.py ${dir}/_capa.png assets/continuacao/${peca}.png`);
  await pg.reload({ waitUntil: 'load' });
  rel = await preparar();
}

if (rel.quebradas.length) console.log('IMAGEM QUEBRADA:', rel.quebradas);
if (rel.fontes.some((f) => !f.endsWith('loaded'))) console.log('FONTE:', rel.fontes);
if (rel.cruza.length) console.log('TEXTO CRUZANDO EMENDA:', rel.cruza);

await pg.screenshot({ path: `${dir}/panorama.png` });
for (let i = 0; i < n; i++) {
  await pg.screenshot({ path: `${dir}/${String(i + 1).padStart(2, '0')}.png`, clip: { x: i * W, y: 0, width: W, height: H } });
}
console.log(`ok: ${n} páginas em ${dir}/`, erros.length ? `\nconsole: ${erros.join(' | ')}` : '');
await b.close();
