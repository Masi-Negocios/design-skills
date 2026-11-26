// node espiar.mjs "0.5,2,3.1"   → capturas/t-XX.jpg + capturas/folha.jpg (tempos em segundos)
// node espiar.mjs b "0,1,2.5"   → os mesmos, com os tempos em BATIDAS
import { mkdirSync } from 'fs';
import { execFileSync } from 'child_process';
import { PORTA, FF, playwright, servidorNoAr } from './oficina.mjs';
await servidorNoAr();
const { chromium } = await playwright();
const emBatidas = process.argv[2] === 'b';
const lista = (process.argv[emBatidas ? 3 : 2] || '1').split(',').map(Number);
mkdirSync('capturas', { recursive: true });
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
const erros = []; p.on('console', m => m.type() === 'error' && erros.push(m.text())); p.on('pageerror', e => erros.push(e.message + '\n' + (e.stack || '').split('\n').slice(0, 3).join('\n')));
await p.goto(`http://127.0.0.1:${PORTA}/?render`);
try { await p.waitForFunction(() => window.irPara, null, { timeout: 15000 }); } catch { console.log('a página não montou. erros:', erros); await b.close(); process.exit(1); }
const ts = emBatidas ? await p.evaluate(ks => ks.map(k => batida(k)), lista) : lista;
const arqs = [];
for (const t of ts) { await p.evaluate(t => irPara(t), t); const a = `capturas/t-${t.toFixed(2)}.jpg`; arqs.push(a); await p.screenshot({ path: a, quality: 86, type: 'jpeg' }); }
console.log('erros:', erros.length ? erros : 'nenhum'); await b.close();
const n = arqs.length, cols = Math.min(n, 4), larg = 480, alt = 270;
execFileSync(FF, ['-v', 'error', '-y', ...arqs.flatMap(a => ['-i', a]), '-filter_complex',
  `${arqs.map((_, i) => `[${i}]scale=${larg}:${alt}[s${i}]`).join(';')};${arqs.map((_, i) => `[s${i}]`).join('')}xstack=inputs=${n}:layout=${arqs.map((_, i) => `${(i % cols) * larg}_${Math.floor(i / cols) * alt}`).join('|')}:fill=black`,
  '-frames:v', '1', '-update', '1', 'capturas/folha.jpg']);
console.log('capturas/folha.jpg', ts.map(t => t.toFixed(2)).join(' · '));
process.exit(0);
