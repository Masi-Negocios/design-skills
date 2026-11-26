// 99-fim.jsx - marcadores de batida, trilha (audio/trilha.*), salva o .aep
ETAPA = 'fim';
(function () { var k, mk = M.markerProperty; for (k = 0; B(k) < DUR; k += 2) mk.setValueAtTime(B(k), new MarkerValue(k % 4 == 0 ? String(k) : '')); })();
(function () { var ex = ['wav', 'mp3', 'm4a'], i, f; for (i = 0; i < ex.length; i++) { f = new File(PASTA + '/audio/trilha.' + ex[i]); if (f.exists) { var a = M.layers.add(app.project.importFile(new ImportOptions(f))); a.name = 'trilha'; a.moveToEnd(); return; } } })();
app.endUndoGroup();
M.openInViewer();
app.project.save(new File(PASTA + '/' + (typeof SAIDA != 'undefined' && SAIDA ? SAIDA : CFG.nome + '.aep')));
'ok';
