/* espiar.mjs — folha de contato da camada de arte, sem renderizar
   o filme inteiro. É o jeito de ver se a coreografia está de pé.  */
import { chromium } from 'playwright';
import { readFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const proj = resolve(process.argv[2] ?? 'projetos/criador-streams');
const tempos = (process.argv[3] ?? '').split(',').filter(Boolean).map(Number);
const cenas = JSON.parse(readFileSync(join(proj, 'cenas.json'), 'utf8'));
const palavras = JSON.parse(readFileSync(join(proj, 'palavras.json'), 'utf8'));
const roteiro = { duracao: palavras.duracao, cenas: cenas.cenas, palavras: palavras.palavras,
  fps: cenas.fps ?? 30, obturador: cenas.obturador };

const out = join(proj, 'espiadas');
if (existsSync(out)) rmSync(out, { recursive: true });
mkdirSync(out, { recursive: true });
const b = await chromium.launch();
const page = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
page.on('pageerror', e => console.error('[página]', e.message));
page.on('console', m => m.type() === 'error' && console.error('[página]', m.text()));
await page.addInitScript(r => { window.ROTEIRO = r; }, roteiro);
await page.goto(pathToFileURL(resolve('src/overlay/index.html')).href, { waitUntil: 'load' });
await page.evaluate(() => window.PRONTO);
const quebradas = await page.evaluate(() =>
  [...document.images].filter(i => !i.naturalWidth).map(i => i.getAttribute('src')));
if (quebradas.length) console.error('IMAGENS QUEBRADAS:', quebradas);
for (const t of tempos) {
  await page.evaluate(tt => window.irPara(tt), t);
  await page.screenshot({ path: join(out, `t${t.toFixed(2)}.png`), omitBackground: true });
}
await b.close();
console.log('espiadas em', out, tempos.length);
