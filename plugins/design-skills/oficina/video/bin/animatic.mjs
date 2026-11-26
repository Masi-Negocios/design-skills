/* ---------------------------------------------------------------
   animatic.mjs — o storyboard tocando vira MP4 com a música.

   A página precisa do ferramentas/animatic/animatic.js (ele expõe
   irPara(t), DURACAO e FPS no modo ?render). O tempo é seek: cada
   quadro é pedido pelo número, então o arquivo sai igual toda vez.
   A música é a mesma que a página toca (data-musica), buscada pela
   própria página; --musica troca por outro arquivo.

   uso: node bin/animatic.mjs <url do storyboard> [--saida arquivo.mp4] [--musica arquivo] [--inteiro]
        padrão: metade da resolução (540×960), é rascunho; --inteiro sai em 1080×1920
   --------------------------------------------------------------- */

import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';

const args = process.argv.slice(2);
const opc = (nome) => { const i = args.indexOf(nome); return i >= 0 ? args[i + 1] : undefined; };
const url = args.find((a) => /^https?:\/\//.test(a));
if (!url) { console.error('uso: node bin/animatic.mjs <url do storyboard> [--saida x.mp4] [--musica arquivo] [--inteiro]'); process.exit(1); }
const saida = resolve(opc('--saida') ?? 'animatic.mp4');
const escala = args.includes('--inteiro') ? 1 : 0.5;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: escala });
const erros = [];
page.on('pageerror', (e) => erros.push(e.message));
await page.goto(url + (url.includes('?') ? '&' : '?') + 'render', { waitUntil: 'networkidle' });
await page.waitForFunction(() => window.pronto === true, null, { timeout: 15000 });
const { dur, fps, w, h, musicaUrl } = await page.evaluate(() => ({ dur: DURACAO, fps: FPS, w: ANIMATIC.largura, h: ANIMATIC.altura, musicaUrl: ANIMATIC.musica }));
if (w !== 1080 || h !== 1920) await page.setViewportSize({ width: w, height: h });

// a música: a do argumento, ou a que a página toca (buscada por ela, mesma origem)
const tmp = mkdtempSync(join(tmpdir(), 'animatic-'));
let musica = opc('--musica') ? resolve(opc('--musica')) : null;
if (!musica && musicaUrl) {
  const b64 = await page.evaluate(async (u) => {
    const buf = new Uint8Array(await (await fetch(u)).arrayBuffer()); let s = '';
    for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode(...buf.subarray(i, i + 0x8000));
    return btoa(s);
  }, musicaUrl);
  musica = join(tmp, 'musica' + (musicaUrl.match(/\.[a-z0-9]+$/i)?.[0] ?? '.m4a'));
  writeFileSync(musica, Buffer.from(b64, 'base64'));
}

const n = Math.round(dur * fps);
const ff = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y',
  '-f', 'image2pipe', '-framerate', String(fps), '-i', '-',
  ...(musica ? ['-i', musica] : []),
  '-map', '0:v', ...(musica ? ['-map', '1:a', '-c:a', 'aac', '-b:a', '192k'] : []),
  '-vf', 'scale=in_range=pc:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-color_range', 'tv', '-t', dur.toFixed(3), saida], { stdio: ['pipe', 'inherit', 'inherit'] });
const fim = new Promise((ok, falha) => ff.on('close', (c) => (c === 0 ? ok() : falha(new Error('ffmpeg ' + c)))));

const inicio = Date.now();
for (let q = 0; q < n; q++) {
  await page.evaluate((t) => irPara(t), (q + 0.5) / fps);                 // meio do quadro
  const jpg = await page.screenshot({ type: 'jpeg', quality: 92 });
  if (!ff.stdin.write(jpg)) await new Promise((r) => ff.stdin.once('drain', r));
  if (q % 150 === 0) process.stdout.write(`\r${q}/${n} quadros`);
}
ff.stdin.end();
await fim;
await browser.close();
rmSync(tmp, { recursive: true, force: true });
console.log(`\r${n}/${n} quadros · ${((Date.now() - inicio) / 1000).toFixed(0)} s · ${saida}${musica ? '' : ' (sem música)'}`);
if (erros.length) console.log('erros da página:', erros);
