# cortar.py — corte de respiros (jump cut) e preparo dos quadros.
#
# 1. mede a energia da fala a cada 20 ms; tudo que fica 24 dB abaixo do
#    nível da fala por >= 0,16 s é respiro/pausa e sai (com folga, para
#    não comer consoante)
# 2. monta o cru cortado (vídeo + áudio, corte seco no quadro)
# 3. extrai os quadros 1080x1920 e o fundo desfocado do box
#
# As cenas continuam escritas no tempo ORIGINAL da fala; o motor usa
# cortes.json para converter. Assim dá para ligar/desligar o corte sem
# reescrever roteiro.
#
# uso: .venv/bin/python bin/cortar.py projetos/<p> [--sem-corte]
import json, sys, subprocess, shutil, wave
from pathlib import Path
import numpy as np

proj = Path(sys.argv[1])
cfg = json.loads((proj / "projeto.json").read_text())
video = cfg["video"]
FF = (__import__("shutil").which("ffmpeg") or str(Path.home() / ".local/bin/ffmpeg"))
sem_corte = "--sem-corte" in sys.argv

wav = proj / "fala.wav"
with wave.open(str(wav)) as w:
    sr = w.getframerate()
    x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
dur = len(x) / sr

JAN = int(0.02 * sr)
n = len(x) // JAN
rms = np.sqrt((x[: n * JAN].reshape(n, JAN) ** 2).mean(1) + 1e-12)
db = 20 * np.log10(rms)
fala = np.percentile(db, 90)
limiar = fala - cfg.get("corteDb", 24)
# regra de ouro (bronca de 28/09): NUNCA cortar fala; na dúvida, não corta.
# Fala = qualquer quadro até 30 dB abaixo do nível da voz (pega sílaba final fraca),
# dilatada 0,2 s depois e 0,12 s antes. Só o silêncio que sobra (≥ 0,3 s) sai.
# limiar adaptado ao ruído do vídeo: 6 dB acima do chão (p10), nunca abaixo de −26 dB da voz
chao = np.percentile(db, 10)
limiar_fala = max(chao + 6, fala - cfg.get("corteDb", 26))
fala_q = db > limiar_fala
dil = fala_q.copy()
DEP, ANT = int(0.2 / 0.02), int(0.12 / 0.02)
for k in np.where(fala_q)[0]:
    dil[max(0, k - ANT): k + DEP + 1] = True
gaps = []
k = 0
while k < n:
    if not dil[k]:
        j = k
        while j < n and not dil[j]: j += 1
        a0, b0 = k * 0.02, j * 0.02
        if b0 - a0 >= cfg.get("corteMin", 0.3):
            gaps.append((a0, b0))
        k = j
    else:
        k += 1
# trechos que SAEM à força: tropeço, retake, repetição (conferidos no áudio)
for a, b in cfg.get("remover", []):
    gaps.append((a, b))
gaps.sort()

# trechos protegidos (ex.: vídeo tocando no monitor sem ninguém falando por cima)
manter = cfg.get("manter", [])
gaps = [(a, b) for a, b in gaps if not any(a < z and b > y for y, z in manter)]
if sem_corte: gaps = []

segs, t = [], float(cfg.get("inicio", 0.0))     # antes disso é tropeço/erro de começo
for a, b in gaps:
    if b <= t: continue                  # silêncio antes do início: já está fora
    if a > t: segs.append([round(t, 3), round(a, 3)])
    t = max(t, b)
if t < dur: segs.append([round(t, 3), round(dur, 3)])
# segmento curto demais vira piscada: junta com o vizinho
segs = [s for s in segs if s[1] - s[0] >= 0.1]
total = sum(b - a for a, b in segs)
(proj / "cortes.json").write_text(json.dumps({"segmentos": segs, "original": dur, "duracao": total}))
print(f"{len(gaps)} respiros cortados: {dur:.2f}s → {total:.2f}s (−{dur - total:.2f}s)")

# --- cru cortado -------------------------------------------------------
expr = "+".join(f"between(t,{a},{b})" for a, b in segs)
cru = proj / "cru-cortado.mp4"
subprocess.run([FF, "-v", "error", "-y", "-i", video,
    "-vf", f"select='{expr}',setpts=N/FRAME_RATE/TB,fps=30,scale=1080:1920:flags=lanczos",
    "-af", f"aselect='{expr}',asetpts=N/SR/TB",
    "-c:v", "libx264", "-crf", "12", "-preset", "fast", "-c:a", "aac", "-b:a", "256k", str(cru)], check=True)

for pasta in ("quadros-video", "quadros-fundo"):
    if (proj / pasta).exists(): shutil.rmtree(proj / pasta)
    (proj / pasta).mkdir()
# "grade" no projeto.json: filtro ffmpeg de cor/nitidez aplicado só nos quadros que vão para a tela (01/10, 4373:
# "a qualidade do vídeo tá ruim"). q:v 1 = JPEG máximo, a imagem ainda passa pelo print e pelo encode.
subprocess.run([FF, "-v", "error", "-y", "-i", str(cru), *(["-vf", cfg["grade"]] if cfg.get("grade") else []),
    "-q:v", "1", str(proj / "quadros-video/%05d.jpg")], check=True)
subprocess.run([FF, "-v", "error", "-y", "-i", str(cru), "-vf",
    "scale=270:480,gblur=sigma=14,eq=brightness=-0.18:saturation=0.8", "-q:v", "3",
    str(proj / "quadros-fundo/%05d.jpg")], check=True)
print("quadros:", len(list((proj / "quadros-video").glob("*.jpg"))))

# recorte da pessoa (texto atrás dela): Vision + média temporal de 3 quadros (a máscara
# oscilando entre quadros é o que fazia o texto "piscar" por cima do cabelo na v1)
if cfg.get("recorte"):
    for pasta in ("mascaras", "mascaras-alfa"):
        if (proj / pasta).exists(): shutil.rmtree(proj / pasta)
    subprocess.run(["swift", "bin/mascara.swift", str(proj / "quadros-video"), str(proj / "mascaras")], check=True,
                   capture_output=True)
    (proj / "mascaras-alfa").mkdir()
    subprocess.run([FF, "-v", "error", "-y", "-framerate", "30", "-i", str(proj / "mascaras/%05d.png"),
        "-f", "lavfi", "-i", "color=white:s=540x960:r=30", "-filter_complex",
        "[0:v]format=gray,tmix=frames=3:weights='1 2 1'[m];[1:v][m]alphamerge,format=rgba",
        "-frames:v", str(len(list((proj / "quadros-video").glob("*.jpg")))), str(proj / "mascaras-alfa/%05d.png")], check=True)
    print("máscaras:", len(list((proj / "mascaras-alfa").glob("*.png"))))

# bolha da câmera frontal: recorte ampliado 2,5x (lanczos + nitidez leve)
if cfg.get("pip"):
    x, y, w, h = cfg["pip"]["rect"]
    # para dentro: as quinas arredondadas da bolha original mostravam o fundo claro
    ins = cfg["pip"].get("inset", 14)
    x, y, w, h = x + ins, y + ins, w - 2 * ins, h - 2 * ins
    if (proj / "quadros-pip").exists(): shutil.rmtree(proj / "quadros-pip")
    (proj / "quadros-pip").mkdir()
    subprocess.run([FF, "-v", "error", "-y", "-i", str(cru), "-vf",
        f"crop={w}:{h}:{x}:{y},scale={round(w*2.5)}:{round(h*2.5)}:flags=lanczos,unsharp=5:5:0.55:5:5:0",
        "-q:v", "2", str(proj / "quadros-pip/%05d.jpg")], check=True)
    print("bolha:", len(list((proj / "quadros-pip").glob("*.jpg"))))
