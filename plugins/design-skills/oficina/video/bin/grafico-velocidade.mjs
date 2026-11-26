// node bin/grafico-velocidade.mjs <url> (rodar na pasta do filme; BPM=95.8 T0=.03 no ambiente marcam as batidas) → mede o GRÁFICO DE VELOCIDADE do filme inteiro (px de tela por segundo, a cada 1/120 s) e acusa:
//   1. câmera parada: abaixo de 14 px/s por 0,1 s ou mais ("a câmera não para");
//   2. gesto sem gráfico: plano em que o pico não chega a 2,5× a mediana ("vai devagar");
//   3. corte descasado: a velocidade de um lado do corte é mais que 2,5× a do outro (regra: termina no pico, começa no pico);
//   4. vai e volta: um parâmetro inverte o sentido e segue devagar para trás ("faz pro lado, para e depois vem pro meio").
// A página precisa expor irPara(t), DURACAO, sonda(t) → { id, cam: {x, y, z}, obj: {nome: px} } e cortes().
// Desenha capturas/velocidade.png (escala em raiz: mostra a continuação lenta e os picos no mesmo quadro).
import { chromium } from '../node_modules/playwright/index.mjs';
import { mkdirSync, writeFileSync } from 'fs';
const URL_ = process.argv[2] || 'http://127.0.0.1:5840/?render', H = 120, LIM = 14, BPM = +(process.env.BPM || 96), T0 = +(process.env.T0 || .033);
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.on('pageerror', e => console.log('ERRO', e.message));
await p.goto(URL_); await p.waitForFunction(() => window.irPara);
const { dados, DUR, cortes } = await p.evaluate(H => { const o = []; for (let i = 0; i / H < DURACAO; i++) { const t = i / H; irPara(t); o.push([t, sonda(t)]); } return { dados: o, DUR: DURACAO, cortes: window.cortes ? cortes() : [] }; }, H);

// velocidade por amostra e por parâmetro
const vel = [], par = {};      // vel[i] = { t, id, v } ; par[nome] = [[t, id, v]]
for (let i = 1; i < dados.length; i++) {
  const [t, c] = dados[i], [, a] = dados[i - 1];
  if (!c || !a || c.id !== a.id) { vel.push({ t, id: c?.id, v: null }); continue; }
  let v = 0; const poe = (n, x) => (par[n] ??= []).push([t, c.id, x]);
  if (c.cam) { const s = Math.exp(c.cam.z), vx = (c.cam.x - a.cam.x) * s * H, vy = (c.cam.y - a.cam.y) * s * H, vz = (c.cam.z - a.cam.z) * 1100 * H; v += Math.hypot(vx, vy) + Math.abs(vz); poe('câmera x', vx); poe('câmera y', vy); poe('câmera zoom', vz); }
  if (c.obj) { let q = 0; for (const n in c.obj) { const d = (c.obj[n] - a.obj[n]) * H; q += d * d; poe(n, d); } v += Math.sqrt(q); }
  vel.push({ t, id: c.id, v });
}
const planos = [...new Set(vel.map(x => x.id).filter(Boolean))];
let ruim = 0; const f0 = n => n.toFixed(0).padStart(6);
console.log('plano    mín   mediana   pico   pico÷mediana');
for (const id of planos) {
  const v = vel.filter(x => x.id === id && x.v != null).map(x => x.v), o = v.slice().sort((x, y) => x - y), med = o[o.length >> 1], pico = o[o.length - 1];
  const fraco = pico / Math.max(1, med) < 2.5; if (fraco) ruim++;
  console.log(id.padEnd(5), f0(o[0]), f0(med), f0(pico), (pico / Math.max(1, med)).toFixed(1).padStart(8), fraco ? '  ← sem gráfico de velocidade' : '');
}
// 1. parada
const paradas = []; let ini = null;
for (const x of vel) { if (x.v != null && x.v < LIM) { ini ??= x; } else if (ini) { if (x.t - ini.t >= .1) paradas.push([ini.id, ini.t, x.t]); ini = null; } }
console.log(paradas.length ? `\nPARADA (< ${LIM} px/s por ≥ 0,1 s):\n` + paradas.map(([id, a, z]) => `  ${id} ${a.toFixed(2)}–${z.toFixed(2)} s`).join('\n') : '\nnada parado: nenhum trecho abaixo de ' + LIM + ' px/s por 0,1 s');
ruim += paradas.length;
// 3. cortes
console.log('\ncorte        sai a   entra a   leitura');
for (let i = 1; i < vel.length; i++) if (vel[i].v == null && vel[i].id && vel[i - 1].id && vel[i].id !== vel[i - 1].id) {
  const sai = Math.max(vel[i - 1].v ?? 0, vel[i - 2]?.v ?? 0), entra = Math.max(vel[i + 1]?.v ?? 0, vel[i + 2]?.v ?? 0), r = Math.max(sai, entra) / Math.max(1, Math.min(sai, entra));
  const tipo = sai > 1500 && entra > 1500 ? (r <= 2.5 ? 'pico com pico' : 'pico com pico, DESCASADO') : Math.max(sai, entra) < 500 ? 'emenda na mesma imagem (ou corte seco)' : r <= 2.5 ? 'emenda em movimento (mesma velocidade dos dois lados)' : 'DESCASADO: um lado no pico, o outro não';
  if (tipo.includes('DESCASADO')) ruim++;
  console.log(`${(vel[i - 1].id + '→' + vel[i].id).padEnd(9)} ${f0(sai)} ${f0(entra)}     ${tipo}  (${vel[i].t.toFixed(2)} s)`);
}
// 4. vai e volta
const voltas = [];
for (const [n, s] of Object.entries(par)) {
  for (let i = 1; i < s.length; i++) {
    const [t, id, v] = s[i], [, ida, va] = s[i - 1];
    if (id !== ida || Math.abs(v) < 3 || Math.sign(v) === Math.sign(va) || Math.abs(va) < 1e-9 && i > 1 && Math.sign(s[i - 2][2]) === Math.sign(v)) continue;
    let antes = 0, k = i - 1; while (k >= 0 && s[k][1] === id && t - s[k][0] < 1.2) { if (Math.sign(s[k][2]) === -Math.sign(v)) antes = Math.max(antes, Math.abs(s[k][2])); k--; }
    if (antes < 40) continue;
    let depois = 0, anda = 0, dur = 0; k = i; while (k < s.length && s[k][1] === id && Math.sign(s[k][2]) === Math.sign(v)) { if (s[k][0] - t < .35) depois = Math.max(depois, Math.abs(s[k][2])); anda += Math.abs(s[k][2]) / H; dur = s[k][0] - t; k++; }
    /* volta DEVAGAR; inverter com gesto forte é gesto novo, não defeito */ if (depois < .25 * antes && depois < 500 && dur >= .2 && anda >= 4) voltas.push(`  ${id} ${n}: ia a ${antes.toFixed(0)} px/s, em ${t.toFixed(2)} s inverte e volta devagar (${depois.toFixed(0)} px/s) por ${dur.toFixed(2)} s`);
  }
}
console.log(voltas.length ? '\nVAI E VOLTA:\n' + voltas.join('\n') : '\nnenhum vai e volta: todo movimento segue no mesmo sentido até o gesto seguinte');
ruim += voltas.length;

// desenho
const W = 2400, Hh = 560, ml = 60, mb = 46, X = t => ml + t / DUR * (W - ml - 20), VM = Math.max(...vel.map(x => x.v || 0)), Y = v => Hh - mb - Math.sqrt(v / VM) * (Hh - mb - 24);
let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${Hh}" font-family="Menlo, monospace" font-size="15"><rect width="100%" height="100%" fill="#1B1915"/>`;
for (let k = 0; T0 + k * 60 / BPM < DUR; k++) { const x = X(T0 + k * 60 / BPM); svg += `<line x1="${x}" x2="${x}" y1="24" y2="${Hh - mb}" stroke="#E9E5DC" stroke-opacity="${k % 4 ? .1 : .28}"/>` + (k % 2 ? '' : `<text x="${x}" y="${Hh - mb + 18}" fill="#E9E5DC" fill-opacity=".6" text-anchor="middle">${k}</text>`); }
for (const v of [LIM, 100, 500, 2000, 8000, 20000]) if (v <= VM) svg += `<line x1="${ml}" x2="${W - 20}" y1="${Y(v)}" y2="${Y(v)}" stroke="#E9E5DC" stroke-opacity=".12"/><text x="${ml - 8}" y="${Y(v) + 5}" fill="#E9E5DC" fill-opacity=".6" text-anchor="end">${v}</text>`;
let d = '', solto = true;
for (const x of vel) { if (x.v == null) { solto = true; continue; } d += (solto ? 'M' : 'L') + X(x.t).toFixed(1) + ' ' + Y(x.v).toFixed(1); solto = false; }
svg += `<path d="${d}" fill="none" stroke="#EB6B5A" stroke-width="2.2"/>`;
for (const [id, a] of cortes) if (a > 0 && a < DUR) svg += `<line x1="${X(a)}" x2="${X(a)}" y1="8" y2="${Hh - mb}" stroke="#F1936F" stroke-dasharray="5 5"/><text x="${X(a) + 5}" y="20" fill="#F1936F">${id.replace('c', '')}</text>`;
svg += `<text x="${ml}" y="${Hh - 8}" fill="#E9E5DC" fill-opacity=".6">batidas · velocidade em px de tela por segundo (escala em raiz) · tracejado = troca de plano</text></svg>`;
mkdirSync('capturas', { recursive: true }); writeFileSync('capturas/velocidade.svg', svg);
await p.setViewportSize({ width: W, height: Hh }); await p.setContent(`<body style="margin:0">${svg}</body>`); await p.screenshot({ path: 'capturas/velocidade.png' });
await b.close();
console.log(ruim ? `\nREPROVADO: ${ruim} apontamento(s)` : '\nAPROVADO no gráfico de velocidade');
