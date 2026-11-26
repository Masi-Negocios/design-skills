// camera.js — o motor de câmera do filme em página (extraído do manifesto aprovado: "a animação tá perfeita").
//
// Um filme é uma lista de PLANOS. Cada plano é um "mundo" 2D (<div class="cena"><div class="mundo">…) com a sua câmera,
// e a câmera tem GRÁFICO DE VELOCIDADE:
//  · gesto (.vai) = curva do After com influência forte (sai 50%, chega 90%): pico cedo, EM CIMA da batida, cauda longa;
//  · entre dois gestos sobra uma continuação lenta no MESMO sentido (uns 30 px/s): a câmera nunca para nem volta;
//  · corte entre planos: quem sai acelera e corta NO PICO (.sai); quem entra nasce no pico e freia (.entra), no mesmo
//    sentido e com a mesma velocidade. Conta para casar: n × deslocamento ÷ duração igual dos dois lados
//    (px de tela; zoom em log × 1100).
// A linha do tempo é escrita em BATIDAS da trilha: B(k). Regras completas: REGRAS-MOTION.md.
import gsap from 'gsap';

export const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
// curva do After entre duas chaves paradas: influência de saída o e de chegada i (0 a 1) = cubic-bezier(o, 0, 1 - i, 1).
// .pico = fração do tempo em que a velocidade é máxima; .razao = pico ÷ velocidade média.
export function G(o, i) {
  const x1 = o, x2 = 1 - i, N = 400, tab = new Float64Array(N + 1);
  const X = u => 3 * (1 - u) * (1 - u) * u * x1 + 3 * (1 - u) * u * u * x2 + u * u * u, Y = u => 3 * (1 - u) * u * u + u * u * u;
  for (let n = 0; n <= N; n++) { let a = 0, b = 1; for (let k = 0; k < 40; k++) { const m = (a + b) / 2; X(m) < n / N ? a = m : b = m; } tab[n] = Y((a + b) / 2); }
  tab[0] = 0; tab[N] = 1;
  const f = p => { const x = lim(p) * N, n = Math.min(N - 1, Math.floor(x)); return tab[n] + (tab[n + 1] - tab[n]) * (x - n); };
  let vm = 0; f.pico = 0; for (let n = 0; n < N; n++) if (tab[n + 1] - tab[n] > vm) { vm = tab[n + 1] - tab[n]; f.pico = (n + .5) / N; }
  f.razao = vm * N; return f;
}
export const SOCO = G(.5, .9);                               // o gesto padrão: dispara cedo (pico em 32%), 3,7× a média, cauda longa
export const sai = n => u => u ** n;                         // termina no pico (o corte vem em cima)
export const entra = n => u => 1 - (1 - u) ** n;             // começa no pico e freia
// cruzeiro: velocidade que sobe em a, segue constante e desce em b (a continuação entre dois gestos)
export function cruz(a, b) {
  const S = x => x * x * x - x * x * x * x / 2, A = 1 - (a + b) / 2;
  return u => { u = lim(u); return (u < a ? a * S(u / a) : u <= 1 - b ? a / 2 + (u - a) : a / 2 + (1 - a - b) + b * ((u - 1 + b) / b - S((u - 1 + b) / b))) / A; };
}
const SEG = 30;                                       // velocidade da continuação entre gestos, em px de tela por segundo

// dur em segundos; bpm e fase MEDIDOS no áudio (reta pelos ataques do bumbo), nunca o BPM anunciado
export function filme({ dur, bpm = 120, fase = 0, fps = 30, w = 1920, h = 1080 }) {
  const PASSO = 60 / bpm;
  const B = k => fase + k * PASSO;                       // instante da batida k
  const T = gsap.timeline({ paused: true });            // tudo o que não é câmera (texto, objeto) entra aqui, em tempo de B(k)
  // troca de plano sempre ENTRE dois quadros: o obturador do render nunca mistura os dois lados do corte
  const corte = t => (Math.round(t * fps) - .5) / fps, K = k => corte(B(k));
  const cenas = [];
  // plano: id do elemento .cena, início e fim (use K(k) nos cortes). lento = empurrão de escala do plano inteiro (0 = nenhum)
  function cena(id, ini, fim, lento = 0) {
    const el = document.querySelector(id), c = { el, ini, fim, lento, mundo: el.querySelector(':scope > .mundo'), cam: { x: w / 2, y: h / 2, z: 0 }, ganchos: [] };
    cenas.push(c); return c;
  }
  // Câmera do plano. A pose é {x, y, s}; por dentro o zoom anda em log. Tudo é soma de componentes, cada um com a sua
  // janela e a sua curva: é assim que um gesto ainda está assentando quando o seguinte já começou.
  function camera(c, p0) {
    const k = { b: { x: p0.x, y: p0.y, z: Math.log(p0.s) }, m: [], ex: [], pend: null, g: [] };
    k.alvo = { ...k.b };
    const poe = (dx, dy, dz, t0, t1, e) => k.m.push({ dx, dy, dz, t0, t1, e });
    // fecha o gesto pendente: quase tudo vai no gesto; um resto, na mesma direção, vira a continuação até o próximo pico
    const fecha = tProx => {
      const g = k.pend; if (!g) return; k.pend = null;
      const tam = Math.hypot(g.dx, g.dy) * Math.exp(g.zm) + Math.abs(g.dz) * 1100, dt = tProx - g.tc;
      const f = tam > 0 && dt > .12 ? Math.min(.25, g.seg * dt / tam) : 0;
      poe(g.dx * (1 - f), g.dy * (1 - f), g.dz * (1 - f), g.t0, g.t1, g.e);
      if (f) poe(g.dx * f, g.dy * f, g.dz * f, g.tc, tProx, cruz(Math.min(.45, .3 / dt), Math.min(.45, .2 / dt)));
    };
    const gesto = (d, t0, t1, tc, e, seg) => { k.pend = { ...d, zm: k.alvo.z + d.dz / 2, t0, t1, tc, e, seg }; k.alvo = { x: k.alvo.x + d.dx, y: k.alvo.y + d.dy, z: k.alvo.z + d.dz }; };
    // vai até a pose com o pico de velocidade em tp (a pose só fica exata no pico do gesto seguinte)
    k.vai = (pose, tp, d = .8, e = SOCO, seg = SEG) => {
      fecha(tp);
      gesto({ dx: (pose.x ?? k.alvo.x) - k.alvo.x, dy: (pose.y ?? k.alvo.y) - k.alvo.y, dz: pose.s ? Math.log(pose.s) - k.alvo.z : 0 }, tp - e.pico * d, tp + (1 - e.pico) * d, tp, e, seg);
      k.g.push({ tipo: 'vai', ...k.alvo, tp, t0: tp - e.pico * d, t1: tp + (1 - e.pico) * d }); return k;
    };
    // o plano começa no pico: nasce deslocado de {x, y, s (fator)} e chega à pose inicial freando
    k.entra = (de, t0, d = .42, n = 4, seg = SEG) => {
      const dd = { dx: de.x || 0, dy: de.y || 0, dz: de.s ? Math.log(de.s) : 0 };
      k.b.x -= dd.dx; k.b.y -= dd.dy; k.b.z -= dd.dz; k.alvo = { ...k.b };
      k.g.push({ tipo: 'entra', de: { ...k.b }, x: k.b.x + dd.dx, y: k.b.y + dd.dy, z: k.b.z + dd.dz, tp: t0, t0, t1: t0 + d, n });
      gesto(dd, t0, t0 + d, t0 + d * .3, entra(n), seg); return k;
    };
    // o plano termina no pico: acelera de t0 até o corte em t1
    k.sai = (de, t0, t1, n = 3) => { fecha(t1); poe(de.x || 0, de.y || 0, de.s ? Math.log(de.s) : 0, t0, t1, sai(n));
      k.g.push({ tipo: 'sai', x: k.alvo.x + (de.x || 0), y: k.alvo.y + (de.y || 0), z: k.alvo.z + (de.s ? Math.log(de.s) : 0), tp: t1, t0, t1, n }); return k; };
    k.fim = t => { fecha(t); return k; };
    k.em = t => {
      let x = k.b.x, y = k.b.y, z = k.b.z;
      for (const g of k.m) { const e = g.e(lim((t - g.t0) / (g.t1 - g.t0))); x += g.dx * e; y += g.dy * e; z += g.dz * e; }
      for (const f of k.ex) { const d = f(t); x += d.x; y += d.y; z += d.z; }
      return { x, y, z };
    };
    c.rota = t => Object.assign(c.cam, k.em(t)); c.k = k;
    return k;
  }
  // desenha o instante t: mostra o plano da vez e aplica a câmera dele no .mundo
  function quadro(t) {
    for (const c of cenas) {
      const v = t >= c.ini && t < c.fim;
      c.el.style.display = v ? 'block' : 'none';
      if (!v) continue;
      if (c.rota) c.rota(t);
      if (c.mundo) { const s = Math.exp(c.cam.z); c.mundo.style.transform = `translate(${w / 2 - c.cam.x * s}px,${h / 2 - c.cam.y * s}px) scale(${s})`; }
      if (c.lento) c.el.style.transform = `scale(${1 + c.lento * (t - c.ini) / (c.fim - c.ini)})`;
      for (const g of c.ganchos) g(t);                   // c.ganchos.push(t => …): o que depende só de t (contador, onda)
    }
  }
  // conferência: câmera e tudo o que se move no plano que está na tela, em px. O que anda por tween ou clip-path entra em
  // c.obj = t => ({ nome: px }), senão o gráfico de velocidade não vê.
  const sonda = t => {
    const c = cenas.find(c => t >= c.ini && t < c.fim); if (!c) return null;
    if (c.rota) c.rota(t);
    return { id: c.el.id, cam: c.rota ? { x: c.cam.x, y: c.cam.y, z: c.cam.z } : null, obj: c.obj ? c.obj(t) : null };
  };
  const cortes = () => cenas.map(c => [c.el.id, c.ini, c.fim]);
  return { DUR: dur, PASSO, T, B, K, corte, cena, camera, quadro, sonda, cortes, cenas };
}
