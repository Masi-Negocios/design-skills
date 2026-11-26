// lib.jsx - pecas comuns das quatro tiras de "Como nasceu o Claude" no After (06/10/2026, v3 depois do "pode fazer o
// resto, vai nessa pegada"). Arquivo so ASCII. Cada tira (a.jsx, b1.jsx, b2.jsx, c.jsx) inclui esta lib, monta a sua
// comp dentro do projeto unico como-nasceu-o-claude.aep e o filme.jsx junta as quatro com o acabamento.
// Regras dele que moram aqui: pessoa = recorte de papel que FERVE (troca de variante a 10 qps, borda de tesoura),
// sem pinos; muita coisa voando (papel com fisica de folha caindo, luz propria); texto 3D no mundo com textura;
// camera de dois nulos intercalados; motion blur em tudo.
var RAIZ = '/CAMINHO/DO/SEU/FILME';   // a pasta do filme (onde ficam img/, audio/ e saida/)
var W = 1920, H = 1080, FPS = 30, Z0 = 2000, Q = 10;   // Q = qps da fervura do papel (stop-motion)
var BRILHO_FUNDO = 0.35, LOG = [], ETAPA = 'lib', M = null, PF = null, CACHE = {}, PAPEIS = [], SEMENTE = 1;

function tr(l) { return l.property('ADBE Transform Group'); }
function P(l) { return tr(l).property('ADBE Position'); }
function S(l) { return tr(l).property('ADBE Scale'); }
function O(l) { return tr(l).property('ADBE Opacity'); }
function A(l) { return tr(l).property('ADBE Anchor Point'); }
function RX(l) { return tr(l).property('ADBE Rotate X'); }
function RY(l) { return tr(l).property('ADBE Rotate Y'); }
function RZ(l) { return tr(l).property('ADBE Rotate Z'); }
function FX(l) { return l.property('ADBE Effect Parade'); }
function cor(r, g, b) { return [r / 255, g / 255, b / 255]; }
function tenta(n, fn) { try { return fn(); } catch (e) { LOG.push('FALHOU ' + n + ': ' + e.toString() + ' (linha ' + e.line + ')'); return null; } }
function num(v) { return Math.round(v * 1000) / 1000; }
function vet(a) { var s = []; for (var i = 0; i < a.length; i++) s.push(num(a[i])); return '[' + s.join(',') + ']'; }

// chaves com curva: [[t, valor, saidaInfl, chegadaInfl, velSaida, velChegada], ...]
function chaves(p, lista) {
  var i, k, esp = (p.propertyValueType == PropertyValueType.ThreeD_SPATIAL || p.propertyValueType == PropertyValueType.TwoD_SPATIAL);
  var nd = esp ? 1 : (p.propertyValueType == PropertyValueType.ThreeD ? 3 : (p.propertyValueType == PropertyValueType.TwoD ? 2 : 1));
  for (i = 0; i < lista.length; i++) p.setValueAtTime(lista[i][0], lista[i][1]);
  for (i = 0; i < lista.length; i++) {
    k = p.nearestKeyIndex(lista[i][0]);
    var e = lista[i], inf_in = e[3] || 75, inf_out = e[2] || 33, vin = e[5] || 0, vout = e[4] || 0, ein = [], eout = [], d;
    for (d = 0; d < nd; d++) { ein.push(new KeyframeEase(vin, inf_in)); eout.push(new KeyframeEase(vout, inf_out)); }
    p.setInterpolationTypeAtKey(k, KeyframeInterpolationType.BEZIER, KeyframeInterpolationType.BEZIER);
    p.setTemporalEaseAtKey(k, ein, eout);
    if (esp) { p.setSpatialAutoBezierAtKey(k, false); p.setSpatialContinuousAtKey(k, false); var z = p.propertyValueType == PropertyValueType.ThreeD_SPATIAL ? [0, 0, 0] : [0, 0]; p.setSpatialTangentsAtKey(k, z, z); }
  }
}
// chaves em degrau (stop-motion): o valor pula no tempo exato
function degraus(p, lista) {
  for (var i = 0; i < lista.length; i++) p.setValueAtTime(lista[i][0], lista[i][1]);
  for (i = 1; i <= p.numKeys; i++) p.setInterpolationTypeAtKey(i, KeyframeInterpolationType.HOLD, KeyframeInterpolationType.HOLD);
}
function em3d(l, pos) { l.threeDLayer = true; l.motionBlur = true; if (pos) P(l).setValue(pos); return l; }
function semLuz(l) { tenta('sem luz', function () { l.property('ADBE Material Options Group').property('ADBE Accepts Lights').setValue(0); }); }

// ---------------- projeto e comps ----------------
// cada tira mora no seu projeto (tira-A.aep, tira-B1.aep...); o filme.jsx importa as quatro. No motor sem interface
// (MOTOR_SEM_INTERFACE) nao se fecha nem abre projeto: fechar derruba o motor 3D; usa o projeto vazio que ele ja abriu.
var ARQ = null;
function projeto(nome) {
  ARQ = new File(RAIZ + '/ae/' + nome + '.aep');
  if (!$.global.MOTOR_SEM_INTERFACE) {
    if (app.project && app.project.file) { var bk = app.project.file.fsName.replace(/\.aep$/, '') + '_copia-' + (new Date().getTime()) + '.aep'; app.project.save(new File(bk)); }
    try { app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES); } catch (e) {}
    app.newProject();
  }
  app.project.bitsPerChannel = 8;
}
function acha(nome, tipo) { for (var i = 1; i <= app.project.numItems; i++) { var it = app.project.item(i); if (it.name == nome && it instanceof tipo) return it; } return null; }
function novaComp(nome, dur) {
  var c = acha(nome, CompItem); if (c) c.remove();
  var pf = acha('fontes ' + nome, FolderItem); if (pf) pf.remove();
  PF = app.project.items.addFolder('fontes ' + nome); CACHE = {}; PAPEIS = [];
  M = app.project.items.addComp(nome, W, H, 1, dur, FPS);
  M.motionBlur = true; M.shutterAngle = 180; M.shutterPhase = -90; M.bgColor = cor(30, 26, 22);
  // renderizador 3D classico (o Avancado/Calder derrubou o motor sem interface e nao precisa: luz, DOF e blur sao do classico)
  tenta('renderizador classico', function () { M.renderer = 'ADBE Advanced 3d'; LOG.push('renderizadores: ' + M.renderers.join(', ') + ' -> ' + M.renderer); });
  return M;
}
function imp(caminho, seq, fps) {
  var ch = caminho + (seq ? '|seq' : '');
  if (CACHE[ch]) return CACHE[ch];
  var io = new ImportOptions(new File(caminho));
  if (seq) { io.sequence = true; io.forceAlphabetical = true; }
  var it = app.project.importFile(io); it.parentFolder = PF;
  if (seq) { it.mainSource.conformFrameRate = fps || FPS; }
  try { if (it.mainSource.hasAlpha) it.mainSource.alphaMode = AlphaMode.STRAIGHT; } catch (e) {}
  CACHE[ch] = it; return it;
}
function img(nome) { return imp(RAIZ + '/ae/img/' + nome + '.png'); }

// ---------------- cenario ----------------
function fundo(arquivo, nome) {
  var l = em3d(M.layers.add(imp(arquivo)), [2048, 576, 0]); l.name = nome || 'FUNDO'; semLuz(l);
  tenta('brilho das luzes', function () { var g = FX(l).addProperty('ADBE Glo2'); g.property(2).setValue(88); g.property(3).setValue(38); g.property(4).setValue(BRILHO_FUNDO); });
  return l;
}
// recorte do proprio cenario (para objeto que mexe: gaveta, porta, cortina) no lugar exato
function peca(nome, arquivo, x0, y0, z) {
  var it = imp(arquivo), l = em3d(M.layers.add(it)); l.name = nome; semLuz(l);
  var d = (Z0 + (z || 0)) / Z0; A(l).setValue([0, 0, 0]);
  P(l).setValue([2048 + (x0 - 2048) * d, 576 + (y0 - 576) * d, z || -0.5]); S(l).setValue([d * 100, d * 100, 100]);
  return l;
}

// ---------------- pessoa de papel: troca de variante (fervura) + balanco em degrau ----------------
// pasta = ae/seq/papel/<nome> (v00000.png...). caixa = [x0, y0, x1, y1] do recorte na tira (antes da margem).
// o: {z, mg (margem, 24), n (variantes), bal (graus de balanco), per (s), resp (respiro 0..1 %), fase, gestos: [[t, graus]],
//     sombraW, reflexo (opacidade), dist (sombra de papel px)}
function colagem(nome, pasta, caixa, o) {
  o = o || {}; var mg = o.mg || 24, n = o.n || 4, z = (o.z == null ? -1 : o.z);
  var fs = imp(RAIZ + '/ae/seq/papel/' + pasta + '/v00000.png', true, FPS), w = fs.width, h = fs.height;
  var py = o.pe || caixa[3];   // linha dos pes (fundo do alfa), nao o fundo da caixa
  var pe = [caixa[0] - mg + w / 2, py, z], an = [w / 2, mg + (py - caixa[1]), 0], sd = SEMENTE++;
  var remap = 'var n = Math.floor(time * ' + Q + ' + ' + (sd * 0.37) + '); seedRandom(n, true); var k = ' +
    (n == 4 ? '(n + 2 * Math.floor(random(0, 2))) % 4' : '(n % ' + n + ')') + '; (k + 0.01) / ' + FPS + ';';
  function fervendo(l) {
    l.timeRemapEnabled = true; l.outPoint = M.duration;
    l.property('ADBE Time Remapping').expression = remap;
  }
  var R = null;
  if (o.reflexo) {
    R = em3d(M.layers.add(fs)); R.name = 'reflexo ' + nome; semLuz(R); fervendo(R);
    A(R).setValue(an); P(R).setValue([pe[0], pe[1] + 2, z + 0.4]); S(R).setValue([100, -100, 100]); O(R).setValue(o.reflexo);
    tenta('reflexo desfoque', function () { FX(R).addProperty('ADBE Gaussian Blur 2').property(1).setValue(7); });
  }
  if (o.sombraW !== 0) {
    var sm = M.layers.addShape(); sm.name = 'sombra ' + nome; em3d(sm); semLuz(sm);
    var gr = sm.property('ADBE Root Vectors Group').addProperty('ADBE Vector Group');
    gr.property('ADBE Vectors Group').addProperty('ADBE Vector Shape - Ellipse').property('ADBE Vector Ellipse Size').setValue([o.sombraW || (w * 0.62), 24]);
    gr.property('ADBE Vectors Group').addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue(cor(25, 18, 12));
    P(sm).setValue([pe[0] + (o.sombraDx || 0), pe[1] - 4, z + 0.3]); O(sm).setValue(o.sombraO || 40);
    tenta('sombra desfoque', function () { FX(sm).addProperty('ADBE Gaussian Blur 2').property(1).setValue(14); });
  }
  var l = em3d(M.layers.add(fs)); l.name = nome; semLuz(l); fervendo(l);
  A(l).setValue(an); P(l).setValue(pe);
  if (o.esc) S(l).setValue([o.esc, o.esc, 100]);
  if (o.gestos) chaves(RZ(l), o.gestos);
  if (o.saltos) { var ls = [[0, pe]]; for (var j = 0; j < o.saltos.length; j++) ls.push([o.saltos[j][0], [pe[0] + (o.saltos[j][2] || 0), pe[1] + o.saltos[j][1], z]]); degraus(P(l), ls); }
  var bal = o.bal == null ? 0.5 : o.bal, per = o.per || 3.2, fa = o.fase == null ? sd * 1.7 : o.fase, resp = (o.resp == null ? 0.5 : o.resp) / 100;
  RZ(l).expression = 'posterizeTime(' + Q + '); seedRandom(Math.floor(time * ' + Q + ') + ' + sd + ', true); value + ' + bal +
    ' * Math.sin(time * 2 * Math.PI / ' + per + ' + ' + num(fa) + ') + random(-0.12, 0.12);';
  S(l).expression = 'posterizeTime(' + Q + '); var b = 1 + ' + resp + ' * Math.sin(time * 2 * Math.PI / ' + num(per * 1.3) + ' + ' + num(fa) + '); [value[0], value[1] * b, value[2]];';
  P(l).expression = 'posterizeTime(' + Q + '); seedRandom(Math.floor(time * ' + Q + ') + ' + (sd + 50) + ', true); value + [random(-0.8, 0.8), random(-0.6, 0.6), 0];';
  if (R) { RZ(R).expression = "-thisComp.layer('" + nome + "').transform.zRotation;"; }
  tenta('sombra de papel', function () {
    var ds = FX(l).addProperty('ADBE Drop Shadow'); ds.property('ADBE Drop Shadow-0002').setValue(o.sombraPapel || 32);
    ds.property('ADBE Drop Shadow-0003').setValue(135); ds.property('ADBE Drop Shadow-0004').setValue(o.dist || 5); ds.property('ADBE Drop Shadow-0005').setValue(9);
  });
  return l;
}

// ---------------- papel que voa ----------------
// o: {t0, t1, p:[x,y,z], v:[vx,vy,vz] px/s, a:[ax,ay,az] amplitude, f (Hz da oscilacao), r:[rx,ry,rz] graus, gira (graus/s em Y),
//     esc (%), alvo: {t, d, p:[x,y,z], r:[rx,ry,rz], esc, some}, nome}
function folha(arte, o) {
  var it = (arte.indexOf('/') >= 0) ? imp(arte) : img(arte);
  var l = em3d(M.layers.add(it)); l.name = o.nome || ('papel ' + arte); l.comment = 'papel';
  l.inPoint = Math.max(0, o.t0); l.outPoint = Math.min(M.duration, o.t1 || M.duration);
  var p = o.p, v = o.v || [0, 0, 0], a = o.a || [30, 20, 30], f = o.f || 0.35, r = o.r || [35, 25, 18], fa = o.fase == null ? (SEMENTE++) * 2.3 : o.fase;
  var es = o.esc || 50; S(l).setValue([es, es, es]);
  var ex = 'var t = time - ' + num(o.t0) + ', w = 2 * Math.PI * ' + num(f) + ', ph = ' + num(fa) + ';\n' +
    'var p = [' + num(p[0]) + ' + ' + num(v[0]) + ' * t + ' + num(a[0]) + ' * Math.sin(w * t + ph), ' +
    num(p[1]) + ' + ' + num(v[1]) + ' * t + ' + num(a[1]) + ' * Math.sin(2 * w * t + ph * 1.3), ' +
    num(p[2]) + ' + ' + num(v[2]) + ' * t + ' + num(a[2]) + ' * Math.cos(w * t + ph)];\n';
  var exr = function (eixo) {
    var base = eixo == 0 ? num(r[0]) + ' * Math.sin(w * t + ph + 1.2)' : (eixo == 1 ? (o.ry0 || 0) + ' + ' + num(o.gira || 0) + ' * t + ' + num(r[1]) + ' * Math.sin(w * t + ph)' : num(o.rz0 || 0) + ' - ' + num(r[2]) + ' * Math.cos(w * t + ph)');
    var s = 'var t = time - ' + num(o.t0) + ', w = 2 * Math.PI * ' + num(f) + ', ph = ' + num(fa) + ';\nvar v = ' + base + ';\n';
    if (o.alvo) { var ar = o.alvo.r || [0, 0, 0]; s += 'var u = Math.min(1, Math.max(0, (time - ' + num(o.alvo.t) + ') / ' + num(o.alvo.d * 0.6) + ')); u = u * u * (3 - 2 * u);\nv + (' + num(ar[eixo]) + ' - v) * u;'; }
    else s += 'v;';
    return s;
  };
  if (o.alvo) {
    ex += 'var u = Math.min(1, Math.max(0, (time - ' + num(o.alvo.t) + ') / ' + num(o.alvo.d) + ')); u = 1 - Math.pow(1 - u, 3);\n' +
      'var q = ' + vet(o.alvo.p) + ', v = Math.min(1, u * 1.25); [p[0] + (q[0] - p[0]) * v, p[1] + (q[1] - p[1]) * v, p[2] + (q[2] - p[2]) * v];';
  } else ex += 'p;';
  P(l).expression = ex; RX(l).expression = exr(0); RY(l).expression = exr(1); RZ(l).expression = exr(2);
  if (o.alvo && (o.alvo.esc != null || o.alvo.some)) {
    var ea = o.alvo.esc == null ? es : o.alvo.esc;
    var bat = o.alvo.batida ? ' var tb = time - ' + num(o.alvo.t + o.alvo.d * 0.8) + '; if (tb > 0 && tb < 0.3) s *= 1 + 0.06 * (1 - Math.floor(tb * 15) / 4.5);' : '';
    S(l).expression = 'var u = Math.min(1, Math.max(0, (time - ' + num(o.alvo.t) + ') / ' + num(o.alvo.d) + ')); u = u * u * (3 - 2 * u); var s = ' + es + ' + (' + ea + ' - ' + es + ') * u;' + bat + ' [s, s, s];';
    if (o.alvo.some) chaves(O(l), [[o.alvo.t + o.alvo.d * 0.75, 100], [o.alvo.t + o.alvo.d, 0]]);
  }
  if (o.entra !== false) chaves(O(l), [[o.t0, 0], [o.t0 + 0.12, o.opac || 100]]);
  PAPEIS.push(l);
  return l;
}
// redemoinho: a folha sai de p0, entra numa orbita em volta de c (raios rx/rz, w rad/s) subindo, e em tFim a orbita
// abre e joga a folha para fora do quadro
function orbita(arte, o) {
  var it = (arte.indexOf('/') >= 0) ? imp(arte) : img(arte);
  var l = em3d(M.layers.add(it)); l.name = o.nome || 'redemoinho'; l.comment = 'papel';
  l.inPoint = Math.max(0, o.t0); l.outPoint = Math.min(M.duration, o.t1);
  var es = o.esc || 20; S(l).setValue([es, es, es]);
  var ini = 'var t = time - ' + num(o.t0) + ', u = Math.min(1, t / ' + num(o.entra || 1.2) + '); u = u * u * (3 - 2 * u);\n' +
    'var ab = Math.max(0, time - ' + num(o.tFim || 999) + '), k = 1 + 2.2 * ab * ab;\n' +
    'var a = ' + num(o.ph) + ' + ' + num(o.w) + ' * t + ' + num(o.w) + ' * 0.8 * ab * ab;\n';
  P(l).expression = ini + 'var q = [' + num(o.c[0]) + ' + ' + num(o.rx) + ' * k * Math.cos(a), ' + num(o.c[1]) + ' - ' + num(o.sobe || 30) + ' * t + 26 * Math.sin(2 * a), ' + num(o.c[2]) + ' + ' + num(o.rz) + ' * k * Math.sin(a)];\n' +
    'q[2] = Math.min(q[2], ' + num(o.zMax == null ? -0.5 : o.zMax) + ');\nvar p0 = ' + vet(o.p0) + '; [p0[0] + (q[0] - p0[0]) * u, p0[1] + (q[1] - p0[1]) * u, p0[2] + (q[2] - p0[2]) * u];';
  RX(l).expression = ini + '40 * Math.sin(a * 1.3) * u;';
  RY(l).expression = ini + '(a * 57.3 + 90) * u;';
  RZ(l).expression = ini + '25 * Math.cos(a * 0.7);';
  chaves(O(l), [[o.t0, 0], [o.t0 + 0.15, 100]]);
  // volta inteira em volta das pessoas (06/10, "o carrossel nao da a volta"): a copia da frente so aparece com z na
  // frente delas; a de tras (z preso logo atras) fica num grupo 3D separado, abaixo de uma camada 2D, e as pessoas cobrem
  if (o.copia == 'frente') O(l).expression = 'value * (transform.position[2] < ' + num(o.limiar || -1.5) + ' ? 1 : 0);';
  if (o.copia == 'tras') O(l).expression = "value * (thisComp.layer('" + o.frenteNome + "').transform.position[2] >= " + num(o.limiar || -1.5) + ' ? 1 : 0);';
  PAPEIS.push(l); return l;
}
// separa o 3D em dois grupos: as camadas listadas ficam logo acima do fundo, abaixo de uma camada 2D vazia
function grupoDeTras(fundoL, camadas) {
  var sep = M.layers.addShape(); sep.name = 'SEPARADOR 2D (o que esta abaixo e renderizado atras de tudo)';
  sep.property('ADBE Root Vectors Group').addProperty('ADBE Vector Group');
  for (var i = 0; i < camadas.length; i++) camadas[i].moveBefore(fundoL);
  sep.moveBefore(camadas[0]);
  return sep;
}
// rajada: n folhas atravessando o ambiente (vento), sorteadas com semente fixa
function rajada(artes, n, o) {
  var s = o.semente || 7, i;
  function rnd() { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }
  for (i = 0; i < n; i++) {
    var z = o.z0 + (o.z1 - o.z0) * rnd(), t0 = o.t0 + (o.t1 - o.t0) * rnd(), d = (Z0 + z) / Z0;
    var dir = o.dir || 1, vel = (o.vel || 260) * (0.7 + 0.6 * rnd());
    var x0 = o.x != null ? o.x + (rnd() - 0.5) * (o.xs || 600) : (dir > 0 ? o.camX(t0) - 1100 * d : o.camX(t0) + 1100 * d);
    var y0 = (o.y0 || 300) + ((o.y1 || 800) - (o.y0 || 300)) * rnd();
    folha(artes[Math.floor(rnd() * artes.length)], {
      t0: t0, t1: t0 + (o.vida || 7), p: [x0, y0, z], v: [dir * vel, (o.vy || 25) * (rnd() - 0.3), (o.vz || 0) * (rnd() - 0.5)],
      a: [40 + 60 * rnd(), 18 + 30 * rnd(), 40 * rnd()], f: 0.22 + 0.3 * rnd(), r: [25 + 40 * rnd(), 30 + 50 * rnd(), 15 + 25 * rnd()],
      gira: (rnd() - 0.5) * (o.gira || 90), esc: (o.esc || 45) * (0.7 + 0.5 * rnd()), nome: (o.nome || 'rajada') + ' ' + i, rz0: (rnd() - 0.5) * 60
    });
  }
}

function brilhoNoVidro(nome, areas, x0, x1, per, fase, opac) {
  var l = M.layers.addShape(); l.name = nome; em3d(l, [0, 0, -0.35]); semLuz(l); l.blendingMode = BlendingMode.ADD;
  var g = l.property('ADBE Root Vectors Group').addProperty('ADBE Vector Group');
  g.property('ADBE Vectors Group').addProperty('ADBE Vector Shape - Rect').property('ADBE Vector Rect Size').setValue([170, 1700]);
  g.property('ADBE Vectors Group').addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue([1, 0.97, 0.9]);
  var gt = g.property('ADBE Vector Transform Group');
  gt.property('ADBE Vector Rotation').setValue(18);
  gt.property('ADBE Vector Position').expression = 'var u = ((time + ' + num(fase) + ') % ' + num(per) + ') / ' + num(per) + '; [' + num(x0) + ' + (' + num(x1 - x0) + ') * u, 560];';
  for (var i = 0; i < areas.length; i++) {
    var a = areas[i], mk = l.property('ADBE Mask Parade').addProperty('ADBE Mask Atom'), sh = new Shape();
    sh.vertices = [[a[0], a[1]], [a[2], a[1]], [a[2], a[3]], [a[0], a[3]]]; sh.closed = true; mk.property('ADBE Mask Shape').setValue(sh);
    mk.maskMode = MaskMode.ADD; mk.property('ADBE Mask Feather').setValue([6, 6]);
  }
  O(l).setValue(opac || 16);
  tenta('vidro desfoque', function () { FX(l).addProperty('ADBE Gaussian Blur 2').property(1).setValue(45); });
  return l;
}

// ---------------- luz para os papeis (o resto da cena nao recebe luz) ----------------
function luzes(corAmb, corDir, ia, id) {
  var la = M.layers.addLight('luz ambiente (so papeis)', [W / 2, H / 2]); la.lightType = LightType.AMBIENT;
  la.property('ADBE Light Options Group').property('ADBE Light Intensity').setValue(ia || 72);
  la.property('ADBE Light Options Group').property('ADBE Light Color').setValue(corAmb || [1, 0.96, 0.9]);
  var ld = M.layers.addLight('luz direcional (so papeis)', [W / 2, H / 2]); ld.lightType = LightType.PARALLEL;
  ld.property('ADBE Light Options Group').property('ADBE Light Intensity').setValue(id || 48);
  ld.property('ADBE Light Options Group').property('ADBE Light Color').setValue(corDir || [1, 0.9, 0.78]);
  P(ld).setValue([600, -900, -1200]); tr(ld).property('ADBE Anchor Point').setValue([2048, 576, 0]);
}
function materialPapeis() {
  for (var i = 0; i < PAPEIS.length; i++) {
    var mo = PAPEIS[i].property('ADBE Material Options Group');
    tenta('material', function () { mo.property('ADBE Accepts Lights').setValue(1); mo.property('ADBE Ambient Coefficient').setValue(100); mo.property('ADBE Diffuse Coefficient').setValue(55); mo.property('ADBE Specular Coefficient').setValue(0); });
  }
}

// ---------------- texto no mundo ----------------
// fontes: as instancias da EB Garamond e da Caveat variaveis nao aparecem no motor; usar as estaticas que gerei
var FONTE = { 'EBGaramond-BoldItalic': 'EBGEstatico-BoldItalic', 'EBGaramond-SemiBold': 'EBGEstatico-SemiBold', 'EBGaramond-Bold': 'EBGEstatico-Bold',
  'EBGaramond-SemiBoldItalic': 'EBGEstatico-SemiBoldItalic', 'Caveat-Bold': 'CaveatEstatico-Bold' };
function txt3d(nome, s, pos, o) {
  o = o || {}; if (FONTE[o.fonte || 'EBGaramond-BoldItalic']) o.fonte = FONTE[o.fonte || 'EBGaramond-BoldItalic'];
  var l = M.layers.addText(s); l.name = nome; var tp = l.property('ADBE Text Properties').property('ADBE Text Document'), td = tp.value;
  td.resetCharStyle(); td.fontSize = o.tam || 60; td.fillColor = o.cor || cor(246, 240, 226); td.applyFill = true; td.applyStroke = false;
  td.font = o.fonte || 'EBGaramond-BoldItalic'; td.tracking = o.esp || 0; td.justification = o.just || ParagraphJustification.LEFT_JUSTIFY;
  if (o.entrelinha) { td.autoLeading = false; td.leading = o.entrelinha; }
  if (o.contorno) { td.applyStroke = true; td.strokeColor = o.contorno[0]; td.strokeWidth = o.contorno[1]; td.strokeOverFill = false; }
  tp.setValue(td); if (tp.value.font != td.font) LOG.push('fonte pedida ' + td.font + ' -> o After usou ' + tp.value.font);
  em3d(l, pos); semLuz(l);
  if (o.rz) RZ(l).setValue(o.rz);
  return l;
}
// tinta de impresso no texto: borda aspera + fervura (deslocamento que muda a 10 qps)
function tintaImpressa(l, forca) {
  tenta('tinta impressa', function () {
    var re = FX(l).addProperty('ADBE Roughen Edges'); re.property('ADBE Roughen Edges-0002').setValue(forca || 1.6); re.property('ADBE Roughen Edges-0005').setValue(28);
    re.property('ADBE Roughen Edges-0009').expression = 'posterizeTime(' + Q + '); time * 240;';
  });
}
// letras que sobem da esquerda para a direita
function revela(l, t0, d, sobe) {
  var an = l.property('ADBE Text Properties').property('ADBE Text Animators').addProperty('ADBE Text Animator');
  an.property('ADBE Text Animator Properties').addProperty('ADBE Text Opacity').setValue(0);
  if (sobe) an.property('ADBE Text Animator Properties').addProperty('ADBE Text Position 3D').setValue([0, sobe, 0]);
  var sel = an.property('ADBE Text Selectors').addProperty('ADBE Text Selector');
  chaves(sel.property('ADBE Text Percent Start'), [[t0, 0], [t0 + d, 100, 30, 80]]);
  return l;
}
// palavra-chave no ar: faixa de marca-texto que corre (medida na fonte certa) + palavra que sobe letra por letra
function chave(nome, palavra, x, y, z, t0, t1, o) {
  o = o || {}; var d = (Z0 + z) / Z0;
  var l = txt3d(nome, palavra, [x, y, z], { tam: o.tam || 120, cor: o.cor || cor(38, 30, 22), just: ParagraphJustification.CENTER_JUSTIFY, fonte: o.fonte });
  S(l).setValue([d * 100, d * 100, 100]); tintaImpressa(l, 1.4);
  var r = l.sourceRectAtTime(t0 + 1, false);
  var w = r.width * d + 46, h = r.height * d * 0.66, cx = x + (r.left + r.width / 2) * d, cy = y + (r.top + r.height * 0.58) * d;
  var mk = M.layers.addShape(); mk.name = nome + ' (marca-texto)'; em3d(mk); semLuz(mk); mk.moveAfter(l);
  var g = mk.property('ADBE Root Vectors Group').addProperty('ADBE Vector Group');
  g.property('ADBE Vectors Group').addProperty('ADBE Vector Shape - Rect').property('ADBE Vector Rect Size').setValue([w, h]);
  g.property('ADBE Vectors Group').addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue(o.faixa || cor(242, 205, 92));
  A(mk).setValue([-w / 2, 0, 0]); P(mk).setValue([cx - w / 2, cy, z + 3]); RZ(mk).setValue(-0.8);
  tenta('faixa aspera', function () { var re = FX(mk).addProperty('ADBE Roughen Edges'); re.property('ADBE Roughen Edges-0002').setValue(6); re.property('ADBE Roughen Edges-0005').setValue(18); });
  chaves(S(mk), [[t0 + 0.06, [0, 100, 100]], [t0 + 0.42, [100, 100, 100], 20, 85]]);
  if (t1 != null && t1 < M.duration - 0.5) chaves(O(mk), [[t0, 92], [t1 - 0.9, 92, 40, 60], [t1, 0, 40, 60]]); else O(mk).setValue(92);
  revela(l, t0, 0.45, 26);
  if (t1 != null && t1 < M.duration - 0.5) chaves(O(l), [[t1 - 0.9, 100, 40, 60], [t1, 0, 40, 60]]);
  l.inPoint = Math.max(0, t0 - 0.05); mk.inPoint = l.inPoint;
  return l;
}
// traco a mao (pincel atomico no quadro, caneta no papel): trim path que corre
function traco(nome, pts, larg, c, t0, t1, z, liso) {
  var l = M.layers.addShape(); l.name = nome; em3d(l, [0, 0, z == null ? -0.4 : z]); semLuz(l);
  var g = l.property('ADBE Root Vectors Group').addProperty('ADBE Vector Group'), sh = new Shape(), zz = [];
  for (var i = 0; i < pts.length; i++) zz.push([0, 0]);
  sh.vertices = pts; sh.inTangents = zz; sh.outTangents = zz; sh.closed = false;
  g.property('ADBE Vectors Group').addProperty('ADBE Vector Shape - Group').property('ADBE Vector Shape').setValue(sh);
  var st = g.property('ADBE Vectors Group').addProperty('ADBE Vector Graphic - Stroke');
  st.property('ADBE Vector Stroke Color').setValue(c); st.property('ADBE Vector Stroke Width').setValue(larg);
  st.property('ADBE Vector Stroke Line Cap').setValue(2); st.property('ADBE Vector Stroke Line Join').setValue(2);
  var tm = l.property('ADBE Root Vectors Group').addProperty('ADBE Vector Filter - Trim');
  chaves(tm.property('ADBE Vector Trim End'), [[t0, 0], [t1, 100, 45, 70]]);
  if (!liso) tenta('traco aspero', function () { var re = FX(l).addProperty('ADBE Roughen Edges'); re.property('ADBE Roughen Edges-0002').setValue(1.4); re.property('ADBE Roughen Edges-0005').setValue(12); });
  return l;
}
function mao(nome, s, x, y, t0, d, o) {
  o = o || {};
  var l = txt3d(nome, s, [x, y, o.z == null ? -0.4 : o.z], { tam: o.tam || 44, fonte: o.fonte || 'Caveat-Bold', cor: o.cor || cor(34, 40, 52), rz: o.rz });
  revela(l, t0, d, 0); return l;
}
function retangulo(nome, w, h, c, pos) {
  var l = M.layers.addShape(); l.name = nome; em3d(l, pos); semLuz(l);
  var g = l.property('ADBE Root Vectors Group').addProperty('ADBE Vector Group');
  g.property('ADBE Vectors Group').addProperty('ADBE Vector Shape - Rect').property('ADBE Vector Rect Size').setValue([w, h]);
  g.property('ADBE Vectors Group').addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue(c);
  return l;
}

// ---------------- camera: dois nulos intercalados + camera de um no ----------------
function camera(chA, chB, foco, o) {
  o = o || {};
  var NA = M.layers.addNull(M.duration); NA.name = 'CAM A (viagem)'; NA.threeDLayer = true; A(NA).setValue([0, 0, 0]);
  var NB = M.layers.addNull(M.duration); NB.name = 'CAM B (respiro)'; NB.threeDLayer = true; A(NB).setValue([0, 0, 0]); NB.parent = NA; P(NB).setValue([0, 0, 0]);
  chaves(P(NA), chA); chaves(P(NB), chB);
  if (o.giroY) chaves(RY(NB), o.giroY);
  if (o.giroZ) chaves(RZ(NB), o.giroZ);
  var cam = M.layers.addCamera('CAMERA', [W / 2, H / 2]); cam.autoOrient = AutoOrientType.NO_AUTO_ORIENT; cam.parent = NB; P(cam).setValue([0, 0, 0]);
  var co = cam.property('ADBE Camera Options Group'); co.property('ADBE Camera Zoom').setValue(Z0);
  tenta('profundidade de campo', function () {
    co.property('ADBE Camera Depth of Field').setValue(1);
    if (o.focoZ) {   // foco = distancia ate o plano z que esta em foco (segue os empurroes da camera)
      var FN = M.layers.addNull(M.duration); FN.name = 'FOCO (z do que esta em foco)'; FN.threeDLayer = true; chaves(P(FN), o.focoZ);
      co.property('ADBE Camera Focus Distance').expression = "Math.max(60, thisComp.layer('" + FN.name + "').transform.position[2] - thisLayer.toWorld([0, 0, 0])[2]);";
    } else if (foco.length) chaves(co.property('ADBE Camera Focus Distance'), foco); else co.property('ADBE Camera Focus Distance').setValue(foco);
    co.property('ADBE Camera Aperture').setValue(o.abertura || 22); co.property('ADBE Camera Blur Level').setValue(100);
  });
  return { A: NA, B: NB, cam: cam };
}
// x da camera no tempo t a partir das chaves da viagem (para sortear papeis na frente dela)
function camX(chA) { return function (t) { var i; if (t <= chA[0][0]) return chA[0][1][0]; for (i = 1; i < chA.length; i++) if (t <= chA[i][0]) { var u = (t - chA[i - 1][0]) / (chA[i][0] - chA[i - 1][0]); return chA[i - 1][1][0] + (chA[i][1][0] - chA[i - 1][1][0]) * u; } return chA[chA.length - 1][1][0]; }; }

// posicao aproximada da camera no tempo t (soma dos dois nulos, interpolacao linear entre chaves)
function interp(ch, t) { var i, a, b; if (t <= ch[0][0]) return ch[0][1]; for (i = 1; i < ch.length; i++) if (t <= ch[i][0]) { var u = (t - ch[i - 1][0]) / (ch[i][0] - ch[i - 1][0]); u = u * u * (3 - 2 * u); a = ch[i - 1][1]; b = ch[i][1]; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; } return ch[ch.length - 1][1]; }
function camPos(CA, CB, t) { var a = interp(CA, t), b = interp(CB, t); return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
// ponto do mundo no plano z que cai no pixel (sx, sy) da tela no tempo t
function naTela(CA, CB, t, sx, sy, z) { var c = camPos(CA, CB, t), k = (z - c[2]) / Z0; return [c[0] + (sx - W / 2) * k, c[1] + (sy - H / 2) * k, z]; }
// palavra-chave no ar posta pela tela: cai em (sx, sy) no meio da fala, com tamanho de tela 'tam'
function chaveTela(nome, palavra, CA, CB, sx, sy, z, t0, t1, o) {
  o = o || {}; var tm = t0 + 0.6, p = naTela(CA, CB, tm, sx, sy, z), c = camPos(CA, CB, tm);
  o.tam = (o.tam || 110) * (z - c[2]) / Z0 / ((Z0 + z) / Z0);   // compensa a escala d que a chave() aplica
  return chave(nome, palavra, p[0], p[1], z, t0, t1, o);
}

// ---------------- oclusor da troca (pilastra / arquivo perto da lente) ----------------
function oclusor(arquivo, nome, chavesPos, ini, fim, esc, blur) {
  var l = em3d(M.layers.add(imp(arquivo))); l.name = nome; semLuz(l); S(l).setValue([esc || 560, esc || 560, 100]);
  chaves(P(l), chavesPos); l.inPoint = ini; l.outPoint = fim;
  tenta('oclusor desfoque', function () { FX(l).addProperty('ADBE Gaussian Blur 2').property(1).setValue(blur || 30); });
  return l;
}

// troca rapida: o objeto passa perto da lente em 0,32 s e cobre a tela inteira so no quadro do corte (sem tela chapada).
// lado 'entra' = fim da tira (vem da direita e cobre em tCobre); 'sai' = comeco da tira (cobre em 0 e sai pela esquerda).
function troca(arquivo, nome, CA, CB, lado, tCobre, o) {
  o = o || {}; var it = imp(arquivo), z = o.z || -900, Lt = o.largura || 2700, d = o.dur || 0.32;
  var l = em3d(M.layers.add(it)); l.name = nome; semLuz(l);
  var ta = lado == 'entra' ? tCobre - d : 0, tb = lado == 'entra' ? tCobre : d;
  var xa = lado == 'entra' ? W / 2 + Lt * 0.92 : W / 2, xb = lado == 'entra' ? W / 2 : W / 2 - Lt * 0.92;
  var pa = naTela(CA, CB, ta, xa, H / 2, z), pb = naTela(CA, CB, tb, xb, H / 2, z), c = camPos(CA, CB, tCobre);
  var esc = Lt * (z - c[2]) / Z0 / it.width * 100; S(l).setValue([esc, esc * (o.alto || 1.3), 100]);
  chaves(P(l), [[ta, pa, 33, 33, 0, 0], [tb, pb, 33, 33, 0, 0]]);
  // velocidade constante no corte (os dois lados batem)
  P(l).setInterpolationTypeAtKey(1, KeyframeInterpolationType.LINEAR, KeyframeInterpolationType.LINEAR);
  P(l).setInterpolationTypeAtKey(2, KeyframeInterpolationType.LINEAR, KeyframeInterpolationType.LINEAR);
  l.inPoint = Math.max(0, ta - 0.05); l.outPoint = Math.min(M.duration, tb + 0.05);
  if (o.rz) chaves(RZ(l), [[ta, o.rz], [tb, -o.rz]]);
  tenta('troca desfoque', function () { FX(l).addProperty('ADBE Gaussian Blur 2').property(1).setValue(o.blur || 10); });
  return l;
}

// ---------------- acabamento da tira (o do filme inteiro fica no filme.jsx) ----------------
function vida(o) {
  o = o || {};
  var luz = M.layers.addSolid(o.corLuz || cor(255, 190, 120), 'vazamento de luz', W, H, 1, M.duration); luz.blendingMode = BlendingMode.SCREEN; O(luz).setValue(o.luz || 7);
  tenta('vazamento fractal', function () {
    var fn = FX(luz).addProperty('ADBE Fractal Noise'); fn.property('ADBE Fractal Noise-0010').setValue(600);
    fn.property('ADBE Fractal Noise-0023').expression = 'time * 40';
    var t = FX(luz).addProperty('ADBE Tint'); t.property(1).setValue(cor(40, 20, 10)); t.property(2).setValue(o.corLuz || cor(255, 196, 130));
  });
  var po = M.layers.addSolid(cor(0, 0, 0), 'poeira na luz', W, H, 1, M.duration); po.blendingMode = BlendingMode.ADD; O(po).setValue(70);
  tenta('poeira', function () {
    var pw = FX(po).addProperty('CC Particle World');
    function q(n) { return pw.property('CC Particle World-' + n); }
    q('0004').setValue(o.poeira || 0.18); q('0005').setValue(9); q('0010').setValue(1.3); q('0011').setValue(0.55); q('0012').setValue(0.9);
    q('0016').setValue(0.025); q('0018').setValue(-0.003); q('0023').setValue(7);
    q('0024').setValue(0.010); q('0025').setValue(0.006); q('0026').setValue(60); q('0027').setValue(55);
    q('0029').setValue([1, 0.91, 0.77]); q('0030').setValue([1, 0.84, 0.63]);
  });
  if (o.filtro) {   // aquece/esfria a tira inteira para casar com as outras (solido em Luz suave)
    var aj = M.layers.addSolid(o.filtro, 'COR da tira (luz suave)', W, H, 1, M.duration); aj.blendingMode = BlendingMode.SOFT_LIGHT; O(aj).setValue(o.densidade || 20);
  }
}
function fecha(nome) {
  materialPapeis();
  for (var i = 1; i <= M.numLayers; i++) { try { M.layer(i).motionBlur = true; } catch (e) {} }
  app.project.save(ARQ);
  var flog = new File(RAIZ + '/ae/log.txt'); flog.open('w'); flog.writeln(LOG.join('\n') + '\nok ' + nome + ' (' + M.numLayers + ' camadas)'); flog.close();
}
