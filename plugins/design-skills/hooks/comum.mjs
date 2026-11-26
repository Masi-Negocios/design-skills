// comum.mjs — o que os quatro ganchos compartilham: onde fica cada coisa e como ler a configuração.
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';

export const PLUGIN = dirname(dirname(fileURLToPath(import.meta.url)));     // a pasta do plugin instalado
export const CASA = join(homedir(), '.claude', 'design-skills');            // o que é de quem instala
export const CONFIG = join(CASA, 'config.json');

export function config() {
  try { return JSON.parse(readFileSync(CONFIG, 'utf8')); } catch { return {}; }
}
export function entrada() {                                                  // o JSON que o Claude Code manda no stdin
  try { return JSON.parse(readFileSync(0, 'utf8')); } catch { return {}; }
}
export const existe = (p) => !!p && existsSync(p);
// o que a pessoa escolheu na skill escolher-estilo (por marca): uma linha por marca, a da última escolha primeiro
const AREA = { video: 'vídeo', arte: 'arte', pagina: 'página' };
export const CAMINHO = { after: 'com o After Effects', claude: 'só com o Claude' };
export function escolhas() {
  let e; try { e = JSON.parse(readFileSync(join(CASA, 'escolhas.json'), 'utf8')); } catch { return []; }
  const marcas = Object.entries(e.marcas || {}).sort(([a], [b]) => (b === e.marca_ativa) - (a === e.marca_ativa));
  return marcas.slice(0, 4).map(([slug, m]) => {
    const partes = Object.keys(AREA).filter((k) => m[k]?.estilo).map((k) => `${AREA[k]} "${m[k].nome}"${k === 'video' && m[k].caminho ? ` (${CAMINHO[m[k].caminho] || m[k].caminho})` : ''}`);
    return { slug, nome: m.nome || slug, video: m.video || null, texto: `${m.nome || slug}: ${partes.length ? partes.join(' · ') : 'tom e paleta salvos, estilo ainda não'}` };
  });
}
export function contexto(evento, texto) {
  process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: evento, additionalContext: texto } }));
}
