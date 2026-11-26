/* ---------------------------------------------------------------
   render.mjs — a camada de arte vira sequência de PNG com alfa.

   Duas coisas fazem isso caber em segundos em vez de minutos:

   1. Quadro repetido não é desenhado. A página sabe dizer o estado
      visível dela em texto (assinatura); quando repete — e repete
      muito, porque metade do filme é palavra parada — o PNG anterior
      é copiado.

   2. Vários navegadores ao mesmo tempo, cada um num pedaço da linha
      do tempo. Só é possível porque o tempo é seek: o quadro 900 não
      precisa que o 899 tenha sido desenhado antes.

   uso: node bin/render.mjs projetos/<nome> [--fatias N]
   --------------------------------------------------------------- */

import { chromium } from 'playwright';
import { readFileSync, mkdirSync, rmSync, existsSync, copyFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { cpus } from 'node:os';

const proj = resolve(process.argv[2] ?? 'projetos/criador-streams');
const cenas = JSON.parse(readFileSync(join(proj, 'cenas.json'), 'utf8'));
const palavras = JSON.parse(readFileSync(join(proj, 'palavras.json'), 'utf8'));

const iFatias = process.argv.indexOf('--fatias');
const nFatias = iFatias > 0 ? Number(process.argv[iFatias + 1])
                            : Math.max(2, Math.min(6, Math.floor(cpus().length / 2)));

const fps = cenas.fps ?? 30;
const dur = cenas.duracao ?? palavras.duracao;
const total = Math.ceil(dur * fps);

const quadros = join(proj, 'quadros');
if (existsSync(quadros)) rmSync(quadros, { recursive: true });
mkdirSync(quadros, { recursive: true });

const roteiro = {
  duracao: dur,
  cenas: cenas.cenas,
  palavras: palavras.palavras,
  fps,
  obturador: cenas.obturador,
};

const nome = (n) => join(quadros, String(n).padStart(5, '0') + '.png');
const overlay = pathToFileURL(resolve('src/overlay/index.html')).href;

const t0 = Date.now();
const browser = await chromium.launch({
  args: ['--force-color-profile=srgb', '--disable-lcd-text', '--font-render-hinting=none'],
});

async function abrirPagina(conferir) {
  const page = await browser.newPage({
    viewport: { width: 1080, height: 1920 },
    deviceScaleFactor: 1,
  });
  page.on('pageerror', (e) => console.error('  [página]', e.message));
  page.on('console', (m) => { if (m.type() === 'error') console.error('  [página]', m.text()); });
  await page.addInitScript((r) => { window.ROTEIRO = r; }, roteiro);
  await page.goto(overlay, { waitUntil: 'load' });
  await page.evaluate(() => window.PRONTO);
  if (conferir) {
    const quebradas = await page.evaluate(() =>
      [...document.images].filter((i) => !i.naturalWidth).map((i) => i.getAttribute('src')));
    if (quebradas.length) {
      console.error('imagens que não carregaram:', quebradas);
      await browser.close();
      process.exit(1);
    }
  }
  return page;
}

/* divide a linha do tempo em fatias contíguas */
const tam = Math.ceil(total / nFatias);
const fatias = [];
for (let a = 0; a < total; a += tam) fatias.push([a, Math.min(total, a + tam)]);

let desenhados = 0, copiados = 0;

async function rodarFatia([a, b], primeira) {
  const page = await abrirPagina(primeira);
  let ultima = null, ultimoArquivo = null;
  for (let n = a; n < b; n++) {
    const est = await page.evaluate((tt) => {
      window.irPara(tt);
      return window.assinatura();
    }, n / fps);

    if (est === ultima && ultimoArquivo) {
      copyFileSync(ultimoArquivo, nome(n));
      copiados++;
    } else {
      await page.screenshot({ path: nome(n), omitBackground: true });
      ultima = est; ultimoArquivo = nome(n);
      desenhados++;
    }
  }
  await page.close();
}

console.log(`${total} quadros a ${fps} fps, em ${fatias.length} fatias...`);
await Promise.all(fatias.map((f, i) => rodarFatia(f, i === 0)));
await browser.close();

const seg = (Date.now() - t0) / 1000;
console.log(`arte pronta em ${seg.toFixed(0)}s — ${desenhados} desenhados, ` +
            `${copiados} reaproveitados (${Math.round(copiados / total * 100)}%)`);
