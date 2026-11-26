"""Tira resto de fundo NEUTRO (fumaça cinza) que ficou opaco num recorte de mármore quente.
Só apaga o que é neutro E está ligado ao fundo transparente (a sombra entre dobras do mármore fica).
uso: python tirar_fumaca.py <entrada.webp> <saida.webp> [limiar_calor]"""
import sys
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

ent, sai = sys.argv[1], sys.argv[2]
lim = float(sys.argv[3]) if len(sys.argv) > 3 else 14
im = Image.open(ent).convert('RGBA')
a = np.asarray(im).astype(np.float32)
r, g, b, al = a[..., 0], a[..., 1], a[..., 2], a[..., 3]
calor = r - b                      # mármore creme: ~25-45; fumaça cinza: < 12
neutro = (calor < lim) & (al > 8)
fundo = al <= 8
# região neutra que encosta no fundo transparente (cresce a partir dele)
semente = ndimage.binary_dilation(fundo, iterations=2) & neutro
lab, _ = ndimage.label(neutro)
ids = np.unique(lab[semente]); ids = ids[ids > 0]
apaga = np.isin(lab, ids)
apaga = ndimage.binary_closing(apaga, iterations=2)
novo = np.where(apaga, 0, al)
novo = np.asarray(Image.fromarray(novo.astype('uint8')).filter(ImageFilter.GaussianBlur(0.6))).astype(np.float32)
novo = np.minimum(novo, al)
print(f'{ent}: apagados {int(apaga.sum())} px de fundo neutro')
Image.fromarray(np.dstack([a[..., :3], novo]).clip(0, 255).astype('uint8'), 'RGBA').save(sai, 'WEBP', quality=88, alpha_quality=92, method=6)
