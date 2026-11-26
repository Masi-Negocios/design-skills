# ---------------------------------------------------------------
# transcrever.py — vídeo -> palavras com tempo de entrada e saída.
#
# Roda local (openai-whisper + torch), sem chave de API nenhuma.
# É o passo que faz a legenda existir: sem timing por palavra não
# há legenda karaokê, só bloco de texto.
#
# uso: python bin/transcrever.py projetos/<nome>
# ---------------------------------------------------------------
import json, subprocess, sys, os
from pathlib import Path

proj = Path(sys.argv[1] if len(sys.argv) > 1 else "projetos/criador-streams")
cfg = json.loads((proj / "cenas.json").read_text(encoding="utf-8"))
video = cfg["video"]
modelo = cfg.get("modeloFala", "small")

import imageio_ffmpeg
exe = imageio_ffmpeg.get_ffmpeg_exe()
wav = proj / "fala.wav"
subprocess.run([exe, "-y", "-i", video, "-vn", "-ac", "1", "-ar", "16000", str(wav)],
               capture_output=True)

# duração real, para o render saber quantos quadros gerar
r = subprocess.run([exe, "-i", video], capture_output=True, text=True)
dur = None
for l in r.stderr.splitlines():
    if "Duration" in l:
        h, m, s = l.split("Duration:")[1].split(",")[0].strip().split(":")
        dur = int(h) * 3600 + int(m) * 60 + float(s)

import whisper
print(f"transcrevendo com whisper '{modelo}'...")
m = whisper.load_model(modelo)
res = m.transcribe(str(wav), language=cfg.get("idioma", "pt"),
                   word_timestamps=True, fp16=False)

palavras = []
for seg in res["segments"]:
    for w in seg.get("words", []):
        p = w["word"].strip()
        if not p:
            continue
        palavras.append({"p": p, "i": round(w["start"], 3), "f": round(w["end"], 3)})

(proj / "palavras.json").write_text(
    json.dumps({"duracao": round(dur, 3), "texto": res["text"].strip(), "palavras": palavras},
               ensure_ascii=False, indent=1), encoding="utf-8")
os.remove(wav)
print(f"{len(palavras)} palavras -> {proj / 'palavras.json'}")
print(res["text"].strip()[:400])
