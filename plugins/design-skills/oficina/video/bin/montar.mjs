/* ---------------------------------------------------------------
   montar.mjs — junta vídeo + arte + tratamento e sai o mp4.

   Ordem dos filtros (importa):
     1. look   — contraste/saturação, o "grade" da peça
     2. desfoque nas trocas — o vídeo borra quando o insert entra
     3. vinheta — fecha as bordas
     4. overlay — a arte por cima
     5. fade de abertura

   uso: node bin/montar.mjs projetos/<nome>
   --------------------------------------------------------------- */

import { readFileSync, existsSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { spawnSync } from 'node:child_process';

const proj = resolve(process.argv[2] ?? 'projetos/criador-streams');
const cfg = JSON.parse(readFileSync(join(proj, 'cenas.json'), 'utf8'));
const fps = cfg.fps ?? 30;
const look = cfg.look ?? {};
const saida = join(proj, 'saida', 'final.mp4');

/* o ffmpeg vem do pacote python imageio-ffmpeg, o mesmo que já é
   usado para transcrever — não depende de ffmpeg instalado no PATH */
const exe = spawnSync('python', ['-c', 'import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())'],
  { encoding: 'utf8' }).stdout.trim();
if (!exe || !existsSync(exe)) { console.error('ffmpeg não encontrado'); process.exit(1); }

/* --- desfoque nas trocas ---------------------------------------
   O original borra o vídeo por ~0.15 s a cada entrada e saída de
   insert. gblur não interpola sozinho, então a rampa é feita em
   degraus curtos — a 30 fps cada degrau dura 1 ou 2 quadros e a
   emenda não aparece.                                            */
const degraus = [];
if (look.desfoqueNaTroca) {
  const janelas = (cfg.cenas || []).filter((c) => c.fundo).map((c) => [c.i, c.f]);
  // une janelas coladas, igual ao motor
  janelas.sort((a, b) => a[0] - b[0]);
  const blocos = [];
  janelas.forEach((j) => {
    const u = blocos[blocos.length - 1];
    if (u && j[0] - u[1] < 0.35) u[1] = Math.max(u[1], j[1]);
    else blocos.push([...j]);
  });
  const rampa = [4, 9, 16, 26];
  const passo = 0.045;
  blocos.forEach(([i, f]) => {
    rampa.forEach((sigma, k) => {
      const a = (i - 0.16 + k * passo).toFixed(3);
      const b = (i - 0.16 + (k + 1) * passo).toFixed(3);
      degraus.push(`gblur=sigma=${sigma}:enable='between(t,${a},${b})'`);
    });
    [...rampa].reverse().forEach((sigma, k) => {
      const a = (f - 0.02 + k * passo).toFixed(3);
      const b = (f - 0.02 + (k + 1) * passo).toFixed(3);
      degraus.push(`gblur=sigma=${sigma}:enable='between(t,${a},${b})'`);
    });
  });
}

const cad = [];
cad.push(`fps=${fps}`);
cad.push(`eq=contrast=${look.contraste ?? 1}:saturation=${look.saturacao ?? 1}`);
if (degraus.length) cad.push(...degraus);
if (look.vinheta) cad.push(`vignette=angle=PI/${(5 / (look.vinheta || 0.5)).toFixed(2)}`);

const fade = cfg.aberturaPreta ? `,fade=t=in:st=0:d=${cfg.aberturaPreta}` : '';

const filtro =
  `[0:v]${cad.join(',')}[v];` +
  `[v][1:v]overlay=0:0:format=auto[o];` +
  `[o]format=yuv420p${fade}[out]`;

const args = [
  '-y',
  '-i', cfg.video,
  '-framerate', String(fps), '-i', join(proj, 'quadros', '%05d.png'),
  '-filter_complex', filtro,
  '-map', '[out]', '-map', '0:a?',
  '-c:v', 'libx264', '-preset', 'medium', '-crf', '18',
  '-profile:v', 'high', '-pix_fmt', 'yuv420p',
  '-c:a', 'aac', '-b:a', '192k',
  '-movflags', '+faststart',
  saida,
];

console.log('montando...');
const t0 = Date.now();
const r = spawnSync(exe, args, { encoding: 'utf8', maxBuffer: 1 << 26 });
if (r.status !== 0) {
  console.error(r.stderr.split('\n').slice(-25).join('\n'));
  process.exit(1);
}
console.log(`pronto em ${((Date.now() - t0) / 1000).toFixed(0)}s → ${saida}`);
