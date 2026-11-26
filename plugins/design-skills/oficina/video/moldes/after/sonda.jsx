// sonda.jsx - mede a pose de cada camera a cada 1/120 s (posicao no mundo = nulo A + nulo B) -> camera-ae.txt
var PASTA = (function () { return new File($.fileName).parent.fsName; })();
var C = null; for (var i = 1; i <= app.project.numItems; i++) if (app.project.item(i).name == 'FILME') C = app.project.item(i);
var f = new File(PASTA + '/camera-ae.txt'); f.open('w');
for (var i = 1; i <= C.numLayers; i++) {
  var l = C.layer(i); if (!(l instanceof CameraLayer)) continue;
  var b = l.parent, a = b.parent, pa = a.property('ADBE Transform Group').property('ADBE Position'), pb = b.property('ADBE Transform Group').property('ADBE Position');
  f.writeln('# ' + l.name + ' ' + l.inPoint + ' ' + l.outPoint);
  for (var t = l.inPoint; t < l.outPoint - 0.0001; t += 1 / 120) { var u = pa.valueAtTime(t, false), v = pb.valueAtTime(t, false); f.writeln(t.toFixed(4) + ' ' + (u[0] + v[0]).toFixed(2) + ' ' + (u[1] + v[1]).toFixed(2) + ' ' + (u[2] + v[2]).toFixed(2)); }
}
f.close(); 'ok';
