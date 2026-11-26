# medir-camera.py : gráfico de velocidade das câmeras do After (camera-ae.txt, da sonda.jsx) -> velocidade-ae.png
# Velocidade em px de tela por segundo (quadro de 2160): pan x zoom, e zoom em log x 2200. Reprova parada
# (abaixo de 28 px/s por 0,1 s ou mais) e corte descasado (um lado no pico e o outro não, ou diferença > 2,5x).
import numpy as np, sys
from PIL import Image, ImageDraw
Z0 = 3000.0; cams = []
for ln in open('camera-ae.txt').read().replace('\r', '\n').split('\n'):
    if not ln.strip(): continue
    if ln[0] == '#':
        p = ln[2:].rsplit(' ', 2); cams.append({'nome': p[0], 'ini': float(p[1]), 'fim': float(p[2]), 'd': []})
    else: cams[-1]['d'].append([float(v) for v in ln.split()])
cams.sort(key=lambda c: c['ini'])
DUR = max(c['fim'] for c in cams); probs = []
W, H, VM = 2600, 620, 9000
im = Image.new('RGB', (W, H), (27, 25, 21)); dr = ImageDraw.Draw(im)
X = lambda t: 30 + t / DUR * (W - 60); Y = lambda v: H - 40 - min(v, VM) / VM * (H - 80)
for k in range(0, int(DUR * 2) + 1):
    dr.line((X(k / 2), 20, X(k / 2), H - 40), fill=(60, 55, 48) if k % 2 else (95, 88, 78))
    if k % 4 == 0: dr.text((X(k / 2) + 3, H - 34), str(k), fill=(160, 150, 138))
bordas = []
for c in cams:
    d = np.array(c['d']); t = d[:, 0]; zoom = -Z0 / d[:, 3]
    dt = np.diff(t); vx = np.diff(d[:, 1]) * zoom[1:] / dt; vy = np.diff(d[:, 2]) * zoom[1:] / dt; vz = np.diff(np.log(zoom)) * 2200 / dt
    v = np.sqrt(vx ** 2 + vy ** 2 + vz ** 2); tm = t[1:]
    pts = [(X(a), Y(b)) for a, b in zip(tm, v)]; dr.line(pts, fill=(235, 107, 90), width=3)
    dr.line((X(c['ini']), 20, X(c['ini']), H - 40), fill=(233, 229, 220)); dr.text((X(c['ini']) + 4, 22), c['nome'].replace('CAM ', ''), fill=(233, 229, 220))
    # paradas
    lento = v < 28; ini = None
    for i, s in enumerate(list(lento) + [False]):
        if s and ini is None: ini = i
        if not s and ini is not None:
            if tm[i - 1] - tm[ini] >= 0.1: probs.append(f"PARADA {c['nome']} {tm[ini]:.2f}-{tm[i - 1]:.2f} s")
            ini = None
    pico = v.max(); med = np.median(v)
    print(f"{c['nome']:26s} {c['ini']:5.2f}-{c['fim']:5.2f}  pico {pico:7.0f}  mediana {med:6.0f}  min {v.min():5.0f}  entra {v[:3].mean():7.0f}  sai {v[-3:].mean():7.0f}")
    if pico < 2.5 * med: probs.append(f"SEM GRAFICO {c['nome']} pico {pico:.0f} mediana {med:.0f}")
    bordas.append((c['nome'], v[:3].mean(), v[-3:].mean(), pico))
for i in range(len(bordas) - 1):
    sai, ent = bordas[i][2], bordas[i + 1][1]; r = max(sai, ent) / max(1, min(sai, ent))
    if r > 2.5: probs.append(f"CORTE DESCASADO {bordas[i][0]} -> {bordas[i + 1][0]}: sai {sai:.0f}, entra {ent:.0f} px/s ({r:.1f}x)")
    if sai < 0.5 * bordas[i][3] and sai < 1500: probs.append(f"CORTE FORA DO PICO (saida) {bordas[i][0]}: sai {sai:.0f}, pico {bordas[i][3]:.0f}")
im.save('velocidade-ae.png')
print('\n'.join(probs) if probs else 'sem apontamentos'); print('velocidade-ae.png')
