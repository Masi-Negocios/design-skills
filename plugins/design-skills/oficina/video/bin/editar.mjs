/* editar.mjs — o comando único: transcreve, desenha e monta.
   uso: node bin/editar.mjs projetos/<nome> [--sem-fala]            */
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve, join } from 'node:path';

const proj = process.argv[2] ?? 'projetos/criador-streams';
const pular = process.argv.includes('--sem-fala');
const passo = (cmd, args) => {
  const r = spawnSync(cmd, args, { stdio: 'inherit' });
  if (r.status !== 0) process.exit(r.status ?? 1);
};
const t0 = Date.now();
if (!pular || !existsSync(join(resolve(proj), 'palavras.json')))
  passo('python', ['bin/transcrever.py', proj]);
passo('node', ['bin/render.mjs', proj]);
passo('node', ['bin/montar.mjs', proj]);
console.log(`\ntotal: ${((Date.now() - t0) / 1000).toFixed(0)}s`);
