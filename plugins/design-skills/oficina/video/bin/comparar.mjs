/* ---------------------------------------------------------------
   comparar.mjs — referência e cópia no mesmo relógio, cena por cena.

   Para a cópia fiel (REGRAS-MOTION 42 e 42b): os dois vídeos andam
   juntos, quadro a quadro, cortados nas cenas da referência (detecção
   de corte do ffmpeg), com diferença, casca de cebola, cortina e lupa.
   Embaixo das cenas, a diferença média de cada quadro: onde a cópia
   foge da referência aparece como morro.

   A ideia de cortar nas cenas reais e andar tudo no relógio do filme
   veio do Null Motion (github.com/blixvip/NullMotion); o código é daqui.

   uso: node bin/comparar.mjs <referencia> [copia] [--porta 5880] [--limiar 0.18] [--desloc 0]
        node bin/comparar.mjs <referencia> --cenas            → só a tabela de cenas, sem abrir nada
        node bin/comparar.mjs <referencia> <copia> --dif      → diferença por cena e os piores quadros, sem abrir nada
   --------------------------------------------------------------- */

import http from 'node:http';
import { spawn } from 'node:child_process';
import { createReadStream, statSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve, basename, extname, join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const opc = (nome, padrao) => { const i = args.indexOf(nome); return i >= 0 && args[i + 1] !== undefined ? args[i + 1] : padrao; };
const soltos = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--') && !['--cenas', '--dif'].includes(args[i - 1])));
if (!soltos[0]) { console.error('uso: node bin/comparar.mjs <referencia> [copia] [--porta 5880] [--limiar 0.18] [--desloc 0] [--cenas] [--dif]'); process.exit(1); }
const REF = resolve(soltos[0]), COP = soltos[1] ? resolve(soltos[1]) : null;
for (const f of [REF, COP]) if (f && !existsSync(f)) { console.error('não achei', f); process.exit(1); }
const LIMIAR = Number(opc('--limiar', 0.18)), DESLOC = Number(opc('--desloc', 0));
const PAGINA = join(dirname(fileURLToPath(import.meta.url)), '../ferramentas/comparar/index.html');

const ffmpeg = (a) => new Promise((ok, falha) => {
  const p = spawn('ffmpeg', ['-hide_banner', ...a]); let err = '';
  p.stderr.on('data', (d) => (err += d)); p.on('error', falha); p.on('close', () => ok(err));
});

// tamanho, quadros por segundo e duração, lidos do cabeçalho que o ffmpeg imprime
async function sondar(f) {
  const log = await ffmpeg(['-i', f]);
  const d = log.match(/Duration: (\d+):(\d+):([\d.]+)/), v = log.match(/Stream #.*Video: ([^,\s]+).*?, (\d{2,5})x(\d{2,5})/), q = log.match(/([\d.]+) fps/);
  const rot = log.match(/rotation of (-?[\d.]+)|displaymatrix: rotation of (-?[\d.]+)/);
  let w = v ? +v[2] : 0, h = v ? +v[3] : 0;
  if (rot && Math.abs(Math.abs(+(rot[1] ?? rot[2])) - 90) < 1) [w, h] = [h, w];
  return { nome: basename(f), codec: v?.[1] ?? '?', w, h, fps: q ? +q[1] : 30, dur: d ? +d[1] * 3600 + +d[2] * 60 + +d[3] : 0 };
}

const cache = join(tmpdir(), 'comparar-cache'); mkdirSync(cache, { recursive: true });
const chave = (...p) => createHash('sha1').update(p.join('|')).digest('hex').slice(0, 16);

async function cortes(f) {
  const arq = join(cache, chave(f, statSync(f).mtimeMs, LIMIAR) + '.json');
  if (existsSync(arq)) return JSON.parse(readFileSync(arq, 'utf8'));
  const log = await ffmpeg(['-i', f, '-an', '-vf', `scale=320:-2,select='gt(scene,${LIMIAR})',showinfo`, '-f', 'null', '-']);
  const c = [...log.matchAll(/pts_time:([\d.]+)/g)].map((m) => +(+m[1]).toFixed(3));
  writeFileSync(arq, JSON.stringify(c)); return c;
}

// cenas = entre cortes; corte a menos de 0,2 s do anterior (clarão, quadro de transição) não abre cena nova
function cenas(c, dur) {
  const lim = [0];
  for (const t of c) if (t - lim.at(-1) >= 0.2 && dur - t >= 0.2) lim.push(t);
  return lim.map((a, i) => ({ k: i + 1, a, b: lim[i + 1] ?? dur }));
}

// diferença média de luminância por quadro (0–255), cópia já deslocada e no fps da referência
async function diferenca(ref, cop, info, desloc) {
  const arq = join(cache, chave(REF, statSync(REF).mtimeMs, COP, statSync(COP).mtimeMs, desloc, 'dif') + '.json');
  if (existsSync(arq)) return JSON.parse(readFileSync(arq, 'utf8'));
  const fps = info.ref.fps, s = (desloc / fps).toFixed(4);
  const log = await ffmpeg(['-i', ref, '-i', cop, '-filter_complex',
    `[0:v]fps=${fps},scale=480:270,format=gray[a];[1:v]fps=${fps},trim=start=${Math.max(0, s)},setpts=PTS-STARTPTS${desloc < 0 ? `,tpad=start_duration=${-s}` : ''},scale=480:270,format=gray[b];` +
    `[a][b]blend=all_mode=difference,signalstats,metadata=print:key=lavfi.signalstats.YAVG`, '-an', '-f', 'null', '-']);
  const d = [...log.matchAll(/lavfi\.signalstats\.YAVG=([\d.]+)/g)].map((m) => +(+m[1]).toFixed(2));
  writeFileSync(arq, JSON.stringify(d)); return d;
}

const info = { ref: await sondar(REF), copia: COP ? await sondar(COP) : null, desloc: DESLOC };
info.cortes = await cortes(REF);
info.cenas = cenas(info.cortes, info.ref.dur);
const tabela = () => info.cenas.map((c) => `  cena ${String(c.k).padStart(2)}  ${c.a.toFixed(2).padStart(6)} – ${c.b.toFixed(2).padStart(6)} s  (${(c.b - c.a).toFixed(2)} s)  q ${Math.round(c.a * info.ref.fps) + 1}–${Math.round(c.b * info.ref.fps)}`).join('\n');
console.log(`${info.ref.nome}: ${info.ref.w}×${info.ref.h}, ${info.ref.fps} fps, ${info.ref.dur.toFixed(2)} s, ${info.cenas.length} cenas (limiar ${LIMIAR})`);
if (info.copia) {
  console.log(`${info.copia.nome}: ${info.copia.w}×${info.copia.h}, ${info.copia.fps} fps, ${info.copia.dur.toFixed(2)} s`);
  if (Math.abs(info.copia.w / info.copia.h - info.ref.w / info.ref.h) > 0.01) console.log('  atenção: proporções diferentes, a cópia vai esticada por cima da referência');
}
if (/prores|hevc|hvc1/i.test(info.ref.codec + (info.copia?.codec ?? ''))) console.log('  atenção: ProRes/HEVC pode não tocar no Chrome; converta para H.264 antes');

if (args.includes('--cenas')) { console.log(tabela()); process.exit(0); }
if (args.includes('--dif')) {
  if (!COP) { console.error('--dif precisa da cópia'); process.exit(1); }
  const d = await diferenca(REF, COP, info, DESLOC), fps = info.ref.fps, media = (a) => a.reduce((s, x) => s + x, 0) / (a.length || 1);
  console.log(`diferença média: ${media(d).toFixed(2)} (0 = idêntico, de 0 a 255) · desloc ${DESLOC} quadro(s)`);
  for (const c of info.cenas) { const p = d.slice(Math.floor(c.a * fps), Math.ceil(c.b * fps)); console.log(`  cena ${String(c.k).padStart(2)}  ${c.a.toFixed(2).padStart(6)} s  média ${media(p).toFixed(2).padStart(6)}  pior ${Math.max(...p, 0).toFixed(1)}`); }
  const piores = d.map((v, i) => [i + 1, v]).sort((x, y) => y[1] - x[1]).slice(0, 10);
  console.log('  piores quadros (q: diferença):', piores.map(([q, v]) => `q${q}: ${v}`).join(', '));
  process.exit(0);
}
console.log(tabela());

// ---------- servidor: a página, o info e os dois vídeos com Range (sem 206 o seek congela) ----------
const TIPOS = { '.mp4': 'video/mp4', '.m4v': 'video/mp4', '.mov': 'video/quicktime', '.webm': 'video/webm' };
function video(req, res, f) {
  const tam = statSync(f).size, tipo = TIPOS[extname(f).toLowerCase()] ?? 'application/octet-stream';
  const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range ?? '');
  if (!m) { res.writeHead(200, { 'Content-Type': tipo, 'Content-Length': tam, 'Accept-Ranges': 'bytes' }); return createReadStream(f).pipe(res); }
  let a = m[1] ? +m[1] : tam - +m[2], b = m[1] && m[2] ? +m[2] : tam - 1;
  if (!m[1]) b = tam - 1;
  if (a >= tam || a > b) { res.writeHead(416, { 'Content-Range': `bytes */${tam}` }); return res.end(); }
  res.writeHead(206, { 'Content-Type': tipo, 'Content-Length': b - a + 1, 'Content-Range': `bytes ${a}-${b}/${tam}`, 'Accept-Ranges': 'bytes' });
  createReadStream(f, { start: a, end: b }).pipe(res);
}
const json = (res, o) => { res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(o)); };
const servidor = http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://x');
  try {
    if (u.pathname === '/') { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }); return res.end(readFileSync(PAGINA)); }
    if (u.pathname === '/info') return json(res, info);
    if (u.pathname === '/dif') return COP ? json(res, await diferenca(REF, COP, info, Math.round(+(u.searchParams.get('desloc') ?? 0)))) : json(res, []);
    if (u.pathname === '/v/ref') return video(req, res, REF);
    if (u.pathname === '/v/copia' && COP) return video(req, res, COP);
    res.writeHead(404); res.end();
  } catch (e) { res.writeHead(500); res.end(String(e)); }
});
let porta = Number(opc('--porta', 5880));
servidor.on('error', (e) => { if (e.code === 'EADDRINUSE' && porta < 5899) servidor.listen(++porta, '127.0.0.1'); else throw e; });
servidor.on('listening', () => console.log(`\nabrir: http://127.0.0.1:${porta}/${DESLOC ? `?desloc=${DESLOC}` : ''}   (Ctrl+C fecha)`));
servidor.listen(porta, '127.0.0.1');
