# montar4.py — quadros + voz + efeitos + música → mp4.
#
# Música (opcional, em projeto.json):
#   "musica": { "arquivo": "...mp3", "inicio": 12.0, "volume": -21, "abaixa": 11 }
#     inicio  segundo da faixa onde o vídeo começa
#     volume  nível da trilha em dB antes do ducking (≈ -20 fica "cama")
#     abaixa  quanto a trilha desce quando ela fala (dB, via sidechain)
# A voz controla o volume da música (sidechaincompress): fala → música
# desce; pausa → música volta. Fade de entrada e de saída.
#
# uso: .venv/bin/python bin/montar4.py projetos/<p> <saida.mp4> [--sem-musica] [--lento]
import json, sys, subprocess
from pathlib import Path

proj = Path(sys.argv[1]); saida = Path(sys.argv[2]); saida.parent.mkdir(parents=True, exist_ok=True)
cfg = json.loads((proj / "projeto.json").read_text())
FF = (__import__("shutil").which("ffmpeg") or str(Path.home() / ".local/bin/ffmpeg"))
PY = sys.executable
dur = json.loads((proj / "cortes.json").read_text())["duracao"] if (proj / "cortes.json").exists() else None

subprocess.run([PY, "bin/som.py", str(proj)], check=True)
voz = proj / "cru-cortado.mp4" if (proj / "cru-cortado.mp4").exists() else Path(cfg["video"])

ins = ["-framerate", "30", "-i", str(proj / "render/%05d.jpg"), "-i", str(voz), "-i", str(proj / "efeitos.wav")]
sys.path.insert(0, str(Path(__file__).parent))
from mix import grafo                      # a mesma cadeia que medir-som.py usa para medir
mus = cfg.get("musica")
if "--sem-musica" in sys.argv: mus = None
if mus:
    ins += ["-ss", str(mus.get("inicio", 0)), "-i", mus["arquivo"]]
f = grafo(mus, dur)

# medium: medido em 01/10 num filme de 45 s, 47 s contra 95 s do slow, mesmo crf e arquivo do mesmo tamanho
# (61,6 × 61,1 MB). --lento volta ao slow.
PRESET = "slow" if "--lento" in sys.argv else "medium"
args = [FF, "-v", "error", "-y", *ins, "-filter_complex", f, "-map", "0:v", "-map", "[a]",
        "-vf", "scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p",
        "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv",
        "-c:v", "libx264", "-preset", PRESET, "-crf", "17", "-maxrate", "24M", "-bufsize", "48M", "-profile:v", "high", "-c:a", "aac", "-b:a", "192k",
        "-movflags", "+faststart", "-shortest", str(saida)]
subprocess.run(args, check=True)
print("→", saida, f"{saida.stat().st_size / 1e6:.1f} MB")
