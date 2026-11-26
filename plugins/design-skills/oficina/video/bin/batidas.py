# batidas.py — tempo (BPM) e batidas de uma música, para casar as trocas
# de tela com o ritmo. Também sugere o trecho mais "cheio" para começar.
#
# uso: .venv/bin/python bin/batidas.py <musica> [duracao-do-video]
import sys, subprocess, json
import numpy as np
from pathlib import Path

arq = sys.argv[1]
durv = float(sys.argv[2]) if len(sys.argv) > 2 else 50
FF = (__import__("shutil").which("ffmpeg") or str(Path.home() / ".local/bin/ffmpeg"))
SR = 22050
raw = subprocess.run([FF, "-v", "error", "-i", arq, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                     capture_output=True, check=True).stdout
x = np.frombuffer(raw, dtype=np.float32)
H = 512
n = len(x) // H
fr = x[: n * H].reshape(n, H)
# fluxo espectral: onde a energia cresce, há ataque
spec = np.abs(np.fft.rfft(fr * np.hanning(H), axis=1))
flux = np.maximum(0, np.diff(np.log1p(spec), axis=0)).sum(1)
flux = (flux - flux.mean()) / (flux.std() + 1e-9)
fps = SR / H
# BPM por autocorrelação entre 70 e 170
ac = np.correlate(flux, flux, "full")[len(flux) - 1:]
lags = np.arange(len(ac)) / fps
ok = (lags > 60 / 170) & (lags < 60 / 70)
per = lags[ok][np.argmax(ac[ok])]
bpm = 60 / per
# fase: melhor deslocamento da grade de batidas
passo = per * fps
fases = [flux[np.round(np.arange(f, len(flux), passo)).astype(int)].sum() for f in np.arange(0, passo, 1)]
f0 = np.argmax(fases) / fps
batidas = np.arange(f0, len(x) / SR, per)
# trecho mais cheio (energia RMS média maior) com a duração do vídeo
rms = np.sqrt((fr ** 2).mean(1))
jan = int(durv * fps)
if jan < len(rms):
    soma = np.convolve(rms, np.ones(jan), "valid")
    ini = np.argmax(soma[: max(1, len(soma))]) / fps
else:
    ini = 0.0
ini = float(batidas[np.argmin(np.abs(batidas - ini))])  # começa numa batida
out = {"bpm": round(float(bpm), 1), "periodo": round(float(per), 4), "sugestaoInicio": round(ini, 2),
       "batidas": [round(float(b), 3) for b in batidas]}
print(json.dumps({k: v for k, v in out.items() if k != "batidas"}))
Path(arq + ".batidas.json").write_text(json.dumps(out))
