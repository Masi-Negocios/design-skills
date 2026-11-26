/* ---------------------------------------------------------------
   render4.mjs — o filme inteiro sai da página (motor v4).

   uso:
     node bin/render4.mjs projetos/<p>                 filme inteiro
     node bin/render4.mjs projetos/<p> --espiar 2.5,9.8  só esses instantes
     node bin/render4.mjs projetos/<p> --de 10 --ate 16  um trecho
   --------------------------------------------------------------- */
import { chromium } from 'playwright';
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync, readdirSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const proj = resolve(process.argv[2]);
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const cfg = JSON.parse(readFileSync(join(proj, 'projeto.json'), 'utf8'));
const pal = JSON.parse(readFileSync(join(proj, 'palavras.json'), 'utf8'));
const fps = cfg.fps ?? 30;
const nQuadros = readdirSync(join(proj, 'quadros-video')).filter((f) => f.endsWith('.jpg')).length;
const cortes = existsSync(join(proj, 'cortes.json')) ? JSON.parse(readFileSync(join(proj, 'cortes.json'), 'utf8')) : null;
const dur = Math.min(cortes ? cortes.duracao : pal.duracao, nQuadros / fps);

const roteiro = {
  ...cfg, fps, duracao: dur, nQuadros, cortes,
  rosto: existsSync(join(proj, 'rosto.json')) ? JSON.parse(readFileSync(join(proj, 'rosto.json'), 'utf8')) : null,
  palavras: pal.palavras,
  quadros: pathToFileURL(join(proj, 'quadros-video')).href,
  mascaras: pathToFileURL(join(proj, 'mascaras-alfa')).href,
  fundos: pathToFileURL(join(proj, 'quadros-fundo')).href,
  quadrosPip: pathToFileURL(join(proj, 'quadros-pip')).href,
};
const pagina = pathToFileURL(resolve('src/v4/index.html')).href;
const cenas = join(proj, 'cenas.js');

const espiar = arg('--espiar');
const nFatias = Number(arg('--fatias', 8));
const browser = await chromium.launch({
  args: ['--force-color-profile=srgb', '--font-render-hinting=none', '--allow-file-access-from-files',
         '--disable-web-security'],
});

async function abrir() {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  page.on('pageerror', (e) => console.error('  [página]', e.message));
  page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) console.error('  [página]', m.text()); });
  await page.addInitScript((r) => { window.ROTEIRO = r; }, roteiro);
  await page.goto(pagina, { waitUntil: 'load' });
  await page.addScriptTag({ path: cenas });
  const info = await page.evaluate(() => window.iniciar());
  return { page, info };
}

/* eventos.json: quando a tela troca de modo e quando há texto dinâmico (legenda calada), no tempo
   cortado e no original. conferir.py e medir-som.py tiram daqui os instantes que precisam olhar. */
async function gravarEventos(page, medirTela = false) {
  const ev = await page.evaluate(() => ({
    modos: MODOS_USADOS.map((m) => ({ t: +m.t.toFixed(3), to: +Minv(m.t).toFixed(3), nome: m.nome, dur: m.dur, pip: !!m.pip })),
    textos: SILENCIO.map(([i, f]) => ({ i: +M(i).toFixed(3), f: +M(f).toFixed(3), io: +i.toFixed(3), fo: +f.toFixed(3) })),
    sons: window.SONS, duracao: window.DURACAO,
  }));
  /* na tela: cada bloco de texto da arte, de quando a quando fica visível e a caixa dele já assentado
     (parado e opaco). conferir.py tira daqui margem, área segura, tempo de leitura e texto que a fala não diz. */
  if (medirTela) ev.tela = await page.evaluate(() => {
    const opac = (e) => { let o = 1; for (let x = e; x && x !== elPalco; x = x.parentElement) {
      const cs = getComputedStyle(x); if (cs.visibility === 'hidden' || cs.display === 'none') return 0; o *= +cs.opacity; } return o; };
    const folhas = [...elFrente.querySelectorAll('*')].filter((e) => !e.closest('svg') &&
      [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()));
    const G = new Map(), ant = new Map(), rg = document.createRange();
    for (let tc = 0; tc < R.duracao; tc += 0.1) {
      pose(tc);
      for (const f of folhas) {
        const o = opac(f);
        if (o < 0.5) { ant.delete(f); continue; }
        // a caixa do TEXTO (range), não a do bloco: bloco de largura cheia mede 0–1080 e não diz nada
        rg.selectNodeContents(f);
        let r = rg.getBoundingClientRect();
        let pai = f.parentElement;
        for (let n = 0; pai && n < 3 && getComputedStyle(pai).overflow !== 'hidden'; n++) pai = pai.parentElement;
        if (pai && getComputedStyle(pai).overflow === 'hidden') {
          const q = pai.getBoundingClientRect();
          const l = Math.max(r.left, q.left), tp = Math.max(r.top, q.top), rt = Math.min(r.right, q.right), bt = Math.min(r.bottom, q.bottom);
          if (rt - l < 2 || bt - tp < 2) { ant.delete(f); continue; }
          r = { left: l, top: tp, right: rt, bottom: bt, width: rt - l };
        }
        if (r.width < 2) continue;
        const g = f.closest('.abs') || f;
        let u = G.get(g);
        if (!u) G.set(g, u = { partes: new Map(), i: tc, f: tc, l: 1e9, t: 1e9, r: -1e9, b: -1e9 });
        // o texto do bloco é a soma das folhas visíveis, com espaço (palavra em span separado colava: "SEUCOMERCIAL")
        if (!u.partes.has(f)) u.partes.set(f, [...f.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join(' ').trim());
        u.f = tc;
        const a = ant.get(f);
        if (a && o > 0.9 && Math.abs(a.left - r.left) + Math.abs(a.top - r.top) < 2) {
          u.l = Math.min(u.l, r.left); u.t = Math.min(u.t, r.top); u.r = Math.max(u.r, r.right); u.b = Math.max(u.b, r.bottom);
        }
        ant.set(f, r);
      }
    }
    // letra a letra (letrasEntram): o textContent do bloco guarda os espaços; palavra a palavra: junta as folhas
    const texto = (g, u) => { const ps = [...u.partes.values()];
      const curto = ps.reduce((a, x) => a + x.length, 0) / Math.max(1, ps.length) < 1.6;
      return (curto ? g.textContent : ps.join(' ')).replace(/\s+/g, ' ').trim().slice(0, 140); };
    return [...G.entries()].map(([g, u]) => ({ txt: texto(g, u), i: +u.i.toFixed(2), f: +(u.f + 0.1).toFixed(2), io: +Minv(u.i).toFixed(2),
      caixa: u.r > u.l ? [u.l, u.t, u.r, u.b].map(Math.round) : null }));
  });
  writeFileSync(join(proj, 'eventos.json'), JSON.stringify(ev));
  // as marcas de som também saem daqui: mexeu num som(), o --verificar já atualiza (fazer.py --som não renderiza)
  writeFileSync(join(proj, 'sons.json'), JSON.stringify(ev.sons));
}

const t0 = Date.now();
if (process.argv.includes('--verificar')) {
  const { page } = await abrir();
  await gravarEventos(page, true);
  const r = await page.evaluate(() => window.verificar());
  writeFileSync(join(proj, 'verificacao.txt'), r.join('\n') + '\n');
  console.log(r.length ? r.join('\n') : 'nada encontrado');
  await browser.close();
  process.exit(0);
}
if (espiar) {
  const dir = join(proj, 'espiadas');
  mkdirSync(dir, { recursive: true });
  const { page, info } = await abrir();
  console.log(info);
  for (const s of espiar.split(',').map(Number)) {
    await page.evaluate((t) => window.irPara(t), s);
    const f = join(dir, `t${s.toFixed(2)}.jpg`);
    await page.screenshot({ path: f, type: 'jpeg', quality: 85 });
    console.log(f);
  }
  await browser.close();
  process.exit(0);
}

const de = Math.round(Number(arg('--de', 0)) * fps);
const ate = Math.min(Math.round(Number(arg('--ate', dur)) * fps), Math.floor(dur * fps));
const saida = join(proj, 'render');
if (de === 0 && existsSync(saida)) rmSync(saida, { recursive: true });
mkdirSync(saida, { recursive: true });

const tam = Math.ceil((ate - de) / nFatias);
const fatias = [];
for (let a = de; a < ate; a += tam) fatias.push([a, Math.min(ate, a + tam)]);
let feitos = 0;
const total = ate - de;
async function fatia([a, b], k) {
  const { page, info } = await abrir();
  if (k === 0) {
    console.log(info);
    const sons = await page.evaluate(() => window.SONS);
    writeFileSync(join(proj, 'sons.json'), JSON.stringify(sons));
    await gravarEventos(page);
  }
  for (let n = a; n < b; n++) {
    await page.evaluate((t) => window.irPara(t), n / fps);
    await page.screenshot({ path: join(saida, String(n + 1).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 97 });
    if (++feitos % 150 === 0) console.log(`  ${feitos}/${total}  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
  await page.close();
}
console.log(`${total} quadros em ${fatias.length} fatias...`);
await Promise.all(fatias.map(fatia));
await browser.close();
console.log(`pronto em ${((Date.now() - t0) / 1000).toFixed(0)}s`);
