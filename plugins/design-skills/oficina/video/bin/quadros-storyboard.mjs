// quadros-storyboard.mjs <url> <pasta> : print de cada .quadro do storyboard em tamanho real (1080×1920) + erros do console
// (11/11/2026, storyboard v2 do PROGRAMA nos EUA). Uso: node bin/quadros-storyboard.mjs http://127.0.0.1:5975/<projeto>/storyboard/ <pasta>
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
const [url, pasta] = process.argv.slice(2);
mkdirSync(pasta, { recursive: true });
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 3 });
const erros = [];
p.on('console', (m) => m.type() === 'error' && erros.push(m.text()));
p.on('pageerror', (e) => erros.push(String(e)));
p.on('requestfailed', (r) => erros.push('falhou: ' + r.url()));
await p.goto(url, { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
await p.waitForTimeout(600);
const qs = await p.$$('#cenas .quadro');
for (let i = 0; i < qs.length; i++) await qs[i].screenshot({ path: `${pasta}/q${String(i + 1).padStart(2, '0')}.png` });
console.log(qs.length, 'quadros', erros.length ? '\nERROS:\n' + erros.join('\n') : '· console limpo');
await b.close();
