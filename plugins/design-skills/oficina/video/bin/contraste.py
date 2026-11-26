# contraste.py <proj> [passo] — luminância (p75) e contraste do texto BRANCO nas faixas livres (alto, peito, legenda), por instante do filme cortado. Abaixo de ~3:1 o branco solto não lê: use placa, chip ou box.
import sys, json, numpy as np
from PIL import Image
p=sys.argv[1]; passo=float(sys.argv[2]) if len(sys.argv)>2 else 1.5
n=len([f for f in __import__('os').listdir(p+'/quadros-video') if f.endswith('.jpg')])
faixas={'alto 200-470':(200,470),'peito 1430-1560':(1430,1560),'leg 1560-1660':(1560,1660)}
def L(a):
    a=a/255.0; a=np.where(a<=0.04045,a/12.92,((a+0.055)/1.055)**2.4)
    return 0.2126*a[...,0]+0.7152*a[...,1]+0.0722*a[...,2]
t=0
while t*30<n:
    im=np.asarray(Image.open(f"{p}/quadros-video/{int(t*30)+1:05d}.jpg").convert('RGB')).astype(float)
    out=[]
    for k,(a,b) in faixas.items():
        l=L(im[a:b,90:990]); m=np.percentile(l,75)
        out.append(f"{k} L75={m:.2f} ({1.05/(m+0.05):.1f}:1)")
    print(f"cort {t:5.1f} | "+' | '.join(out)); t+=passo
