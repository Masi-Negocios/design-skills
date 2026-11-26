// Fotografa e mede as rotas de uma plataforma rodando local, em celular (390x844) e notebook (1366x768).
//
// Uso:
//   PW=<pasta node_modules/playwright do projeto> node medir.cjs --base http://localhost:5173 --out <pasta> \
//     --rotas "/,/vagas,/login" [--preparo "/aluno?sso_token=mock-op50k"] [--tag aluno]
//
// --preparo: URL aberta uma vez antes das rotas, no mesmo contexto (login por SSO, cookie, etc.).
// Saída: <out>/<tag>__<rota>__<largura>__NN.png (uma por tela, rolando como a pessoa rola),
//        <out>/medidas-<tag>.json e <out>/RESUMO-<tag>.md.
// Print por tela (e não fullPage) porque revelação por rolagem deixa a captura de página inteira em branco.
const { chromium } = require(process.env.PW || 'playwright');
const fs = require('fs'), path = require('path');

const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > -1 ? process.argv[i + 1] : d; };
const BASE = arg('base', 'http://localhost:5173');
const OUT = arg('out', 'medicao');
const TAG = arg('tag', 'v');
const ROTAS = arg('rotas', '/').split(',').map(s => s.trim()).filter(Boolean);
const PREPARO = arg('preparo');
const VIEWS = [
  { w: 390, h: 844, mobile: true },
  { w: 1366, h: 768, mobile: false },
];
fs.mkdirSync(OUT, { recursive: true });

function medir() {
  const vw = innerWidth, vh = innerHeight;
  const vis = el => { const r = el.getBoundingClientRect(), s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > 0.05; };
  const label = el => (el.innerText || el.value || el.getAttribute('aria-label') || el.getAttribute('placeholder') || el.tagName).trim().replace(/\s+/g, ' ').slice(0, 40);
  const inter = [...document.querySelectorAll('a[href], button, input:not([type=hidden]), select, textarea, [role=button], [role=tab], summary')].filter(vis);
  const pequenos = inter.filter(el => { const r = el.getBoundingClientRect(); return (r.height < 44 || r.width < 44) && !(el.tagName === 'A' && getComputedStyle(el).display === 'inline'); });
  const dobra = inter.filter(el => { const r = el.getBoundingClientRect(); return r.top < vh && r.bottom > 0; });
  const campos = [...document.querySelectorAll('input:not([type=hidden]):not([type=checkbox]):not([type=radio]), select, textarea')].filter(vis);
  const camposPequenos = campos.filter(el => parseFloat(getComputedStyle(el).fontSize) < 16);
  let total = 0, miudo = 0, ilegivel = 0;
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) { const t = w.currentNode, n = t.textContent.trim().length, el = t.parentElement; if (!n || !el || !vis(el)) continue; total += n; const fs = parseFloat(getComputedStyle(el).fontSize); if (fs < 14) miudo += n; if (fs < 12) ilegivel += n; }
  const loops = document.getAnimations ? document.getAnimations().filter(a => a.effect && a.effect.getComputedTiming().iterations === Infinity).length : 0;
  const primeiroConteudo = (() => { const c = document.querySelector('main article, main [class*=card], main li'); return c ? Math.round(c.getBoundingClientRect().top + scrollY) : null; })();
  return {
    url: location.pathname + location.search,
    h1: [...document.querySelectorAll('h1')].filter(vis).map(h => h.innerText.trim().replace(/\s+/g, ' ')),
    telas: +(document.documentElement.scrollHeight / vh).toFixed(1),
    rolagemHorizontal: document.documentElement.scrollWidth > vw + 1,
    clicaveis: inter.length,
    alvosPequenos: pequenos.length,
    exemplosAlvosPequenos: pequenos.slice(0, 5).map(e => label(e) + ' ' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height)),
    escolhasNaDobra: dobra.length,
    campos: campos.length,
    camposAbaixoDe16px: camposPequenos.length,
    textoAbaixoDe14pxPct: total ? Math.round(100 * miudo / total) : 0,
    textoAbaixoDe12pxPct: total ? Math.round(100 * ilegivel / total) : 0,
    animacoesInfinitas: loops,
    topoDoPrimeiroCard: primeiroConteudo,
  };
}

(async () => {
  const b = await chromium.launch();
  const linhas = [];
  for (const v of VIEWS) {
    const ctx = await b.newContext({ viewport: { width: v.w, height: v.h }, deviceScaleFactor: v.mobile ? 2 : 1, isMobile: v.mobile, hasTouch: v.mobile, locale: 'pt-BR' });
    if (PREPARO) { const p = await ctx.newPage(); await p.goto(BASE + PREPARO, { waitUntil: 'networkidle' }); await p.waitForTimeout(1500); await p.close(); }
    for (const rota of ROTAS) {
      const p = await ctx.newPage(); const erros = [];
      p.on('console', m => { if (m.type() === 'error') erros.push(m.text().slice(0, 160)); });
      p.on('pageerror', e => erros.push('pageerror: ' + e.message.slice(0, 160)));
      await p.goto(BASE + rota, { waitUntil: 'networkidle', timeout: 30000 }).catch(e => erros.push('goto ' + e.message.slice(0, 80)));
      await p.waitForTimeout(1000);
      const m = await p.evaluate(medir);
      const nome = `${TAG}__${rota.replace(/[^a-z0-9]+/gi, '_').replace(/^_|_$/g, '') || 'home'}__${v.w}`;
      const altura = await p.evaluate(() => document.documentElement.scrollHeight);
      let i = 0;
      for (let y = 0; y < altura && i < 8; y += Math.round(v.h * 0.92), i++) {
        await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(700);
        await p.screenshot({ path: path.join(OUT, `${nome}__${String(i).padStart(2, '0')}.png`) });
      }
      linhas.push({ rota, largura: v.w, erros: [...new Set(erros)].slice(0, 5), ...m });
      console.log(v.w, rota, '->', m.url, 'telas', m.telas);
      await p.close();
    }
    await ctx.close();
  }
  await b.close();
  fs.writeFileSync(path.join(OUT, `medidas-${TAG}.json`), JSON.stringify(linhas, null, 1));
  const md = ['| largura | rota | telas | escolhas na dobra | alvos < 44 px | campos < 16 px | texto < 14 px | texto < 12 px | loops | erros de console |', '|---|---|---|---|---|---|---|---|---|---|',
    ...linhas.map(l => `| ${l.largura} | ${l.rota} | ${l.telas} | ${l.escolhasNaDobra} | ${l.alvosPequenos}/${l.clicaveis} | ${l.camposAbaixoDe16px}/${l.campos} | ${l.textoAbaixoDe14pxPct}% | ${l.textoAbaixoDe12pxPct}% | ${l.animacoesInfinitas} | ${l.erros.length} |`)];
  fs.writeFileSync(path.join(OUT, `RESUMO-${TAG}.md`), md.join('\n') + '\n');
  console.log('ok', linhas.length, 'medições em', OUT);
})();
