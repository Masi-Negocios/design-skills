// 10-exemplo.jsx - o MESMO filme do molde em pagina (moldes/filme-pagina), montado no After:
// 1 um mundo / uma camera / nunca parada  ->  chicote, corte pico com pico  ->
// 2 o pico / cai na / batida + ponto        ->  a camera ENTRA no ponto      ->
// 3 a camera entra / no elemento.           ->  recua ate o fim (sem fim morto)
// Cada plano e um mundo (nulo MUNDO) longe dos outros; cada um tem a sua camera (rig de dois nulos).
// Camera: q = [x, y, s] no mundo do plano; s = escala na tela (1 = tamanho real, 2 = zoom de 2x).
//   new Camera(nome, ini, fim, origemDoMundo).de(q) | .entra(qDe, q, dur)
//     .vai(tPico, q, dur)   gesto 50/90 com o pico de velocidade em tPico (ponha numa batida)
//     .deriva(q)            continuacao lenta no MESMO sentido ate o pico do gesto seguinte (a camera nunca para)
//     .sai(q, dur)          acelera e termina no pico, no fim da camera (o corte)
//     .monta()
ETAPA = 'exemplo';
var PAPEL = cor('#EFEBE4'), TINTA = cor('#171614'), LARANJA = cor('#FF5B2E');
function K(k) { return Fq(B(k)); }                      // corte sempre num quadro inteiro
// chip: retangulo com borda e texto centrado (o texto e filho do retangulo: o pop escala os dois)
function chip(nome, pai, cx, cy, s, fundo, tinta, t) {
  var tx = txt(nome + ' . texto', null, s, 0, 0, { tam: 118, peso: 700, cor: tinta, just: 'c' });
  var q = caixaDe(tx), w = q.width + 128, h = 190;
  var r = ret(nome, pai, cx, cy, w, h, fundo, 26); traco(r, TINTA, 5);
  tx.setParentWithJump(r); P(tx).setValue([0, 42, 0]);  // linha de base: o miolo das minusculas no centro
  pop(r, t, 0.7); tx.inPoint = Fq(t);
  return [cx, cy];
}

// ---------- 1 . um mundo. / uma camera. / nunca parada. ----------
if (faz(1)) {
  var O1 = [0, 0], m1 = mundo('1', O1);
  ret('fundo 1', m1, 960, 540, 9000, 7000, PAPEL);
  ret('escuro (o chicote termina nele)', m1, 2500 + 3500, 540, 7000, 7000, TINTA);
  var p1 = chip('chip um mundo', m1, 620, 305, 'um mundo.', PAPEL, TINTA, 0.05);
  var p2 = chip('chip uma camera', m1, 1290, 550, 'uma câmera.', TINTA, PAPEL, B(2) - 0.05);
  var p3 = chip('chip nunca parada', m1, 760, 795, 'nunca parada.', LARANJA, TINTA, B(3) - 0.05);
  new Camera('CAM 1', 0, K(6), O1).entra([p1[0], p1[1], 2.13], [p1[0], p1[1], 1.9], 0.9).deriva([p1[0] + 10, p1[1], 1.88])
    .vai(B(2), [p2[0], p2[1], 1.7], 0.75).deriva([p2[0] - 8, p2[1] + 10, 1.69])
    .vai(B(3), [p3[0], p3[1], 1.7], 0.7).deriva([p3[0] + 10, p3[1] - 6, 1.66])
    .vai(B(4.5), [960, 540, 1.0], 0.8).deriva([975, 540, 1.0])
    .sai([3360, 540, 1.0], 0.3).monta();                 // chicote para a direita, corta no pico em cima do escuro
}

// ---------- 2 . o pico / cai na / batida . (texto por linha, ancorado pela base) ----------
if (faz(2)) {
  var O2 = [20000, 0], m2 = mundo('2', O2), ALT = 250, X2 = 260, Y2 = 850;
  ret('fundo 2', m2, 960, 540, 12000, 7000, TINTA);
  // a pilha sobe uma linha antes de cada linha nova: a linha nova nasce sempre no mesmo ponto
  var pilha = nulo('pilha', m2, [X2, Y2]), quando = [B(7), B(8), B(9)], frases = ['o pico', 'cai na', 'batida'], wUlt = 0;
  for (var i = 0; i < 3; i++) {
    var l = txt('linha ' + (i + 1), pilha, frases[i].toUpperCase(), 0, i * ALT, { tam: 250, fam: 'Anton', cor: PAPEL });
    var wl = largura(l); wUlt = wl;                  // mede ANTES de mudar o inPoint
    masc(l, -20, -230, wl + 60, 300);                // a fenda: a linha sobe de dentro dela
    sobe(l, 4, quando[i] - 0.04, 0, 330, 0.55);
    l.inPoint = Fq(quando[i] - 0.04);
  }
  kf(P(pilha), [[quando[1] - 0.16, [X2, Y2, 0]], [quando[1] + 0.14, [X2, Y2 - ALT, 0], 'expo'],
                [quando[2] - 0.16, [X2, Y2 - ALT, 0], 'hold'], [quando[2] + 0.14, [X2, Y2 - 2 * ALT, 0], 'expo']]);
  // o ponto: colado no fim de BATIDA, na cor do plano seguinte; a camera centra nele e entra
  var px = X2 + wUlt + 36 + 90, py = Y2 - 116;           // no mundo, com a pilha ja no lugar final
  var ponto = eli('ponto', m2, px, py, 180, LARANJA); pop(ponto, B(9) + 0.28, 0.01);
  new Camera('CAM 2', K(6), K(13), O2).entra([960 - 2100, 540, 1.0], [960, 540, 1.0], 0.36).deriva([975, 520, 1.02])
    .vai(B(8), [990, 470, 1.06], 0.6).deriva([1000, 455, 1.08])
    .vai(B(9), [1020, 430, 1.12], 0.6).deriva([1030, 425, 1.14])
    .vai(B(11), [px, py, 2.2], 0.75).deriva([px, py, 2.3])
    .sai([px, py, 15.4], 0.32).monta();                 // entra no ponto: acelera e corta no pico
}

// ---------- 3 . a camera entra / no elemento. (o mundo que morava dentro do ponto) ----------
if (faz(3)) {
  var O3 = [40000, 0], m3 = mundo('3', O3);
  ret('fundo 3', m3, 960, 540, 12000, 7000, LARANJA);
  var a = txt('a camera entra', m3, 'A CÂMERA ENTRA', 960, 490, { tam: 200, fam: 'Anton', cor: TINTA, just: 'c' });
  masc(a, -1000, -190, 2000, 250); sobe(a, 4, K(13) - 0.13, 0, 280, 0.55);   // entra ~0,13 s antes do corte
  var b = txt('no elemento', m3, 'NO ELEMENTO.', 960, 700, { tam: 200, fam: 'Anton', cor: PAPEL, just: 'c' });
  masc(b, -1000, -190, 2000, 250); sobe(b, 4, B(15) - 0.04, 0, 280, 0.55); b.inPoint = Fq(B(15) - 0.04);
  var c = txt('assinatura', m3, 'filme montado no After por script', 960, 860, { tam: 46, peso: 600, cor: TINTA, just: 'c' });
  kf(O(c), [[B(17.5) + 0.1, 0], [B(17.5) + 0.6, 100, 'expo']]);
  new Camera('CAM 3', K(13), DUR, O3).entra([960, 470, 0.2], [960, 470, 1.0], 0.42).deriva([960, 480, 1.03])
    .vai(B(15), [960, 500, 1.1], 0.6).deriva([960, 510, 1.12])
    .vai(B(17.5), [960, 560, 0.92], 0.8).deriva([960, 575, 0.9]).monta();   // recua ate o ultimo quadro
}
