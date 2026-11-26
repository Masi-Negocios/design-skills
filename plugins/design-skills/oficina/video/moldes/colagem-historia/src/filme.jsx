// filme.jsx - junta as quatro tiras (cada uma no seu projeto) no projeto como-nasceu-o-claude.aep e poe o acabamento
// de impresso por cima do filme inteiro: papel fervendo a 15 qps em Multiplicar, retícula presa a tela em Luz suave,
// grao, saturacao -15 e vinheta. O som final e mixado fora (ae/som.py), aqui vai so a narracao para conferir.
$.evalFile(new File($.fileName).parent.fsName + '/lib.jsx');
ETAPA = 'projeto'; projeto('como-nasceu-o-claude');
// v5 (06/10, "mais rapido, cortar o tempo sem fala"): a voz teve os silencios cortados e acelerou 1,12x; cada tira entra
// com remapeamento de tempo suave (tabela de ae/prep/tempo_v5.py), entao as imagens aceleram nos silencios sem pular.
$.evalFile(new File($.fileName).parent.fsName + '/_tempo-v6.jsx');
var FIM = 104.4, DURF = T5_FIM;
var TIRAS = [['tira-A', 'A corredor', 0, 19.55], ['tira-B1', 'B1 sala', 19.55, 36.35], ['tira-B2', 'B2 parede', 36.35, 64.35], ['tira-C', 'C dono', 64.35, FIM]];
function novo(tv) { for (var k = 1; k < T5_ANTIGO.length; k++) if (T5_ANTIGO[k] >= tv) { var u = (tv - T5_ANTIGO[k - 1]) / (T5_ANTIGO[k] - T5_ANTIGO[k - 1]); return T5_NOVO[k - 1] + u * (T5_NOVO[k] - T5_NOVO[k - 1]); } return T5_FIM; }
ETAPA = 'importar';
var comps = [];
for (var i = 0; i < TIRAS.length; i++) {
  var it = app.project.importFile(new ImportOptions(new File(RAIZ + '/ae/' + TIRAS[i][0] + '.aep')));
  it.name = TIRAS[i][0] + ' (projeto da tira)';
  var achou = null;
  for (var k = 1; k <= app.project.numItems; k++) { var x = app.project.item(k); if (x instanceof CompItem && x.name == TIRAS[i][1] && x.parentFolder && x.parentFolder.parentFolder == it) achou = x; }
  if (!achou) for (k = 1; k <= app.project.numItems; k++) { x = app.project.item(k); if (x instanceof CompItem && x.name == TIRAS[i][1]) achou = x; }
  comps.push(achou); LOG.push(TIRAS[i][1] + ': ' + (achou ? achou.duration : 'NAO ACHEI'));
}
ETAPA = 'filme';
PF = app.project.items.addFolder('fontes FILME'); CACHE = {};
M = app.project.items.addComp('FILME', W, H, 1, DURF, FPS); M.motionBlur = true; M.shutterAngle = 180; M.shutterPhase = -90; M.bgColor = cor(30, 26, 22);
for (i = 0; i < TIRAS.length; i++) {
  var l = M.layers.add(comps[i]); l.startTime = 0; l.motionBlur = true; l.name = TIRAS[i][1];
  var n0 = novo(TIRAS[i][2]), n1 = novo(TIRAS[i][3]);
  l.timeRemapEnabled = true; var trm = l.property('ADBE Time Remapping');
  var ts = [], vs = [];
  for (var k = 0; k < T5_NOVO.length; k++) if (T5_NOVO[k] >= n0 - 0.1 && T5_NOVO[k] <= n1 + 0.1) { ts.push(T5_NOVO[k]); vs.push(Math.min(comps[i].duration - 0.034, Math.max(0, T5_ANTIGO[k] - TIRAS[i][2]))); }
  var velhas = []; for (k = 1; k <= trm.numKeys; k++) velhas.push(trm.keyTime(k));
  trm.setValuesAtTimes(ts, vs);
  // tira as duas chaves que o After cria ao ligar o remapeamento (se nao caem numa das nossas)
  for (k = velhas.length - 1; k >= 0; k--) { var achou = false; for (var q = 0; q < ts.length; q++) if (Math.abs(ts[q] - velhas[k]) < 0.001) achou = true; if (!achou) trm.removeKey(trm.nearestKeyIndex(velhas[k])); }
  for (k = 1; k <= trm.numKeys; k++) trm.setInterpolationTypeAtKey(k, KeyframeInterpolationType.LINEAR, KeyframeInterpolationType.LINEAR);
  l.inPoint = n0; l.outPoint = n1; LOG.push(TIRAS[i][1] + ' entra ' + n0.toFixed(2) + ' sai ' + n1.toFixed(2) + ' (' + ts.length + ' chaves)');
  l.moveToEnd();
}
ETAPA = 'acabamento';
var fpap = imp(RAIZ + '/../motor/textura/papel-0.jpg', true, 15); fpap.mainSource.loop = 600;   // 6 quadros a 15 qps: 200 voltas acabavam em 80 s (a textura sumia no fim)
var pap = M.layers.add(fpap); pap.name = 'PAPEL fervendo (15 qps)'; pap.blendingMode = BlendingMode.MULTIPLY; O(pap).setValue(46); pap.outPoint = DURF;
var ret = M.layers.add(imp(RAIZ + '/../motor/textura/reticula.png')); ret.name = 'RETICULA presa a tela'; ret.blendingMode = BlendingMode.SOFT_LIGHT; O(ret).setValue(36); ret.outPoint = DURF;
var aj = M.layers.addSolid(cor(128, 128, 128), 'GRAO e cor', W, H, 1, DURF); aj.adjustmentLayer = true;
tenta('grao', function () { FX(aj).addProperty('ADBE Noise').property(1).setValue(2.6); });
tenta('saturacao', function () { FX(aj).addProperty('ADBE Color Balance (HLS)').property(3).setValue(-15); });
var vin = M.layers.addSolid(cor(18, 12, 8), 'VINHETA', W, H, 1, DURF); vin.blendingMode = BlendingMode.MULTIPLY; O(vin).setValue(42);
tenta('vinheta', function () {
  var mk = vin.property('ADBE Mask Parade').addProperty('ADBE Mask Atom'); var sh = new Shape(); var k = 0.5523;
  var cx = W / 2, cy = H / 2, rx = W * 0.62, ry = H * 0.66;
  sh.vertices = [[cx, cy - ry], [cx + rx, cy], [cx, cy + ry], [cx - rx, cy]];
  sh.inTangents = [[-rx * k, 0], [0, -ry * k], [rx * k, 0], [0, ry * k]]; sh.outTangents = [[rx * k, 0], [0, ry * k], [-rx * k, 0], [0, -ry * k]]; sh.closed = true;
  mk.property('ADBE Mask Shape').setValue(sh); mk.inverted = true; mk.property('ADBE Mask Feather').setValue([420, 420]);
});
tenta('narracao', function () { var v = M.layers.add(imp(RAIZ + '/narracao/narracao-v6.wav')); v.name = 'narracao (Kore) - so para conferir'; v.moveToEnd(); });
app.project.save(ARQ);
var flog = new File(RAIZ + '/ae/log.txt'); flog.open('w'); flog.writeln(LOG.join('\n') + '\nok FILME'); flog.close();
'ok';
