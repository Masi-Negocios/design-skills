#!/bin/zsh
# ver.sh "t1,t2,..." [colunas] [nome] : tira quadros do After nesses tempos e monta uma folha (cada quadro em 720 px)
D="${0:A:h}"; cd "$D"; rm -f quadros/q*.png; echo "$1" > quadros.txt
./rodar.sh quadros.jsx >/dev/null
n=$(echo "$1" | tr ',' '\n' | wc -l | tr -d ' '); col=${2:-3}
for i in {1..90}; do c=$(ls quadros/q*.png 2>/dev/null | wc -l | tr -d ' '); [ "$c" -ge "$n" ] && break; sleep 1; done; sleep 1.5
"${PYTHON:-python3}" - "$col" "${3:-folha}" <<'PY'
import sys, glob
from PIL import Image, ImageDraw
col=int(sys.argv[1]); fs=sorted(glob.glob('quadros/q*.png')); T=720
lin=(len(fs)+col-1)//col
A=round(T*Image.open(fs[0]).height/Image.open(fs[0]).width); sh=Image.new('RGB',(col*T+(col-1)*6, lin*A+(lin-1)*6),(40,40,40)); d=ImageDraw.Draw(sh)
for i,f in enumerate(fs):
    im=Image.open(f).convert('RGB'); im=im.resize((T,round(T*im.height/im.width)),Image.LANCZOS); x=(i%col)*(T+6); y=(i//col)*(A+6); sh.paste(im,(x,y))
    d.rectangle((x,y,x+92,y+26),fill=(0,0,0)); d.text((x+6,y+6),f.split('/q')[-1][:-4]+' s',fill=(255,255,255))
sh.save('quadros/_'+sys.argv[2]+'.jpg',quality=88); print('quadros/_'+sys.argv[2]+'.jpg', len(fs),'quadros')
PY
