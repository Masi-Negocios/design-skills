/* ---------------------------------------------------------------
   motor v4 — o vídeo inteiro vira uma página.

   Na v3 a arte era uma camada com alfa por cima do vídeo, e o vídeo
   ficava parado embaixo. Aqui a filmagem entra DENTRO da página,
   quadro a quadro, com a máscara da pessoa ao lado. Isso libera o
   que o overlay não fazia:

     - split: a pessoa desce e a inserção ocupa o alto do quadro
     - texto atrás de quem fala (a pessoa recortada vai por cima)
     - cor por cena (dessatura na dor, volta na solução)

   As duas leis da v3 continuam:
     1. tempo é seek (timeline pausada + irPara(t))
     2. motion blur é medido: posição/tamanho de cada peça no quadro
        anterior e no atual; o rastro sai da diferença.
   --------------------------------------------------------------- */

gsap.registerPlugin(CustomEase, MorphSVGPlugin, DrawSVGPlugin);

/* curvas do graph editor do After. 'ae' = ease in/out com influência
   alta (arranca devagar, voa no meio, assenta longo); 'chega' = a
   curva de texto de motion (rápida no início, desacelera muito). */
CustomEase.create('ae', '0.72,0,0.12,1');
CustomEase.create('chega', '0.1,0.9,0.16,1');
CustomEase.create('sai', '0.75,0,0.95,0.5');
CustomEase.create('mola', 'M0,0 C0.12,0.6 0.2,1.12 0.42,1.08 0.6,1.04 0.7,0.99 1,1');

const R = window.ROTEIRO;
const FPS = R.fps || 30;
const DT = 1 / FPS;
const tl = gsap.timeline({ paused: true });

/* ---------------- corte de respiros ----------------
   O roteiro é escrito no tempo ORIGINAL da fala; o filme sai no tempo
   cortado. Toda posição numérica que entra na timeline passa por M().
   Uma cena marcada dentro de um respiro gruda no trecho seguinte.   */
const SEG = (R.cortes && R.cortes.segmentos) || [[0, 1e6]];
const ACUM = [];
{ let a = 0; for (const [s0, e0] of SEG) { ACUM.push(a); a += e0 - s0; } }
function M(t) {
  for (let k = 0; k < SEG.length; k++) {
    const [s0, e0] = SEG[k];
    if (t < s0) return ACUM[k];
    if (t <= e0) return ACUM[k] + t - s0;
  }
  const k = SEG.length - 1;
  return ACUM[k] + SEG[k][1] - SEG[k][0];
}
function Minv(tc) {
  for (let k = SEG.length - 1; k >= 0; k--) if (tc >= ACUM[k]) return SEG[k][0] + tc - ACUM[k];
  return tc;
}
{
  const POS = { to: 2, from: 2, fromTo: 3, set: 2, call: 2, add: 1 };
  for (const m in POS) {
    const orig = tl[m].bind(tl);
    tl[m] = (...a) => { if (typeof a[POS[m]] === 'number') a[POS[m]] = M(a[POS[m]]); return orig(...a); };
  }
}
/* d segundos ANTES de t, contados no filme já cortado (o respiro que
   sai entre dois eventos encurta o intervalo real entre eles) */
function antes(t, d) { return Minv(Math.max(0, M(t) - d)); }
/* punch-in de 6% no rosto a cada corte de respiro que valeu (>0,2 s):
   é o que esconde o pulo do jump cut. Alterna: entra, sai, entra...  */
const PUNCH = [];
{ let par = 0;
  for (let k = 0; k < SEG.length; k++) {
    if (k > 0 && SEG[k][0] - SEG[k - 1][1] > 0.2) par ^= 1;
    PUNCH.push(par);
  } }
const SEM_PUNCH = [];
function semPunch(i, f) { SEM_PUNCH.push([i, f]); }
function punchEm(tc) {
  const to = Minv(tc);
  if (SEM_PUNCH.some(([a, b]) => to >= a && to <= b)) return 0;
  for (let k = SEG.length - 1; k >= 0; k--) if (tc >= ACUM[k]) return PUNCH[k];
  return 0;
}
window.SONS = [];
window.AJUSTES = [];

const $ = (s) => document.querySelector(s);
const elPalco = $('#palco'), elPlaca = $('#placa'), elPessoa = $('#pessoa');
const elVideo = $('#video'), elVideo2 = $('#video2');
const elAtras = $('#atras'), elFrente = $('#frente'), elLeg = $('#legenda');
const elDesfoque = $('#desfoque');
const elPip = $('#pip'), elPipImg = $('#pipimg');
if (R.tema) document.body.classList.add(R.tema);
if (R.claro) document.body.classList.add('claro');
const elMoldura = $('#moldura');
const elFundo = $('#fundo'), elLuz = $('#luz'), elGrao = $('#grao');
const defs = $('#filtros defs');
const SVGNS = 'http://www.w3.org/2000/svg';

/* ---------------- utilidades de montagem ---------------- */
function el(tag, cls, pai, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  if (pai) pai.appendChild(e);
  return e;
}
function svg(pai, vb, w, h, cls = '') {
  const s = document.createElementNS(SVGNS, 'svg');
  s.setAttribute('viewBox', vb);
  s.setAttribute('width', w); s.setAttribute('height', h);
  s.setAttribute('class', 'icone ' + cls);
  s.style.overflow = 'visible';
  if (pai) pai.appendChild(s);
  return s;
}
function no(tag, pai, attrs = {}) {
  const e = document.createElementNS(SVGNS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (pai) pai.appendChild(e);
  return e;
}
/* frase -> spans por palavra (para entrar palavra a palavra) */
function palavras(pai, texto, cls = '') {
  return texto.split(' ').map((t, k, a) =>
    el('span', 'pal ' + cls, pai, t + (k < a.length - 1 ? ' ' : '')));
}

/* encaixa um path em [x,y,w,h] mantendo proporção (morph precisa de
   todas as formas no mesmo sistema de coordenadas) */
function encaixar(d, x, y, w, h) {
  const raw = MorphSVGPlugin.stringToRawPath(d);
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  raw.forEach((seg) => { for (let i = 0; i < seg.length; i += 2) {
    x0 = Math.min(x0, seg[i]); x1 = Math.max(x1, seg[i]);
    y0 = Math.min(y0, seg[i + 1]); y1 = Math.max(y1, seg[i + 1]); } });
  const k = Math.min(w / (x1 - x0), h / (y1 - y0));
  const ox = x + (w - (x1 - x0) * k) / 2, oy = y + (h - (y1 - y0) * k) / 2;
  raw.forEach((seg) => { for (let i = 0; i < seg.length; i += 2) {
    seg[i] = ox + (seg[i] - x0) * k; seg[i + 1] = oy + (seg[i + 1] - y0) * k; } });
  return MorphSVGPlugin.rawPathToString(raw);
}
const circulo = (cx, cy, r) =>
  `M${cx - r},${cy}a${r},${r} 0 1,0 ${2 * r},0a${r},${r} 0 1,0 ${-2 * r},0z`;
const retangulo = (x, y, w, h, r = 0) => r
  ? `M${x + r},${y}h${w - 2 * r}a${r},${r} 0 0 1 ${r},${r}v${h - 2 * r}a${r},${r} 0 0 1 ${-r},${r}h${-(w - 2 * r)}a${r},${r} 0 0 1 ${-r},${-r}v${-(h - 2 * r)}a${r},${r} 0 0 1 ${r},${-r}z`
  : `M${x},${y}h${w}v${h}h${-w}z`;

/* ---------------- a placa (a filmagem) ----------------
   Tudo o que a filmagem faz mora neste objeto, e cenas o animam com
   tl.to(PLACA, ...). O motor aplica no DOM a cada quadro.          */
const PLACA = { s: 1, x: 0, y: 0, ox: 540, oy: 1920,
  ct: 0, cr: 0, cb: 0, cl: 0, raio: 0,
  fundo: 1, recorte: 0, sat: 1, luz: 1, fundoEscuro: 0, z: 1 };

const MODOS = {
  // tela cheia, com a pessoa recortada por cima (para texto atrás)
  cheio:   { ox: 540, oy: 1920, s: 1, x: 0, y: 0, ct: 0, cr: 0, cb: 0, cl: 0, raio: 0, fundo: 1, recorte: 0, fundoEscuro: 0 },
  // a pessoa desce recortada, o cenário some, o alto fica para a arte
  recorte: { ox: 540, oy: 1920, s: 0.64, x: 0, y: 0, ct: 0, cr: 0, cb: 0, cl: 0, raio: 0, fundo: 0, recorte: 1, fundoEscuro: 1 },
  // a filmagem vira um cartão embaixo
  // corta logo abaixo do queixo; a legenda do box fica EMBAIXO do cartão
  cartao:  { ox: 540, oy: 1920, s: 0.62, x: 0, y: -95, ct: 420, cr: 80, cb: 420, cl: 80, raio: R.tema === 'exemplo' ? 16 : 70, fundo: 1, recorte: 0, fundoEscuro: 1 },
};
const MODOS_USADOS = [];
if (R.recorte) { MODOS.cheio.recorte = 1; PLACA.recorte = 1; }
// o cartão corta ACIMA da cabeça: topo do rosto mais alto do vídeo (p2) menos folga para cabelo
if (R.rosto && R.rosto.length) {
  const tops = R.rosto.map((r) => r.y0).sort((a, b) => a - b);
  const alto = tops[Math.floor(tops.length * 0.02)];
  MODOS.cartao.ct = Math.max(100, Math.min(420, alto - 230));
  // e o topo do cartão fica onde estava (y≈905): a escala diminui em vez de o cartão crescer sobre a arte
  MODOS.cartao.s = Math.min(0.62, (1920 - 95 - 905) / (1920 - MODOS.cartao.ct));
}   // pessoa recortada por cima do plano de trás
function modo(t, nome, dur = 0.75, ease = 'ae', extra = {}) {
  MODOS_USADOS.push({ t: M(t), nome, dur });
  tl.to(PLACA, { ...MODOS[nome], ...extra, duration: dur, ease }, t);
  som(t + dur * 0.35, 'whoosh', 0.8);
}

function aplicarPlaca() {
  const P = PLACA;
  // no box o cartão flutua de leve (sem isso a peça fica "durona")
  const tt0 = tl.time(), boia = P.ct > 5 ? Math.sin(tt0 * 1.3) * 6 * Math.min(1, P.ct / 300) : 0;
  const tr = `translate(${P.x.toFixed(2)}px,${(P.y + boia).toFixed(2)}px) scale(${(P.s * P.z).toFixed(5)})`;
  const org = `${P.ox}px ${P.oy}px`;
  elPlaca.style.transform = elPessoa.style.transform = tr;
  elPlaca.style.transformOrigin = elPessoa.style.transformOrigin = org;
  const clipado = P.ct + P.cr + P.cb + P.cl > 0.5;
  const clip = clipado ? `inset(${P.ct}px ${P.cr}px ${P.cb}px ${P.cl}px round ${P.raio}px)` : 'none';
  elPlaca.style.clipPath = elPessoa.style.clipPath = clip;
  if (clipado) {
    const L = P.ox + (P.cl - P.ox) * P.s + P.x, T = P.oy + (P.ct - P.oy) * P.s + P.y + boia;
    const Rr = P.ox + (1080 - P.cr - P.ox) * P.s + P.x, B = P.oy + (1920 - P.cb - P.oy) * P.s + P.y + boia;
    Object.assign(elMoldura.style, { display: 'block', left: L + 'px', top: T + 'px',
      width: (Rr - L) + 'px', height: (B - T) + 'px', borderRadius: (P.raio * P.s) + 'px',
      opacity: Math.min(1, (P.ct + P.cb) / 300) });
  } else elMoldura.style.display = 'none';
  // a legenda encolhe junto com o box (senão fica mais larga que ele)
  const k = Math.min(1, P.ct / 420);
  elLeg.style.transform = `scale(${(1 - 0.3 * k).toFixed(4)})`;
  // legenda do box logo abaixo do cartão (o cartão muda de tamanho conforme a cabeça do vídeo)
  const C = MODOS.cartao, baseCartao = C.oy + (1920 - C.cb - C.oy) * C.s + C.y;
  const yCheia = R.legendaY || 1575, yBox = R.legendaYBox || Math.min(1640, Math.round(baseCartao + 14));
  // no meio da troca de modo a legenda some e troca de altura seca (viajando, ela cruzava o rosto)
  const tc0 = tl.time();
  const emTroca = MODOS_USADOS.some((m) => m.leg !== false && tc0 >= m.t + m.dur * 0.2 && tc0 < m.t + m.dur * 0.8);
  elLeg.style.opacity = emTroca ? 0 : 1;
  // troca de altura no meio da troca (quando já está escondida)
  const pipBaixo = R.pip && PIP.y > 700;
  elLeg.style.top = (P.ct > MODOS.cartao.ct * 0.5 || pipBaixo ? yBox : yCheia) + 'px';
  elVideo.style.opacity = P.fundo;
  const f = (Math.abs(P.sat - 1) > 0.005 || Math.abs(P.luz - 1) > 0.005)
    ? `saturate(${P.sat.toFixed(3)}) brightness(${P.luz.toFixed(3)})` : '';
  elVideo.style.filter = elVideo2.style.filter = f;
  elPessoa.style.visibility = P.recorte > 0.002 ? 'visible' : 'hidden';
  elPessoa.style.opacity = P.recorte;
  elFundo.style.opacity = Math.min(1, P.fundoEscuro * 1.4).toFixed(3);
}

/* ---------------- a bolha (câmera frontal gravada junto) ----------------
   Vídeo com duas câmeras: a frontal vira uma bolha no canto. PIP.k vai de 0
   (bolha no lugar original) a 1 (cartão grande no centro, "só ele"). Os quadros
   da bolha vêm ampliados 2,5x (lanczos + nitidez) em quadros-pip/.           */
const PIP_DE = R.pip ? R.pip.rect : [688, 33, 359, 477];
const PIP_RAIO = R.pip ? (R.pip.raio ?? 30) : 30;
const PIP_ALVOS = { grande: [90, 250, 900, 1196], box: [300, 905, 480, 638] };
// o retângulo da bolha é animado direto: bolha no canto <-> cartão grande <-> cartão embaixo
const PIP = { x: PIP_DE[0], y: PIP_DE[1], w: PIP_DE[2], h: PIP_DE[3], r: PIP_RAIO };
let pipUlt = 'canto';
function pip(t, alvo = 'grande', dur = 0.75) {
  const [x, y, w, h] = PIP_ALVOS[alvo];
  tl.to(PIP, { x, y, w, h, r: R.tema === 'exemplo' ? 10 : 40, duration: dur, ease: 'ae' }, t);
  // a câmera de trás desfoca e escurece: só ele em foco
  tl.to(PLACA, { fundo: 0, fundoEscuro: 1, duration: dur * 0.8, ease: 'ae' }, t);
  // só a ida/volta do cartão pequeno muda a legenda de lugar: as outras trocas não a escondem
  MODOS_USADOS.push({ t: M(t), nome: alvo === 'box' ? 'cartao' : 'cheio', dur, pip: true, leg: alvo === 'box' || pipUlt === 'box' });
  pipUlt = alvo;
  som(t + dur * 0.35, 'whoosh', 0.6);
}
function semPip(t, dur = 0.7) {
  const [x, y, w, h] = PIP_DE;
  tl.to(PIP, { x, y, w, h, r: PIP_RAIO, duration: dur, ease: 'ae' }, t);
  tl.to(PLACA, { fundo: 1, fundoEscuro: 0, duration: dur * 0.8, ease: 'ae' }, t + dur * 0.2);
  MODOS_USADOS.push({ t: M(t), nome: 'cheio', dur, pip: true, leg: pipUlt === 'box' });
  pipUlt = 'canto';
  som(t + dur * 0.35, 'whoosh', 0.5);
}
const noCanto = () => Math.abs(PIP.x - PIP_DE[0]) + Math.abs(PIP.w - PIP_DE[2]) < 1;
function aplicarPip() {
  if (!R.pip || noCanto()) { elPip.style.display = 'none'; return; }
  Object.assign(elPip.style, { display: 'block', left: PIP.x + 'px', top: PIP.y + 'px', width: PIP.w + 'px',
    height: PIP.h + 'px', borderRadius: PIP.r + 'px' });
}

/* ---------------- câmera ----------------
   Cada inserção mora numa camada. A câmera é SÓ zoom, sempre pelo
   centro medido da peça (zoom pelo centro do quadro faz peça fora do
   centro escorregar de lado). Nunca parada:
     s(t) = empurrão contínuo da vida da camada
          × (1 + Σ batidas expoOut com relaxamento)^(1+prof)      */
const CAMADAS = [];
const BATIDAS = [];
function camada(pai, { i, f, prof = 0, empurra = 0.07 } = {}) {
  const c = el('div', 'camada', pai);
  CAMADAS.push({ el: c, i: M(i), f: M(f), prof, empurra });
  return c;
}
function batida(t, a = 0.03) { BATIDAS.push({ t: M(t), a }); }
const expoOut = (p) => (p >= 1 ? 1 : 1 - Math.pow(2, -10 * p));
function impulso(t) {
  let z = 0;
  for (const b of BATIDAS) {
    if (b.t > t) continue;
    const d = t - b.t;
    const alivio = d > 0.6 ? Math.exp(-(d - 0.6) / 1.6) : 1;
    z += b.a * expoOut(d / 0.6) * alivio;
  }
  return z;
}
function aplicarCamera(t) {
  const imp = impulso(t);
  for (const c of CAMADAS) {
    if (t < c.i - 0.3 || t > c.f + 0.3) { c.el.style.visibility = 'hidden'; continue; }
    c.el.style.visibility = 'visible';
    const vida = Math.max(0, t - c.i);
    const push = 1 + c.empurra * (1 - Math.exp(-vida / 2.2));
    const s = R.textoParado !== false ? 1 : push * Math.pow(1 + imp, 1 + c.prof) * (1 + 0.004 * Math.sin(t * 0.9));
    c.el.style.transform = `scale(${s.toFixed(5)})`;
  }
}
function medirOrigens() {
  for (const c of CAMADAS) {
    if (c.origem) { c.el.style.transformOrigin = c.origem; continue; }
    // mede no meio da vida da camada, com as peças já assentadas
    tl.time(c.meio ?? (c.i + c.f) / 2, true);
    const kids = [...c.el.querySelectorAll('*')].filter((k) => k.getBoundingClientRect().width > 0);
    if (!kids.length) continue;
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    const prev = c.el.style.transform; c.el.style.transform = 'none';
    const vis = c.el.style.visibility; c.el.style.visibility = 'visible';
    for (const k of kids) {
      const r = k.getBoundingClientRect();
      x0 = Math.min(x0, r.left); x1 = Math.max(x1, r.right);
      y0 = Math.min(y0, r.top); y1 = Math.max(y1, r.bottom);
    }
    c.el.style.transform = prev; c.el.style.visibility = vis;
    c.el.style.transformOrigin = `${((x0 + x1) / 2).toFixed(1)}px ${((y0 + y1) / 2).toFixed(1)}px`;
  }
}

/* ---------------- motion blur medido ---------------- */
const PECAS = [];
let nFiltro = 0;
function peca(e, teto = 40) {
  const id = 'mb' + (nFiltro++);
  const f = document.createElementNS(SVGNS, 'filter');
  f.setAttribute('id', id);
  f.setAttribute('x', '-150%'); f.setAttribute('y', '-150%');
  f.setAttribute('width', '400%'); f.setAttribute('height', '400%');
  f.setAttribute('color-interpolation-filters', 'sRGB');
  const g = document.createElementNS(SVGNS, 'feGaussianBlur');
  g.setAttribute('stdDeviation', '0 0');
  f.appendChild(g); defs.appendChild(f);
  PECAS.push({ el: e, g, id, ax: 0, ay: 0, teto });
  return e;
}
const OBT = R.obturador ?? 0.6;
function lerPecas() {
  return PECAS.map((p) => {
    const r = p.el.getBoundingClientRect();
    return [r.left + r.width / 2, r.top + r.height / 2, r.width, r.height];
  });
}

/* ---------------- som ---------------- */
function som(t, tipo, vol = 1) { window.SONS.push({ t: +M(t).toFixed(3), tipo, vol }); }

/* fim da frase falada que contém t (ponto final ou pausa > 0,35 s) + folga.
   Regra dele (28/09): "uma vez que ele para de falar, o texto tem que sair". */
function fimDaFrase(t, folga = 0.35, minimo = 1.2) {
  const P = R.palavras || [];
  let k = P.findIndex((w) => w.f >= t);
  if (k < 0) return t + 1.5;
  for (; k < P.length - 1; k++) {
    if (/[.!?,;:]$/.test(P[k].p.trim()) || P[k + 1].i - P[k].f > 0.35) break;
  }
  // nunca mais que 3 s depois da palavra, e nunca menos que `minimo` (senão some antes de ler)
  return Math.max(t + minimo, Math.min(P[k].f + folga, t + 3.0));
}
/* ---------------- vida: nada fica parado ----------------
   Toda peça que chegou continua crescendo devagar pelo próprio centro
   até sair. É o que separa arte filmada de arte colada.            */
function viver(e, i, f, amp = 0.05) {
  if (R.textoParado !== false) return;       // ele: "os textos começam a crescer do nada" — texto não deriva
  if (f - i < 0.05) return;
  // na propriedade `scale` do CSS (independente do transform): não briga
  // com a escala de entrada/saída que o GSAP anima no mesmo elemento
  e.style.setProperty('--vive', '1');
  e.style.scale = 'var(--vive, 1)';
  tl.fromTo(e, { '--vive': 1 }, { '--vive': 1 + amp, duration: Math.max(0.05, M(f) - M(i)), ease: 'sine.out', immediateRender: false }, i);
}

/* ---------------- legenda ---------------- */
const SILENCIO = [];
const LEG_CURTA = [];
function mudo(i, f) { SILENCIO.push([i, f]); }
function montarLegenda() {
  const trocas = R.trocas || {};
  const fortes = new Set((R.fortes || []).map((s) => s.toLowerCase()));
  const fala = [];
  for (const w of R.palavras) {
    let p = w.p.trim();
    const limpo = p.replace(/[,.;:!?]+$/, '');
    if (trocas[limpo]) p = p.replace(limpo, trocas[limpo]);
    fala.push({ ...w, p, fim: /[,.;:!?]$/.test(p) });
  }
  // blocos de até 3 palavras / 18 letras, quebrando em pontuação e pausa
  const blocos = [];
  let cur = [];
  fala.forEach((w, k) => {
    const prev = fala[k - 1];
    const len = cur.reduce((a, x) => a + x.p.length + 1, 0);
    if (cur.length && (prev.fim || cur.length >= 3 || len + w.p.length > 20 || w.i - prev.f > 0.35)) {
      blocos.push(cur); cur = [];
    }
    cur.push(w);
  });
  if (cur.length) blocos.push(cur);
  // regulador 30/09: "quanto" e "que você" sumiam — o bloco começava e o título o calava em < 0,3 s.
  // essas palavras entram no fim do bloco anterior (se ele não fecha frase e a linha cabe)
  for (let k = blocos.length - 1; k > 0; k--) {
    const b = blocos[k], a = blocos[k - 1];
    const i = b[0].i - 0.04, s = SILENCIO.find(([x]) => x > i && x < b[b.length - 1].f + 0.4);
    if (!s || M(s[0]) - M(i) >= 0.3 || a[a.length - 1].fim) continue;
    const vao = b.filter((w) => w.i < s[0] - 0.05);
    if (!vao.length || [...a, ...vao].reduce((q, w) => q + w.p.length + 1, 0) > 30) continue;
    blocos[k - 1] = [...a, ...vao];
    const resto = b.filter((w) => w.i >= s[0] - 0.05);
    if (resto.length) blocos[k] = resto; else blocos.splice(k, 1);
  }

  const calado = (t) => SILENCIO.some(([i, f]) => t >= i - 0.02 && t <= f);
  /* legenda normal: o bloco aparece inteiro de uma vez, a palavra dita
     acende; troca seca para o próximo bloco (nada se sobrepõe)      */
  blocos.forEach((b, k) => {
    const prox = blocos[k + 1];
    let i = b[0].i - 0.04;
    let f = Math.min(b[b.length - 1].f + 0.4, prox ? prox[0].i - 0.04 : 1e9);
    const s = SILENCIO.find(([a, z]) => a > i && a < f);
    if (s) f = s[0];
    const cortadoPorTexto = !!s;             // o resto da frase está no texto dinâmico
    const dentro = SILENCIO.find(([a, z]) => i + 0.05 >= a - 0.02 && i + 0.05 <= z);
    if (dentro) i = dentro[1] + 0.05;          // a fala que sobra depois do título entra
    // bloco que começa no meio de uma troca de modo entra quando a troca acaba
    // trocas de modo: a legenda some no miolo (20–80%). Bloco que atravessa a troca
    // ou termina no começo dela (se já ficou ≥0,3 s na tela) ou vai todo para depois dela
    for (const m of MODOS_USADOS) {
      if (m.leg === false) continue;
      const a0 = m.t + m.dur * 0.2, a1 = m.t + m.dur * 0.8;
      if (M(i) < a1 && M(f) > a0) {
        if (a0 - M(i) >= 0.3) f = Minv(a0);
        else i = Minv(a1 + 0.02);
      }
    }
    if (M(f) - M(i) < 0.3) {
      // curto demais para ler: junta com o bloco seguinte em vez de sumir com a fala
      const prox2 = blocos[k + 1];
      const letras = [...b, ...(prox2 || [])].reduce((a, w) => a + w.p.length + 1, 0);
      // palavras que o texto dinâmico já mostrou (bloco começou dentro de um silêncio) não voltam na legenda
      const resto = dentro ? b.filter((w) => w.i >= dentro[1] - 0.05) : b;
      if (prox2 && letras <= 30) { blocos[k + 1] = [...resto, ...prox2]; return; }
      if (M(f) - M(i) > 0.05 && !dentro && !cortadoPorTexto) LEG_CURTA.push([i, f, b.map((w) => w.p).join(' ')]);
      return;
    }
    if (M(f) - M(i) < 0.15) return;          // bloco engolido por um corte de respiro
    const bl = el('div', 'bloco', elLeg);
    gsap.set(bl, { opacity: 0 });
    // visível só dentro da janela dele, calculado a cada quadro: não depende da
    // ordem em que a timeline foi percorrida (o tl.set sozinho deixava bloco preso)
    const vi = M(i), vf = M(f);
    cadaQuadro(() => { const tc = tl.time(); bl.style.display = tc >= vi - 0.001 && tc < vf ? '' : 'none'; });
    tl.fromTo(bl, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.12, ease: 'chega', immediateRender: false }, i);
    b.forEach((w, j) => {
      const limpo = w.p.replace(/[,.;:!?]+$/, '');
      const sp = el('span', 'w' + (fortes.has(limpo.toLowerCase()) ? ' forte' : ''), bl,
        limpo + (j < b.length - 1 ? ' ' : ''));
      gsap.set(sp, { opacity: 0.42 });
      tl.to(sp, { opacity: 1, duration: 0.08, ease: 'none' }, Math.max(i, w.i - 0.02));
    });
    tl.set(bl, { opacity: 0 }, f);
  });
}

/* ---------------- texturas ---------------- */
(function texturas() {
  const c = document.createElement('canvas');
  c.width = c.height = 4;
  let ctx = c.getContext('2d');
  let d = ctx.createImageData(4, 4);
  for (let i = 0; i < 16; i++) {
    d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = 255;
    d.data[i * 4 + 3] = [0, 3, 1, 4, 2, 0, 5, 1, 3, 2, 4, 0, 1, 5, 2, 3][i];
  }
  ctx.putImageData(d, 0, 0);
  document.documentElement.style.setProperty('--trama', `url(${c.toDataURL()})`);
  const g = document.createElement('canvas');
  g.width = g.height = 256;
  ctx = g.getContext('2d');
  d = ctx.createImageData(256, 256);
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 256 * 256; i++) {
    const v = 128 + (rnd() - 0.5) * 255;
    d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = v; d.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(d, 0, 0);
  document.documentElement.style.setProperty('--grao', `url(${g.toDataURL()})`);
})();

/* luz vazada: a troca de bloco ganha um clarão quente que atravessa */
function vazamento(t, dur = 0.7, forca = 0.85) {
  tl.fromTo(elLuz, { opacity: 0, x: -260, scale: 1 },
    { opacity: forca, x: 0, scale: 1.1, duration: dur * 0.4, ease: 'sine.out', immediateRender: false }, t);
  tl.to(elLuz, { opacity: 0, x: 240, scale: 1.25, duration: dur * 0.6, ease: 'sine.in' }, Minv(M(t) + dur * 0.4));
}

/* ---------------- quadros do vídeo ---------------- */
const pad = (n) => String(n).padStart(5, '0');
const cacheMascara = new Map();
function preCarregar(url) {
  if (cacheMascara.has(url)) return cacheMascara.get(url);
  const im = new Image(); im.src = url;
  const p = im.decode().catch(() => {});
  cacheMascara.set(url, p);
  if (cacheMascara.size > 12) cacheMascara.delete(cacheMascara.keys().next().value);
  return p;
}
/* a pessoa recortada é desenhada num canvas: máscara (alfa) e, por
   dentro dela, o quadro. mask-image do CSS não serve aqui — arquivo
   local é outra origem e o Chrome recusa a máscara em silêncio.     */
const ctxRecorte = elVideo2.getContext('2d');
let recorteDe = '';
/* congelar(i, f, em): a filmagem para no quadro de `em` (padrão i) entre i e f, em tempo original.
   A fala segue; serve para anotar em cima de uma imagem parada (01/10, 4373). */
const CONGELA = [];
function congelar(i, f, em = i) { CONGELA.push([M(i), M(f), M(em)]); }
async function quadroVideo(t) {
  for (const [a, b, e] of CONGELA) if (t >= a && t < b) { t = e; break; }
  const n = Math.min(R.nQuadros - 1, Math.max(0, Math.round(t * FPS)));
  const src = `${R.quadros}/${pad(n + 1)}.jpg`;
  if (elVideo.dataset.n !== String(n)) {
    elVideo.src = src; elVideo.dataset.n = String(n);
    await elVideo.decode().catch(() => {});
  }
  if (R.pip && !noCanto()) {
    const p = `${R.quadrosPip}/${pad(n + 1)}.jpg`;
    if (elPipImg.dataset.src !== p) { elPipImg.src = p; elPipImg.dataset.src = p; await elPipImg.decode().catch(() => {}); }
  }
  if (PLACA.fundoEscuro > 0.002) {
    const d = `${R.fundos}/${pad(n + 1)}.jpg`;
    if (elDesfoque.dataset.src !== d) {
      elDesfoque.src = d; elDesfoque.dataset.src = d;
      await elDesfoque.decode().catch(() => {});
    }
  }
  if (PLACA.recorte > 0.002 && recorteDe !== src) {
    const m = new Image();
    m.src = `${R.mascaras}/${pad(n + 1)}.png`;
    await m.decode().catch(() => {});
    ctxRecorte.globalCompositeOperation = 'copy';
    ctxRecorte.drawImage(m, 0, 0, 1080, 1920);
    ctxRecorte.globalCompositeOperation = 'source-in';
    ctxRecorte.drawImage(elVideo, 0, 0, 1080, 1920);
    recorteDe = src;
  }
}

/* ---------------- o quadro ---------------- */
/* coisas que dependem só de t (contadores, rolos, flutuação): rodam a
   cada pose, nunca por onUpdate — em seek o callback não é confiável */
const CADA = [];
function cadaQuadro(fn) { CADA.push(fn); }
const brilhos = [...document.querySelectorAll('#fundo .brilho')];
const gradeFundo = document.querySelector('#fundo .grade');
const aneis = [...document.querySelectorAll('#fundo .aneis circle')];
function pose(t) {
  if (PLACA.fundoEscuro > 0.002) {
    // manchas de luz com trajeto largo
    brilhos[0].style.transform = `translate(${Math.sin(t * 0.45) * 260}px, ${Math.cos(t * 0.37) * 220}px) scale(${1 + 0.15 * Math.sin(t * 0.6)})`;
    if (brilhos[1]) brilhos[1].style.transform = `translate(${Math.cos(t * 0.41) * 280}px, ${380 + Math.sin(t * 0.5) * 240}px) scale(${1 + 0.18 * Math.cos(t * 0.55)})`;
    // grade de pontos subindo devagar (parallax)
    if (gradeFundo) gradeFundo.style.transform = `translateY(${-((t * 22) % 54)}px)`;
    // anéis finos abrindo em onda, como o anel do site da exemplo
    // as ondas nascem do centro do cartão (atrás do box da pessoa)
    let cx = 540, cy = 560;
    if (elMoldura.style.display === 'block') {
      cx = parseFloat(elMoldura.style.left) + parseFloat(elMoldura.style.width) / 2;
      cy = parseFloat(elMoldura.style.top) + parseFloat(elMoldura.style.height) / 2;
    } else if (R.pip && !noCanto()) { cx = PIP.x + PIP.w / 2; cy = PIP.y + PIP.h / 2; }
    aneis.forEach((c, k) => {
      const fase = ((t * 0.16 + k / aneis.length) % 1);
      c.setAttribute('cx', cx.toFixed(1)); c.setAttribute('cy', cy.toFixed(1));
      c.setAttribute('r', (120 + fase * 820).toFixed(1));
      c.setAttribute('opacity', (Math.sin(Math.PI * fase) * 0.55).toFixed(3));
    });
  }
  tl.time(Math.max(0, t), true);
  const to = Minv(t);
  for (const fn of CADA) fn(to);
  const z = punchEm(t) ? 1.06 : 1;
  // o zoom do jump cut vale para o vídeo E para a pessoa recortada (senão a cabeça duplica)
  elVideo.style.transform = elVideo2.style.transform = z === 1 ? '' : `scale(${z})`;
  aplicarPlaca();
  aplicarPip();
  aplicarCamera(t);
}
const PLACA_PECA = { g: null };
window.irPara = async function (t) {
  pose(Math.max(0, t - DT));
  const antes = lerPecas();
  const pa = [PLACA.s, PLACA.y];
  pose(t);
  const agora = lerPecas();
  for (let i = 0; i < PECAS.length; i++) {
    const p = PECAS[i];
    const a = antes[i], b = agora[i];
    let bx = (Math.abs(b[0] - a[0]) + Math.abs(b[2] - a[2]) * 0.22) * OBT * 0.5;
    let by = (Math.abs(b[1] - a[1]) + Math.abs(b[3] - a[3]) * 0.22) * OBT * 0.5;
    bx = Math.min(p.teto, bx); by = Math.min(p.teto, by);
    if (bx < 0.35) bx = 0; if (by < 0.35) by = 0;
    if (bx !== p.ax || by !== p.ay) {
      p.g.setAttribute('stdDeviation', `${bx.toFixed(2)} ${by.toFixed(2)}`);
      p.el.style.filter = bx || by ? `url(#${p.id})` : '';
      p.ax = bx; p.ay = by;
    }
  }
  // a filmagem também borra quando anda (split e punch-in)
  const dy = Math.abs((PLACA.s - pa[0]) * 1920) + Math.abs(PLACA.y - pa[1]);
  const bv = t < 0.12 ? 0 : Math.min(18, dy * OBT * 0.25);   // quadro 0 nítido (vira capa)
  const fv = bv > 0.4 ? `blur(${bv.toFixed(2)}px)` : '';
  elPlaca.style.filter = elPessoa.style.filter = fv;
  // grão muda a cada quadro
  const n = Math.round(t * FPS);
  elGrao.style.transform = `translate(${(n * 37) % 64}px, ${(n * 53) % 64}px)`;
  await quadroVideo(t);
  return true;
};

/* ---------------- partida ---------------- */
/* ---------------- verificador ----------------
   Caça os dois defeitos que ele viu: (1) dois tweens mexendo na mesma
   propriedade do mesmo elemento ao mesmo tempo (a "piscadinha") e
   (2) textos que se sobrepõem na tela.                              */
window.verificar = function (passo = 0.1) {
  const out = [];
  const IGN = new Set(['duration', 'ease', 'stagger', 'delay', 'immediateRender', 'yoyo', 'repeat',
    'overwrite', 'transformOrigin', 'startAt', 'runBackwards', 'data', 'lazy', 'id', 'callbackScope',
    'inherit', 'repeatDelay', 'paused', 'parent']);
  const nome = (a) => a === PLACA ? 'PLACA' : (a.textContent?.replace(/\s+/g, ' ') || a.id || a.className?.baseVal || a.className || a.tagName || '?')
    .toString().trim().slice(0, 28);
  const porAlvo = new Map();
  tl.getChildren(false, true, false).forEach((tw) => {
    if (!tw.duration()) return;
    const props = Object.keys(tw.vars).filter((k) => !IGN.has(k));
    const stg = typeof tw.vars.stagger === 'number' ? tw.vars.stagger : 0;
    const rep = (tw.vars.repeat || 0) + 1;
    const unit = (tw.duration() - stg * (tw.targets().length - 1)) ;
    tw.targets().forEach((a, k) => {
      const s0 = tw.startTime() + k * stg, e0 = s0 + Math.max(0.01, unit) * rep;
      let l = porAlvo.get(a); if (!l) porAlvo.set(a, l = []);
      props.forEach((p) => l.push([p, s0, e0]));
    });
  });
  for (const [a, l] of porAlvo) for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) {
    const [p, s1, e1] = l[i], [q, s2, e2] = l[j];
    if (p !== q) continue;
    const ov = Math.min(e1, e2) - Math.max(s1, s2);
    if (ov > 0.04) out.push(`briga  ${p} em "${nome(a)}"  ${Minv(s1).toFixed(2)}–${Minv(e1).toFixed(2)} × ${Minv(s2).toFixed(2)}–${Minv(e2).toFixed(2)}`);
  }
  // sobreposição visual de textos
  const opac = (e) => { let o = 1; for (let x = e; x && x !== elPalco; x = x.parentElement) {
    const cs = getComputedStyle(x); if (cs.visibility === 'hidden' || cs.display === 'none') return 0; o *= +cs.opacity; } return o; };
  const topo = (e) => { let x = e; while (x.parentElement && !x.parentElement.matches('.camada, #frente, #legenda')) x = x.parentElement; return x; };
  const folhas = [...elFrente.querySelectorAll('*'), ...elLeg.querySelectorAll('.w')]
    .filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()));
  const vistos = new Map();
  for (let tc = 0; tc < R.duracao; tc += passo) {
    pose(tc);
    const G = new Map();
    for (const f of folhas) {
      if (opac(f) < 0.25 || f.closest('[data-sobre]')) continue;
      let r = f.getBoundingClientRect();
      // dentro de uma fenda (overflow hidden) só conta a parte visível
      // (a fenda pode estar 2–3 níveis acima: riscar() embrulha o texto num span)
      let pai = f.parentElement;
      for (let n = 0; pai && n < 3 && getComputedStyle(pai).overflow !== 'hidden'; n++) pai = pai.parentElement;
      if (pai && getComputedStyle(pai).overflow === 'hidden') {
        const q = pai.getBoundingClientRect();
        const l = Math.max(r.left, q.left), tp = Math.max(r.top, q.top), rt = Math.min(r.right, q.right), bt = Math.min(r.bottom, q.bottom);
        if (rt - l < 2 || bt - tp < 2) continue;
        r = { left: l, top: tp, right: rt, bottom: bt, width: rt - l, height: bt - tp };
      }
      if (r.width < 2) continue;
      const g = topo(f);
      const u = G.get(g) || [1e9, 1e9, -1e9, -1e9];
      G.set(g, [Math.min(u[0], r.left), Math.min(u[1], r.top), Math.max(u[2], r.right), Math.max(u[3], r.bottom)]);
    }
    const gs = [...G.entries()];
    for (let i = 0; i < gs.length; i++) for (let j = i + 1; j < gs.length; j++) {
      const a = gs[i][1], b = gs[j][1];
      const w = Math.min(a[2], b[2]) - Math.max(a[0], b[0]) - 12, h = Math.min(a[3], b[3]) - Math.max(a[1], b[1]) - 12;
      if (w > 0 && h > 0) {
        const k = nome(gs[i][0]) + ' ⟷ ' + nome(gs[j][0]);
        if (!vistos.has(k)) vistos.set(k, [Minv(tc), Minv(tc)]); else vistos.get(k)[1] = Minv(tc);
      }
    }
  }
  for (const [k, [a, b]] of vistos) out.push(`encosta  ${k}  ${a.toFixed(2)}–${b.toFixed(2)}`);
  // decoração que sobrou sem o texto dela, e arte que invade o box
  const svgs = [...elFrente.querySelectorAll('svg')];
  const achados = new Map();
  const marca = (k, tc) => { if (!achados.has(k)) achados.set(k, [Minv(tc), Minv(tc)]); else achados.get(k)[1] = Minv(tc); };
  for (let tc = 0; tc < R.duracao; tc += passo) {
    pose(tc);
    for (const sv of svgs) {
      if (opac(sv) < 0.25 || sv.getBoundingClientRect().width < 2) continue;
      const fora = sv.parentElement?.closest('.abs');
      if (!fora) continue;
      const textos = [...fora.querySelectorAll('*')].filter((e) => !e.closest('svg') &&
        [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()));
      if (textos.length && textos.every((e) => opac(e) < 0.1)) marca('sobrou  risco/ícone sem o texto de "' + nome(fora) + '"', tc);
    }
    if (elMoldura.style.display === 'block' && PLACA.ct > 300) {
      const m = elMoldura.getBoundingClientRect();
      for (const f of [...folhas, ...svgs]) {
        if (f.closest('#legenda') || opac(f) < 0.25) continue;
        const r = f.getBoundingClientRect();
        if (r.width < 2) continue;
        if (r.bottom > m.top + 4 && r.top < m.bottom && r.right > m.left && r.left < m.right)
          marca('invade o box  "' + nome(f.closest('.abs') || f) + '"', tc);
      }
    }
  }
  for (const [k, [a, b]] of achados) out.push(`${k}  ${a.toFixed(2)}–${b.toFixed(2)}`);
  // texto (ou legenda) em cima do rosto — boca/queixo
  if (R.rosto && R.rosto.length) {
    const rostoEm = (tc) => { const q = Math.round(tc * FPS); let m = R.rosto[0];
      for (const r of R.rosto) if (Math.abs(r.q - q) < Math.abs(m.q - q)) m = r; return m; };
    const vistosR = new Map();
    for (let tc = 0; tc < R.duracao; tc += passo) {
      pose(tc);
      const r = rostoEm(tc);
      // o rosto vai junto com a placa (no box ele está dentro do cartão, escalado)
      const P = PLACA, px = (x) => P.ox + (x - P.ox) * P.s + P.x, py = (y) => P.oy + (y - P.oy) * P.s + P.y;
      const fx0 = px(r.x0 + (r.x1 - r.x0) * 0.08), fx1 = px(r.x1 - (r.x1 - r.x0) * 0.08);
      let fy0 = py(r.y0 + (r.y1 - r.y0) * 0.2), fy1 = py(r.y1 + (r.y1 - r.y0) * 0.12);   // sobrancelha → queixo inteiro
      if (P.ct > 5 && elMoldura.style.display === 'block') {   // no box, só a parte do rosto que aparece no cartão
        const m = elMoldura.getBoundingClientRect(); fy0 = Math.max(fy0, m.top); fy1 = Math.min(fy1, m.bottom);
      }
      for (const f of [...folhas, ...svgs]) {
        if (opac(f) < 0.25) continue;
        if (f.closest('[data-rosto]')) continue;   // em cima do rosto DE PROPÓSITO (o 💩 que censura a boca, 01/10)
        const q = f.getBoundingClientRect();
        if (q.width < 2) continue;
        if (q.right > fx0 && q.left < fx1 && q.bottom > fy0 && q.top < fy1) {
          const k = (f.closest('#legenda') ? 'legenda' : 'arte') + ' sobre o rosto  "' + nome(f.closest('.abs, .bloco') || f) + '"';
          if (!vistosR.has(k)) vistosR.set(k, [Minv(tc), Minv(tc)]); else vistosR.get(k)[1] = Minv(tc);
        }
      }
    }
    for (const [k, [a, b]] of vistosR) out.push(`${k}  ${a.toFixed(2)}–${b.toFixed(2)}`);
  }
  for (const [a, b, txt] of LEG_CURTA) out.push(`legenda perdida  "${txt}" teria ${(M(b) - M(a)).toFixed(2)} s  ${a.toFixed(2)}`);
  // legenda que pisca: percorre QUADRO A QUADRO, em ordem, como o render
  {
    const runs = new Map();                  // bloco -> lista de [ini, fim] visível
    let antes = new Set();
    for (let n = 0; n < R.duracao * FPS; n++) {
      const tc = n / FPS;
      pose(tc);
      const vis = new Set(elLeg.style.opacity === '0' ? [] :
        [...elLeg.children].filter((b) => b.style.display !== 'none' && +getComputedStyle(b).opacity > 0.3));
      for (const b of vis) {
        if (!runs.has(b)) runs.set(b, []);
        const l = runs.get(b);
        if (antes.has(b)) l[l.length - 1][1] = tc; else l.push([tc, tc]);
      }
      antes = vis;
    }
    for (const [b, l] of runs) {
      const txt = b.textContent.trim();
      if (l.length > 1) out.push(`legenda some e volta  "${txt}"  ${Minv(l[0][0]).toFixed(2)}`);
      for (const [a, z] of l) if (z - a < 0.22) out.push(`legenda pisca  "${txt}" ${(z - a + 1 / FPS).toFixed(2)} s  ${Minv(a).toFixed(2)}`);
    }
  }
  // bolha da câmera frontal no canto (gravada no vídeo): arte não pode cobrir
  if (R.pip) {
    const [bx, by, bw, bh] = PIP_DE;
    const vistosB = new Map();
    for (let tc = 0; tc < R.duracao; tc += passo) {
      pose(tc);
      if (!noCanto() || PLACA.fundo < 0.5) continue;
      if (R.pip.ate != null && Minv(tc) > R.pip.ate) continue;   // a bolha só existe até `ate` (tempo original)
      for (const f of [...folhas, ...svgs]) {
        if (f.closest('#legenda') || opac(f) < 0.25) continue;
        const q = f.getBoundingClientRect();
        if (q.width > 2 && q.right > bx && q.left < bx + bw && q.bottom > by && q.top < by + bh) {
          const k = 'arte sobre a bolha  "' + nome(f.closest('.abs') || f) + '"';
          if (!vistosB.has(k)) vistosB.set(k, [Minv(tc), Minv(tc)]); else vistosB.get(k)[1] = Minv(tc);
        }
      }
    }
    for (const [k, [a, b]] of vistosB) out.push(`${k}  ${a.toFixed(2)}–${b.toFixed(2)}`);
  }
  // pingue-pongue: tela cheia curta demais entre dois boxes
  const ms = [...MODOS_USADOS].sort((x, y) => x.t - y.t);
  for (let i = 1; i < ms.length - 1; i++) {
    if (ms[i].nome === 'cheio' && ms[i - 1].nome === 'cartao' && ms[i + 1].nome === 'cartao') {
      const cheia = ms[i + 1].t - (ms[i].t + ms[i].dur);
      if (cheia < 2.5) out.push(`pingue-pongue  tela cheia de ${cheia.toFixed(2)} s entre dois boxes  ${Minv(ms[i].t).toFixed(2)}`);
    }
  }
  // box aberto sem nada no alto por mais de 0,8 s (parece travado)
  {
    let vazio = null;
    for (let tc = 0; tc < R.duracao; tc += passo) {
      pose(tc);
      const aberto = PLACA.ct > MODOS.cartao.ct * 0.9;
      const algo = aberto && [...folhas, ...svgs].some((f) => { if (f.closest('#legenda') || opac(f) < 0.25) return false;
        const q = f.getBoundingClientRect(); return q.width > 2 && q.bottom < 950; });
      if (aberto && !algo) { if (vazio == null) vazio = tc; }
      else { if (vazio != null && tc - vazio > 0.8) out.push(`box vazio  ${(tc - vazio).toFixed(2)} s  ${Minv(vazio).toFixed(2)}–${Minv(tc).toFixed(2)}`); vazio = null; }
    }
  }
  // peça de box que aparece antes de o box terminar de abrir
  for (const m of ms.filter((x) => x.nome === 'cartao')) {
    for (let tc = m.t; tc < m.t + m.dur * 0.6; tc += 0.05) {
      pose(tc);
      if (m.pip ? PIP.y > PIP_ALVOS.box[1] - 40 : PLACA.ct > MODOS.cartao.ct * 0.85) continue;
      const vis = folhas.filter((f) => { if (f.closest('#legenda') || opac(f) < 0.25) return false;
        const q = f.getBoundingClientRect(); return q.width > 2 && q.bottom < 1000; });
      if (vis.length) { out.push(`antes do box  "${nome(vis[0].closest('.abs') || vis[0])}"  ${Minv(tc).toFixed(2)}`); break; }
    }
  }
  return out;
};

window.iniciar = async function () {
  await Promise.all([
    document.fonts.load("400 100px 'Bebas'"),
    ...[300, 600, 700, 900].map((w) => document.fonts.load(`${w} 60px 'Mont'`)),
  ]);
  if (window.CENAS) window.CENAS();
  montarLegenda();
  await document.fonts.ready;
  const imgs = [...document.images].filter((i) => !i.complete);
  await Promise.all(imgs.map((i) => new Promise((r) => { i.onload = i.onerror = r; })));
  // título que não cabe na largura encolhe (Montserrat é bem mais larga que a condensada)
  document.querySelectorAll('.bebas').forEach((e) => {
    const lim = Math.min(900, (e.parentElement?.clientWidth || 900) - 10);   // ≥90 px de margem
    // mede o TEXTO (inline-block), não o bloco — o bloco sempre tem a largura do pai
    // mede a largura do TEXTO (range), não da caixa — caixa absoluta com left/right presos estica
    const larg = () => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect().width; };
    const ws = e.style.whiteSpace; e.style.whiteSpace = 'nowrap';
    let fs = parseFloat(getComputedStyle(e).fontSize), n = 0;
    while (larg() > lim && n++ < 40) { fs *= 0.95; e.style.fontSize = fs + 'px'; }
    e.style.whiteSpace = ws;
  });
  AJUSTES.forEach((fn) => fn());
  medirOrigens();
  tl.time(0, true);
  window.DURACAO = R.duracao;
  return { pecas: PECAS.length, camadas: CAMADAS.length, sons: SONS.length };
};
