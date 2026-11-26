// oficina.mjs — acha a oficina (a pasta editor-video, onde moram node_modules, bin/ e assets/) e o ffmpeg.
// O filme pode morar em <oficina>/moldes/<x>, <oficina>/filmes/<x> ou em qualquer lugar com OFICINA=/caminho.
import { existsSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { execFileSync } from 'child_process';

export const RAIZ = dirname(fileURLToPath(import.meta.url));
function achar() {
  if (process.env.OFICINA) return process.env.OFICINA;
  for (let d = RAIZ, i = 0; i < 6; i++, d = dirname(d)) if (existsSync(join(d, 'node_modules', 'gsap'))) return d;
  throw new Error('não achei a oficina (editor-video com node_modules). Rode de dentro dela ou defina OFICINA=/caminho/editor-video');
}
export const OFICINA = achar();
export const PORTA = +(process.env.PORTA || 5900);
export const FF = existsSync(process.env.HOME + '/.local/bin/ffmpeg') ? process.env.HOME + '/.local/bin/ffmpeg'
  : (() => { try { return execFileSync('which', ['ffmpeg']).toString().trim(); } catch { return 'ffmpeg'; } })();
export const playwright = () => import(pathToFileURL(join(OFICINA, 'node_modules/playwright/index.mjs')).href);
// sobe o servidor se ele ainda não estiver no ar
export async function servidorNoAr() {
  try { await fetch(`http://127.0.0.1:${PORTA}/`); } catch { await import('./servidor.mjs'); await new Promise(r => setTimeout(r, 300)); }
}
