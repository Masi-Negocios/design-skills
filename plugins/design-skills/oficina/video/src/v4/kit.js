/* kit.js — peças reutilizáveis das edições (motor v4).
   Tudo recebe tempos no tempo ORIGINAL da fala. */

/* cores do tema. exemplo = paleta do site exemplo.co (28/09): pêssego #F0A47F, café #21140F,
   creme #FBF8F5, terracota; cantos quase retos. padrão = verde/preto antigo. */
const EXEMPLO = document.body.classList.contains('exemplo');
const ACENTO = EXEMPLO ? '#F0A47F' : '#2bf06b';
const TINTA = EXEMPLO ? '#21140F' : '#0a0a0a';
const DOR = EXEMPLO ? '#E0714F' : '#ff3b30';
const ESCURO = EXEMPLO ? '#2b1c16' : '#141414';
const CLARO = EXEMPLO ? '#FBF8F5' : '#ffffff';
const RAIO = (px) => (EXEMPLO ? Math.min(px, 4) : px);

/* ícones: Lucide (ISC), paths copiados dos SVG do pacote lucide-static */
const IC = {
  doc: 'M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z M14 2v5a1 1 0 0 0 1 1h5 M10 9H8 M16 13H8 M16 17H8',
  chat: 'M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719',
  check: 'M20 6 9 17l-5-5',
  duvida: 'M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3 M12 17h.01',
  x: 'M18 6 6 18 M6 6l12 12',
  mais: 'M5 12h14 M12 5v14',
  vezes: 'M6.5 6.5l11 11 M17.5 6.5l-11 11',
  menos: 'M5 12h14 M12 12h.01',
  igual: 'M5 9h14 M5 15h14',
  fabrica: 'M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z M8 16h.01 M12 16h.01 M16 16h.01',
  cursor: 'M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z M14 4.1 12 6 M5.1 8l-2.9-.8 M6 12l-1.9 2 M7.2 2.2 8 5.1',
  setaBaixo: 'M12 5v14 M19 12l-7 7-7-7',
  video: 'M16 13l5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5 M2 8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z',
  fone: 'M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384',
  engrenagem: 'M12 2v2 M12 20v2 M4.93 4.93l1.41 1.41 M17.66 17.66l1.41 1.41 M2 12h2 M20 12h2 M6.34 17.66l-1.41 1.41 M19.07 4.93l-1.41 1.41 M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0',
  pino: 'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0 M9 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0',
  refresh: 'M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8 M21 3v5h-5 M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16 M8 16H3v5',
  user: 'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2 M8 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0',
  olho: 'M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0 M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0',
};
/* marca do tema `exemplo`: formas neutras. Troque pelos vetores do seu logo. */
const N_EXEMPLO = 'M0 0L100 0L100 100L0 100Z';      // símbolo de exemplo: troque pelo path do seu logo
const IA_EXEMPLO = 'M0 0L40 0L40 100L0 100Z M60 0L100 0L100 100L60 100Z';   // segunda forma do símbolo (o primeiro vira este)

function lerArquivo(nome) {
  const x = new XMLHttpRequest();
  x.open('GET', nome, false); x.send();
  return x.responseText;
}
const WORDMARK = lerArquivo('exemplo-wordmark.svg');

/* ---------- peças reutilizáveis ---------- */

/* um bloco de texto posicionado; o de fora vive (deriva), o de dentro entra */
function caixa(pai, { x = null, y, w = null, cls = '', html = '', tam, peso, cor, alinhar = 'center' }) {
  const fora = el('div', 'abs', pai);
  if (x == null) { fora.style.left = '0'; fora.style.right = '0'; } else { fora.style.left = x + 'px'; }
  if (w) fora.style.width = w + 'px';
  fora.style.top = y + 'px';
  fora.style.textAlign = alinhar;
  const dentro = el('div', cls, fora, html);
  if (tam) dentro.style.fontSize = tam + 'px';
  if (peso) dentro.style.fontWeight = peso;
  if (cor) dentro.style.color = cor;
  return { fora, dentro };
}

/* título que entra letra a letra, de baixo, com rastro */
function letrasEntram(alvo, texto, t, { passo = 0.035, dur = 0.55, de = 140, giro = 0 } = {}) {
  alvo.innerHTML = '';
  const ls = [...texto].map((c) => el('span', 'pal', alvo, c === ' ' ? '&nbsp;' : c));
  ls.forEach((l, k) => {
    peca(l, 50);
    tl.fromTo(l, { y: de, opacity: 0, scaleY: 1.5, rotation: giro * (k % 2 ? 1 : -1) },
      { y: 0, opacity: 1, scaleY: 1, rotation: 0, duration: dur, ease: 'chega' }, t + k * passo);
  });
  batida(t + 0.05, 0.028);
  return ls;
}
/* frase fina que entra palavra a palavra, cada uma na sua hora */
function frasePorPalavra(alvo, texto, tempos, { de = 40 } = {}) {
  const ps = palavras(alvo, texto);
  ps.forEach((p, k) => {
    peca(p, 30);
    tl.fromTo(p, { y: de, opacity: 0, scale: 0.85 },
      { y: 0, opacity: 1, scale: 1, duration: 0.42, ease: 'chega' }, tempos[k] ?? tempos[tempos.length - 1] + k * 0.06);
  });
  return ps;
}
/* sai: sobe, cresce e borra (o rastro vem do motor) */
function sair(alvos, t, { y = -120, s = 1.15, dur = 0.32, passo = 0.02 } = {}) {
  tl.to(alvos, { y: `+=${y}`, scale: s, opacity: 0, duration: dur, ease: 'sai', stagger: passo }, t);
}
function icone(pai, d, { tam = 120, cor = '#fff', traco = 9, x = 0, y = 0 } = {}) {
  const s = svg(pai, '0 0 24 24', tam, tam);
  s.style.position = 'absolute'; s.style.left = x + 'px'; s.style.top = y + 'px';
  const p = no('path', s, { d, fill: 'none', stroke: cor, 'stroke-width': traco,
    'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  return { s, p };
}



/* risco que atravessa a frase: mora DENTRO do texto, então sai junto com
   ele (a v3 deixava o risco no pai e ele ficava parado quando o texto saía) */
function riscar(dentro, t, { cor = DOR, esp = 7, dur = 0.3 } = {}) {
  const alvo = el('span', '', null);
  Object.assign(alvo.style, { position: 'relative', display: 'inline-block' });
  while (dentro.firstChild) alvo.appendChild(dentro.firstChild);
  dentro.appendChild(alvo);
  const s = document.createElementNS(SVGNS, 'svg');
  Object.assign(s.style, { position: 'absolute', left: '-3%', width: '106%', top: `calc(54% - ${esp}px)`,
    height: 2 * esp + 'px', overflow: 'visible' });
  const p = no('path', s, { stroke: cor, 'stroke-width': esp, 'stroke-linecap': 'round', fill: 'none' });
  alvo.appendChild(s);
  // a largura só existe depois da fonte: o traço é medido no ajuste
  AJUSTES.push(() => {
    const w = alvo.offsetWidth * 1.06;
    s.setAttribute('viewBox', `0 0 ${w} ${2 * esp}`);
    p.setAttribute('d', `M0 ${esp}H${w}`);
  });
  gsap.set(s, { opacity: 0 });
  tl.set(s, { opacity: 1 }, t);
  tl.fromTo(p, { drawSVG: '0%' }, { drawSVG: '100%', duration: dur, ease: 'ae', immediateRender: false }, t);
  som(t, 'papel', 0.5);    // 0.25 media 24 dB abaixo da voz: inaudível (medir-som.py, 01/10)
  return s;
}

/* corte: a palavra é fatiada na diagonal e as duas metades se separam — no lugar do risco, que ficou "muito cara de
   Claude" (01/10, 4373). A metade de baixo é uma cópia parada da palavra já assentada; as duas saem juntas. */
function cortar(dentro, t, { dur = 0.5 } = {}) {
  const alvo = el('span', '', null);
  Object.assign(alvo.style, { position: 'relative', display: 'inline-block' });
  while (dentro.firstChild) alvo.appendChild(dentro.firstChild);
  dentro.appendChild(alvo);
  dentro.style.position = 'relative';
  const copia = alvo.cloneNode(true);
  dentro.appendChild(copia);
  Object.assign(copia.style, { position: 'absolute', top: '0', opacity: '0' });
  copia.querySelectorAll('*').forEach((e) => { e.removeAttribute('style'); e.style.display = 'inline-block'; e.style.whiteSpace = 'pre'; });
  AJUSTES.push(() => { copia.style.left = alvo.offsetLeft + 'px'; copia.style.top = alvo.offsetTop + 'px'; });
  alvo.dataset.sobre = '1'; copia.dataset.sobre = '1';
  const cima = 'polygon(0 0, 100% 0, 100% 40%, 0 64%)', baixo = 'polygon(0 64%, 100% 40%, 100% 100%, 0 100%)';
  tl.set(alvo, { clipPath: cima }, t);
  tl.set(copia, { clipPath: baixo, opacity: 1 }, t);
  tl.to(alvo, { x: -46, y: -34, rotation: -5, opacity: 0, duration: dur, ease: 'power2.in' }, t + 0.06);
  tl.to(copia, { x: 52, y: 40, rotation: 6, opacity: 0, duration: dur, ease: 'power2.in' }, t + 0.06);
  som(t, 'whoosh', 0.4);
}

/* adesivo: elemento recortado como figurinha (contorno branco + sombra), que entra estalando — o 💩 que censura a
   boca no palavrão (01/10, 4373). O contorno mora num miolo, porque o rastro do motor ocupa o filter de fora. */
function adesivo(pai, filho, { t, fim, rot = -8, borda = 7 }) {
  const fora = el('div', 'abs', pai);
  const miolo = el('div', '', fora);
  miolo.appendChild(filho);
  const b = borda;
  miolo.style.filter = `drop-shadow(${b}px 0 0 #fff) drop-shadow(-${b}px 0 0 #fff) drop-shadow(0 ${b}px 0 #fff) ` +
    `drop-shadow(0 -${b}px 0 #fff) drop-shadow(0 14px 22px rgba(0,0,0,.4))`;
  peca(fora, 40);
  tl.fromTo(fora, { scale: 0, rotation: rot - 24 }, { scale: 1, rotation: rot, duration: 0.42, ease: 'mola' }, t);
  if (fim != null) tl.to(fora, { scale: 0, duration: 0.2, ease: 'power2.in' }, fim);
  som(t, 'pop', 0.3);
  return fora;
}

/* botão fluido: o mesmo botão do "saiba mais", mas nasce de uma pílula que abre do centro, o texto sobe de dentro,
   um brilho atravessa e o cursor chega em arco ("pode mudar o padrão… mais fluido, mais bonito", 01/10) */
function botaoFluido(pai, y, t, { texto = 'SAIBA MAIS', clique = null } = {}) {
  const f = el('div', 'abs', pai);
  Object.assign(f.style, { left: '0', right: '0', top: y + 'px', textAlign: 'center' });
  const b = el('div', '', f);
  Object.assign(b.style, { display: 'inline-flex', alignItems: 'center', gap: '20px', background: ACENTO, position: 'relative',
    color: TINTA, padding: '24px 40px 20px', borderRadius: RAIO(18) + 'px', overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,.35)' });
  if (EXEMPLO) b.style.fontFamily = 'Mont';
  const tx = el('span', 'bebas', b, texto);
  Object.assign(tx.style, { fontSize: '84px', display: 'inline-block' });
  const sb = icone(b, IC.setaBaixo, { tam: 64, cor: TINTA, traco: 7 });
  sb.s.style.position = 'relative'; sb.s.style.left = sb.s.style.top = '0';
  cadaQuadro((tt) => { if (tt > t + 0.5) sb.s.style.translate = `0 ${Math.abs(Math.sin((tt - t) * 5)) * 10}px`; });
  const brilho = el('span', '', b);
  Object.assign(brilho.style, { position: 'absolute', top: '-20%', bottom: '-20%', width: '34%', left: '-40%',
    background: 'linear-gradient(100deg, transparent, rgba(255,255,255,.6), transparent)', transform: 'skewX(-18deg)' });
  peca(b, 45);
  tl.fromTo(b, { clipPath: 'inset(0% 50% 0% 50%)', y: 40, opacity: 0 },
    { clipPath: 'inset(0% 0% 0% 0%)', y: 0, opacity: 1, duration: 0.55, ease: 'chega' }, t);
  tl.fromTo([tx, sb.s], { yPercent: 120 }, { yPercent: 0, duration: 0.5, ease: 'chega', stagger: 0.06 }, t + 0.12);
  tl.fromTo(brilho, { left: '-40%' }, { left: '120%', duration: 0.75, ease: 'power2.inOut' }, t + 0.55);
  som(t, 'pop', 0.3);
  if (!clique) return { f, b };
  const cur = icone(pai, IC.cursor, { tam: 140, cor: '#fff', traco: 5, x: 700, y: y + 100 });
  cur.p.setAttribute('fill', TINTA);
  peca(cur.s, 40);
  const tc = Math.max(M(t) + 0.5, M(clique) - 0.6), voo = Math.max(0.4, M(clique) - tc);
  // x e y com curvas diferentes = o cursor faz um arco em vez de uma reta
  tl.fromTo(cur.s, { x: 300, opacity: 0 }, { x: 0, opacity: 1, duration: voo, ease: 'power2.out' }, Minv(tc));
  tl.fromTo(cur.s, { y: 260 }, { y: 0, duration: voo, ease: 'power3.out' }, Minv(tc));
  const tk = Minv(tc + voo + 0.04);
  tl.to(cur.s, { scale: 0.85, duration: 0.08, yoyo: true, repeat: 1 }, tk);
  b.style.setProperty('--aperta', '1'); b.style.scale = 'var(--aperta, 1)';
  tl.fromTo(b, { '--aperta': 1 }, { '--aperta': 0.93, duration: 0.08, yoyo: true, repeat: 1, immediateRender: false }, tk + 0.02);
  const onda = el('div', 'abs', pai);
  Object.assign(onda.style, { left: '670px', top: (y + 60) + 'px', width: '90px', height: '90px', borderRadius: '50%', border: '6px solid #fff' });
  tl.fromTo(onda, { scale: 0, opacity: 1 }, { scale: 3.2, opacity: 0, duration: 0.6, ease: 'chega' }, tk + 0.04);
  som(tk + 0.02, 'clique', 0.5);
  return { f, b, cur };
}

/* ================================================================
   PEÇAS
   Regra de todas: a saída termina antes de a próxima entrar no mesmo
   lugar (o verificador acusa quando não termina).
   ================================================================ */

/* box: a filmagem vira cartão entre i e f */
function box(i, f) { modo(i, 'cartao', 0.7); modo(f, 'cheio', 0.65); }

/* título no peito, em tela cheia (abaixo do rosto, acima da legenda).
   linhas: [{ txt, t, tipo:'fino'|'forte', verde }] ; sai em `fim` */
function tituloPeito(linhas, fim, { y = 230, tam = 170, calar = true, x = null, w = null, alinhar = 'center', atras = false } = {}) {
  const i0 = Math.min(...linhas.map((l) => l.t)) - 0.05;
  // atras: o título passa por trás da pessoa (precisa de "recorte": true no projeto)
  const cam = camada(atras ? elAtras : elFrente, { i: i0, f: fim + 0.3, prof: 0.08 });
  let yy = y;
  const todos = [];
  linhas.forEach((l) => {
    if (l.tipo === 'fino') {
      const c = caixa(cam, { x, w, alinhar, y: yy, cls: 'fino sombra', tam: 54 });
      c.dentro.style.letterSpacing = '.08em';
      todos.push(...frasePorPalavra(c.dentro, l.txt, l.tempos || [l.t]));
      viver(c.fora, l.t, fim, 0.04);
      yy += 92;
    } else {
      const c = caixa(cam, { x, w, alinhar, y: yy, cls: 'bebas sombra' + (l.verde ? ' verde' : ''), tam: l.tam || tam });
      const n = [...l.txt].length;
      const folga = M(fim) - M(l.t) - 0.42;
      const passo = Math.max(0, Math.min(0.03, folga / n));
      todos.push(...letrasEntram(c.dentro, l.txt, l.t, { passo, dur: 0.4 }));
      if (l.risco) todos.push(riscar(c.dentro, l.risco, { esp: 10 }));
      if (l.corte) cortar(c.dentro, l.corte);
      viver(c.fora, l.t, fim, 0.05);
      // a Montserrat Black ocupa mais altura que a condensada
      yy += (l.tam || tam) * (document.body.classList.contains('exemplo') ? 1.02 : 0.86);
    }
  });
  sair(todos, fim, { y: -50, s: 1.0, dur: 0.22, passo: 0 });
  som(i0 + 0.05, 'whoosh', 0.45);
  if (calar) mudo(i0, fim + 0.2);          // texto dinâmico na tela = sem a legenda padrão (pedido dele)
}

/* cadeia de ícone no peito: um ícone num quadrado verde que vira o
   próximo, com a palavra do lado trocando junto */
function iconePalavras(itens, fim, { y = 225 } = {}) {
  mudo(itens[0].t - 0.05, fim + 0.2);
  const cam = camada(elFrente, { i: itens[0].t - 0.1, f: fim + 0.3, prof: 0.06 });
  const box = el('div', 'abs', cam);
  Object.assign(box.style, { left: '120px', top: y + 'px', width: '140px', height: '140px', borderRadius: RAIO(24) + 'px',
    background: ACENTO, display: 'grid', placeItems: 'center', boxShadow: '0 20px 50px rgba(0,0,0,.35)' });
  const ic = icone(box, itens[0].icone, { tam: 88, cor: TINTA, traco: 8 });
  ic.s.style.position = 'relative'; ic.s.style.left = ic.s.style.top = '0';
  peca(box, 45);
  tl.fromTo(box, { scale: 0, rotation: -40 }, { scale: 1, rotation: 0, duration: 0.5, ease: 'mola' }, itens[0].t);
  itens.forEach((it, k) => {
    const prox = itens[k + 1];
    const saida = prox ? antes(prox.t, 0.26) : fim;
    const c = caixa(cam, { x: 300, y: y + 6, w: 720, cls: 'bebas sombra', tam: it.tam || 140, alinhar: 'left' });
    const n = [...it.txt].length;
    const ls = letrasEntram(c.dentro, it.txt, it.t, { passo: Math.max(0, Math.min(0.025, (M(saida) - M(it.t) - 0.4) / n)), dur: 0.35, de: 90 });
    tl.to(ls, { y: -50, opacity: 0, duration: 0.2, ease: 'sai' }, saida);
    if (k > 0) {
      tl.to(ic.p, { morphSVG: it.icone, duration: 0.45, ease: 'ae' }, it.t - 0.2);
      tl.fromTo(box, { rotation: 0 }, { rotation: 360, duration: 0.45, ease: 'ae', immediateRender: false }, it.t - 0.2);
    }
  });
  tl.to(box, { scale: 0, rotation: 90, duration: 0.25, ease: 'sai' }, fim);
}

/* conversa de WhatsApp da IA (dentro do box) */
function conversa(msgs, fim, { cab = 'Atendente IA' } = {}) {
  mudo(msgs[0].t - 0.3, fim + 0.2);
  const cam = camada(elFrente, { i: msgs[0].t - 0.3, f: fim + 0.4, prof: 0.06, empurra: 0.05 });
  const c = caixa(cam, { y: 222, cls: 'fino', tam: 40 });
  c.dentro.innerHTML = `<span style="font-weight:700">${cab.split(' ')[0]}</span> ${cab.split(' ').slice(1).join(' ')} <span style="color:${ACENTO}">● online</span>`;
  tl.fromTo(c.dentro, { opacity: 0, y: -40 }, { opacity: 1, y: 0, duration: 0.4, ease: 'chega' }, antes(msgs[0].t, 0.12));
  const trilho = el('div', 'abs', cam);
  Object.assign(trilho.style, { left: '100px', right: '100px', top: '295px', height: '600px' });
  let yAcum = 0;
  const bolhas = msgs.map((m) => {
    const b = el('div', 'abs', trilho, m.txt);
    Object.assign(b.style, {
      [m.ia ? 'left' : 'right']: '0', maxWidth: '680px', padding: '24px 30px',
      borderRadius: m.ia ? '8px 30px 30px 30px' : '30px 8px 30px 30px',
      background: m.ia ? ACENTO : ESCURO, color: m.ia ? TINTA : '#fff',
      font: `${m.ia ? 600 : 500} 36px/1.25 Mont`, letterSpacing: '-.01em',
      top: yAcum + 'px', transformOrigin: m.ia ? '0% 0%' : '100% 0%' });
    yAcum += m.alto || 205;
    peca(b, 40);
    tl.fromTo(b, { scale: 0.3, opacity: 0, y: 70 }, { scale: 1, opacity: 1, y: 0, duration: 0.5, ease: 'mola' }, m.t);
    som(m.t, 'pop', 0.4);
    return b;
  });
  viver(trilho, msgs[0].t, fim, 0.04);
  sair([c.dentro, ...bolhas], fim, { y: -200, s: 0.9, dur: 0.26, passo: 0.02 });
}

/* garantia: 3 MESES → receita/eficiência/custos (setas) → selo.
   t = { em, tres, meses, encolhe, receita, eficiencia, custos, sai, selo, fim } */
function garantia(t) {
  mudo(t.em - 0.05, t.fim + 0.2);
  const y0 = t.y0 ?? 395, py = t.passoY ?? 148, tamI = t.tam ?? 132;
  {
    const cam = camada(elFrente, { i: t.em - 0.2, f: t.sai + 0.3, prof: 0.07, empurra: 0.05 });
    const grp = el('div', 'abs', cam);
    Object.assign(grp.style, { inset: '0' });
    const tres = caixa(grp, { x: 250, y: 255, w: 240, cls: 'bebas verde', tam: 480, alinhar: 'right' });
    const ltres = letrasEntram(tres.dentro, '3', t.tres, { dur: 0.6, de: 300 });
    const meses = caixa(grp, { x: 515, y: 405, w: 460, cls: 'bebas', tam: 200, alinhar: 'left' });
    const lmes = letrasEntram(meses.dentro, 'MESES', t.meses, { passo: 0.035 });
    const em = caixa(grp, { x: 80, y: 420, w: 170, cls: 'fino', tam: 60, alinhar: 'right' });
    em.dentro.style.letterSpacing = '.1em';
    frasePorPalavra(em.dentro, 'em', [t.em]);
    viver(tres.fora, t.tres, t.sai, 0.05); viver(meses.fora, t.meses, t.sai, 0.05);
    gsap.set(grp, { transformOrigin: '540px 265px' });
    tl.to(grp, { scale: 0.34, y: -20, duration: 0.6, ease: 'ae' }, t.encolhe);
    tl.to(em.dentro.children, { opacity: 0, duration: 0.2 }, t.encolhe);   // "em" encolhido fica ilegível
    const itens = [
      { y: y0, t: t.receita, txt: 'RECEITA', seta: 'cima' },
      { y: y0 + py, t: t.eficiencia, txt: 'EFICIÊNCIA', seta: 'cima' },
      { y: y0 + 2 * py, t: t.custos, txt: 'CUSTOS', seta: 'baixo' },
    ];
    const SETA_C = 'M50 6 L92 52 L66 52 L66 94 L34 94 L34 52 L8 52 Z';
    const SETA_B = 'M50 94 L92 48 L66 48 L66 6 L34 6 L34 48 L8 48 Z';
    const partes = [];
    itens.forEach((it) => {
      const g = caixa(cam, { x: 200, y: it.y, w: 600, cls: 'bebas', tam: tamI, alinhar: 'left' });
      partes.push(...letrasEntram(g.dentro, it.txt, it.t, { passo: 0.014, dur: 0.38, de: 30 }));
      const s = svg(cam, '0 0 100 100', 110, 110);
      Object.assign(s.style, { position: 'absolute', left: '790px', top: (it.y + 8) + 'px' });
      // custos nasce para baixo e em vermelho (ele: "começa pra cima e vira, tá errado")
      const p = no('path', s, { d: it.seta === 'baixo' ? SETA_B : SETA_C, fill: it.seta === 'baixo' ? DOR : ACENTO });
      peca(s, 40);
      tl.fromTo(s, { y: -90, opacity: 0, scale: 0.4 }, { y: 0, opacity: 1, scale: 1, duration: 0.4, ease: 'mola' }, it.t + 0.05);
      cadaQuadro((tt) => {
        if (tt < it.t + 0.6) return;
        s.style.translate = `0 ${(it.seta === 'cima' ? -1 : 1) * Math.abs(Math.sin((tt - it.t) * 3.2)) * 12}px`;
      });
      viver(g.fora, it.t, t.sai, 0.04);
      partes.push(s);
    });
    // o cabeçalho encolhido sai só em fade (movendo, ele cruzava a lista)
    tl.to([...ltres, ...lmes], { opacity: 0, duration: 0.18, ease: 'sai' }, antes(t.sai, 0.15));
    sair(partes, t.sai, { y: -200, s: 1.0, dur: 0.28, passo: 0 });
  }
  {
    const cam = camada(elFrente, { i: t.selo - 0.1, f: t.fim + 0.3, prof: 0.1 });
    const selo = el('div', 'abs', cam);
    Object.assign(selo.style, { left: '290px', top: '228px', width: '500px', height: '500px' });
    const s = svg(selo, '0 0 640 640', 500, 500);
    no('circle', s, { cx: 320, cy: 320, r: 300, fill: TINTA, stroke: ACENTO, 'stroke-width': 6 });
    no('circle', s, { cx: 320, cy: 320, r: 236, fill: 'none', stroke: 'rgba(255,255,255,.25)', 'stroke-width': 2 });
    const idAnel = 'anel' + Math.round(t.selo * 100);
    no('path', s, { id: idAnel, d: 'M320 52 a268 268 0 1 1 -0.1 0', fill: 'none' });
    const txt = no('text', s, { 'font-family': 'Mont', 'font-weight': 800, 'font-size': 34, fill: '#fff' });
    const tp = no('textPath', txt, { href: '#' + idAnel, textLength: 1670, lengthAdjust: 'spacing' });
    // espaços duros: o espaço comum no fim do textPath some e a emenda cola ("MESES •GARANTIA")
    tp.textContent = 'GARANTIA DE 3 MESES\u00a0\u00a0•\u00a0\u00a0GARANTIA DE 3 MESES\u00a0\u00a0•\u00a0\u00a0';
    cadaQuadro((tt) => { txt.setAttribute('transform', `rotate(${(tt - t.selo) * 40} 320 320)`); });
    const miolo = el('div', 'abs', selo, '<div class="bebas" style="font-size:88px;line-height:.9">DEVOLVEMOS</div>' +
      '<div class="fino" style="font-size:44px;margin-top:8px;letter-spacing:.06em">o seu <b style="font-weight:900;color:' + ACENTO + '">dinheiro</b></div>');
    Object.assign(miolo.style, { left: '0', right: '0', top: '188px', textAlign: 'center' });
    peca(selo, 55);
    tl.fromTo(selo, { scale: 1.5, rotation: -14, opacity: 0 }, { scale: 1, rotation: -6, opacity: 1, duration: 0.45, ease: 'mola' }, t.selo);
    som(t.selo + 0.1, 'impacto', 0.5); batida(t.selo + 0.1, 0.06);
    viver(selo, t.selo + 0.3, t.fim, 0.05);
    sair([selo], t.fim, { y: -260, s: 1.0, dur: 0.3 });
  }
}

/* botão "clique no link abaixo" com cursor que clica */
function botaoLink(pai, y, t, { tam = 1, clique = null, texto = 'CLIQUE NO LINK ABAIXO', voo = [220, 260] } = {}) {
  const f = el('div', 'abs', pai);
  Object.assign(f.style, { left: '0', right: '0', top: y + 'px', textAlign: 'center' });
  const b = el('div', '', f);
  Object.assign(b.style, { display: 'inline-flex', alignItems: 'center', gap: '20px', background: ACENTO,
    color: TINTA, padding: '24px 40px 20px', borderRadius: RAIO(18) + 'px', boxShadow: '0 24px 60px rgba(0,0,0,.35)' });
  if (EXEMPLO) { b.style.boxShadow = '-18px 0 0 -12px ' + CLARO + ', 0 24px 60px rgba(0,0,0,.35)'; b.style.fontFamily = 'Mont'; }
  el('span', 'bebas', b, texto).style.fontSize = '84px';
  const sb = icone(b, IC.setaBaixo, { tam: 64, cor: TINTA, traco: 7 });
  sb.s.style.position = 'relative'; sb.s.style.left = sb.s.style.top = '0';
  cadaQuadro((tt) => { if (tt > t) sb.s.style.translate = `0 ${Math.abs(Math.sin((tt - t) * 5)) * 10}px`; });
  peca(b, 45);
  tl.fromTo(b, { y: 110, scale: 0.75 * tam, opacity: 0 }, { y: 0, scale: tam, opacity: 1, duration: 0.5, ease: 'mola' }, t);
  som(t, 'pop', 0.3);
  if (clique) {
    const cur = icone(pai, IC.cursor, { tam: 140, cor: '#fff', traco: 5, x: 700, y: y + 100 });
    cur.p.setAttribute('fill', TINTA);
    peca(cur.s, 40);
    // o cursor só chega com o botão já assentado (senão parece clicar no nada)
    const tc = Math.max(M(t) + 0.45, M(clique) - 0.45);
    const de = voo; voo = Math.max(0.35, M(clique) - tc);
    tl.fromTo(cur.s, { x: de[0], y: de[1], opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: voo, ease: 'chega' }, Minv(tc));
    clique = Minv(tc + voo + 0.04);        // só clica depois de pousar
    tl.to(cur.s, { scale: 0.85, duration: 0.08, yoyo: true, repeat: 1 }, clique);
    b.style.setProperty('--aperta', '1');
    tl.fromTo(b, { '--aperta': 1 }, { '--aperta': 0.93, duration: 0.08, yoyo: true, repeat: 1, immediateRender: false }, clique + 0.02);
    b.style.scale = 'var(--aperta, 1)';
    const onda = el('div', 'abs', pai);
    Object.assign(onda.style, { left: '670px', top: (y + 60) + 'px', width: '90px', height: '90px', borderRadius: '50%',
      border: '6px solid #fff' });
    tl.fromTo(onda, { scale: 0, opacity: 1 }, { scale: 3.2, opacity: 0, duration: 0.6, ease: 'chega' }, clique + 0.04);
    som(clique + 0.02, 'clique', 0.5);
    return { f, b, cur };
  }
  return { f, b };
}

/* fecho no box: wordmark + botão + frase final */
function fecho({ t, botao: tb, frases = [], texto, clique = null }, fim) {
  mudo(t, fim);
  const cam = camada(elFrente, { i: t - 0.2, f: fim + 0.3, prof: 0.08, empurra: 0.06 });
  const wm2 = el('div', 'abs', cam, WORDMARK);
  Object.assign(wm2.style, { left: '240px', top: '230px', width: '600px', color: '#fff' });
  const sw = wm2.querySelector('svg'); sw.setAttribute('width', '600'); sw.removeAttribute('height');
  peca(wm2, 50);
  tl.fromTo(wm2, { clipPath: 'inset(0 50% 0 50%)', scale: 1.25, opacity: 0 },
    { clipPath: 'inset(0 0% 0 0%)', scale: 1, opacity: 1, duration: 0.8, ease: 'chega' }, t);
  som(t, 'impacto', 0.35); batida(t + 0.05, 0.03);
  viver(wm2, t + 0.8, fim, 0.05);
  frases.forEach((fr, k) => {
    const c = caixa(cam, { y: 490, cls: 'fino', tam: 52 });
    const ps = frasePorPalavra(c.dentro, fr.txt, fr.tempos);
    if (fr.verde != null) { ps[fr.verde].style.fontWeight = 900; ps[fr.verde].style.color = ACENTO; }
    const prox = frases[k + 1];
    if (prox) tl.to(ps, { opacity: 0, y: -40, duration: 0.16 }, prox.tempos[0] - 0.2);
  });
  botaoLink(cam, 640, tb, { tam: 0.78, texto, clique, voo: [320, -50] });
}

/* interrogações do lado do rosto que viram ✓ */
/* selo: '?' café num círculo pêssego (fundo claro, onde o branco some); vira ✓ café */
function duvidas(tempos, virar, sai, { pontos = [[170, 265, 1], [455, 228, -1], [750, 270, 1]], selo = false } = {}) {
  return pontos.map(([x, y, lado], k) => {
    const t = tempos[k];
    const s = svg(elFrente, '0 0 24 24', 210, 210);
    Object.assign(s.style, { position: 'absolute', left: x + 'px', top: y + 'px' });
    if (selo) no('circle', s, { cx: 12, cy: 12, r: 11.5, fill: ACENTO });
    const p = no('path', s, { d: encaixar(IC.duvida, 3, 2, 18, 20), fill: 'none', stroke: selo ? TINTA : '#fff', 'stroke-width': selo ? 2.6 : 15,
      'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    peca(s, 40);
    tl.fromTo(s, { scale: 0, rotation: -60 * lado, opacity: 1 }, { scale: 1, rotation: 12 * lado, duration: 0.55, ease: 'mola' }, t);
    som(t, 'pop', 0.3);
    cadaQuadro((tt) => {
      if (tt < t) return;
      s.style.translate = `${Math.sin(tt * 2.1 + k) * 10}px ${Math.cos(tt * 1.7 + k * 2) * 14}px`;
    });
    if (virar) {
      tl.to(p, { morphSVG: selo ? encaixar(IC.check, 5, 6, 14, 12) : encaixar(IC.check, 2, 3, 20, 18), attr: { stroke: selo ? TINTA : ACENTO }, duration: 0.45, ease: 'ae' }, virar + k * 0.06);
      tl.to(s, { rotation: 0, duration: 0.45, ease: 'ae' }, Math.max(virar + k * 0.06, t + 0.56));
    }
    tl.to(s, { scale: 0, opacity: 0, duration: 0.3, ease: 'sai' }, sai + k * 0.05);
    return { s, p };
  });
}

/* moeda → pausa → N da exemplo → wordmark → (N → iA), no peito */
function moedaExemplo(t) {
  const moedaS = svg(elFrente, '0 0 100 100', 200, 200);
  Object.assign(moedaS.style, { position: 'absolute', left: '440px', top: '245px' });
  const moeda = no('path', moedaS, { d: circulo(50, 50, 46), fill: ACENTO });
  const rs = no('text', moedaS, { x: 50, y: 64, 'text-anchor': 'middle', 'font-family': 'Mont', 'font-weight': 900,
    'font-size': 40, fill: TINTA });
  rs.textContent = 'R$';
  peca(moedaS, 45);
  tl.fromTo(moedaS, { scale: 0, rotation: -180, y: 160 }, { scale: 1, rotation: 0, y: 0, duration: 0.6, ease: 'mola' }, t.moeda);
  som(t.moeda, 'moeda', 0.5);
  if (t.pausa) {
    tl.to(PLACA, { sat: 0.1, luz: 0.84, duration: 0.5, ease: 'ae' }, t.pausa);
    tl.to(rs, { opacity: 0, duration: 0.12 }, t.pausa);
    tl.to(moeda, { morphSVG: retangulo(20, 10, 22, 80, 6) + retangulo(58, 10, 22, 80, 6), attr: { fill: '#ffffff' },
      duration: 0.4, ease: 'ae' }, t.pausa);
  } else tl.to(rs, { opacity: 0, duration: 0.12 }, t.n - 0.1);
  tl.to(moeda, { morphSVG: encaixar(N_EXEMPLO, 4, 6, 92, 88), attr: { fill: ACENTO }, duration: 0.55, ease: 'ae' }, t.n);
  if (t.pausa) { tl.to(PLACA, { sat: 1, luz: 1, duration: 0.6, ease: 'ae' }, t.n + 0.5); vazamento(t.n + 0.45, 0.8, 0.6); }
  const wm = el('div', 'abs', elFrente, WORDMARK);
  Object.assign(wm.style, { left: '310px', top: '245px', width: '460px', color: '#fff' });
  const svgWm = wm.querySelector('svg');
  svgWm.setAttribute('width', '460'); svgWm.removeAttribute('height');
  svgWm.style.filter = 'drop-shadow(0 8px 30px rgba(0,0,0,.35))';
  peca(wm, 50);
  tl.to(moedaS, { scale: 0.4, opacity: 0, duration: 0.25, ease: 'sai' }, t.exemplo - 0.3);
  tl.fromTo(wm, { clipPath: 'inset(0 50% 0 50%)', scale: 1.2, opacity: 0 },
    { clipPath: 'inset(0 0% 0 0%)', scale: 1, opacity: 1, duration: 0.6, ease: 'chega' }, t.exemplo);
  som(t.exemplo, 'impacto', 0.3);
  viver(wm, t.exemplo + 0.6, t.woff, 0.06);
  tl.to(wm, { scale: 0.7, opacity: 0, duration: 0.2, ease: 'sai' }, t.woff);
  if (t.ia) {
    tl.set(moeda, { morphSVG: encaixar(N_EXEMPLO, 4, 6, 92, 88) }, t.woff + 0.22);
    tl.to(moedaS, { scale: 1, opacity: 1, duration: 0.25, ease: 'chega' }, t.woff + 0.24);
    tl.to(moeda, { morphSVG: encaixar(IA_EXEMPLO, 4, 4, 92, 92), duration: 0.4, ease: 'ae' }, t.ia);
    tl.to(moedaS, { scale: 0.5, opacity: 0, y: -200, duration: 0.3, ease: 'sai' }, t.iaSai);
  }
}

/* marca no peito: wordmark exemplo e, se pedir, o N que vira iA */
function marcaPeito(t, { y = 235 } = {}) {
  mudo(t.exemplo - 0.05, t.woff + 0.2);
  const wm = el('div', 'abs', elFrente, WORDMARK);
  Object.assign(wm.style, { left: '310px', top: y + 'px', width: '460px', color: '#fff' });
  const svgWm = wm.querySelector('svg');
  svgWm.setAttribute('width', '460'); svgWm.removeAttribute('height');
  svgWm.style.filter = 'drop-shadow(0 8px 30px rgba(0,0,0,.35))';
  peca(wm, 50);
  tl.fromTo(wm, { clipPath: 'inset(0 50% 0 50%)', scale: 1.2, opacity: 0 },
    { clipPath: 'inset(0 0% 0 0%)', scale: 1, opacity: 1, duration: 0.6, ease: 'chega' }, t.exemplo);
  som(t.exemplo, 'impacto', 0.3);
  viver(wm, t.exemplo + 0.6, t.woff, 0.06);
  tl.to(wm, { scale: 0.7, opacity: 0, duration: 0.2, ease: 'sai' }, t.woff);
  if (!t.ia) return;
  const s = svg(elFrente, '0 0 100 100', 180, 180);
  Object.assign(s.style, { position: 'absolute', left: '450px', top: (y - 10) + 'px' });
  const p = no('path', s, { d: encaixar(N_EXEMPLO, 4, 6, 92, 88), fill: ACENTO });
  peca(s, 45);
  tl.fromTo(s, { scale: 0.3, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: 'chega' }, Minv(M(t.woff) + 0.22));
  tl.to(p, { morphSVG: encaixar(IA_EXEMPLO, 4, 4, 92, 92), duration: 0.4, ease: 'ae' }, t.ia);
  tl.to(s, { scale: 0.5, opacity: 0, y: -160, duration: 0.3, ease: 'sai' }, t.iaSai);
}

/* lista com ✓ dentro do box. linhas: [{ t, txt }] ; cab = elemento opcional */
function listaChecks(linhas, fim, { y0 = 380, passoY = 170, tam = 104, cor = ACENTO, icone: d = IC.check } = {}) {
  mudo(linhas[0].t - 0.05, fim + 0.2);
  const cam = camada(elFrente, { i: linhas[0].t - 0.2, f: fim + 0.3, prof: 0.06, empurra: 0.05 });
  // o bloco inteiro (quadrado + texto) fica CENTRALIZADO; dentro dele o texto alinha à esquerda
  const bloco = el('div', 'abs', cam);
  Object.assign(bloco.style, { left: '0', top: '0' });
  const partes = [], textos = [];
  linhas.forEach((l, k) => {
    const y = y0 + k * passoY;
    const q = el('div', 'abs', bloco);
    Object.assign(q.style, { left: '0', top: (y + 8) + 'px', width: '96px', height: '96px', borderRadius: RAIO(20) + 'px',
      background: cor, display: 'grid', placeItems: 'center' });
    const ic = icone(q, d, { tam: 60, cor: TINTA, traco: 9 });
    ic.s.style.position = 'relative'; ic.s.style.left = ic.s.style.top = '0';
    peca(q, 40);
    tl.fromTo(q, { scale: 0, rotation: -60 }, { scale: 1, rotation: 0, duration: 0.45, ease: 'mola' }, l.t + 0.1);
    tl.fromTo(ic.p, { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.4, ease: 'ae' }, l.t + 0.25);
    const tt = l.tam || tam;
    const g = el('div', 'abs bebas', bloco, '');
    Object.assign(g.style, { left: '130px', top: (y + 56 - tt * 0.43 + tt * 0.02) + 'px', fontSize: tt + 'px',
      lineHeight: '.86', whiteSpace: 'nowrap', letterSpacing: '0' });
    partes.push(q, ...letrasEntram(g, l.txt, l.t, { passo: 0.012, dur: 0.35, de: 24 }));
    textos.push(g);
    som(l.t, 'pop', 0.35);
  });
  AJUSTES.push(() => {
    const larg = 130 + Math.max(...textos.map((g) => g.scrollWidth));
    bloco.style.left = Math.round((1080 - larg) / 2) + 'px';
  });
  tl.to(partes, { y: -180, opacity: 0, duration: 0.28, ease: 'sai', stagger: 0.006 }, fim);
}

/* etiqueta com pino de mapa (lugar apontado na paisagem) */
function lugar(txt, t, fim, { y = 250, x = null } = {}) {
  mudo(t - 0.05, fim + 0.2);
  const cam = camada(elFrente, { i: t - 0.1, f: fim + 0.3, prof: 0.05 });
  const f = el('div', 'abs', cam);
  Object.assign(f.style, x == null ? { left: '0', right: '0', top: y + 'px', textAlign: 'center' } : { left: x + 'px', width: '600px', top: y + 'px', textAlign: 'left' });
  const ch = el('div', 'chip', f);
  Object.assign(ch.style, { background: CLARO, color: TINTA, fontSize: '40px', padding: '20px 34px', fontWeight: 800 });
  const ic = icone(ch, IC.pino, { tam: 56, cor: TINTA, traco: 3.2 });
  ic.s.style.position = 'relative'; ic.s.style.left = ic.s.style.top = '0';
  el('span', '', ch, txt);
  peca(ch, 40);
  tl.fromTo(ch, { y: -60, opacity: 0, scale: 0.8 }, { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: 'mola' }, t);
  viver(f, t + 0.45, fim, 0.05);
  tl.to(ch, { y: -60, opacity: 0, duration: 0.22, ease: 'sai' }, fim);
  som(t, 'pop', 0.3);
}

/* palavras que se substituem no mesmo lugar (uma sai antes da outra entrar).
   itens: [{ t, txt, fino?: 'linha fina acima', verde?, risco?: t }]; atras: passa por trás da pessoa */
function trocaPalavras(itens, fim, { y = 360, tam = 280, atras = false, calar = true, cresce = true } = {}) {
  itens.forEach((it, k) => {
    const prox = itens[k + 1];
    const sai = Math.min(prox ? antes(prox.t, 0.3) : fim, fimDaFrase(it.t));
    const linhas = [];
    if (it.fino) linhas.push({ txt: it.fino, tipo: 'fino', t: it.t - 0.05, tempos: it.tempos });
    const curta = [...it.txt].length <= 5;
    linhas.push({ txt: it.txt, t: it.t, tam: it.tam || (atras && curta && cresce ? tam * 1.45 : tam), verde: it.verde, risco: it.risco, corte: it.corte });
    tituloPeito(linhas, sai, { y, tam, atras, calar });
  });
}

/* texto deitado na mesa, em perspectiva (atrás da pessoa: o pé dela pisa por cima) */
function mesa(txt, t, fim, { y = 1560, tam = 230, cor = TINTA, rot = 64, atras = true } = {}) {
  mudo(t - 0.05, fim + 0.2);
  const cam = camada(atras ? elAtras : elFrente, { i: t - 0.1, f: fim + 0.3, prof: 0.04, empurra: 0.02 });
  const plano = el('div', 'abs', cam);
  Object.assign(plano.style, { left: '0', right: '0', top: y + 'px', textAlign: 'center',
    transform: `perspective(900px) rotateX(${rot}deg)`, transformOrigin: '50% 100%' });
  const d = el('div', 'bebas', plano);
  Object.assign(d.style, { fontSize: tam + 'px', color: cor, lineHeight: '.86', opacity: 0.92 });
  const ls = letrasEntram(d, txt, t, { passo: 0.035, dur: 0.5, de: 120 });
  tl.to(ls, { opacity: 0, y: -40, duration: 0.25, ease: 'sai', stagger: 0.01 }, fim);
  som(t, 'impacto', 0.3);
}

/* chips empilhados que entram de lado com giro (outra linguagem que não a lista).
   itens: [{ t, txt, icone?, risco?: t, destaque? }] */
function chips(itens, fim, { x = 60, y0 = 230, passoY = 140, lado = -1, pilha = true, centro = false } = {}) {
  fim = Math.min(fim, fimDaFrase(itens[itens.length - 1].t));
  mudo(itens[0].t - 0.05, fim + 0.2);
  const cam = camada(elFrente, { i: itens[0].t - 0.1, f: fim + 0.3, prof: 0.05 });
  const todos = [];
  itens.forEach((it, k) => {
    const f = el('div', 'abs', cam);
    Object.assign(f.style, centro ? { left: '0', right: '0', textAlign: 'center', top: (y0 + (pilha ? k * passoY : 0)) + 'px' }
                                   : { left: x + 'px', top: (y0 + (pilha ? k * passoY : 0)) + 'px' });
    const ch = el('div', 'chip', f);
    Object.assign(ch.style, { background: it.destaque ? ACENTO : CLARO, color: TINTA, fontSize: '58px',
      padding: '20px 36px', borderRadius: RAIO(12) + 'px', fontWeight: 800, letterSpacing: '-.01em',
      boxShadow: '0 16px 40px rgba(0,0,0,.25)' });
    if (it.icone) { const ic = icone(ch, it.icone, { tam: 64, cor: TINTA, traco: 3 }); ic.s.style.position = 'relative'; ic.s.style.left = ic.s.style.top = '0'; }
    const tx = el('span', '', ch, it.txt);
    if (it.risco) riscar(tx, it.risco, { esp: 6 });
    peca(ch, 40);
    tl.fromTo(ch, { x: lado * 520, rotation: lado * 8, opacity: 0 }, { x: 0, rotation: 0, opacity: 1, duration: 0.6, ease: 'chega' }, it.t);
    cadaQuadro((tt) => { f.style.translate = `0 ${(Math.sin(tt * 1.5 + k) * 3).toFixed(2)}px`; });
    // sem pilha: cada chip sai antes do próximo entrar no mesmo lugar
    const prox = itens[k + 1];
    if (!pilha && prox) tl.to(ch, { x: lado * 420, opacity: 0, duration: 0.22, ease: 'sai' }, antes(prox.t, 0.26));
    viver(f, it.t + 0.5, !pilha && prox ? antes(prox.t, 0.26) : fim, 0.03);
    som(it.t, 'pop', 0.3);
    if (pilha || !prox) todos.push(ch);
  });
  tl.to(todos, { x: lado * 420, opacity: 0, duration: 0.25, ease: 'sai', stagger: 0.03 }, fim);
}

/* tela de ligação da IA: tocando → atendida (cronômetro) → vira "reunião agendada" */
function chamada({ t, atende, agenda, fim, nome = 'Atendente de IA', calar = true }) {
  if (calar) mudo(t - 0.05, fim + 0.2);
  const cam = camada(elFrente, { i: t - 0.1, f: fim + 0.3, prof: 0.06, empurra: 0.05 });
  const card = el('div', 'abs', cam);
  Object.assign(card.style, { left: '140px', right: '140px', top: '240px', padding: '40px 40px 36px',
    background: ESCURO, borderRadius: RAIO(28) + 'px', textAlign: 'center', border: '2px solid rgba(240,164,127,.25)' });
  const av = el('div', '', card);
  Object.assign(av.style, { width: '150px', height: '150px', margin: '0 auto', borderRadius: '50%', background: ACENTO,
    display: 'grid', placeItems: 'center' });
  const n = svg(av, '0 0 100 100', 84, 84); no('path', n, { d: encaixar(N_EXEMPLO, 4, 6, 92, 88), fill: TINTA });
  el('div', '', card, nome).style.cssText = 'font:800 40px Mont;margin-top:26px;letter-spacing:-.02em';
  const est = el('div', '', card, 'ligando…');
  est.style.cssText = 'font:500 34px Mont;margin-top:10px;color:#cdbfb6';
  cadaQuadro((tt) => {
    const v = tt < atende ? 'ligando…' : tt < agenda ? `00:${String(Math.floor((tt - atende) * 3)).padStart(2, '0')}` : 'reunião agendada ✓';
    if (est.textContent !== v) est.textContent = v;
    est.style.color = tt >= agenda ? ACENTO : '#cdbfb6';
    // o anel pulsa enquanto toca
    av.style.boxShadow = tt < atende ? `0 0 0 ${10 + 14 * Math.abs(Math.sin((tt - t) * 5))}px rgba(240,164,127,.18)` : 'none';
  });
  peca(card, 40);
  tl.fromTo(card, { y: -300, opacity: 0, scale: 0.92 }, { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'chega' }, t);
  tl.fromTo(av, { scale: 1 }, { scale: 1.12, duration: 0.14, yoyo: true, repeat: 1, immediateRender: false }, atende);
  tl.fromTo(est, { scale: 1 }, { scale: 1.15, duration: 0.14, yoyo: true, repeat: 1, immediateRender: false }, agenda);
  som(t, 'pop', 0.4); som(agenda, 'sucesso', 0.4);
  viver(card, t + 0.6, fim, 0.03);
  tl.to(card, { y: -260, opacity: 0, duration: 0.28, ease: 'sai' }, fim);
}

/* ======================= linguagens novas (28/09, "pesquisa e melhora") ======================= */

/* título centralizado, branco, com uma de duas entradas:
   'tracking' — letras chegam espaçadas e desfocadas e se juntam (o "SDR IA DO BRASIL" dele)
   'mascara'  — cada linha sobe de dentro de uma fenda (track matte do After)
   linhas: [{ txt, t, tam, fino? }] ; y = topo do bloco */
function titulo(linhas, fim, { y = 1250, estilo = 'mascara', calar = true, placa = false, livre = false, seco = false } = {}) {
  const i0 = Math.min(...linhas.map((l) => l.t));
  // livre: a fala continua sobre o mesmo texto (ex.: o risco chega depois) — não corta no fim da frase
  if (!livre) fim = Math.min(fim, fimDaFrase(Math.max(...linhas.map((l) => l.t))));
  if (calar) mudo(i0 - 0.05, fim + 0.2);
  const cam = camada(elFrente, { i: i0 - 0.1, f: fim + 0.3, prof: 0.08 });
  // placa: cartão café atrás do bloco — texto branco legível sobre fundo claro (teto, janela)
  const fundoPlaca = placa ? el('div', 'abs', cam) : null;
  const alturas = [];
  let yy = y;
  const saem = [];
  linhas.forEach((l) => {
    const tam = l.tam || (l.fino ? 64 : 200);
    // folga em cima para o acento (o "Ê" de INTELIGÊNCIA saía cortado pela fenda: 01/10)
    const folgaAcento = estilo === 'mascara' ? Math.round(tam * 0.24) : 6;
    const fenda = el('div', 'abs', cam);
    Object.assign(fenda.style, { left: '0', right: '0', top: (yy + 6 - folgaAcento) + 'px', textAlign: 'center',
      overflow: estilo === 'mascara' ? 'hidden' : 'visible', paddingTop: folgaAcento + 'px' });
    const d = el('div', l.fino ? 'fino' : 'bebas', fenda, l.tempos ? '' : l.txt);
    Object.assign(d.style, { fontSize: tam + 'px', lineHeight: l.fino ? '1.1' : '.9', color: '#fff', whiteSpace: 'nowrap' });
    if (l.fino) Object.assign(d.style, { fontWeight: 500, letterSpacing: '-.02em' });
    // tempos: [t por palavra] — cada palavra entra quando é dita ("anima por palavra, não por frase", 01/10)
    const alvos = l.tempos ? palavras(d, l.txt) : [d];
    alvos.forEach((a, k) => {
      const ta = l.tempos ? (l.tempos[k] ?? l.tempos[l.tempos.length - 1] + 0.08 * k) : l.t;
      peca(a, 45);
      if (estilo === 'mascara') {
        tl.fromTo(a, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, ease: 'chega' }, ta);
      } else {
        tl.fromTo(a, { letterSpacing: l.fino ? '.06em' : '.05em', opacity: 0, y: 24 },
          { letterSpacing: l.fino ? '-.02em' : '0em', opacity: 1, y: 0, duration: 0.55, ease: 'chega' }, ta);
      }
    });
    som(l.t, 'whoosh', estilo === 'mascara' ? 0.55 : 0.5);
    const fase = saem.length * 0.9;
    cadaQuadro((tt) => { fenda.style.translate = `0 ${(Math.sin(tt * 1.6 + fase) * 3.5).toFixed(2)}px`; });
    saem.push(d);
    yy += tam * (l.fino ? 1.45 : 0.9);
    alturas.push({ t: l.t, h: yy - y + 60 });
  });
  if (fundoPlaca) {
    // a placa cresce junto com cada linha que chega (senão fica vazia esperando o resto da frase)
    const ord = alturas.sort((a, b) => a.t - b.t);
    ord.forEach((a, k) => { if (k > 0) tl.to(fundoPlaca, { height: Math.max(...ord.slice(0, k + 1).map((o) => o.h)), duration: 0.35, ease: 'ae' }, a.t - 0.08); });
    Object.assign(fundoPlaca.style, { left: '90px', right: '90px', top: (y - 36) + 'px', height: ord[0].h + 'px',
      background: 'rgba(33,20,15,.88)', borderRadius: RAIO(18) + 'px', border: '2px solid rgba(240,164,127,.3)',
      boxShadow: '0 24px 60px rgba(0,0,0,.3)' });
    tl.fromTo(fundoPlaca, { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0 },
      { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 0.45, ease: 'ae' }, i0 - 0.25);
    tl.to(fundoPlaca, { opacity: 0, y: -20, duration: 0.3, ease: 'power2.in' }, fim + 0.05);
  }
  // seco: some no quadro do corte, sem animação
  if (seco) tl.set(saem, { opacity: 0 }, fim);
  else if (estilo === 'mascara') tl.to(saem, { yPercent: -110, opacity: 0, duration: 0.3, ease: 'power2.in' }, fim);
  else tl.to(saem, { opacity: 0, y: -20, duration: 0.3, ease: 'power2.in' }, fim);
  return saem;
}

/* ênfase numa palavra: soco de zoom (1,07) + flash de 2 quadros */
function enfase(t, { forca = 0.07 } = {}) {
  som(t, 'impacto', 0.7);
  tl.to(PLACA, { z: 1 + forca, duration: 0.12, ease: 'chega' }, t);
  tl.to(PLACA, { z: 1, duration: 0.7, ease: 'ae' }, t + 0.12);
  tl.fromTo('#flash', { opacity: 0.55 }, { opacity: 0, duration: 0.1, ease: 'none', immediateRender: false }, t);
  batida(t, 0.03);
}

/* círculo desenhado à mão em volta de um elemento (pêssego), sai junto com ele */
function circular(alvo, t, { cor = ACENTO } = {}) {
  const s = document.createElementNS(SVGNS, 'svg');
  s.setAttribute('viewBox', '0 0 100 40'); s.setAttribute('preserveAspectRatio', 'none');
  Object.assign(s.style, { position: 'absolute', left: '-12%', top: '-34%', width: '124%', height: '168%', overflow: 'visible', pointerEvents: 'none' });
  const p = no('path', s, { d: 'M52 3 C 20 2, 3 10, 4 21 C 5 33, 30 38, 55 37 C 82 36, 98 28, 96 17 C 94 7, 70 2, 44 5',
    fill: 'none', stroke: cor, 'stroke-width': 7, 'stroke-linecap': 'round', 'vector-effect': 'non-scaling-stroke' });
  alvo.style.position = 'relative'; alvo.style.display = 'inline-block';
  alvo.appendChild(s);
  gsap.set(s, { opacity: 0 }); tl.set(s, { opacity: 1 }, t);
  tl.fromTo(p, { strokeDasharray: 400, strokeDashoffset: 400 }, { strokeDashoffset: 0, duration: 0.45, ease: 'ae', immediateRender: false }, t);
  return s;
}

/* fluxo: passos ligados por uma linha que desce desenhando (dentro do box). passos: [{ t, txt }] */
function fluxo(passos, fim, { y0 = 230, passoY = 92, x = 250 } = {}) {
  mudo(passos[0].t - 0.05, fim + 0.2);
  const cam = camada(elFrente, { i: passos[0].t - 0.2, f: fim + 0.3, prof: 0.05 });
  const H = (passos.length - 1) * passoY;
  const s = svg(cam, `0 0 40 ${H + 40}`, 40, H + 40);
  Object.assign(s.style, { position: 'absolute', left: (x - 20) + 'px', top: (y0 + 20) + 'px' });
  const lin = no('path', s, { d: `M20 20V${H + 20}`, stroke: ACENTO, 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' });
  gsap.set(lin, { drawSVG: '0%' });
  const partes = [s];
  passos.forEach((p, k) => {
    const y = y0 + k * passoY;
    const dot = el('div', 'abs', cam);
    Object.assign(dot.style, { left: (x - 17) + 'px', top: (y + 23) + 'px', width: '34px', height: '34px', borderRadius: '50%',
      background: k === passos.length - 1 ? ACENTO : ESCURO, border: `5px solid ${ACENTO}` });
    const tx = el('div', 'abs bebas', cam, p.txt);
    Object.assign(tx.style, { left: (x + 44) + 'px', top: (y + 6) + 'px', fontSize: '78px', lineHeight: '.9', whiteSpace: 'nowrap', color: '#fff' });
    peca(tx, 35);
    tl.fromTo(dot, { scale: 0 }, { scale: 1, duration: 0.35, ease: 'mola' }, p.t);
    tl.fromTo(tx, { x: -40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: 'chega' }, p.t);
    if (k > 0) tl.to(lin, { drawSVG: `0% ${(k / (passos.length - 1)) * 100}%`, duration: Math.min(0.5, p.t - passos[k - 1].t), ease: 'ae' }, passos[k - 1].t + 0.1);
    som(p.t, 'tick', 0.5);
    partes.push(dot, tx);
  });
  // bloco centralizado: largura = x + texto mais largo
  AJUSTES.push(() => {
    const larg = Math.max(...partes.filter((e) => e.classList && e.classList.contains('bebas')).map((e) => e.offsetLeft + e.scrollWidth));
    cam.style.translate = `${Math.round((1080 - (larg - (x - 20))) / 2 - (x - 20))}px 0`;
  });
  tl.to(partes, { y: -120, opacity: 0, duration: 0.34, ease: 'power2.in', stagger: 0.01 }, fim);
}

/* contador grande (rola de A a B com curva) + linha fina embaixo */
function contador({ t, de = 0, ate, fim, fino, y = 1000, tam = 300, dur = 1.1 }) {
  mudo(t - 0.05, fim + 0.2);
  fim = Math.min(fim, fimDaFrase(t, 0.35, dur + 1.0));
  const cam = camada(elFrente, { i: t - 0.1, f: fim + 0.3, prof: 0.05 });
  const n = caixa(cam, { y, cls: 'bebas', tam });
  n.dentro.style.color = '#fff'; n.dentro.style.lineHeight = '.9';
  n.dentro.textContent = String(de);
  const f = fino ? caixa(cam, { y: y + tam * 0.92, cls: 'fino', tam: 60 }) : null;
  if (f) { f.dentro.textContent = fino; f.dentro.style.color = '#fff'; }
  peca(n.dentro, 40);
  tl.fromTo(n.dentro, { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, ease: 'chega' }, t);
  if (f) tl.fromTo(f.dentro, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'chega' }, t + 0.15);
  cadaQuadro((tt) => {
    const p = Math.max(0, Math.min(1, (tt - t) / dur));
    const v = Math.round(de + (ate - de) * (1 - Math.pow(1 - p, 3)));
    const s = String(v); if (n.dentro.textContent !== s) n.dentro.textContent = s;
  });
  for (let k = 0; k < 7; k++) som(t + k * dur / 9, 'tick', 0.3);
  tl.to([n.dentro, f && f.dentro].filter(Boolean), { opacity: 0, y: -30, duration: 0.34, ease: 'power2.in' }, fim);
  return n;
}

/* ======================= peças da rodada "refaz" (28/09) ======================= */

/* manchete: palavras entram no tempo da fala, quebram em linhas centralizadas (≤ 900 px);
   palavra com * ganha barra pêssego que desliza por baixo. itens: [{ t, txt, quebra? }] ; txt '*X' = destaque */
function manchete(itens, fim, { y = 1280, tam = 120, calar = true } = {}) {
  const t0 = itens[0].t;
  fim = Math.min(fim, fimDaFrase(itens[itens.length - 1].t));
  if (calar) mudo(t0 - 0.05, fim + 0.2);
  const cam = camada(elFrente, { i: t0 - 0.1, f: fim + 0.3, prof: 0.05 });
  const bloco = el('div', 'abs', cam);
  Object.assign(bloco.style, { left: '90px', right: '90px', top: y + 'px', textAlign: 'center', lineHeight: '.98' });
  const ps = [];
  itens.forEach((it) => {
    if (it.quebra) el('br', '', bloco);          // quebra de linha forçada antes da palavra
    const dest = it.txt.startsWith('*');
    const w = el('span', 'bebas', bloco, dest ? it.txt.slice(1) : it.txt);
    Object.assign(w.style, { display: 'inline-block', fontSize: tam + 'px', color: '#fff', margin: '0 .12em', position: 'relative' });
    peca(w, 30);
    tl.fromTo(w, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: 'chega' }, it.t);
    if (dest) {
      const bar = el('span', '', w);
      Object.assign(bar.style, { position: 'absolute', left: '0', right: '0', bottom: '-.06em', height: '.1em', background: ACENTO,
        transformOrigin: '0 50%' });
      tl.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 0.4, ease: 'ae' }, it.t + 0.2);
    }
    ps.push(w);
  });
  cadaQuadro((tt) => { bloco.style.translate = `0 ${(Math.sin(tt * 1.5) * 3).toFixed(2)}px`; });
  som(t0, 'whoosh', 0.5);
  tl.to(ps, { y: -30, opacity: 0, duration: 0.3, ease: 'power2.in', stagger: 0.015 }, fim);
  return ps;
}

/* número dentro de um anel que se desenha (progresso) */
function anel({ t, ate = 100, sufixo = '%', rotulo, fim, y = 980, r = 190 }) {
  fim = Math.min(fim, fimDaFrase(t, 0.35, 2.4));
  mudo(t - 0.05, fim + 0.2);
  const cam = camada(elFrente, { i: t - 0.1, f: fim + 0.3, prof: 0.05 });
  const s = svg(cam, `0 0 ${2 * r + 40} ${2 * r + 40}`, 2 * r + 40, 2 * r + 40);
  Object.assign(s.style, { position: 'absolute', left: (540 - r - 20) + 'px', top: y + 'px' });
  no('circle', s, { cx: r + 20, cy: r + 20, r, fill: 'rgba(33,20,15,.45)', stroke: 'rgba(255,255,255,.18)', 'stroke-width': 14 });
  const arco = no('circle', s, { cx: r + 20, cy: r + 20, r, fill: 'none', stroke: ACENTO, 'stroke-width': 14,
    'stroke-linecap': 'round', transform: `rotate(-90 ${r + 20} ${r + 20})` });
  // número centrado DENTRO do anel e cabendo com folga (ele: "não tá no centro, letra por cima do círculo")
  const nChars = String(ate).length + sufixo.length;
  const fs = Math.min(190, (1.3 * r) / (0.43 * nChars));
  const n = el('div', 'abs bebas', cam, '0' + sufixo);
  Object.assign(n.style, { left: (540 - r) + 'px', width: 2 * r + 'px', top: (y + 20) + 'px', height: 2 * r + 'px',
    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: fs + 'px', lineHeight: '1', color: '#fff',
    paddingTop: (fs * 0.08) + 'px' });
  n.classList.remove('bebas'); n.style.fontFamily = 'Bebas';
  const rot = rotulo ? el('div', 'abs fino', cam, rotulo) : null;
  if (rot) Object.assign(rot.style, { left: '0', right: '0', top: (y + 2 * r + 60) + 'px', textAlign: 'center', fontSize: '56px', color: '#fff' });
  const partes = [s, n, rot].filter(Boolean);
  tl.fromTo(partes, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, ease: 'chega', stagger: 0.05 }, t);
  tl.fromTo(arco, { drawSVG: '0%' }, { drawSVG: '100%', duration: 1.2, ease: 'ae' }, t + 0.1);
  cadaQuadro((tt) => {
    const p = Math.max(0, Math.min(1, (tt - t - 0.1) / 1.2));
    const v = Math.round(ate * (1 - Math.pow(1 - p, 3))) + sufixo;
    if (n.textContent !== v) n.textContent = v;
  });
  for (let k = 0; k < 6; k++) som(t + 0.1 + k * 0.18, 'tick', 0.3);
  som(t + 1.3, 'sucesso', 0.4);
  tl.to(partes, { opacity: 0, y: -30, duration: 0.3, ease: 'power2.in' }, fim);
}

/* antes × depois: dois cartões lado a lado (no box) */
function antesDepois({ t, t2, antes, depois, fim, y = 300 }) {
  mudo(t - 0.05, fim + 0.2);
  const cam = camada(elFrente, { i: t - 0.1, f: fim + 0.3, prof: 0.05 });
  const mk = (dado, x, dest) => {
    const c = el('div', 'abs', cam);
    Object.assign(c.style, { left: x + 'px', top: y + 'px', width: '400px', height: '460px', borderRadius: RAIO(22) + 'px',
      background: dest ? ACENTO : 'rgba(251,248,245,.07)', border: dest ? 'none' : '2px solid rgba(251,248,245,.14)',
      textAlign: 'center', paddingTop: '48px', color: dest ? TINTA : '#fff' });
    el('div', '', c, dado.rot).style.cssText = 'font:800 30px Mont;letter-spacing:.16em;opacity:.8';
    el('div', 'bebas', c, dado.val).style.cssText = 'font-size:230px;line-height:.95;margin-top:28px';
    if (dado.sub) el('div', '', c, dado.sub).style.cssText = 'font:600 34px Mont;margin-top:8px';
    peca(c, 40);
    return c;
  };
  const a = mk(antes, 110, false), b = mk(depois, 570, true);
  tl.fromTo(a, { x: -200, opacity: 0 }, { x: 0, opacity: 1, duration: 0.55, ease: 'chega' }, t);
  tl.fromTo(b, { x: 200, opacity: 0 }, { x: 0, opacity: 1, duration: 0.55, ease: 'chega' }, t2);
  tl.to(a, { opacity: 0.55, duration: 0.3 }, t2);
  som(t, 'whoosh', 0.45); som(t2, 'whoosh', 0.5); som(t2 + 0.3, 'pop', 0.4);
  cadaQuadro((tt) => { a.style.translate = `0 ${(Math.sin(tt * 1.4) * 4).toFixed(1)}px`; b.style.translate = `0 ${(Math.sin(tt * 1.4 + 1.5) * 4).toFixed(1)}px`; });
  tl.to([a, b], { y: -160, opacity: 0, duration: 0.3, ease: 'power2.in', stagger: 0.05 }, fim);
}

/* ícone grande no centro que vira o próximo, com o nome trocando embaixo (no box). itens: [{ t, icone, txt }] */
function iconeCentral(itens, fim, { y = 250 } = {}) {
  mudo(itens[0].t - 0.05, fim + 0.2);
  const cam = camada(elFrente, { i: itens[0].t - 0.1, f: fim + 0.3, prof: 0.05 });
  const q = el('div', 'abs', cam);
  Object.assign(q.style, { left: '405px', top: y + 'px', width: '270px', height: '270px', borderRadius: RAIO(40) + 'px',
    background: ACENTO, display: 'grid', placeItems: 'center' });
  const ic = icone(q, itens[0].icone, { tam: 170, cor: TINTA, traco: 7 });
  ic.s.style.position = 'relative'; ic.s.style.left = ic.s.style.top = '0';
  peca(q, 45);
  tl.fromTo(q, { scale: 0, rotation: -90 }, { scale: 1, rotation: 0, duration: 0.6, ease: 'mola' }, itens[0].t);
  cadaQuadro((tt) => { q.style.translate = `0 ${(Math.sin(tt * 1.3) * 5).toFixed(1)}px`; });
  itens.forEach((it, k) => {
    const prox = itens[k + 1];
    const sai = prox ? antes(prox.t, 0.25) : fim;
    const c = caixa(cam, { y: y + 320, cls: 'bebas', tam: 120 });
    c.dentro.style.color = '#fff';
    c.dentro.textContent = it.txt;
    peca(c.dentro, 35);
    tl.fromTo(c.dentro, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: 'chega' }, it.t);
    tl.to(c.dentro, { y: -40, opacity: 0, duration: 0.22, ease: 'power2.in' }, sai);
    if (k > 0) {
      tl.to(ic.p, { morphSVG: it.icone, duration: 0.45, ease: 'ae' }, it.t - 0.2);
      tl.fromTo(q, { rotation: 0 }, { rotation: 360, duration: 0.5, ease: 'ae', immediateRender: false }, it.t - 0.2);
      som(it.t - 0.2, 'whoosh', 0.4);
    }
  });
  tl.to(q, { scale: 0, rotation: 90, duration: 0.3, ease: 'power2.in' }, fim);
}

/* ======================= 30/09 ======================= */

/* sequência de PNG com alfa tocada quadro a quadro (emoji animado etc.). pasta relativa a src/v4,
   quadros 00001.png…; toca de `de` até `ate` no ritmo do filme cortado; entra com mola em t, sai em fim */
function sequencia(pasta, { t, fim, de = 1, ate, fpsSeq = 30, x = 540, y, tam = 330, calar = true }) {
  if (calar) mudo(t - 0.05, fim + 0.2);
  const cam = camada(elFrente, { i: t - 0.1, f: fim + 0.3, prof: 0.05 });
  const cv = el('canvas', 'abs', cam);
  cv.width = cv.height = tam * 2;
  Object.assign(cv.style, { left: (x - tam / 2) + 'px', top: y + 'px', width: tam + 'px', height: tam + 'px' });
  // as imagens moram no documento (escondidas) para o iniciar() esperar todas carregarem
  const guarda = el('div', '', document.body); guarda.style.display = 'none';
  const imgs = [];
  for (let n = de; n <= ate; n++) { const im = el('img', '', guarda); im.src = `${pasta}/${pad(n)}.png`; imgs.push(im); }
  const ctx = cv.getContext('2d'); ctx.imageSmoothingQuality = 'high';
  let ult = -1;
  cadaQuadro((tt) => {
    const k = Math.max(0, Math.min(imgs.length - 1, Math.floor((M(tt) - M(t)) * fpsSeq)));
    if (k !== ult) { ctx.clearRect(0, 0, cv.width, cv.height); ctx.drawImage(imgs[k], 0, 0, cv.width, cv.height); ult = k; }
    cv.style.translate = `0 ${(Math.sin(tt * 1.6) * 4).toFixed(2)}px`;
  });
  peca(cv, 45);
  tl.fromTo(cv, { scale: 0, rotation: -28, y: 120, opacity: 0 }, { scale: 1, rotation: 0, y: 0, opacity: 1, duration: 0.5, ease: 'mola' }, t);
  tl.to(cv, { scale: 0.2, rotation: 24, opacity: 0, duration: 0.28, ease: 'sai' }, fim);
  som(t, 'pop', 0.5);
  return cv;
}

/* ícones Lucide (ISC) que faltavam: search, calendar, user-check, database */
Object.assign(IC, {
  lupa: 'M21 21l-4.34-4.34 M3 11a8 8 0 1 0 16 0a8 8 0 1 0-16 0',
  agenda: 'M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M8 2v4 M16 2v4 M3 10h18',
  qualifica: 'M16 11l2 2 4-4 M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M5 7a4 4 0 1 0 8 0a4 4 0 1 0-8 0',
  crm: 'M3 5a9 3 0 1 0 18 0a9 3 0 1 0-18 0 M3 5V19A9 3 0 0 0 21 19V5 M3 12A9 3 0 0 0 21 12',
});

/* barra de busca: a pergunta é digitada no tempo da fala (gancho "qual é a melhor…?") e a
   resposta (opcional) chega como 1º resultado embaixo. itens: [{ t, txt }] ; resposta: { t, txt, sub } */
function busca(itens, fim, { y = 250, resposta = null } = {}) {
  mudo(itens[0].t - 0.05, fim + 0.2);
  const cam = camada(elFrente, { i: itens[0].t - 0.35, f: fim + 0.3, prof: 0.05 });
  const barra = el('div', 'abs', cam);
  Object.assign(barra.style, { left: '90px', right: '90px', top: y + 'px', minHeight: '120px', background: CLARO, color: TINTA,
    borderRadius: RAIO(60) + 'px', display: 'flex', alignItems: 'center', gap: '24px', padding: '22px 36px',
    boxShadow: '0 20px 50px rgba(0,0,0,.28)', boxSizing: 'border-box' });
  const lupa = icone(barra, IC.lupa, { tam: 60, cor: TINTA, traco: 2.6 });
  Object.assign(lupa.s.style, { position: 'relative', left: '0', top: '0', flex: '0 0 60px' });
  const tx = el('div', '', barra);
  tx.style.cssText = 'font:600 44px/1.2 Mont;letter-spacing:-.02em;flex:1';
  const txt = el('span', '', tx), cur = el('span', '', tx);
  cur.style.cssText = `display:inline-block;width:4px;height:48px;margin-left:4px;vertical-align:-8px;background:${TINTA}`;
  // quantas letras estão escritas em tt: cada palavra digita em até 0,28 s a partir da hora dita
  const cheio = itens.map((it) => it.txt).join(' ');
  const ini = []; { let a = 0; itens.forEach((it) => { ini.push(a); a += it.txt.length + 1; }); }
  cadaQuadro((tt) => {
    let n = 0;
    itens.forEach((it, k) => {
      const prox = itens[k + 1];
      const d = Math.max(0.08, Math.min(0.28, (prox ? M(prox.t) : M(it.t) + 0.3) - M(it.t)));
      const p = Math.max(0, Math.min(1, (M(tt) - M(it.t)) / d));
      if (p > 0) n = ini[k] + Math.round(it.txt.length * p) + (p >= 1 && prox ? 1 : 0);
    });
    const s = cheio.slice(0, n);
    if (txt.textContent !== s) txt.textContent = s;
    const digitando = itens.some((it) => tt >= it.t && tt < it.t + 0.3);
    cur.style.opacity = digitando || Math.floor(tt * 2.4) % 2 ? 1 : 0;
  });
  peca(barra, 40);
  tl.fromTo(barra, { y: -50, opacity: 0, scale: 0.92 }, { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: 'chega' }, itens[0].t - 0.3);
  som(itens[0].t - 0.3, 'pop', 0.4);
  let ult = -1;
  itens.forEach((it) => { if (it.t - ult >= 0.45) { som(it.t, 'tick', 0.35); ult = it.t; } });
  const saem = [barra];
  if (resposta) {
    const c = el('div', 'abs', cam);
    Object.assign(c.style, { left: '90px', right: '90px', top: (y + 150) + 'px', background: ESCURO, color: '#fff',
      borderRadius: RAIO(24) + 'px', border: '2px solid rgba(240,164,127,.35)', display: 'flex', alignItems: 'center',
      gap: '28px', padding: '26px 36px', boxShadow: '0 20px 50px rgba(0,0,0,.3)', boxSizing: 'border-box' });
    const av = el('div', '', c);
    Object.assign(av.style, { width: '110px', height: '110px', flex: '0 0 110px', borderRadius: '50%', background: ACENTO,
      display: 'grid', placeItems: 'center' });
    const n = svg(av, '0 0 100 100', 62, 62); no('path', n, { d: encaixar(N_EXEMPLO, 4, 6, 92, 88), fill: TINTA });
    const col = el('div', '', c);
    el('div', '', col, resposta.txt).style.cssText = 'font:800 52px/1.05 Mont;letter-spacing:-.02em';
    if (resposta.sub) el('div', '', col, resposta.sub).style.cssText = `font:500 36px/1.2 Mont;letter-spacing:-.02em;color:${ACENTO};margin-top:6px`;
    peca(c, 40);
    tl.fromTo(c, { y: 40, opacity: 0, scale: 0.85 }, { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'mola' }, resposta.t);
    som(resposta.t, 'sucesso', 0.4);
    saem.push(c);
  }
  tl.to(saem, { y: -80, opacity: 0, duration: 0.28, ease: 'power2.in', stagger: 0.03 }, fim);
}

/* lembrança: cartão (levemente inclinado) com um trecho do próprio vídeo tocando — quadros jpg extraídos
   numa pasta — e um chip embaixo, riscado se pedir. Callback: "esse tipo de SDR…" → o vendedor do começo */
function lembranca(pasta, { t, fim, n, fpsSeq = 15, y = 215, w = 400, h = 440, chip, tChip, risco }) {
  mudo(t - 0.05, fim + 0.2);
  const cam = camada(elFrente, { i: t - 0.1, f: fim + 0.3, prof: 0.05 });
  const card = el('div', 'abs', cam);
  Object.assign(card.style, { left: (540 - w / 2) + 'px', top: y + 'px', width: w + 'px', height: h + 'px', overflow: 'hidden',
    borderRadius: RAIO(18) + 'px', border: `4px solid ${CLARO}`, boxShadow: '0 30px 70px rgba(0,0,0,.45)', background: TINTA });
  const cv = el('canvas', '', card);
  cv.width = w; cv.height = h; Object.assign(cv.style, { display: 'block', width: '100%', height: '100%' });
  const guarda = el('div', '', document.body); guarda.style.display = 'none';
  const imgs = [];
  for (let k = 1; k <= n; k++) { const im = el('img', '', guarda); im.src = `${pasta}/${pad(k)}.jpg`; imgs.push(im); }
  const ctx = cv.getContext('2d');
  let ult = -1;
  cadaQuadro((tt) => {
    const k = Math.max(0, Math.floor((M(tt) - M(t)) * fpsSeq)) % n;
    if (k !== ult) { ctx.drawImage(imgs[k], 0, 0, w, h); ult = k; }
    card.style.translate = `0 ${(Math.sin(tt * 1.4) * 4).toFixed(2)}px`;
  });
  peca(card, 45);
  tl.fromTo(card, { scale: 0.55, rotation: -14, y: -80, opacity: 0 }, { scale: 1, rotation: -3, y: 0, opacity: 1, duration: 0.6, ease: 'mola' }, t);
  som(t, 'whoosh', 0.5);
  const saem = [card];
  if (chip) {
    const f = el('div', 'abs', cam);
    Object.assign(f.style, { left: '0', right: '0', top: (y + h - 50) + 'px', textAlign: 'center' });
    const ch = el('div', 'chip', f);
    Object.assign(ch.style, { background: CLARO, color: TINTA, fontSize: '56px', padding: '18px 34px', borderRadius: RAIO(12) + 'px',
      fontWeight: 800, letterSpacing: '-.01em', boxShadow: '0 16px 40px rgba(0,0,0,.3)' });
    const tx = el('span', '', ch, chip);
    if (risco) riscar(tx, risco, { esp: 6 });
    peca(ch, 40);
    tl.fromTo(ch, { y: 60, opacity: 0, scale: 0.8 }, { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: 'mola' }, tChip ?? t + 0.3);
    som(tChip ?? t + 0.3, 'pop', 0.35);
    saem.push(ch);
  }
  tl.to(saem, { y: -90, opacity: 0, scale: 0.9, duration: 0.3, ease: 'power2.in', stagger: 0.03 }, fim);
}

/* painel: cada tarefa entra como cartão aceso (pêssego) na hora em que é dita e assenta escuro com ✓ —
   a IA "ligando" as funções uma a uma (dentro do box). itens: [{ t, icone, txt }] ; uma coluna (em 2 colunas
   o texto estourava o cartão: "FAZ FOLLOW-UP", "ATUALIZA A CRM" cortados — reprovado 30/09) */
function painel(itens, fim, { y0 = 225, w = 700, h = 112, gap = 18 } = {}) {
  mudo(itens[0].t - 0.05, fim + 0.2);
  const cam = camada(elFrente, { i: itens[0].t - 0.1, f: fim + 0.3, prof: 0.05 });
  const partes = [];
  itens.forEach((it, k) => {
    const c = el('div', 'abs', cam);
    Object.assign(c.style, { left: (540 - w / 2) + 'px', top: (y0 + k * (h + gap)) + 'px', width: w + 'px', height: h + 'px',
      borderRadius: RAIO(18) + 'px', background: ACENTO, color: TINTA, display: 'flex', alignItems: 'center', gap: '22px',
      padding: '0 28px', boxSizing: 'border-box', border: '2px solid rgba(240,164,127,.35)' });
    const ic = icone(c, it.icone, { tam: 66, cor: TINTA, traco: 2.4 });
    Object.assign(ic.s.style, { position: 'relative', left: '0', top: '0', flex: '0 0 66px' });
    const tx = el('div', 'bebas', c, it.txt);
    Object.assign(tx.style, { fontSize: (it.tam || 84) + 'px', lineHeight: '.9', whiteSpace: 'nowrap' });
    // trava: o texto nunca passa da borda do cartão
    AJUSTES.push(() => { const lim = w - 56 - 66 - 22; let fs = parseFloat(tx.style.fontSize);
      while (tx.scrollWidth > lim && fs > 30) { fs *= 0.95; tx.style.fontSize = fs + 'px'; } });
    peca(c, 40);
    tl.fromTo(c, { scale: 0.4, y: 60, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.5, ease: 'mola' }, it.t);
    // assenta: fundo escuro, texto branco, ícone pêssego
    const t2 = it.t + 0.7;
    tl.to(c, { backgroundColor: ESCURO, color: '#ffffff', duration: 0.35, ease: 'ae' }, t2);
    tl.to(ic.p, { attr: { stroke: ACENTO }, duration: 0.35, ease: 'ae' }, t2);
    cadaQuadro((tt) => { c.style.translate = `0 ${(Math.sin(tt * 1.4 + k * 0.8) * 3).toFixed(2)}px`; });
    som(it.t, 'pop', 0.4);
    partes.push(c);
  });
  tl.to(partes, { y: -120, opacity: 0, duration: 0.3, ease: 'power2.in', stagger: 0.02 }, fim);
}

/* caixinha de perguntas do Instagram — cópia MEDIDA da do vídeo da Mica (IMG_3577, 720 px → ×1,5).
   Pedido dele (30/09): "tem que ser igualzinho, não pode ter diferença nenhuma". Medidas: 768 px de largura
   em x 156, topo 194, raio 23; cabeçalho 111 px #23282F, título SF Pro (system-ui) 600 34,98 px branco;
   corpo branco, texto SF Pro 400 49,86 px / 55,5 px #1f2023, 55,5 px de respiro em cima e embaixo.
   Parada como no Instagram: aparece já pronta (sem animação de entrada).
   gravada (padrão): mora NA filmagem até o fim do vídeo — anda com a placa (cartão, zoom, ênfase) e com o
   punch-in do jump cut, como se tivesse sido gravada. Ele (30/09): "se some depois, dá pra saber que não é
   uma caixinha de perguntas". No box o cartão corta abaixo dela (MODOS.cartao.ct ≥ 535), como no 3577. */
function caixinha({ t, fim = null, titulo, texto, y = 194, calar = null, gravada = true }) {
  if (calar) mudo(calar[0], calar[1]);
  let cam;
  if (gravada) {
    cam = el('div', 'abs', elPlaca);
    Object.assign(cam.style, { left: '0', top: '0', width: '1080px', height: '1920px', transformOrigin: '540px 960px' });
    cadaQuadro((to) => { cam.style.transform = punchEm(M(to)) ? 'scale(1.06)' : ''; });
  } else cam = camada(elFrente, { i: t, f: fim + 0.3, prof: 0 });
  const c = el('div', 'abs', cam);
  Object.assign(c.style, { left: '156px', top: y + 'px', width: '768px', borderRadius: '23px', overflow: 'hidden',
    background: '#ffffff', fontFamily: 'system-ui', WebkitFontSmoothing: 'antialiased' });
  const h = el('div', '', c, titulo);
  Object.assign(h.style, { height: '111px', background: '#23282F', color: '#ffffff', font: '600 34.98px system-ui',
    display: 'flex', alignItems: 'center', justifyContent: 'center', whiteSpace: 'nowrap' });
  const b = el('div', '', c, texto);
  Object.assign(b.style, { padding: '55.5px 48px', textAlign: 'center', color: '#1f2023', font: '400 49.86px/55.5px system-ui' });
  gsap.set(c, { opacity: 0 });
  tl.set(c, { opacity: 1 }, t);
  if (fim != null) tl.to(c, { opacity: 0, scale: 0.96, duration: 0.25, ease: 'power2.in' }, fim);
  return c;
}
