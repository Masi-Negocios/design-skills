// registrar.mjs — PostToolUse (Write|Edit): anota que esta sessão mexeu em arquivo de interface.
// Serve de gatilho para o ritual de aprendizado no fim da sessão (revisar.mjs).
import { appendFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { CASA, config, entrada } from './comum.mjs';

const UI = /\.(tsx|jsx|vue|svelte|astro|css|scss|sass|less|html)$/i;
try {
  if (config().aprendizado === false) process.exit(0);
  const dados = entrada();
  const caminho = dados?.tool_response?.filePath || dados?.tool_input?.file_path || '';
  if (!caminho || !UI.test(caminho)) process.exit(0);
  const sessao = String(dados.session_id || 'sem-sessao').replace(/[^a-zA-Z0-9_-]/g, '');
  const dir = join(CASA, 'design-loop');
  mkdirSync(dir, { recursive: true });
  appendFileSync(join(dir, `${sessao}.touched`), caminho + '\n', 'utf8');
} catch {
  // gancho nunca atrapalha o fluxo principal
}
process.exit(0);
