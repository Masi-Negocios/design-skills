"""Apara um recorte PNG no contorno do alfa (+6 px) e salva WebP. uso: python motor/aparar.py <entrada.png> <saida.webp>"""
import sys
import numpy as np
from PIL import Image
ent, sai = sys.argv[1], sys.argv[2]
im = Image.open(ent).convert('RGBA')
al = np.asarray(im)[..., 3]
ys, xs = np.where(al > 128)
c = im.crop((max(xs.min() - 6, 0), max(ys.min() - 6, 0), min(xs.max() + 7, im.width), min(ys.max() + 7, im.height)))
c.save(sai, 'WEBP', quality=90, alpha_quality=94, method=6)
print(sai, c.size)
