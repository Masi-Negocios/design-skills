// efeitos4.jsx (reels exemplo v4; derivado de efeitos.jsx) - acabamento de som no Premiere (efeitos do próprio Premiere, por clipe), na sequência ativa montada por sessao.py.
// Faixa pelo prefixo do nome. Reverberação de estúdio com parâmetros normalizados (0 a 1, como o Premiere guarda):
//   Notas = sala grande e cauda longa ("notas com reverb"); Impactos = sala média; Câmera e Interface = sala pequena;
//   Texto = seco (a receita aprovada fica como ele ouviu); Narração = +5 dB, compressor de banda simples e um ar de sala.
app.enableQE();
var s = app.project.activeSequence, qs = qe.project.getActiveSequence(), LOGE = [];
var SALA = {
  'Notas':              { 'Tamanho da sala': 0.92, 'Decréscimo': 0.72, 'Largura': 1.0, 'Difusão': 0.85, 'Amortecimento': 0.35, 'Reflexões anteriores': 0.35, 'Nível de saída original': 0.72, 'Nível de saída úmido': 0.62, 'Corte de baixa frequência': 0.32 },
  'Impactos':           { 'Tamanho da sala': 0.75, 'Decréscimo': 0.45, 'Largura': 0.8, 'Difusão': 0.7, 'Amortecimento': 0.5, 'Nível de saída original': 0.8, 'Nível de saída úmido': 0.38, 'Corte de baixa frequência': 0.4 },
  'Camera e cortes':    { 'Tamanho da sala': 0.45, 'Decréscimo': 0.22, 'Largura': 0.9, 'Difusão': 0.6, 'Nível de saída original': 0.85, 'Nível de saída úmido': 0.22, 'Corte de baixa frequência': 0.45 },
  'Interface e imagem': { 'Tamanho da sala': 0.55, 'Decréscimo': 0.35, 'Largura': 0.9, 'Difusão': 0.7, 'Nível de saída original': 0.8, 'Nível de saída úmido': 0.32, 'Corte de baixa frequência': 0.4 },
  'Narracao':           { 'Tamanho da sala': 0.3, 'Decréscimo': 0.12, 'Largura': 0.5, 'Nível de saída original': 0.95, 'Nível de saída úmido': 0.07, 'Corte de baixa frequência': 0.5 }
};
var GANHO = {};   // reels exemplo v4: o nível já vem medido dentro de cada clipe (som4.py + medir4.py); aqui só o acabamento
function nivel(db) { return Math.pow(10, (db - 15) / 20); }   // o Premiere guarda 0 dB como 0,1778
function prefixo(n) { for (var k in SALA) if (n.indexOf(k) == 0) return k; for (var k in GANHO) if (n.indexOf(k) == 0) return k; return null; }
function poeEfeito(qitem, nome) { qitem.addAudioEffect(qe.project.getAudioEffectByName(nome)); }
function ultimo(clip, nome) { for (var j = clip.components.numItems - 1; j >= 0; j--) if (clip.components[j].displayName == nome) return clip.components[j]; return null; }
function ajusta(comp, valores) { var n = 0; for (var p = 0; p < comp.properties.numItems; p++) { var pr = comp.properties[p]; if (valores.hasOwnProperty(pr.displayName)) { pr.setValue(valores[pr.displayName], true); n++; } } return n; }
var conta = {};
for (var t = 0; t < s.audioTracks.numTracks; t++) {
  var tr = s.audioTracks[t], k = prefixo(tr.name); if (!k) continue;
  var qt = qs.getAudioTrackAt(t), q = 0;
  for (var i = 0; i < tr.clips.numItems; i++) {
    var c = tr.clips[i], qi = null;
    while (true) { var x = qt.getItemAt(q++); if (!x) break; if (x.type != 'Empty') { qi = x; break; } }
    if (!qi) { LOGE.push('sem item QE em ' + tr.name); break; }
    try {
      try { qi.removeEffects(); } catch (e) {}     // limpa o que ja tinha (rodar de novo nao empilha efeito)
      if (GANHO[k] !== undefined) { var vol = ultimo(c, 'Volume'); if (vol) vol.properties[1].setValue(nivel(GANHO[k]), true); }
      if (false) {
        poeEfeito(qi, 'Compactador de banda simples');
      }
      if (SALA[k]) { poeEfeito(qi, 'Reverberação de estúdio'); var rv = ultimo(c, 'Reverberação de estúdio'); if (rv) ajusta(rv, SALA[k]); }
      conta[k] = (conta[k] || 0) + 1;
    } catch (e) { LOGE.push(tr.name + ' clipe ' + i + ': ' + e); }
  }
}
var o = []; for (var k in conta) o.push(k + ': ' + conta[k]);
'efeitos aplicados | ' + o.join(' ; ') + (LOGE.length ? ' | avisos: ' + LOGE.slice(0, 4).join(' / ') : '');
