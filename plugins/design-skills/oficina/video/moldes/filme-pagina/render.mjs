// Renderiza o filme em MP4 1920×1080 30 fps com desfoque de movimento real (média de N instantes, obturador de 180°).
// N acompanha o gráfico de velocidade: 32 amostras no normal, 48 acima de 3.000 px/s e 64 acima de 9.000 (o rastro de um
// chicote não pode serrilhar).
//   node render.mjs rascunho   → saida/rascunho.mp4 (1 amostra por quadro, rápido: é o que se mostra primeiro)
//   node render.mjs            → saida/filme-mudo.mp4 e, havendo audio/trilha.m4a|mp3|wav, saida/filme.mp4
import { spawn, execFileSync } from 'child_process';
import { mkdirSync, existsSync, writeFileSync, rmSync } from 'fs';
import { PORTA, FF, playwright, servidorNoAr } from './oficina.mjs';
await servidorNoAr();
const { chromium } = await playwright();
const FPS = 30, OBT = .5;
const rascunho = process.argv[2] === 'rascunho';
mkdirSync('saida/partes', { recursive: true });
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.on('pageerror', e => console.log('ERRO', e.message));
await p.goto(`http://127.0.0.1:${PORTA}/?render`); await p.waitForFunction(() => window.irPara);
const DUR = await p.evaluate(() => DURACAO), cdp = await p.context().newCDPSession(p), total = Math.round(DUR * FPS);

// velocidade em cada quadro (mesma conta do grafico-velocidade.mjs) → quantas amostras ele pede
const vel = await p.evaluate(({ FPS, total }) => {
  const m = t => { irPara(t); return sonda(t); }, out = [];
  for (let f = 0; f < total; f++) {
    const t = f / FPS, a = m(Math.max(0, t - 1 / 240)), b = m(t + 1 / 240); let v = 0;
    if (a && b && a.id === b.id) {
      if (a.cam) { const s = Math.exp(b.cam.z); v += Math.hypot(b.cam.x - a.cam.x, b.cam.y - a.cam.y) * s * 120 + Math.abs(b.cam.z - a.cam.z) * 1100 * 120; }
      if (a.obj) { let q = 0; for (const n in a.obj) q += ((b.obj[n] - a.obj[n]) * 120) ** 2; v += Math.sqrt(q); }
    } else v = 1e5;                                   // quadro em cima de um corte: o máximo
    out.push(v);
  }
  return out;
}, { FPS, total });
// 32 de base: o que anda por tween (fora da sonda) também precisa de rastro liso
const pede = f => { let v = 0; for (let k = f - 1; k <= f + 1; k++) v = Math.max(v, vel[k] || 0); return rascunho ? 1 : v > 9000 ? 64 : v > 3000 ? 48 : 32; };
const plano = []; for (let f = 0; f < total; f++) { const N = pede(f), u = plano.at(-1); if (u && u[2] === N) u[1] = f + 1; else plano.push([f, f + 1, N]); }

const t0 = Date.now(), partes = [];
for (const [i, [f0, f1, N]] of plano.entries()) {
  const arq = `saida/partes/p${String(i).padStart(3, '0')}.mkv`; partes.push(arq);
  const ff = spawn(FF, ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS * N), '-c:v', 'mjpeg', '-i', '-',
    '-vf', (N > 1 ? `tmix=frames=${N},select='eq(mod(n\\,${N})\\,${N - 1})',setpts=N/${FPS}/TB,` : '') + 'scale=out_range=tv:out_color_matrix=bt709,format=yuv420p',
    '-r', String(FPS), '-c:v', 'libx264', '-qp', '0', '-preset', 'ultrafast', arq], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let f = f0; f < f1; f++) for (let k = 0; k < N; k++) {
    const t = f / FPS + (N > 1 ? (k / (N - 1) - .5) * OBT / FPS : 0);
    await p.evaluate(x => irPara(Math.max(0, x)), t);
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 96 });
    if (!ff.stdin.write(Buffer.from(data, 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  if (i % 12 === 0) console.log(`${(f0 / FPS).toFixed(1)} s · ${((Date.now() - t0) / 1000).toFixed(0)} s de render`);
}
await b.close();
writeFileSync('saida/partes/lista.txt', partes.map(a => `file '${a.split('/').pop()}'`).join('\n'));
const saida = rascunho ? 'saida/rascunho.mp4' : 'saida/filme-mudo.mp4';
execFileSync(FF, ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', 'saida/partes/lista.txt', '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
  '-c:v', 'libx264', '-crf', process.env.CRF || (rascunho ? '22' : '15'), '-preset', rascunho ? 'veryfast' : 'slow', '-pix_fmt', 'yuv420p', '-x264-params', 'colorprim=bt709:transfer=bt709:colormatrix=bt709', '-movflags', '+faststart', saida]);
rmSync('saida/partes', { recursive: true });
const trilha = ['m4a', 'mp3', 'wav'].map(e => `audio/trilha.${e}`).find(existsSync);
if (!rascunho && trilha)
  execFileSync(FF, ['-y', '-loglevel', 'error', '-i', saida, '-i', trilha, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', '-t', String(DUR), 'saida/filme.mp4']);
console.log('pronto em', ((Date.now() - t0) / 1000).toFixed(0), 's →', !rascunho && trilha ? 'saida/filme.mp4' : saida);
process.exit(0);
