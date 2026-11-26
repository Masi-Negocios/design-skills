"""Tira a FRANJA e o HALO da borda das estátuas recortadas.

Medido em 16/09 na lâmina 16: o recorte veio de uma geração com fundo creme e o
alfa não cai a zero na borda, ele DESCE DEVAGAR por dezenas de pixels (a sombra
suave do fundo virou alfa parcial). Sobre o claro ninguém vê; sobre o café isso
vira um brilho em volta da figura e blocos retangulares onde a sombra era mais
densa.

Conserto, nesta ordem:
  1. corta o alfa com rampa CURTA (abaixo de `piso` some, acima de `teto` é
     sólido): o halo difuso desaparece e a silhueta continua com anti-aliasing;
  2. escurece 12% a faixa estreita que sobrou na borda, para o contorno não
     brilhar sobre o fundo escuro.

uso: python desfranjar.py <arquivo.webp> [piso] [teto]
"""
import sys

import numpy as np
from PIL import Image, ImageFilter

caminho = sys.argv[1]
piso = float(sys.argv[2]) if len(sys.argv) > 2 else 150.0
teto = float(sys.argv[3]) if len(sys.argv) > 3 else 225.0

im = Image.open(caminho).convert('RGBA')
a = np.asarray(im).astype(np.float32)
alfa = a[..., 3]

antes = int(((alfa > 8) & (alfa < 248)).sum())
novo = np.clip((alfa - piso) / (teto - piso), 0, 1) * 255
# um desfoque mínimo devolve o anti-aliasing que o corte duro tira
novo = np.asarray(Image.fromarray(novo.astype('uint8')).filter(ImageFilter.GaussianBlur(0.5))).astype(np.float32)

borda = (novo > 8) & (novo < 248)
rgb = a[..., :3]
rgb[borda] *= 0.88

saida = np.dstack([rgb, novo]).clip(0, 255).astype('uint8')
Image.fromarray(saida, 'RGBA').save(caminho, 'WEBP', quality=86, alpha_quality=90, method=6)
print(f'{caminho}: borda de {antes} px → {int(borda.sum())} px')
