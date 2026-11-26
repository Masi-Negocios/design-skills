# sons-do-mac.py — monta uma biblioteca inicial com os sons que já vêm no macOS.
# Converte para WAV 48 kHz 24 bits com pico em −6 dBFS (o formato que o motor espera), escreve assets/sons/catalogo.json
# (juntando com o que já existir) e, se ainda não houver, assets/sons/padrao.json.
# uso: .venv/bin/python bin/sons-do-mac.py
import json, shutil, subprocess, sys
from pathlib import Path

BIB = Path(__file__).resolve().parent.parent / "assets/sons"
SIS = Path("/System/Library")
CA = SIS / "Components/CoreAudio.component/Contents/SharedSupport/SystemSounds"
SONS = [  # (origem, destino, categoria, nota, uso)
    (SIS / "Sounds/Pop.aiff", "pop/pop.wav", "pop", 99, "elemento surgindo"),
    (SIS / "Sounds/Bottle.aiff", "pop/bottle.wav", "pop", 99, "elemento surgindo"),
    (SIS / "Sounds/Tink.aiff", "clique/tink.wav", "clique", 91, "tique leve"),
    (SIS / "Sounds/Morse.aiff", "clique/morse.wav", "clique", 99, "clique/tique"),
    (CA / "system/Screen Capture.aif", "clique/screen-capture.wav", "clique", 99, "print/foto (obturador)"),
    (SIS / "Sounds/Glass.aiff", "sino/glass.wav", "sino", 99, "check/sucesso"),
    (SIS / "Sounds/Ping.aiff", "sino/ping.wav", "sino", 99, "check/sucesso"),
    (SIS / "Sounds/Hero.aiff", "notificacao/hero.wav", "notificacao", 100, "conquista/sucesso"),
    (SIS / "Sounds/Blow.aiff", "notificacao/blow.wav", "notificacao", 100, "aviso suave"),
    (SIS / "Sounds/Submarine.aiff", "notificacao/submarine.wav", "notificacao", 100, "aviso/sonar"),
    (SIS / "Sounds/Purr.aiff", "notificacao/purr.wav", "notificacao", 99, "aviso suave"),
    (SIS / "Sounds/Frog.aiff", "notificacao/frog.wav", "notificacao", 99, "aviso curto"),
    (SIS / "Sounds/Sosumi.aiff", "notificacao/sosumi.wav", "notificacao", 99, "aviso"),
    (CA / "system/Volume Mount.aif", "notificacao/volume-mount.wav", "notificacao", 100, "conectar/ativar"),
    (SIS / "Sounds/Funk.aiff", "erro/funk.wav", "erro", 100, "erro/risco"),
    (SIS / "Sounds/Basso.aiff", "erro/basso.wav", "erro", 99, "erro/risco"),
    (CA / "finder/empty trash.aif", "papel/empty-trash.wav", "papel", 98, "amassar/limpar"),
    (CA / "dock/drag to trash.aif", "papel/drag-to-trash.wav", "papel", 96, "jogar fora/descartar"),
]
PADRAO = {"pop": ["biblioteca/pop/pop.wav", "biblioteca/pop/bottle.wav"], "tick": ["biblioteca/clique/tink.wav"],
          "clique": ["biblioteca/clique/tink.wav"], "papel": ["biblioteca/papel/drag-to-trash.wav"],
          "erro": ["biblioteca/erro/basso.wav", "biblioteca/erro/funk.wav"], "moeda": ["biblioteca/sino/glass.wav"],
          "sucesso": ["biblioteca/sino/ping.wav", "biblioteca/sino/glass.wav"]}

ff = shutil.which("ffmpeg")
if not ff: sys.exit("falta o ffmpeg (brew install ffmpeg)")
if not SIS.exists(): sys.exit("este script é para macOS: os sons vêm de /System/Library")

arq_cat = BIB / "catalogo.json"
cat = json.loads(arq_cat.read_text()) if arq_cat.exists() else {"formato": "WAV 48 kHz 24-bit, pico -6 dBFS", "sons": []}
if isinstance(cat, list): cat = {"sons": cat}
tem = {x["arquivo"] for x in cat["sons"]}
novos = 0
for origem, destino, categoria, nota, uso in SONS:
    if not origem.exists(): print("não achei no sistema:", origem.name); continue
    saida = BIB / "biblioteca" / destino
    saida.parent.mkdir(parents=True, exist_ok=True)
    pico = subprocess.run([ff, "-hide_banner", "-i", str(origem), "-af", "volumedetect", "-f", "null", "-"],
                          capture_output=True, text=True).stderr
    maximo = next((float(l.split("max_volume:")[1].split("dB")[0]) for l in pico.splitlines() if "max_volume:" in l), 0.0)
    subprocess.run([ff, "-v", "error", "-y", "-i", str(origem), "-af", f"volume={-6.0 - maximo:.2f}dB",
                    "-ar", "48000", "-c:a", "pcm_s24le", str(saida)], check=True)
    rel = f"biblioteca/{destino}"
    if rel not in tem:
        cat["sons"].append({"arquivo": rel, "categoria": categoria, "nota": nota, "evitar": False, "uso": uso,
                            "origem": str(origem), "origem_tipo": "som do sistema do macOS (fica na sua máquina)"})
        novos += 1
cat["total"] = len(cat["sons"])
arq_cat.write_text(json.dumps(cat, ensure_ascii=False, indent=1) + "\n")
if not (BIB / "padrao.json").exists():
    (BIB / "padrao.json").write_text(json.dumps(PADRAO, ensure_ascii=False, indent=2) + "\n")
print(f"{novos} sons novos no catálogo ({cat['total']} no total) → {BIB / 'biblioteca'}")
print("whoosh, impacto e riser continuam sintetizados até você pôr os seus (assets/sons/LEIA-ME.md)")
