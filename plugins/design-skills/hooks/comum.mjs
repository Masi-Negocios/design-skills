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
export function contexto(evento, texto) {
  process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: evento, additionalContext: texto } }));
}
