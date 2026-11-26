#!/bin/zsh
# motor.sh <arquivo.jsx> : roda um script no motor SEM interface do After (o mesmo do aerender), para quando a interface
# esta presa num dialogo (tela bloqueada). Depende do Startup/claude-tarefa.jsx nas preferencias do After 26.5.
D="${0:A:h}"; S="${TMPDIR:-/tmp}/colagem-motor"
mkdir -p "$S"; J="${1:A}"; [ -f "$J" ] || J="$D/$1"; echo "$J" > "$S/tarefa.txt"; rm -f "$S/saida.txt" "$S/descarte.mp4"
"/Applications/Adobe After Effects 2026/aerender" -project "$D/como-nasceu-o-claude-A.aep" -comp FILME -s 0 -e 0 \
  -RStemplate "Configurações de rascunho" -OMtemplate "H.264 - Corresponder configurações de renderização - 15 Mbps" -output "$S/descarte.mp4" > "$S/aerender.log" 2>&1
[ -f "$S/saida.txt" ] && cat "$S/saida.txt" || { echo "a tarefa nao rodou"; tail -5 "$S/aerender.log"; }
[ -f "$S/tarefa.txt" ] && { echo "(tarefa nao consumida)"; rm -f "$S/tarefa.txt"; }
exit 0
