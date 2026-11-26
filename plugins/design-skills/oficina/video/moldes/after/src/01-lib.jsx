// lib.jsx - biblioteca do filme montado no After por script (tirada do filme "So voce", exemplo, 01/10/2026, que montou e
// renderizou sem erro). Le CFG de 00-config.jsx. UM mundo por ambiente (nulo MUNDO), tudo plano 3D em z = 0; cada
// camera e de um no, filha de DOIS nulos com chaves intercaladas; corte = outra camera, a que sai termina no pico e a
// que entra comeca no pico. ARMADILHAS: arquivo so ASCII (o montar.mjs escapa os acentos); ternario encadeado sempre com
// parenteses; referencia de propriedade morre depois de addProperty no mesmo grupo.
var ETAPA = 'inicio';
var PASTA = (function () { return new File($.fileName).parent.fsName; })();
if (new File(PASTA + '/medidas.jsx').exists) $.evalFile(new File(PASTA + '/medidas.jsx'));   // PEC: medidas das pecas exportadas do HTML (opcional)
if (new File(PASTA + '/marca.jsx').exists) $.evalFile(new File(PASTA + '/marca.jsx'));       // MARCA: contorno da marca em poligonos (opcional)
var W = CFG.w, H = CFG.h, FPS = CFG.fps || 30, Z0 = 3000, DUR = CFG.dur;
function B(k) { return (CFG.fase || 0) + k * 60 / CFG.bpm; }      // instante da batida k (bpm e fase MEDIDOS no audio)
var VG = CFG.vg || 1, GD = CFG.gd || 1.5;     // VG encurta todos os gestos; GD = quanto a deriva anda      // v3: gestos 20% mais curtos e deriva com o dobro do percurso (ele pediu mais velocidade e viu "travadinhas")
function Fq(t) { return Math.round(t * FPS) / FPS; }
function cor(h) { return [parseInt(h.substr(1, 2), 16) / 255, parseInt(h.substr(3, 2), 16) / 255, parseInt(h.substr(5, 2), 16) / 255]; }
var BRUTO = cor('#EB6B5A'), TERRA = cor('#B24941'), BORDO = cor('#974841'), PESS = cor('#F1936F'), LINHO = cor('#E9E5DC'), TIT = cor('#1B1915'),
  SOFT = cor('#282420'), NOITE = cor('#14110E'), PAPEL = cor('#FBF9F5'), CREME = cor('#F4F1EA'), AREIA = cor('#F1EDE5'), CINZA = cor('#6B645B'), BRANCO = [1, 1, 1];
function faz(n) { if (typeof SOMENTE == 'undefined' || !SOMENTE) return true; for (var i = 0; i < SOMENTE.length; i++) if (SOMENTE[i] == n) return true; return false; }

// nunca fecha um projeto com mudanca sem salvar
if (app.project && app.project.dirty) throw new Error('Ha um projeto aberto com alteracao nao salva: salve ou feche antes de montar.');
app.newProject();
app.beginUndoGroup('filme');
var M = app.project.items.addComp('FILME', W, H, 1, DUR, FPS);
M.bgColor = cor(CFG.fundo || '#171614'); M.motionBlur = true; M.shutterAngle = 180; M.shutterPhase = -90; M.motionBlurSamplesPerFrame = 16; M.motionBlurAdaptiveSampleLimit = 32;
var PIMG = app.project.items.addFolder('imagens'), PPRE = app.project.items.addFolder('pre-composicoes');

// ---------------- utilitarios ----------------
ETAPA = 'util';
function tr(l) { return l.property('ADBE Transform Group'); }
function P(l) { return tr(l).property('ADBE Position'); }
function S(l) { return tr(l).property('ADBE Scale'); }
function O(l) { return tr(l).property('ADBE Opacity'); }
function A(l) { return tr(l).property('ADBE Anchor Point'); }
function RZ(l) { return tr(l).property('ADBE Rotate Z'); }
function FX(l) { return l.property('ADBE Effect Parade'); }
function V(l, g) { return l.property('ADBE Root Vectors Group').property(g || 1).property('ADBE Vectors Group'); }
function vida(l, a, b) { l.inPoint = Math.max(0, Fq(a)); l.outPoint = Math.min(DUR, Fq(b)); return l; }
function em3d(l, pai, pos) { l.threeDLayer = true; l.motionBlur = true; if (pai) l.setParentWithJump(pai); if (pos) P(l).setValue([pos[0], pos[1], 0]); return l; }
// k = escala do mundo (um ambiente que mora DENTRO de outro: a bola do "o", o botao que foi clicado)
function mundo(nome, Oxy, k) { var n = M.layers.addNull(DUR); n.name = 'MUNDO ' + nome; n.threeDLayer = true; A(n).setValue([0, 0, 0]); P(n).setValue([Oxy[0], Oxy[1], 0]); if (k) S(n).setValue([k * 100, k * 100, 100]); return n; }
function nulo(nome, pai, pos) { var n = M.layers.addNull(DUR); n.name = nome; n.threeDLayer = true; A(n).setValue([0, 0, 0]); if (pai) n.setParentWithJump(pai); P(n).setValue([pos[0], pos[1], pos.length > 2 ? pos[2] : 0]); return n; }

// chaves com curva de velocidade. lista = [[t, valor, modo]]; o modo descreve o trecho que CHEGA naquela chave:
// 'soco' (sai 50 / chega 90: pico cedo, cauda longa), 'expo' (dispara e assenta), 'sai' (acelera e termina no pico),
// 'entra' (comeca no pico e freia), 'suave', 'linear', 'hold'.
function dimsDe(p) { var t = p.propertyValueType; if (t == PropertyValueType.ThreeD_SPATIAL || t == PropertyValueType.TwoD_SPATIAL) return 1; if (t == PropertyValueType.ThreeD) return 3; if (t == PropertyValueType.TwoD) return 2; return 1; }
function espacial(p) { var t = p.propertyValueType; return t == PropertyValueType.ThreeD_SPATIAL || t == PropertyValueType.TwoD_SPATIAL; }
function reto(p, k) { if (!espacial(p)) return; var z = p.propertyValueType == PropertyValueType.ThreeD_SPATIAL ? [0, 0, 0] : [0, 0]; p.setSpatialAutoBezierAtKey(k, false); p.setSpatialContinuousAtKey(k, false); p.setSpatialTangentsAtKey(k, z, z); }
function eases(p, a, b, n, dt, inf) {
  var nd = dimsDe(p), out = [], i, mod = 0;
  if (!(a instanceof Array)) { a = [a]; b = [b]; }
  if (espacial(p)) { for (i = 0; i < a.length; i++) mod += (b[i] - a[i]) * (b[i] - a[i]); return [new KeyframeEase(n * Math.sqrt(mod) / dt, inf)]; }
  for (i = 0; i < nd; i++) out.push(new KeyframeEase(i < a.length ? n * (b[i] - a[i]) / dt : 0, inf));
  return out;
}
function kf(p, lista) {
  var i, k, n = lista.length, tin = [], tout = [], ein = [], eout = [];
  for (i = 0; i < n; i++) p.setValueAtTime(lista[i][0], lista[i][1]);
  for (i = 0; i < n; i++) { tin.push(KeyframeInterpolationType.LINEAR); tout.push(KeyframeInterpolationType.LINEAR); ein.push(null); eout.push(null); }
  for (i = 1; i < n; i++) {
    var m = lista[i][2] || 'soco', a = lista[i - 1][1], b = lista[i][1], dt = lista[i][0] - lista[i - 1][0];
    if (m == 'hold') { tout[i - 1] = KeyframeInterpolationType.HOLD; continue; }
    if (m == 'linear') continue;
    tout[i - 1] = KeyframeInterpolationType.BEZIER; tin[i] = KeyframeInterpolationType.BEZIER;
    if (m == 'soco') { eout[i - 1] = eases(p, a, b, 0, dt, 50); ein[i] = eases(p, a, b, 0, dt, 90); }
    else if (m == 'expo') { eout[i - 1] = eases(p, a, b, 0, dt, 12); ein[i] = eases(p, a, b, 0, dt, 92); }
    else if (m == 'suave') { eout[i - 1] = eases(p, a, b, 0, dt, 45); ein[i] = eases(p, a, b, 0, dt, 45); }
    else if (m == 'sai') { eout[i - 1] = eases(p, a, b, 0, dt, 62); ein[i] = eases(p, a, b, 3, dt, 33); }
    else if (m == 'entra') { eout[i - 1] = eases(p, a, b, 4, dt, 10); ein[i] = eases(p, a, b, 0, dt, 80); }
  }
  for (i = 0; i < n; i++) {
    k = p.nearestKeyIndex(lista[i][0]);
    var zero = eases(p, lista[i][1], lista[i][1], 0, 1, 33);
    p.setTemporalEaseAtKey(k, ein[i] || zero, eout[i] || zero);
    p.setInterpolationTypeAtKey(k, tin[i], tout[i]);
    reto(p, k);
  }
}
function e3(v) { return [v, v, 100]; }
// formas
function forma(nome, pai, pos) { var l = M.layers.addShape(); l.name = nome; l.property('ADBE Root Vectors Group').addProperty('ADBE Vector Group'); return em3d(l, pai, pos); }
function preenche(l, c, g) { var f = V(l, g).addProperty('ADBE Vector Graphic - Fill'); f.property('ADBE Vector Fill Color').setValue(c); return l; }
function corFill(l, g) { return V(l, g).property('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color'); }
function traco(l, c, larg, g) { var s = V(l, g).addProperty('ADBE Vector Graphic - Stroke'); s.property('ADBE Vector Stroke Color').setValue(c); s.property('ADBE Vector Stroke Width').setValue(larg); return l; }
function rSize(l, g) { return V(l, g).property('ADBE Vector Shape - Rect').property('ADBE Vector Rect Size'); }
function ret(nome, pai, cx, cy, w, h, c, raio) {
  var l = forma(nome, pai, [cx, cy]); V(l).addProperty('ADBE Vector Shape - Rect');
  rSize(l).setValue([w, h]); if (raio) V(l).property('ADBE Vector Shape - Rect').property('ADBE Vector Rect Roundness').setValue(raio);
  if (c) preenche(l, c); return l;
}
function eli(nome, pai, cx, cy, d, c) { var l = forma(nome, pai, [cx, cy]); V(l).addProperty('ADBE Vector Shape - Ellipse').property('ADBE Vector Ellipse Size').setValue([d, d]); if (c) preenche(l, c); return l; }
function eSize(l) { return V(l).property('ADBE Vector Shape - Ellipse').property('ADBE Vector Ellipse Size'); }
function anel(nome, pai, cx, cy, d, c, larg) { var l = forma(nome, pai, [cx, cy]); V(l).addProperty('ADBE Vector Shape - Ellipse').property('ADBE Vector Ellipse Size').setValue([d, d]); traco(l, c, larg); return l; }
// anel com brilho: o traco e uma copia desfocada por cima (o desfoque e em px de tela, depois da transformacao)
function anelBrilho(nome, pai, cx, cy, d, c, larg, ini, fim, forca) {
  var a = vida(anel(nome, pai, cx, cy, d, c, larg), ini, fim), b = vida(anel(nome + ' (brilho)', pai, cx, cy, d, c, larg * 2.4), ini, fim);
  FX(b).addProperty('ADBE Gaussian Blur 2').property('ADBE Gaussian Blur 2-0001').setValue(forca || 34);
  O(b).expression = '62 + 30 * Math.sin(time * 2.1 + ' + (d % 7) + ')'; b.blendingMode = BlendingMode.SCREEN; return [a, b];
}
function caminho(pts, fechado) { var s = new Shape(), z = [], i; for (i = 0; i < pts.length; i++) z.push([0, 0]); s.vertices = pts; s.inTangents = z; s.outTangents = z; s.closed = !!fechado; return s; }
function sombra(l, op, dist, suav) {
  var d = FX(l).addProperty('ADBE Drop Shadow');
  d.property('ADBE Drop Shadow-0001').setValue([0.1, 0.07, 0.05, 1]); d.property('ADBE Drop Shadow-0002').setValue(op * 2.55);
  d.property('ADBE Drop Shadow-0003').setValue(180); d.property('ADBE Drop Shadow-0004').setValue(dist); d.property('ADBE Drop Shadow-0005').setValue(suav); return l;
}
// os dois checks (caixa de 402 x 260, origem no centro)
function vistos(nome, pai, cx, cy, esc, c) {
  var l = M.layers.addShape(), pts = [[[20, 160], [95, 234], [261, 23]], [[188, 204], [202, 237], [382, 23]]], i; l.name = nome;
  for (i = 0; i < 2; i++) {
    l.property('ADBE Root Vectors Group').addProperty('ADBE Vector Group');
    V(l, i + 1).addProperty('ADBE Vector Shape - Group').property('ADBE Vector Shape').setValue(caminho(pts[i], false));
    traco(l, c, 34, i + 1);
    V(l, i + 1).property('ADBE Vector Graphic - Stroke').property('ADBE Vector Stroke Line Cap').setValue(2);
    V(l, i + 1).property('ADBE Vector Graphic - Stroke').property('ADBE Vector Stroke Line Join').setValue(2);
  }
  em3d(l, pai, [cx, cy]); A(l).setValue([201, 130, 0]); S(l).setValue(e3(esc * 100)); return l;
}
// texto de ponto: a origem da camada fica na linha de base. o = {tam, peso, cor, trk, just: 'c' | 'd', fam}
function fonte(o) { if (o.fam == 'Anton') return 'Anton-Regular'; var p = o.peso || 500; if (p >= 700) return 'Montserrat-Bold'; if (p >= 600) return 'Montserrat-SemiBold'; if (p >= 500) return 'Montserrat-Medium'; return 'Montserrat-Regular'; }
function estilo(l, o) {
  var p = l.property('ADBE Text Properties').property('ADBE Text Document'), d = p.value;
  d.resetCharStyle(); d.font = fonte(o); d.fontSize = o.tam; d.fillColor = o.cor || TIT; d.applyFill = true; d.applyStroke = false; d.tracking = o.trk || 0;
  if (o.lead) { d.autoLeading = false; d.leading = o.lead; }
  d.justification = o.just == 'c' ? ParagraphJustification.CENTER_JUSTIFY : (o.just == 'd' ? ParagraphJustification.RIGHT_JUSTIFY : ParagraphJustification.LEFT_JUSTIFY); p.setValue(d); return l;
}
function txt(nome, pai, s, x, y, o) { var l = M.layers.addText(s); estilo(l, o); l.name = nome; return em3d(l, pai, [x, y]); }
// texto em caixa (quebra sozinho): canto de cima a esquerda em (x0, y0)
function txtCaixa(nome, pai, s, x0, y0, larg, o) { var l = M.layers.addBoxText([larg, 3000], s); estilo(l, o); l.name = nome; em3d(l, pai, [x0 + larg / 2, y0 + 1500]); return l; }
function largura(l) { var q = l.sourceRectAtTime(0, false); return q.width; }
function caixaDe(l) { return l.sourceRectAtTime(0, false); }
// digitacao: o texto inteiro mora na camada (editavel); o controle Letras diz quantas aparecem. chaves = [[t, n], ...] (linear).
// O cursor e o caractere | no fim, piscando depois que para de digitar; some em tFim.
function digita(l, chaves, tFim, semCursor) {
  var sl = FX(l).addProperty('ADBE Slider Control'); sl.name = 'Letras';
  var p = FX(l).property('Letras').property(1), i;
  for (i = 0; i < chaves.length; i++) p.setValueAtTime(chaves[i][0], chaves[i][1]);
  var tUlt = chaves[chaves.length - 1][0];
  l.property('ADBE Text Properties').property('ADBE Text Document').expression =
    'n = Math.floor(effect("Letras")(1) + 0.001); t = "" + value; s = t.substr(0, n);\n' +
    'c = ' + (semCursor ? 'false' : '(time >= ' + chaves[0][0] + ' && time < ' + (tFim || 999) + ' && (time < ' + tUlt + ' || Math.floor((time - ' + tUlt + ') * 2.4) % 2 == 0))') + ';\n' +
    's + (c ? "|" : "")';
  return l;
}
// entra subindo por letra (1), palavra (3) ou linha (4), em cascata, com a curva expo; o corte fica por conta da mascara
function sobe(l, por, t0, passo, dy, dur) {
  dur = dur * 0.75;
  var an = l.property('ADBE Text Properties').property('ADBE Text Animators').addProperty('ADBE Text Animator');
  an.property('ADBE Text Animator Properties').addProperty('ADBE Text Position 3D').setValue([0, dy, 0]);
  var sel = l.property('ADBE Text Properties').property('ADBE Text Animators').property(1).property('ADBE Text Selectors').addProperty('ADBE Text Expressible Selector');
  sel.property('ADBE Text Range Type2').setValue(por);
  l.property('ADBE Text Properties').property('ADBE Text Animators').property(1).property('ADBE Text Selectors').property(1).property('ADBE Text Expressible Amount').expression =
    't = time - (' + t0 + ' + (textIndex - 1) * ' + passo + '); u = Math.min(1, Math.max(0, t / ' + dur + ')); e = u >= 1 ? 1 : 1 - Math.pow(2, -10 * u); v = 100 * (1 - e); [v, v, v]';
  return l;
}
// aparece por palavra com opacidade (a assinatura do fim)
function aparece(l, por, t0, passo, dur) {
  var an = l.property('ADBE Text Properties').property('ADBE Text Animators').addProperty('ADBE Text Animator');
  an.property('ADBE Text Animator Properties').addProperty('ADBE Text Opacity').setValue(0);
  var sel = l.property('ADBE Text Properties').property('ADBE Text Animators').property(1).property('ADBE Text Selectors').addProperty('ADBE Text Expressible Selector');
  sel.property('ADBE Text Range Type2').setValue(por);
  l.property('ADBE Text Properties').property('ADBE Text Animators').property(1).property('ADBE Text Selectors').property(1).property('ADBE Text Expressible Amount').expression =
    't = time - (' + t0 + ' + (textIndex - 1) * ' + passo + '); u = Math.min(1, Math.max(0, t / ' + dur + ')); v = 100 * (1 - u * u * (3 - 2 * u)); [v, v, v]';
  return l;
}
function masc(l, x, y, w, h) { var m = l.property('ADBE Mask Parade').addProperty('ADBE Mask Atom'); l.property('ADBE Mask Parade').property(l.property('ADBE Mask Parade').numProperties).property('ADBE Mask Shape').setValue(caminho([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], true)); return l; }
// imagens
var CACHE = {};
function footage(arq) { if (!CACHE[arq]) { CACHE[arq] = app.project.importFile(new ImportOptions(new File(PASTA + '/img/' + arq + '.png'))); CACHE[arq].parentFolder = PIMG; } return CACHE[arq]; }
// imagem com a largura w, ancora no centro (ou 'tl' canto de cima, 'b' centro da base); comp = pre-composicao (2D)
function img(nome, pai, arq, x, y, w, ancora, comp) {
  var it = footage(arq), l = (comp || M).layers.add(it), e = w / it.width * 100, an = [it.width / 2, it.height / 2]; l.name = nome;
  if (ancora == 'tl') an = [0, 0]; if (ancora == 'b') an = [it.width / 2, it.height];
  if (comp) { A(l).setValue(an); P(l).setValue([x, y]); S(l).setValue([e, e]); return l; }
  em3d(l, pai, null); A(l).setValue([an[0], an[1], 0]); P(l).setValue([x, y, 0]); S(l).setValue([e, e, 100]); return l;
}
// peca exportada do HTML (PNG em 2x): centro em (cx, cy), escala esc sobre o tamanho de CSS
function peca(n, pai, cx, cy, esc, nome, comp) { return img(nome || n, pai, 'p-' + n, cx, cy, PEC[n].w * (esc || 1), null, comp); }
// centro de uma sub-peca (ou area) dentro da peca-mae colocada com centro (cx, cy) e escala esc
function dentro(mae, n, cx, cy, esc, area) {
  var m = PEC[mae], q = area ? m.areas[n] : PEC[n]; esc = esc || 1;
  return { x: cx + (q.x + q.w / 2 - m.w / 2) * esc, y: cy + (q.y + q.h / 2 - m.h / 2) * esc, w: q.w * esc, h: q.h * esc };
}
// nasce estourando: escala de de% ate 104% e assenta, com opacidade; a camada so existe a partir de t
function pop(l, t, de, fim) {
  var e = S(l).value[0], d3 = S(l).value.length > 2; de = de || 0.6;
  function v(k) { return d3 ? [e * k, e * k, 100] : [e * k, e * k]; }
  kf(S(l), [[t, v(de)], [t + 0.13, v(1.05), 'expo'], [t + 0.24, v(1), 'suave']]);
  kf(O(l), [[t, 0], [t + 0.05, 100, 'linear']]);
  l.inPoint = Math.max(0, Fq(t)); if (fim) l.outPoint = Math.min(DUR, Fq(fim)); return l;
}
function some(l, t, d) { kf(O(l), [[t, O(l).valueAtTime(t, false)], [t + (d || 0.12), 0, 'linear']]); l.outPoint = Math.min(DUR, Fq(t + (d || 0.12)) + 1 / FPS); return l; }
// a marca (contorno em poligonos, furos por regra par-impar). letras: indices de MARCA (0 d, 1 o, 2 l, 3 n)
function marca(nome, pai, pos, c, letras) {
  var l = forma(nome, pai, pos), a, b, k;
  for (k = 0; k < letras.length; k++) { a = letras[k]; for (b = 0; b < MARCA[a].length; b++) V(l).addProperty('ADBE Vector Shape - Group').property('ADBE Vector Shape').setValue(caminho(MARCA[a][b], true)); }
  preenche(l, c); V(l).property('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Rule').setValue(2); return l;
}
// o ponteiro do mouse: a ponta fica em (x, y)
function ponteiro(pai, pontos, ini, fim, tam) {
  var l = img('ponteiro', pai, 'p-cursor', pontos[0][1][0], pontos[0][1][1], tam || 110, 'tl'), i, lista = [], it = footage('p-cursor');
  A(l).setValue([it.width * 0.22, it.height * 0.1, 0]);
  for (i = 0; i < pontos.length; i++) lista.push([pontos[i][0], [pontos[i][1][0], pontos[i][1][1], 0], pontos[i][2] || 'suave']);
  kf(P(l), lista); sombra(l, 30, 10, 26); return vida(l, ini, fim);
}
function clique(l, t) { var e = S(l).value[0]; kf(S(l), [[t - 0.07, e3(e)], [t, e3(e * 0.82), 'suave'], [t + 0.14, e3(e), 'expo']]); }

// ---------------- camera: um no, filha de dois nulos com chaves intercaladas ----------------
// pose = [cx, cy, zoom] no mundo do plano. de() parte parada; entra() nasce no pico e freia; vai() e o gesto com pico
// em tPico (sai 50 / chega 90); deriva() e a continuacao lenta, no mesmo sentido, ate o pico do gesto seguinte;
// sai() acelera e termina no pico, em cima do corte.
function Camera(nome, ini, fim, Oxy) { this.nome = nome; this.ini = Fq(ini); this.fim = Fq(fim); this.O = Oxy; this.seg = []; this.p0 = null; this.ult = null; }
Camera.prototype.pos = function (q) { return [this.O[0] + q[0], this.O[1] + q[1], -Z0 / q[2]]; };
Camera.prototype.de = function (q) { this.p0 = q; this.ult = q; return this; };
Camera.prototype.entra = function (qDe, q, dur) { this.p0 = qDe; this.seg.push({ t0: this.ini, t1: this.ini + dur, a: qDe, b: q, m: 'entra' }); this.ult = q; return this; };
Camera.prototype.vai = function (tPico, q, dur) { dur = dur * VG; var t0 = tPico - 0.32 * dur; this.seg.push({ t0: t0, t1: t0 + dur, a: this.ult, b: q, m: 'soco', pico: tPico }); this.ult = q; return this; };
Camera.prototype.deriva = function (q, g) { g = g || GD; var u = this.ult; q = [u[0] + (q[0] - u[0]) * g, u[1] + (q[1] - u[1]) * g, u[2] * Math.pow(q[2] / u[2], g)]; this.seg.push({ a: u, b: q, m: 'lin' }); this.ult = q; return this; };
Camera.prototype.sai = function (q, dur) { this.seg.push({ t0: this.fim - dur, t1: this.fim, a: this.ult, b: q, m: 'sai' }); this.ult = q; return this; };
Camera.prototype.monta = function () {
  var s = this.seg, i, j, n = 0, K = [[], []], acc = [this.pos(this.p0), [0, 0, 0]];
  function dist(a, b) { return Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1]) + (b[2] - a[2]) * (b[2] - a[2])); }
  // tempos das derivas: do fim do gesto anterior ate o pico do proximo gesto (ou o comeco da saida, ou o fim)
  for (i = 0; i < s.length; i++) if (s[i].m == 'lin') {
    s[i].t0 = i > 0 ? s[i - 1].t1 : this.ini; s[i].t1 = this.fim;
    for (j = i + 1; j < s.length; j++) if (s[j].m != 'lin') { s[i].t1 = s[j].m == 'soco' ? s[j].pico : s[j].t0; break; }
    if (s[i].t1 <= s[i].t0 + 0.02) s[i].t1 = s[i].t0 + 0.02;
  }
  // nulo de cada trecho: os gestos se alternam; a deriva fica no nulo do gesto que ela continua
  var g = -1;
  for (i = 0; i < s.length; i++) { if (s[i].m != 'lin') g++; s[i].n = g < 0 ? 1 : g % 2; }      // a deriva que abre o plano fica no nulo B: o primeiro gesto (nulo A) ja comeca por cima dela
  for (i = 0; i < s.length; i++) {
    var e = s[i], pa = this.pos(e.a), pb = this.pos(e.b), d = [pb[0] - pa[0], pb[1] - pa[1], pb[2] - pa[2]], mod = dist(pa, pb), dt = e.t1 - e.t0, k = K[e.n];
    var v0 = acc[e.n], v1 = [v0[0] + d[0], v0[1] + d[1], v0[2] + d[2]]; acc[e.n] = v1;
    var vd = 0; if (i + 1 < s.length && s[i + 1].m == 'lin') { var qa = this.pos(s[i + 1].a), qb = this.pos(s[i + 1].b); vd = dist(qa, qb) / (s[i + 1].t1 - s[i + 1].t0); }
    var k0, k1;
    if (k.length && Math.abs(k[k.length - 1].t - e.t0) < 0.001) k0 = k[k.length - 1]; else { k0 = { t: e.t0, v: v0, ei: [0, 33], eo: [0, 33] }; k.push(k0); }
    k1 = { t: e.t1, v: v1, ei: [0, 33], eo: [0, 33] }; k.push(k1);
    if (e.m == 'soco') { k0.eo = [k0.eo[0], 50]; k1.ei = [vd, 90]; }
    else if (e.m == 'lin') { k0.eo = [mod / dt, 20]; k1.ei = [mod / dt, 20]; }
    else if (e.m == 'entra') { k0.eo = [4 * mod / dt, 10]; k1.ei = [vd, 80]; }
    else if (e.m == 'sai') { var va = 0; if (i > 0 && s[i - 1].m == 'lin') va = dist(this.pos(s[i - 1].a), this.pos(s[i - 1].b)) / (s[i - 1].t1 - s[i - 1].t0); k0.eo = [va, 62]; k1.ei = [3 * mod / dt, 33]; }
  }
  var a = nulo(this.nome + ' . A', null, this.pos(this.p0)), b = nulo(this.nome + ' . B', a, [0, 0, 0]), nu = [a, b];
  for (j = 0; j < 2; j++) {
    var p = P(nu[j]), ks = K[j];
    for (i = 0; i < ks.length; i++) p.setValueAtTime(ks[i].t, ks[i].v);
    for (i = 0; i < ks.length; i++) {
      var ki = p.nearestKeyIndex(ks[i].t);
      p.setInterpolationTypeAtKey(ki, KeyframeInterpolationType.BEZIER, KeyframeInterpolationType.BEZIER);
      p.setTemporalEaseAtKey(ki, [new KeyframeEase(ks[i].ei[0], Math.max(0.1, ks[i].ei[1]))], [new KeyframeEase(ks[i].eo[0], Math.max(0.1, ks[i].eo[1]))]);
      reto(p, ki);
    }
  }
  var cam = M.layers.addCamera(this.nome, [W / 2, H / 2]); cam.autoOrient = AutoOrientType.NO_AUTO_ORIENT;
  cam.setParentWithJump(b); P(cam).setValue([0, 0, 0]);
  cam.property('ADBE Camera Options Group').property('ADBE Camera Zoom').setValue(Z0);
  vida(cam, this.ini, this.fim); vida(a, this.ini, this.fim); vida(b, this.ini, this.fim);
  CAMERAS.push(this);
  return cam;
};
var CAMERAS = [];

