# transcrever-mlx.py — fala -> palavras com tempo, no Apple Silicon (mlx-whisper).
# uso: .venv/bin/python bin/transcrever-mlx.py projetos/<nome> <video>
import json, sys, subprocess
from pathlib import Path
import mlx_whisper
proj = Path(sys.argv[1]); video = sys.argv[2]
wav = proj / "fala.wav"
if not wav.exists():
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", video, "-ac", "1", "-ar", "16000", str(wav)], check=True)
r = mlx_whisper.transcribe(str(wav), path_or_hf_repo="mlx-community/whisper-large-v3-turbo",
                           language="pt", word_timestamps=True,
                           initial_prompt=(sys.argv[3] if len(sys.argv) > 3 else "IA, leads, WhatsApp, CRM."))
pal = [{"p": w["word"].strip(), "i": round(w["start"], 3), "f": round(w["end"], 3)}
       for s in r["segments"] for w in s["words"]]
dur = float(subprocess.run(["ffmpeg", "-i", video], capture_output=True, text=True).stderr
            .split("Duration:")[1].split(",")[0].split(":")[-1]) + 60 * int(
            subprocess.run(["ffmpeg", "-i", video], capture_output=True, text=True).stderr
            .split("Duration:")[1].split(",")[0].split(":")[-2])
(proj / "palavras.json").write_text(json.dumps({"duracao": dur, "palavras": pal}, ensure_ascii=False, indent=0))
for s in r["segments"]:
    print(f"{s['start']:6.2f}-{s['end']:6.2f} {s['text']}")
