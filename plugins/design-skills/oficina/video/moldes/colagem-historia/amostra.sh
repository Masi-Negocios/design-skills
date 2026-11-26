#!/bin/zsh
# amostra.sh <projeto.aep> <comp> <a cada N quadros> <nome> [qualidade: melhor|rascunho] [ini] [fim]
# renderiza um quadro a cada N pelo aerender (motor sem interface) e monta a folha quadros/_<nome>.jpg
D="${0:A:h}"; cd "$D"; O="$D/quadros/amostra-$4"; rm -rf "$O"; mkdir -p "$O"
RS="Melhores configurações"; [ "$5" = "rascunho" ] && RS="Configurações de rascunho"
E=(); [ -n "$7" ] && E=(-e $7)
"/Applications/Adobe After Effects 2026/aerender" -project "$D/$1" -comp "$2" -s ${6:-0} "${E[@]}" -i $3 -RStemplate "$RS" \
  -OMtemplate "Sequência TIFF com alfa" -output "$O/q_[#####].tif" -mfr ON 90 > "$O/aerender.log" 2>&1
"${PYTHON:-python3}" - "$O" "$4" "$3" <<'PY'
import sys, glob
from PIL import Image, ImageDraw
O, nome, inc = sys.argv[1], sys.argv[2], int(sys.argv[3])
fs = sorted(glob.glob(O + '/q_*.tif'))
if not fs: print('sem quadros'); sys.exit(1)
T, col = 400, 4; lin = (len(fs) + col - 1) // col; A = round(T * 9 / 16)
sh = Image.new('RGB', (col * T + (col - 1) * 6, lin * A + (lin - 1) * 6), (40, 40, 40)); d = ImageDraw.Draw(sh)
for i, f in enumerate(fs):
    im = Image.open(f).convert('RGB').resize((T, A), Image.LANCZOS); x = (i % col) * (T + 6); y = (i // col) * (A + 6); sh.paste(im, (x, y))
    q = int(f.split('_')[-1][:-4]); d.rectangle((x, y, x + 70, y + 20), fill=(0, 0, 0)); d.text((x + 5, y + 4), f'{q / 30:.2f} s', fill=(255, 255, 255))
sh.save(f'{O}/../_{nome}.jpg', quality=88); print(f'quadros/_{nome}.jpg', len(fs), 'quadros')
PY
