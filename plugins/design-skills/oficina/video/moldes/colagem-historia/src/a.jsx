// a.jsx - tira A (0 a 19,6 s): o corredor da OpenAI em 2020. v3 (06/10/2026) depois do "ta bem melhor":
// pessoas e Dario viram recorte de papel que ferve (o Dario troca entre fotos reais dele em stop-motion, sem pinos);
// o grafico mora no quadro ATRAS das pessoas; papel voando pelo corredor o tempo todo, a listagem de dados entrando
// no grafico em "dados e computadores" e a rajada que leva as folhas para o elevador em "saiu levando".
$.evalFile(new File($.fileName).parent.fsName + '/lib.jsx');
ETAPA = 'projeto'; projeto('tira-A');
novaComp('A corredor', 19.6);

ETAPA = 'fundo';
fundo(RAIZ + '/imagens/v2/A-fundo-limpo.png', 'FUNDO corredor (preenchimento generativo)');

// ---------------- o quadro branco: grafico e rotulos ATRAS das pessoas (z -0,4; pessoas em -1) ----------------
ETAPA = 'quadro';
traco('eixos', [[1700, 410], [1700, 640], [2100, 640]], 7, cor(34, 40, 52), 9.95, 10.7, -0.4);
var curva = [], i; for (i = 0; i <= 24; i++) { var u = i / 24; curva.push([1712 + u * 370, 628 - 205 * Math.pow(u, 2.6)]); }
traco('curva leis de escala', curva, 8, cor(36, 58, 96), 10.9, 12.9, -0.4);
mao('rotulo IA', 'IA', 1662, 440, 11.9, 0.3);
mao('rotulo dados', 'dados', 1760, 676, 14.2, 0.4);
mao('rotulo computadores', '+ computadores', 1880, 676, 14.84, 0.6);
var oa = txt3d('OpenAI no vidro', 'OpenAI', [290, 470, -0.3], { tam: 56, fonte: 'EBGaramond-SemiBold', esp: 160, just: ParagraphJustification.CENTER_JUSTIFY, cor: cor(236, 240, 236) });
O(oa).setValue(58); oa.blendingMode = BlendingMode.ADD;
var ano = txt3d('2020 no elevador', '2020', [3130, 205, -0.3], { tam: 62, fonte: 'EBGaramond-SemiBold', just: ParagraphJustification.CENTER_JUSTIFY, cor: cor(255, 120, 70) });
ano.blendingMode = BlendingMode.ADD; tenta('2020 brilho', function () { FX(ano).addProperty('ADBE Glo2'); });

// ---------------- as seis pessoas: recorte de papel fervendo, presas ao piso ----------------
ETAPA = 'pessoas';
var CX = [[1110, 300, 1433, 1010], [1446, 300, 1775, 1010], [1782, 300, 2080, 1010], [2085, 300, 2403, 1010], [2445, 300, 2764, 1010], [2752, 300, 3092, 1010]];
var T_NUM = function (k) { return 16.25 + k * 0.36; }, PES = [982, 981, 976, 979, 976, 976];
for (i = 0; i < 6; i++) {
  // o peso troca de perna em degrau; quem esta perto da hora do contador ajeita a caixa (gesto curto)
  colagem('pessoa ' + (i + 1), 'pessoa-' + (i + 1), CX[i], { z: -1, reflexo: 13, pe: PES[i], bal: 0.45 + 0.1 * (i % 3), per: 2.6 + 0.4 * i,
    gestos: [[T_NUM(i) - 0.2, 0], [T_NUM(i), 1.2, 30, 70], [T_NUM(i) + 0.5, 0, 40, 70]] });
  var nl = txt3d('numero ' + (i + 1), String(i + 1), [CX[i][0] + 0.48 * (CX[i][2] - CX[i][0]), 286, -3], { tam: 118, fonte: 'EBGaramond-SemiBold', just: ParagraphJustification.CENTER_JUSTIFY, cor: cor(244, 238, 222) });
  tintaImpressa(nl, 1.2);
  chaves(S(nl), [[T_NUM(i), [0, 0, 100]], [T_NUM(i) + 0.32, [108, 108, 100], 20, 80], [T_NUM(i) + 0.55, [100, 100, 100], 40, 60]]);
  chaves(O(nl), [[T_NUM(i), 0], [T_NUM(i) + 0.12, 100]]);
}

// ---------------- o Dario: fotos reais (Commons, CC BY 2.0) trocando em stop-motion ----------------
ETAPA = 'dario';
var dz = -900, dd = (Z0 + dz) / Z0;
var fd = imp(RAIZ + '/ae/seq/papel/dario/v00000.png', true, FPS);
var dario = em3d(M.layers.add(fd), [1297, 675, dz]); dario.name = 'DARIO (fotos reais trocando)'; semLuz(dario);
var dsc = 820 / fd.height * dd * 100; S(dario).setValue([dsc, dsc, 100]);
// [tempo, foto] 0 = TechCrunch 07, 1 = TechCrunch 01: troca nas tonicas da fala
var TROCA = [[0, 0], [1.16, 1], [2.68, 0], [4.84, 1], [6.12, 0], [7.82, 1], [9.14, 0], [10.84, 1], [12.32, 0]];
var tt = [], ff = []; for (i = 0; i < TROCA.length; i++) { tt.push(TROCA[i][0]); ff.push(TROCA[i][1]); }
dario.timeRemapEnabled = true; dario.outPoint = M.duration;
dario.property('ADBE Time Remapping').expression = 'var T = ' + vet(tt) + ', F = ' + vet(ff) + ', p = F[0];\n' +
  'for (var i = 0; i < T.length; i++) if (time >= T[i]) p = F[i];\nvar n = Math.floor(time * ' + Q + ');\n(p * 3 + (n % 3) + 0.01) / ' + FPS + ';';
P(dario).expression = 'posterizeTime(' + Q + '); seedRandom(Math.floor(time * ' + Q + '), true); value + [random(-1.2, 1.2), random(-1, 1), 0];';
RZ(dario).expression = 'posterizeTime(' + Q + '); seedRandom(Math.floor(time * ' + Q + ') + 9, true); random(-0.35, 0.35);';
tenta('dario cor', function () {
  var t = FX(dario).addProperty('ADBE Tint'); t.property(1).setValue(cor(46, 36, 26)); t.property(2).setValue(cor(242, 232, 210)); t.property(3).setValue(30);
  var ds = FX(dario).addProperty('ADBE Drop Shadow'); ds.property('ADBE Drop Shadow-0002').setValue(45); ds.property('ADBE Drop Shadow-0004').setValue(18); ds.property('ADBE Drop Shadow-0005').setValue(30);
});
var EX = 880, EY = 770;   // etiqueta embaixo, a esquerda do Dario (em cima ficam as palavras-chave)
var etq = retangulo('etiqueta Dario', 430, 104, cor(178, 73, 65), [EX, EY, dz + 10]); RZ(etq).setValue(-1.5);
tenta('etiqueta aspera', function () { var re = FX(etq).addProperty('ADBE Roughen Edges'); re.property('ADBE Roughen Edges-0002').setValue(5); re.property('ADBE Roughen Edges-0005').setValue(14); });
var en1 = txt3d('Dario Amodei', 'Dario Amodei', [EX - 193 * dd, EY - 6 * dd, dz + 9], { tam: 50 });
var en2 = txt3d('chefe de pesquisa', 'chefe de pesquisa da OpenAI', [EX - 193 * dd, EY + 32 * dd, dz + 9], { tam: 27, fonte: 'EBGaramond-SemiBold' });
var ETQ = [etq, en1, en2];
for (i = 0; i < 3; i++) { S(ETQ[i]).setValue([dd * 100, dd * 100, 100]); degraus(O(ETQ[i]), [[0, 0], [1.0, 100]]); }
chaves(RZ(etq), [[1.0, -9], [1.2, -1.5, 30, 80]]);

// ---------------- palavras-chave no ar ----------------
ETAPA = 'chaves';
chave('chave pediu demissao', 'pediu demiss\u00e3o', 905, 330, -520, 2.68, null, { tam: 104 });
chave('chave preocupado', 'preocupado', 905, 462, -520, 4.84, null, { tam: 118 });
// "com o que ELE MESMO tinha ajudado a descobrir": circulo vermelho a mao na cabeca do Dario + seta + "ele mesmo"
var circ = []; for (i = 0; i <= 34; i++) { var aa = -1.1 + i / 34 * 6.7; circ.push([1297 + 78 * Math.cos(aa) * (1 + 0.04 * Math.sin(3 * aa)), 560 + 92 * Math.sin(aa)]); }
traco('circulo no Dario', circ, 5, cor(200, 46, 40), 6.12, 7.25, -906, false);
traco('seta para o Dario', [[1100, 668], [1205, 600], [1180, 601], [1205, 600], [1194, 622]], 5, cor(200, 46, 40), 7.0, 7.75, -906, false);
var em = txt3d('ele mesmo', 'ele mesmo', [985, 712, -906], { tam: 66, fonte: 'Caveat-Bold', cor: cor(200, 46, 40), rz: -6 }); revela(em, 7.4, 0.7, 0);
S(em).setValue([55, 55, 100]);
chave('chave mais fortes', 'mais fortes', 1890, 800, -360, 12.68, null, { tam: 112 });

// ---------------- camera ----------------
ETAPA = 'camera';
var CA = [[0, [930, 576, -Z0]], [9.3, [1190, 576, -Z0], 40, 60], [11.0, [1880, 570, -Z0], 50, 88], [15.3, [1960, 572, -Z0], 40, 60],
  [17.0, [2640, 578, -Z0], 50, 88], [19.0, [2980, 576, -Z0], 40, 55], [19.6, [3150, 576, -Z0], 62, 33, 0, 900]];
var CB = [[0, [0, 8, 110]], [4.2, [0, -10, 200], 45, 70], [7.4, [-20, 6, 120], 45, 70], [9.9, [30, 0, 40], 50, 75], [12.4, [0, 8, 230], 45, 75],
  [16.1, [-20, -6, 70], 50, 75], [18.6, [0, -8, 180], 45, 75], [19.6, [40, 0, 240], 50, 40]];
var cam = camera(CA, CB, 0, { focoZ: [[0, [0, 0, -900]], [9.0, [0, 0, -900], 40, 60], [10.6, [0, 0, -1], 45, 75]] });
var CX_T = camX(CA);

// ---------------- papel voando ----------------
ETAPA = 'papeis';
luzes([1, 0.95, 0.86], [1, 0.88, 0.72], 74, 46);
var SOLTAS = ['folha-texto-0', 'folha-texto-1', 'folha-texto-2', 'folha-texto-3', 'folha-texto-4', 'folha-texto-5', 'folha-pautada-0', 'folha-pautada-1', 'folha-grafico-1',
  'retalho-00', 'retalho-01', 'retalho-02', 'retalho-03', 'retalho-04', 'retalho-05', 'retalho-06', 'retalho-07'];
// corrente de ar do corredor (da porta para o elevador), em varias profundidades
rajada(SOLTAS, 6, { t0: -3, t1: 18.5, z0: -950, z1: -80, y0: 220, y1: 880, vel: 190, vida: 10, camX: CX_T, semente: 11, esc: 22, nome: 'corrente' });
// duas folhas bem perto da lente (passam desfocadas na frente de tudo)
folha('folha-texto-2', { t0: 2.6, t1: 6.5, p: [400, 300, -1500], v: [340, 60, 0], a: [60, 40, 60], f: 0.3, r: [50, 60, 30], esc: 24, nome: 'perto da lente 1' });
folha('folha-pautada-1', { t0: 10.4, t1: 14, p: [1300, 760, -1450], v: [420, -50, 0], a: [60, 30, 60], f: 0.35, r: [40, 70, 25], esc: 24, nome: 'perto da lente 2' });
// "mais dados e computadores": a listagem e os graficos entram voando no quadro e somem dentro da curva
var DADOS = ['folha-numeros-0', 'folha-grafico-0', 'folha-numeros-2', 'folha-numeros-1', 'folha-grafico-1'];
for (i = 0; i < DADOS.length; i++) {
  var t0 = 13.55 + i * 0.3, zz = -500 - 90 * (i % 4), tx = 1790 + 26 * i, ty = 628 - 205 * Math.pow((tx - 1712) / 370, 2.6);
  folha(DADOS[i], { t0: t0, t1: t0 + 2.2, p: [CX_T(t0) - 1150 - 60 * (i % 3), 330 + 70 * (i % 5), zz], v: [120, 0, 0], a: [30, 40, 20], f: 0.5, r: [45, 70, 25], gira: 160,
    esc: 15, nome: 'dado ' + i, alvo: { t: t0 + 0.15, d: 1.1 + 0.05 * (i % 3), p: [tx, ty, -0.6], r: [0, 0, 0], esc: 3, some: true } });
}
// "saiu levando mais seis pessoas": de cada caixa escapa uma folha, e a rajada leva tudo para o elevador
for (i = 0; i < 6; i += 2) {
  var tb = 16.3 + i * 0.22, xb = CX[i][0] + 0.72 * (CX[i][2] - CX[i][0]);
  folha(SOLTAS[i % 6], { t0: tb, t1: 19.6, p: [xb, 640, -6], v: [330, -70, -60], a: [50, 30, 40], f: 0.4, r: [50, 50, 25], gira: 60, esc: 15, nome: 'da caixa ' + (i + 1) });
}

// ---------------- troca: a pilastra passa perto da lente ----------------
ETAPA = 'troca';
troca(RAIZ + '/ae/img/folha-texto-1.png', 'FOLHA perto da lente (troca para a B1)', CA, CB, 'entra', 19.55, { largura: 2600, alto: 1, rz: 6, blur: 7 });

// vida no cenario: brilho de luz passando devagar pelos vidros das portas e da divisoria
brilhoNoVidro('brilho nos vidros das portas', [[143, 205, 420, 901], [461, 205, 655, 901], [768, 195, 1014, 901]], -100, 1300, 6.5, 0, 18);
brilhoNoVidro('brilho no vidro da divisoria', [[2304, 266, 2877, 819]], 2150, 3050, 5.0, 2.0, 14);

ETAPA = 'acabamento';
vida({ luz: 7, poeira: 0.2 });
fecha('A corredor');
'ok';
