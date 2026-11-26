# ---------------------------------------------------------------
# medir-movimento.py — prova de que nada fica parado.
#
# Pega janelas de "repouso" (a peça já entrou, ainda não saiu) e
# mede, quadro a quadro, a caixa do elemento claro sobre o fundo:
# se a largura cresce e o centro anda, há câmera; se ficam iguais,
# é um slide. A mesma régua foi usada no vídeo de referência.
#
# uso: python bin/medir-movimento.py <video.mp4> [offset_s]
# ---------------------------------------------------------------
import imageio_ffmpeg, subprocess, numpy as np, os, sys, tempfile
from PIL import Image
sys.stdout.reconfigure(encoding="utf-8")

video = sys.argv[1]
off = float(sys.argv[2]) if len(sys.argv) > 2 else 0.0
exe = imageio_ffmpeg.get_ffmpeg_exe()

JANELAS = [  # nome, t0 (base do cru), duração, faixa y (de 960), limiar
    ("R$ 40,00 em repouso", 9.00, 0.30, 300, 700, 200),
    ("selos em repouso",   25.30, 0.30, 380, 600, 200),
    ("50% em repouso",     27.00, 0.30, 400, 700, 200),
    ("mosaico em repouso", 29.40, 0.30, 300, 900, 150),
    ("título em repouso",   6.40, 0.30, 420, 780, 215),
]

def seq(t0, dur):
    d = tempfile.mkdtemp()
    subprocess.run([exe, "-y", "-ss", f"{t0:.3f}", "-t", f"{dur:.3f}", "-i", video,
                    "-vf", "scale=540:960", "-start_number", "0", f"{d}/%03d.png"],
                   capture_output=True)
    return [np.asarray(Image.open(os.path.join(d, f)).convert("RGB")).astype(int)
            for f in sorted(os.listdir(d))]

def bbox(fr, lim, y0, y1):
    m = fr[y0:y1].min(axis=2) > lim
    ys, xs = np.nonzero(m)
    if len(ys) < 20: return None
    return xs.min() * 2, xs.max() * 2, (y0 + ys.min()) * 2, (y0 + ys.max()) * 2

for nome, t0, dur, y0, y1, lim in JANELAS:
    fr = seq(t0 + off, dur)
    caixas = [bbox(f, lim, y0, y1) for f in fr]
    caixas = [c for c in caixas if c]
    if len(caixas) < 3:
        print(f"{nome:22s} sem elemento claro na faixa"); continue
    l0 = caixas[0][1] - caixas[0][0]; l1 = caixas[-1][1] - caixas[-1][0]
    c0 = ((caixas[0][0] + caixas[0][1]) / 2, (caixas[0][2] + caixas[0][3]) / 2)
    c1 = ((caixas[-1][0] + caixas[-1][1]) / 2, (caixas[-1][2] + caixas[-1][3]) / 2)
    parados = sum(1 for a, b in zip(caixas, caixas[1:]) if a == b)
    print(f"{nome:22s} largura {l0:4d}->{l1:4d} ({(l1/l0-1)*100:+.1f}%)  "
          f"centro ({c0[0]:.0f},{c0[1]:.0f})->({c1[0]:.0f},{c1[1]:.0f})  "
          f"quadros idênticos ao anterior: {parados}/{len(caixas)-1}")
