# sessao.py <pasta de hastes> <video.mp4> <nome da sequência>  ->  premiere/_sessao.jsx (rodar com ./pr.sh _sessao.jsx)
# Monta a sessão de som no Premiere aberto (pela ponte com.exemplo.ponte): sequência a partir do vídeo, 7 faixas estéreo com
# nome (Narração, Música, Texto, Câmera e cortes, Impactos, Notas, Interface e imagem) e cada som como clipe no instante
# dele. O ganho e o pan já vêm dentro do clipe (som5.py); o reverb e o resto do acabamento são efeitos do Premiere
# (aplicados por efeitos.jsx).
import sys, json
from pathlib import Path
HD = Path(sys.argv[1]).resolve(); VID = Path(sys.argv[2]).resolve(); NOME = sys.argv[3]
FAIXAS = [('Narracao', ['voz']), ('Musica', ['musica']), ('Texto', ['texto']), ('Camera e cortes', ['camera', 'corte', 'whoosh', 'riser']),
          ('Impactos', ['impacto']), ('Notas', ['nota']), ('Interface e imagem', ['interface', 'imagem', 'erro', 'onda'])]
ev = json.load(open(HD / 'eventos.json')); itens = []; nomes = []
# clipes que se sobrepõem não cabem na mesma faixa (o overwrite corta o anterior): cada tipo ganha quantas faixas precisar
for nf, tipos in FAIXAS:
    if nf == 'Musica': nomes.append('Musica'); itens.append([len(nomes) - 1, 0.0, str(HD / '1 musica.wav')]); continue
    lanes = []
    for e in sorted([e for e in ev if e['tipo'] in tipos and e.get('arquivo')], key=lambda e: e['t']):
        a = max(0.0, e['t']); b = e['t'] + e['dur']
        k = next((j for j, fim in enumerate(lanes) if fim <= a - 0.02), None)
        if k is None: lanes.append(b); k = len(lanes) - 1
        else: lanes[k] = b
        itens.append([('__', nf, k), a, str(HD / e['arquivo'])])
    for k in range(len(lanes)): nomes.append(nf if len(lanes) == 1 else f'{nf} {k + 1}')
    for it in itens:
        if isinstance(it[0], tuple) and it[0][1] == nf: it[0] = nomes.index(nf if len(lanes) == 1 else f'{nf} {it[0][2] + 1}')
def js(s): return json.dumps(s).replace('\\u', '\\u')
jsx = '''// gerado por sessao.py
var NOME = %s, VID = %s, FAIXAS = %s, ITENS = %s;
var out = [];
function acha(caminho) {            // item do projeto por caminho; importa se faltar
  var r = app.project.rootItem;
  function busca(b) { for (var i = 0; i < b.children.numItems; i++) { var c = b.children[i]; if (c.type == 2) { var x = busca(c); if (x) return x; } else { try { if (c.getMediaPath() == caminho) return c; } catch (e) {} } } return null; }
  var it = busca(r); if (it) return it;
  app.project.importFiles([caminho], true, r, false);
  for (var w = 0; w < 40; w++) { it = busca(r); if (it) return it; $.sleep(250); }   // a importação termina depois (13/10: sequência saiu nula)
  return null;
}
var v = acha(VID);
if (!v) throw new Error('video nao importou: ' + VID);
for (var z = app.project.sequences.numSequences - 1; z >= 0; z--) if (app.project.sequences[z].name == NOME) app.project.deleteSequence(app.project.sequences[z]);
var seq = app.project.createNewSequenceFromClips(NOME, [v], app.project.rootItem);
app.project.activeSequence = seq; app.enableQE(); var qs = qe.project.getActiveSequence();
var falta = FAIXAS.length - seq.audioTracks.numTracks;
if (falta > 0) qs.addTracks(0, 0, falta, 1, seq.audioTracks.numTracks, 0, 0, 0);
for (var i = 0; i < FAIXAS.length; i++) { try { qs.getAudioTrackAt(i).setName(FAIXAS[i]); } catch (e) { out.push('nome ' + e); } }
var n = 0;
for (var k = 0; k < ITENS.length; k++) {
  var f = ITENS[k][0], t = ITENS[k][1], it = acha(ITENS[k][2]);
  if (!it) { out.push('nao achei ' + ITENS[k][2]); continue; }
  try { seq.audioTracks[f].overwriteClip(it, t); n++; } catch (e) { out.push('overwrite ' + e); }
}
var o = []; for (var i = 0; i < seq.audioTracks.numTracks; i++) o.push(seq.audioTracks[i].name + ': ' + seq.audioTracks[i].clips.numItems);
'sequencia ' + seq.name + ' | ' + n + ' clipes | ' + o.join(' ; ') + (out.length ? ' | avisos: ' + out.slice(0, 5).join(' / ') : '');
''' % (js(NOME), js(str(VID)), js(nomes), json.dumps(itens))
(Path(__file__).parent / '_sessao.jsx').write_text(jsx)
print(len(itens), 'clipes em', len(nomes), 'faixas ->', Path(__file__).parent / '_sessao.jsx')
