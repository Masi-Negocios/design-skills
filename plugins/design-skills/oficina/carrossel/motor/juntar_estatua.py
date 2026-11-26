"""Junta a foto da pessoa com a versão estátua dela (mesma pose, gerada A PARTIR da própria foto) como na capa
original do Altman (a régua, 05/10: "esse é o jeito certo"): o lado esquerdo da imagem é estátua clássica, a emenda
desce pelo meio do rosto e o mármore se mistura à pele numa faixa curta e macia; na pedra, poucas fissuras finas e
longas. Olhos e boca ficam humanos (zonas protegidas).

Reprovados em 05/10: pele inteira rachada e mosaico de lascas ("casca de ovo quebrado"); borda escura serrilhada
(papel rasgado). Nada de rede de rachaduras.

uso: python motor/juntar_estatua.py <base.png> <estatua.png> <saida.png> "x,y x,y ..." ["cx,cy,rx,ry ..."]
     1º grupo: a emenda, de cima para baixo (mármore à ESQUERDA); 2º grupo: elipses protegidas (olhos, boca).
"""
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

base_p, est_p, saida_p, pontos_s = sys.argv[1:5]
prot_s = sys.argv[5] if len(sys.argv) > 5 else ''
base = Image.open(base_p).convert('RGB')
est = Image.open(est_p).convert('RGB').resize(base.size, Image.LANCZOS)
W, H = base.size
rng = np.random.default_rng(5)

pts = [tuple(map(float, p.split(','))) for p in pontos_s.split()]
dens = []
for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
    n = max(2, int(np.hypot(x1 - x0, y1 - y0) / 6))
    for t in np.linspace(0, 1, n, endpoint=False):
        dens.append((x0 + (x1 - x0) * t, y0 + (y1 - y0) * t))
dens.append(pts[-1])
dens = np.array(dens)
# ondulação só de frequência baixa (a emenda é orgânica, não serrilhada)
dens[:, 0] += np.convolve(rng.normal(0, 1, len(dens)), np.ones(40) / 40, mode='same') * 60

poly = [(0, 0), (dens[0, 0], 0)] + [tuple(p) for p in dens] + [(dens[-1, 0], H), (0, H)]
m = Image.new('L', (W, H), 0)
ImageDraw.Draw(m).polygon(poly, fill=255)
mm = np.asarray(m.filter(ImageFilter.GaussianBlur(14))).astype(np.float32) / 255

prot = Image.new('L', (W, H), 0)
d = ImageDraw.Draw(prot)
for e in prot_s.split():
    cx, cy, rx, ry = map(float, e.split(','))
    d.ellipse((cx - rx, cy - ry, cx + rx, cy + ry), fill=255)
pp = np.asarray(prot.filter(ImageFilter.GaussianBlur(28))).astype(np.float32) / 255
mm = mm * (1 - pp)

# poucas fissuras: 5 linhas finas que nascem na emenda e entram na pedra
fis = Image.new('L', (W, H), 0)
fd = ImageDraw.Draw(fis)
for i in range(5):
    j = int(rng.uniform(.12, .75) * len(dens))
    x, y = dens[j]
    ang = np.pi + rng.uniform(-.7, .7)
    linha = [(x - 10, y)]
    for _ in range(int(rng.uniform(18, 40))):
        ang += rng.normal(0, .25)
        x += np.cos(ang) * 12
        y += np.sin(ang) * 12
        linha.append((x, y))
    fd.line(linha, fill=255, width=2)
fis = np.asarray(fis.filter(ImageFilter.GaussianBlur(.8))).astype(np.float32) / 255
fis *= (mm > .6)

a = np.asarray(base).astype(np.float32)
b = np.asarray(est).astype(np.float32)
out = a * (1 - mm[..., None]) + b * mm[..., None]
out = out * (1 - fis[..., None] * .5) + np.array([44, 38, 34]) * fis[..., None] * .5

fundo_cor = np.median(np.concatenate([a[:40, :40].reshape(-1, 3), a[:40, -40:].reshape(-1, 3)]), axis=0)
fundo = (np.abs(a - fundo_cor).sum(-1) < 40) & (np.abs(b - fundo_cor).sum(-1) < 40)
out[fundo] = a[fundo]
Image.fromarray(out.clip(0, 255).astype(np.uint8)).save(saida_p)
print(saida_p, (W, H))
