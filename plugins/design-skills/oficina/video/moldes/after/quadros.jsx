// salva quadros de conferencia: tempos em quadros.txt (segundos, separados por virgula)
var PQ = new File($.fileName).parent.fsName + '/quadros';
new Folder(PQ).create();
var C = null; for (var i = 1; i <= app.project.numItems; i++) if (app.project.item(i).name == 'FILME') C = app.project.item(i);
var arq = new File(new File($.fileName).parent.fsName + '/quadros.txt'), QT = [];
arq.open('r'); QT = eval('[' + arq.read() + ']'); arq.close();
for (var k = 0; k < QT.length; k++) { var t = QT[k], n = (t < 10 ? '0' : '') + t.toFixed(2); C.saveFrameToPng(t, new File(PQ + '/q' + n + '.png')); }
'ok';
