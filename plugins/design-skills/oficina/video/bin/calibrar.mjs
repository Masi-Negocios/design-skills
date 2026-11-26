/* calibrar.mjs — acha o font-size que faz o texto bater a largura
   medida no vídeo de referência. Largura é linear no tamanho, então
   mede-se uma vez em 100px e faz regra de três.                     */
import { chromium } from 'playwright';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const alvos = [
  { fam: 'Poppins', peso: 700, texto: 'menos',    largura: 220, quem: 'legenda' },
  { fam: 'Anton',   peso: 400, texto: 'R$ 50,00', largura: 690, quem: 'valor' },
  { fam: 'Anton',   peso: 400, texto: '50%',      largura: 309, quem: 'destaque' },
  { fam: 'Anton',   peso: 400, texto: 'QUANTO',   largura: 800, quem: 'titulo forte' },
  { fam: 'Poppins', peso: 700, texto: 'ainda',    largura: 253, quem: 'legenda (conferência)' },
];

const b = await chromium.launch();
const page = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await page.goto(pathToFileURL(resolve('src/overlay/index.html')).href, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);

for (const a of alvos) {
  const m = await page.evaluate(({ fam, peso, texto }) => {
    const s = document.createElement('span');
    s.style.cssText = `position:absolute;left:0;top:0;white-space:pre;font-size:100px;
      line-height:1;font-family:'${fam}';font-weight:${peso};visibility:hidden;`;
    s.textContent = texto;
    document.body.appendChild(s);
    const r = s.getBoundingClientRect();
    document.body.removeChild(s);
    return { w: r.width, h: r.height };
  }, a);
  const fs = 100 * a.largura / m.w;
  console.log(`  ${a.quem.padEnd(22)} "${a.texto}" ${String(a.largura).padStart(4)}px  →  font-size ${fs.toFixed(0)}px`);
}
await b.close();
