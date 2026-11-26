// diagnostico.jsx : le o projeto aberto e lista o que esta quebrado, SEM mudar nada.
// Midia faltando, expressao com erro, expressao desligada pelo After depois de um erro.
// Rodar SO quando ele pedir (regra zero do After): zsh exemplo-prompt-motion/ae/rodar.sh <oficina>/ae/diagnostico.jsx
// Sai em diagnostico.txt ao lado deste arquivo. Ideia da checagem de expressionError: skill ae-extendscript (blixvip/skills, MIT).
// .jsx so ASCII: acento em \u00xx.
var DIAG_SAIDA = null, DIAG_LINHAS = [], DIAG_N = { expr: 0, erro: 0, desligada: 0, faltando: 0, comps: 0 };
try { DIAG_SAIDA = new File(new File($.fileName).parent.fsName + "/diagnostico.txt"); } catch (e) { DIAG_SAIDA = new File(Folder.temp.fsName + "/diagnostico.txt"); }

function diagLog(s) { DIAG_LINHAS.push(s); }

function diagProps(grupo, caminho, comp, camada) {
  var n = 0;
  try { n = grupo.numProperties; } catch (e) { return; }
  for (var i = 1; i <= n; i++) {
    var p = null;
    try { p = grupo.property(i); } catch (e) { continue; }
    if (!p) continue;
    var nome = caminho + " > " + p.name;
    if (p.propertyType === PropertyType.PROPERTY) {
      var temExpr = false;
      try { temExpr = p.canSetExpression && p.expression !== ""; } catch (e) {}
      if (!temExpr) continue;
      DIAG_N.expr++;
      var erro = "";
      try { erro = p.expressionError; } catch (e) {}
      var ligada = true;
      try { ligada = p.expressionEnabled; } catch (e) {}
      if (erro) { DIAG_N.erro++; diagLog("  ERRO      " + comp + " | " + camada + " | " + nome + "\n            " + erro); }
      else if (!ligada) { DIAG_N.desligada++; diagLog("  DESLIGADA " + comp + " | " + camada + " | " + nome); }
    } else {
      diagProps(p, nome, comp, camada);
    }
  }
}

app.beginSuppressDialogs();
var DIAG_PROJ = app.project.file ? app.project.file.fsName : "(projeto n\u00e3o salvo)";
for (var i = 1; i <= app.project.numItems; i++) {
  var it = app.project.item(i);
  if (it instanceof FootageItem && it.footageMissing) {
    DIAG_N.faltando++;
    diagLog("  FALTANDO  " + it.name + (it.file ? "  (" + it.file.fsName + ")" : ""));
  }
  if (!(it instanceof CompItem)) continue;
  DIAG_N.comps++;
  for (var j = 1; j <= it.numLayers; j++) {
    var L = it.layer(j);
    diagProps(L, L.name, it.name, L.name);
  }
}
app.endSuppressDialogs(false);

DIAG_SAIDA.encoding = "UTF-8";
DIAG_SAIDA.open("w");
DIAG_SAIDA.writeln("diagn\u00f3stico de " + DIAG_PROJ);
DIAG_SAIDA.writeln(DIAG_N.comps + " comps, " + DIAG_N.expr + " express\u00f5es: " + DIAG_N.erro + " com erro, " + DIAG_N.desligada + " desligadas; " + DIAG_N.faltando + " m\u00eddias faltando");
DIAG_SAIDA.writeln(DIAG_LINHAS.length ? DIAG_LINHAS.join("\n") : "  nada quebrado");
DIAG_SAIDA.close();
