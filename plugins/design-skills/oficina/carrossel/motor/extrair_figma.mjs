// Extrai uma peça renderizada em camadas para montar no Figma editável (07/10/2026).
// Uso (da pasta <carrossel>/):  node motor/extrair_figma.mjs p13-claude-chatgpt
// Saída em figma-p13-p14-p7/figma/<peca>/: camadas.json (texto, faixa, caixa, svg, imagem, na ordem do DOM),
// fundo-NN.jpg (o que fica achatado: salas, formas, fio, fundo da capa) e a lista de imagens a converter.
import { chromium } from 'playwright';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const peca = process.argv[2];
const raiz = resolve('.');
const dir = `figma-p13-p14-p7/figma/${peca}`;
mkdirSync(dir, { recursive: true });
const marca = readFileSync('assets/exemplo-wordmark.svg', 'utf8');
const W = 1080, H = 1440;

const b = await chromium.launch();
const pg = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
await pg.goto(`file://${raiz}/pecas/${peca}/index.html`, { waitUntil: 'load' });
const n = await pg.evaluate(() => parseInt(getComputedStyle(document.documentElement).getPropertyValue('--n')));
await pg.setViewportSize({ width: n * W, height: H });
await pg.evaluate(async (marca) => {
  document.querySelectorAll('.marca').forEach((el) => { el.innerHTML = marca; });
  await document.fonts.ready;
  await Promise.all([...document.fonts].map((f) => f.load().catch(() => {})));
  for (const el of document.querySelectorAll('[data-cabe]')) {
    const max = +el.dataset.cabe;
    let fs = parseFloat(getComputedStyle(el).fontSize);
    while (el.scrollWidth > max && fs > 20) { fs -= 1; el.style.fontSize = fs + 'px'; }
  }
  const imgs = [...document.images];
  await Promise.all(imgs.map((i) => (i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; }))));
}, marca);

const dados = await pg.evaluate(() => {
  const W = 1080;
  const num = (v) => parseFloat(v) || 0;
  const cor = (c) => {
    const m = c && c.match(/rgba?\(([^)]+)\)/); if (!m) return null;
    const p = m[1].split(',').map((s) => parseFloat(s));
    return { r: p[0] / 255, g: p[1] / 255, b: p[2] / 255, a: p.length > 3 ? p[3] : 1 };
  };
  const hex = (c) => '#' + [c.r, c.g, c.b].map((v) => Math.round(v * 255).toString(16).padStart(2, '0')).join('');
  const sombras = (bs) => {
    if (!bs || bs === 'none') return [];
    const partes = []; let d = 0, cur = '';
    for (const ch of bs) { if (ch === '(') d++; if (ch === ')') d--; if (ch === ',' && d === 0) { partes.push(cur); cur = ''; } else cur += ch; }
    partes.push(cur);
    return partes.filter((p) => !p.includes('inset')).map((p) => {
      const ns = p.replace(/rgba?\([^)]+\)/, '').trim().split(/\s+/).map(num);
      return { c: cor(p), x: ns[0], y: ns[1], blur: ns[2], spread: ns[3] || 0 };
    });
  };
  const dropShadow = (f) => {
    const m = f && f.match(/drop-shadow\((rgba?\([^)]+\))\s+([-\d.]+)px\s+([-\d.]+)px\s+([-\d.]+)px\)/);
    return m ? [{ c: cor(m[1]), x: +m[2], y: +m[3], blur: +m[4], spread: 0 }] : [];
  };
  const fonte = (cs) => {
    const fam = cs.fontFamily.split(',')[0].replace(/"/g, '').trim();
    const w = +cs.fontWeight, it = cs.fontStyle === 'italic';
    if (fam === 'Anton') return { family: 'Anton', style: 'Regular' };
    if (fam === 'Menlo') return { family: 'JetBrains Mono', style: w >= 700 ? 'Bold' : 'Regular' };
    const nome = { 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold', 800: 'ExtraBold', 900: 'Black' }[w] || 'Medium';
    return { family: 'Montserrat', style: it ? (nome === 'Regular' ? 'Italic' : nome + ' Italic') : nome };
  };
  const tinta = (cs) => {
    const c = cor(cs.color);
    if ((!c || c.a === 0) && (cs.webkitBackgroundClip || '').includes('text')) return cor(cs.backgroundColor);
    return c;
  };
  const caixa = (el) => {
    const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
    return { x: r.left, y: r.top, w: r.width, h: r.height,
      pad: [num(cs.paddingTop), num(cs.paddingRight), num(cs.paddingBottom), num(cs.paddingLeft)] };
  };
  const inline = (el) => getComputedStyle(el).display === 'inline';
  const ctx = document.createElement('canvas').getContext('2d');

  const out = [];
  // ---- texto: junta os trechos (em, b, i, span) num texto só, com estilo por trecho
  const texto = (el, nome) => {
    const cs = getComputedStyle(el);
    const pre = cs.whiteSpace.startsWith('pre');
    const chars = [];
    const andar = (no) => {
      for (const ch of no.childNodes) {
        if (ch.nodeType === 3) {
          let t = ch.textContent; if (!pre) t = t.replace(/\s+/g, ' ');
          const s = getComputedStyle(ch.parentElement);
          const est = { f: fonte(s), c: tinta(s), fs: num(s.fontSize), ls: s.letterSpacing === 'normal' ? 0 : num(s.letterSpacing),
            up: s.textTransform === 'uppercase', sw: num(s.webkitTextStrokeWidth) };
          for (const c of t) chars.push([c, est]);
        } else if (ch.nodeType === 1) {
          if (ch.tagName === 'BR') chars.push(['\n', null]);
          else if (ch.tagName.toLowerCase() === 'svg') continue;
          else if (!inline(ch)) emitir(ch);
          else andar(ch);
        }
      }
    };
    andar(el);
    // limpa espaço na ponta de cada linha
    const limpo = [];
    for (let i = 0; i < chars.length; i++) {
      const [c] = chars[i];
      if (c === ' ' && !pre) {
        const ant = limpo.length ? limpo[limpo.length - 1][0] : '\n';
        const prox = i + 1 < chars.length ? chars[i + 1][0] : '\n';
        if (ant === '\n' || ant === ' ' || prox === '\n') continue;
      }
      limpo.push(chars[i]);
    }
    while (limpo.length && limpo[limpo.length - 1][0] === ' ') limpo.pop();
    if (!limpo.length) return null;
    let base = limpo.find((c) => c[1])[1];
    const runs = [];
    for (const [c, e] of limpo) {
      const est = e || base; base = est;
      const ult = runs[runs.length - 1];
      if (ult && ult.e === est) ult.t += c; else runs.push({ t: c, e: est });
    }
    const k = caixa(el);
    const lh = cs.lineHeight === 'normal' ? 0 : num(cs.lineHeight);
    const linhas = limpo.filter((c) => c[0] === '\n').length + 1;
    const conteudo = { x: k.x + k.pad[3], y: k.y + k.pad[0], w: k.w - k.pad[1] - k.pad[3], h: k.h - k.pad[0] - k.pad[2] };
    const quebra = !(cs.whiteSpace === 'nowrap') && lh > 0 && conteudo.h > linhas * lh * 1.25;
    // sem quebra automática: a posição em x vem dos próprios glifos (o bloco pode ter ícone antes do texto)
    if (!quebra) {
      const rg = document.createRange(); let l = Infinity, rr = -Infinity;
      const nos = []; const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const doTexto = (no) => { for (let e = no.parentElement; e && e !== el; e = e.parentElement) if (!inline(e)) return false; return true; };
      while (tw.nextNode()) if (tw.currentNode.textContent.trim() && !tw.currentNode.parentElement.closest('svg') && doTexto(tw.currentNode)) nos.push(tw.currentNode);
      for (const no of nos) { rg.selectNodeContents(no); for (const q of rg.getClientRects()) { l = Math.min(l, q.left); rr = Math.max(rr, q.right); } }
      if (isFinite(l)) { conteudo.x = l; conteudo.w = rr - l; }
    }
    const al = cs.textAlign === 'right' || cs.textAlign === 'end' ? 'RIGHT' : cs.textAlign === 'center' ? 'CENTER' : 'LEFT';
    return { t: 'texto', nome: nome || el.textContent.trim().replace(/\s+/g, ' ').slice(0, 48), ...conteudo, lh, al, quebra,
      runs: runs.map((r) => ({ t: r.t, f: r.e.f, c: r.e.c, fs: r.e.fs, ls: r.e.ls, up: r.e.up, sw: r.e.sw })) };
  };

  const svgDe = (el, cs) => {
    const c = el.cloneNode(true);
    // rosca: círculo com tracejado vira arco de verdade (o Figma importa tracejado como traço pontilhado)
    for (const ci of c.querySelectorAll('circle[stroke-dasharray]')) {
      const r = +ci.getAttribute('r'), cx = +ci.getAttribute('cx'), cy = +ci.getAttribute('cy');
      const len = parseFloat(ci.getAttribute('stroke-dasharray'));
      const a = len / r, x2 = cx + r * Math.sin(a), y2 = cy - r * Math.cos(a);
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p.setAttribute('d', `M${cx} ${cy - r} A${r} ${r} 0 ${a > Math.PI ? 1 : 0} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`);
      for (const at of ['fill', 'stroke', 'stroke-width']) p.setAttribute(at, ci.getAttribute(at));
      ci.replaceWith(p);
    }
    const r = el.getBoundingClientRect();
    c.setAttribute('width', r.width); c.setAttribute('height', r.height);
    let s = new XMLSerializer().serializeToString(c);
    s = s.replace(/currentColor/g, hex(cor(cs.color)));
    // rgba() em atributo: o importador do Figma prefere cor + opacidade separadas
    s = s.replace(/(fill|stroke)="rgba\(([^)]+)\)"/g, (m, at, v) => {
      const p = v.split(',').map((x) => parseFloat(x));
      const h = '#' + p.slice(0, 3).map((x) => Math.round(x).toString(16).padStart(2, '0')).join('');
      return `${at}="${h}" ${at}-opacity="${p[3]}"`;
    });
    return { t: 'svg', nome: el.closest('.el')?.className.replace(/\bel\b/, '').trim() || 'svg', x: r.left, y: r.top, w: r.width, h: r.height, svg: s };
  };

  const imagem = (el, nome, sombra) => {
    const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
    return { t: 'img', nome, src: el.getAttribute('src'), x: r.left, y: r.top, w: r.width, h: r.height,
      flip: cs.transform.startsWith('matrix(-1'), sombra: sombra || dropShadow(cs.filter) };
  };

  const faixa = (el) => {
    const cs = getComputedStyle(el), k = caixa(el);
    const tx = texto(el);
    const seta = el.querySelector('svg');
    ctx.font = `${cs.fontSize} ${cs.fontFamily}`;
    return { t: 'faixa', nome: 'faixa · ' + el.textContent.trim().slice(0, 30), x: k.x, y: k.y, w: k.w, h: k.h, pad: k.pad,
      fundo: cor(cs.backgroundColor), sombra: sombras(cs.boxShadow), gap: num(cs.columnGap) || 0, espaco: ctx.measureText(' ').width,
      z: +cs.zIndex || 0, texto: tx, seta: seta ? svgDe(seta, cs) : null };
  };

  const emitir = (el) => {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return;
    const tag = el.tagName.toLowerCase();
    if (el.classList.contains('faixa')) { out.push(faixa(el)); return; }
    if (el.classList.contains('print')) {
      const m = cs.transform.match(/matrix\(([^)]+)\)/);
      const [a, b2] = m ? m[1].split(',').map(num) : [1, 0];
      const r = el.getBoundingClientRect(), img = el.querySelector('img');
      out.push({ t: 'print', nome: 'print · ' + img.getAttribute('src').split('/').pop(), cx: r.left + r.width / 2, cy: r.top + r.height / 2,
        w: el.offsetWidth, h: el.offsetHeight, rot: -Math.atan2(b2, a) * 180 / Math.PI, pad: num(cs.paddingLeft),
        fundo: cor(cs.backgroundColor), sombra: sombras(cs.boxShadow), src: img.getAttribute('src'), iw: img.offsetWidth, ih: img.offsetHeight });
      return;
    }
    if (el.classList.contains('marca')) { const s = el.querySelector('svg'); if (s) { const v = svgDe(s, cs); v.nome = 'logo exemplo'; out.push(v); } return; }
    if (tag === 'svg') { out.push(svgDe(el, cs)); return; }
    if (tag === 'img') { out.push(imagem(el, 'imagem')); return; }
    const bg = cor(cs.backgroundColor);
    if ((bg && bg.a > 0) || (cs.boxShadow && cs.boxShadow !== 'none')) {
      const k = caixa(el);
      let raio = cs.borderTopLeftRadius.endsWith('%') ? Math.min(k.w, k.h) * num(cs.borderTopLeftRadius) / 100 : num(cs.borderTopLeftRadius);
      if (!(bg && bg.a > 0) || !(cs.webkitBackgroundClip || '').includes('text'))
        out.push({ t: 'caixa', nome: (el.className || tag).toString().replace(/\bel\b/, '').trim() || tag, x: k.x, y: k.y, w: k.w, h: k.h,
          fundo: bg && bg.a > 0 ? bg : null, raio, sombra: sombras(cs.boxShadow) });
    }
    const filhosInline = [...el.children].every(inline);
    const temTexto = [...el.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim());
    if (temTexto || (filhosInline && el.textContent.trim() && el.children.length)) { const t = texto(el); if (t) out.push(t); return; }
    for (const ch of el.children) emitir(ch);
  };

  const escondidos = [];
  for (const el of document.body.children) {
    const cl = el.classList, tag = el.tagName.toLowerCase();
    if (tag === 'script' || cl.contains('sala') || cl.contains('nicho') || cl.contains('fio') || cl.contains('capa-fundo2')
        || cl.contains('capa-lente') || cl.contains('grao-geral')) continue;
    if (cl.contains('coluna-sombra')) { escondidos.push(el); continue; }   // vira a sombra da própria coluna no Figma
    escondidos.push(el);
    if (el.querySelector && el.querySelector(':scope > .capa-rosto')) {
      out.push({ t: 'capa', rostos: [...el.querySelectorAll('.capa-rosto')].map((i, k) => imagem(i, 'rosto ' + (k + 1))) });
      continue;
    }
    if (cl.contains('capa-tex')) { out.push({ t: 'capa-tex' }); continue; }
    if (cl.contains('estatua')) { out.push(imagem(el, 'estátua · ' + el.getAttribute('src').split('/').pop().replace('.webp', ''))); continue; }
    if (cl.contains('coluna')) {
      out.push(imagem(el, 'coluna jônica', [{ c: { r: 0, g: 0, b: 0, a: 0.34 }, x: 40, y: 8, blur: 36, spread: 0, mult: true }]));
      continue;
    }
    if (cl.contains('faixa')) { out.push(faixa(el)); continue; }
    emitir(el);
  }
  // a capa empilha as faixas ao contrário do DOM (a de cima fica por cima)
  const fx = out.filter((l) => l.t === 'faixa' && l.z > 0);
  if (fx.length) {
    const i0 = out.indexOf(fx[0]);
    out.splice(i0, fx.length, ...fx.slice().sort((a, b) => a.z - b.z));
  }
  escondidos.forEach((el) => { el.dataset.figma = '1'; });
  return out;
});

// fundo achatado: esconde tudo que virou camada e fotografa página por página
await pg.evaluate(() => {
  document.querySelectorAll('[data-figma="1"]').forEach((el) => { el.style.visibility = 'hidden'; });
  document.querySelectorAll('.grao-geral').forEach((el) => { el.style.display = 'none'; });
});
for (let i = 0; i < n; i++) {
  await pg.screenshot({ path: `${dir}/fundo-${String(i + 1).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 92,
    clip: { x: i * W, y: 0, width: W, height: H } });
}
writeFileSync(`${dir}/camadas.json`, JSON.stringify({ peca, n, camadas: dados }, null, 1));
const tipos = {};
for (const l of dados) tipos[l.t] = (tipos[l.t] || 0) + 1;
console.log(peca, n, 'páginas', tipos);
await b.close();
