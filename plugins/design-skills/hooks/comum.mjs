// comum.mjs — o que os quatro ganchos compartilham: onde fica cada coisa e como ler a configuração.
import { readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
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

// Versão nova no GitHub? Olha no máximo uma vez por dia, com limite de 2 s, e nunca trava a sessão: sem rede, sem
// resposta ou com "avisar_atualizacao": false no config.json, fica quieto. Só lê um arquivo público do repositório; não
// envia nada de quem usa. Avisa uma vez por dia por versão.
const MANIFESTO = 'https://raw.githubusercontent.com/Masi-Negocios/design-skills/main/plugins/design-skills/.claude-plugin/plugin.json';
const DIA = 24 * 3600 * 1000;
const numeros = (v) => String(v).split('.').map((x) => parseInt(x, 10) || 0);
export const maisNova = (a, b) => { const [x, y] = [numeros(a), numeros(b)]; for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false; };
export async function atualizacao() {
  if (config().avisar_atualizacao === false || typeof fetch !== 'function') return null;
  let aqui; try { aqui = JSON.parse(readFileSync(join(PLUGIN, '.claude-plugin', 'plugin.json'), 'utf8')).version; } catch { return null; }
  const arquivo = join(CASA, 'atualizacao.json');
  let g = {}; try { g = JSON.parse(readFileSync(arquivo, 'utf8')); } catch {}
  const agora = Date.now();
  let mudou = false;
  if (!g.visto || agora - g.visto > DIA) {
    try {
      const r = await fetch(process.env.DS_MANIFESTO || MANIFESTO, { signal: AbortSignal.timeout(2000) });
      let v = r.ok ? String((await r.json()).version || '') : '';
      if (!/^\d+(\.\d+){1,2}$/.test(v)) v = null;                 // só número de versão entra no aviso
      g = v ? { ...g, visto: agora, ultima: v } : { ...g, visto: agora - DIA + 3600 * 1000 };   // falhou: tenta de novo em uma hora
    } catch { g = { ...g, visto: agora - DIA + 3600 * 1000 }; }
    mudou = true;
  }
  let aviso = null;
  if (g.ultima && maisNova(g.ultima, aqui) && !(g.avisada === g.ultima && agora - (g.avisado || 0) < DIA)) {
    aviso = { aqui, nova: g.ultima };
    g = { ...g, avisada: g.ultima, avisado: agora }; mudou = true;
  }
  if (mudou) { try { mkdirSync(CASA, { recursive: true }); writeFileSync(arquivo, JSON.stringify(g)); } catch {} }
  return aviso;
}
export const textoAtualizacao = (a) => `Atualização: saiu a versão ${a.nova} das Design Skills (aqui está a ${a.aqui}). Na primeira resposta desta sessão, avise a pessoa em uma linha e pergunte se ela quer atualizar agora. Se ela quiser, rode \`claude plugin update design-skills@design-skills\` e peça para ela rodar /reload-plugins (ou abrir o Claude Code de novo); se a oficina de vídeo já estiver instalada, "configurar o estúdio" de novo atualiza a oficina. Para as próximas virem sozinhas: /plugin › Marketplaces › design-skills › ligar o auto-update. Se ela disser que não, não insista.`;
export function contexto(evento, texto) {
  process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: evento, additionalContext: texto } }));
}
