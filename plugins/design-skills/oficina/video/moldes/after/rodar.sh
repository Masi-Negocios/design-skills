#!/bin/zsh
# rodar.sh <arquivo.jsx> : roda no After ABERTO e mostra o erro com a etapa (DoScriptFile engole o erro sozinho).
# Precisa: After > Configuracoes > Scripts e expressoes > "Permitir que scripts gravem arquivos e acessem a rede".
D="${0:A:h}"; J="$D/$1"; E="$D/erro.txt"; rm -f "$E"
AE=$(ls -d /Applications/Adobe\ After\ Effects\ 20*/*.app(N) 2>/dev/null | grep -v -i render | sort | tail -1 | xargs -0 basename 2>/dev/null | sed 's/\.app$//')
[ -z "$AE" ] && { echo "não achei o After em /Applications"; exit 1; }
cat > "$D/_run.jsx" <<JSX
try { \$.evalFile("$J"); } catch (e) { var f = new File("$E"); f.open("w"); f.writeln(e.toString() + " | linha " + e.line + " | etapa " + (typeof ETAPA != "undefined" ? ETAPA : "?")); f.close(); }
JSX
osascript -e "with timeout of 1800 seconds" -e "tell application \"$AE\" to DoScriptFile \"$D/_run.jsx\"" -e "end timeout" >/dev/null
[ -f "$E" ] && { echo "ERRO:"; cat "$E"; } || echo "rodou sem erro ($AE)"
