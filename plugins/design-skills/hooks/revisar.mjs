// revisar.mjs — Stop: ao fim de uma sessão que mexeu em interface, pede UMA passada de destilação do que ela ensinou
// antes de encerrar. Dispara no máximo uma vez por sessão. Para desligar: "aprendizado": false no config.json.
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
import { PLUGIN, CASA, config, entrada } from './comum.mjs';

const DIR = join(CASA, 'design-loop');
const MINIMO_ARQUIVOS = 3;
const DIAS_RETENCAO = 7;

function limparAntigos() {
  const limite = Date.now() - DIAS_RETENCAO * 86400_000;
  try {
    for (const nome of readdirSync(DIR)) {
      if (!/\.(touched|done)$/.test(nome)) continue;
      const alvo = join(DIR, nome);
      if (statSync(alvo).mtimeMs < limite) unlinkSync(alvo);
    }
  } catch {}
}

const RITUAL = `Antes de encerrar: rode o ritual de aprendizado de design (uma vez, agora).

Você mexeu em interface nesta sessão. Não refaça o trabalho, apenas destile o que ela ensinou.

Leia \`${PLUGIN}/skills/gosto-design/references/protocolo.md\` e responda três perguntas sobre ESTA sessão:
1. O que a pessoa corrigiu em mim? (vira lei)
2. O que descobri que vai me morder de novo? (vira armadilha)
3. O que ficou bom e quero repetir? (vira padrão nomeado)

Se houver resposta real, escreva a lei em \`${CASA}/leis/\` no arquivo de mesmo nome da base (composicao.md / anti-slop.md / movimento.md / fontes.md / entrega.md; crie se não existir), ou em \`${CASA}/marcas/<slug>.md\` se só valer para uma marca, e diga à pessoa, em uma linha, o que foi registrado. A base que vem no plugin não se edita.

Se as três respostas forem "nada", sessão sem aprendizado novo, apenas encerre em silêncio. NÃO invente lei para cumprir tabela: lei inventada polui o acervo e faz as reais perderem autoridade.`;

try {
  if (config().aprendizado === false) process.exit(0);
  const dados = entrada();
  if (dados?.stop_hook_active) process.exit(0);          // já estamos continuando por causa deste gancho
  const sessao = String(dados.session_id || 'sem-sessao').replace(/[^a-zA-Z0-9_-]/g, '');
  const tocados = join(DIR, `${sessao}.touched`);
  const feito = join(DIR, `${sessao}.done`);
  limparAntigos();
  if (!existsSync(tocados) || existsSync(feito)) process.exit(0);
  const arquivos = new Set(readFileSync(tocados, 'utf8').split('\n').map((l) => l.trim()).filter(Boolean));
  if (arquivos.size < MINIMO_ARQUIVOS) process.exit(0);
  writeFileSync(feito, new Date().toISOString(), 'utf8');
  process.stdout.write(JSON.stringify({ decision: 'block', reason: RITUAL }));
} catch {
  // qualquer falha: deixa encerrar normalmente
}
process.exit(0);
