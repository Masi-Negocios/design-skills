# medir-som.py — o sound design em números (regra dele: "medir, não chutar").
#
# Separa as hastes com a MESMA cadeia da montagem (bin/mix.py): voz, efeitos, música já
# abaixada pela voz. Mede, por efeito, o nível dele contra a voz; a música contra a voz; o
# que entra na tela sem som nenhum; o mesmo tipo repetido colado; e o mix final (LUFS e pico).
# Escreve projetos/<p>/SOM.md e imprime o veredito. Não altera o filme.
#
# uso: .venv/bin/python bin/medir-som.py projetos/<p> [final.mp4]
import json, re, subprocess, sys, tempfile
from pathlib import Path
import numpy as np

RAIZ = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).parent))
from mix import VOZ, FX, musica

proj = Path(sys.argv[1])
cfg = json.loads((proj / "projeto.json").read_text())
FF = (__import__("shutil").which("ffmpeg") or str(Path.home() / ".local/bin/ffmpeg"))
SR = 48000
dur = json.loads((proj / "cortes.json").read_text())["duracao"]
voz_arq = proj / "cru-cortado.mp4"
if not (proj / "sons.json").exists():
    sys.exit("sem sons.json: rode o render (ou `node bin/render4.mjs <p> --verificar`) antes")
if not (proj / "sons-usados.json").exists() or (proj / "sons-usados.json").stat().st_mtime < (proj / "sons.json").stat().st_mtime:
    subprocess.run([sys.executable, "bin/som.py", str(proj)], cwd=RAIZ, check=True, capture_output=True)
usados = json.loads((proj / "sons-usados.json").read_text())
mus = cfg.get("musica")
if mus and not Path(mus["arquivo"]).exists(): mus = None

# --- hastes -----------------------------------------------------------------
tmp = Path(tempfile.mkdtemp())
ins = ["-i", str(voz_arq), "-i", str(proj / "efeitos.wav")]
f = f"[0:a]{VOZ},asplit=2[voz][chave];[1:a]{FX}[fx]"
mapas = ["-map", "[voz]", "-t", f"{dur:.3f}", "-ac", "1", "-f", "f32le", str(tmp / "voz.raw"),
         "-map", "[fx]", "-t", f"{dur:.3f}", "-ac", "1", "-f", "f32le", str(tmp / "fx.raw")]
if mus:
    pre, side = musica(mus, dur)
    ins += ["-ss", str(mus.get("inicio", 0)), "-i", mus["arquivo"]]
    f += f";[2:a]{pre}[m];[m][chave]{side}[mb]"
    mapas += ["-map", "[mb]", "-t", f"{dur:.3f}", "-ac", "1", "-f", "f32le", str(tmp / "mus.raw")]
else:
    f += ";[chave]anullsink"
subprocess.run([FF, "-v", "error", "-y", *ins, "-filter_complex", f, *mapas], check=True)
def ler(n):
    p = tmp / n
    return np.fromfile(p, dtype=np.float32).astype(np.float64) if p.exists() else None
voz, fx, mu = ler("voz.raw"), ler("fx.raw"), ler("mus.raw")

J = int(0.05 * SR)                     # janelas de 50 ms
def rms_db(x):
    n = len(x) // J
    return 20 * np.log10(np.sqrt((x[: n * J].reshape(n, J) ** 2).mean(1)) + 1e-9)
def db(v): return 20 * np.log10(v + 1e-9)
vdb = rms_db(voz)
fala = vdb > np.percentile(vdb, 90) - 20             # janelas com fala
Lv = float(np.median(vdb[fala]))                     # nível típico da voz
Pv = float(db(np.percentile(np.abs(voz), 99.9)))     # pico típico da voz

# --- cada efeito contra a voz -------------------------------------------------
# "média" = RMS do miolo do efeito (janelas de 50 ms até 20 dB abaixo do máximo dele) menos o nível
# típico da voz. Faixa calibrada nos 5 reels de 30/09, cujo som ele aceitou (só pediu a música mais
# baixa): os efeitos ficaram entre −4 e −14 dB. Abaixo de −20 some debaixo da voz e da música ("não
# tô escutando sound design nenhum"); acima de −3, ou com pico acima do pico da voz, compete com a fala.
MIN_REL, MAX_REL = -20.0, -3.0
linhas, defeitos = [], []
for m in usados["tocam"]:
    a, b = int(m["inicio"] * SR), int(min(dur, m["inicio"] + min(m["dur"], 1.6)) * SR)
    seg = fx[a:b]
    if len(seg) < J: continue
    sdb = rms_db(seg)
    ativo = sdb[sdb > sdb.max() - 20]                 # só o miolo do som, sem a cauda
    media, pico = float(ativo.mean()), float(db(np.abs(seg).max()))
    rel = media - Lv
    v = "ok"
    if rel < MIN_REL: v = "INAUDÍVEL"
    elif rel > MAX_REL: v = "ALTO"
    if pico > Pv: v = "ESTOURA (pico acima da voz)"
    if v != "ok": defeitos.append(f"{m['t']:.2f} s · {m['tipo']} ({Path(m['arquivo']).name}): {v}, {rel:+.0f} dB da voz")
    linhas.append(f"| {m['t']:.2f} | {m['tipo']} | `{Path(m['arquivo']).name}` | {rel:+.1f} | {pico - Pv:+.1f} | {v} |")
for m in usados.get("descartadas", []):
    defeitos.append(f"{m['t']:.2f} s · {m['tipo']}: NÃO TOCOU (mesmo tipo a menos de 0,4 s do anterior; trocar o tipo ou afastar)")

# --- o que entra na tela sem som (regra 28) ----------------------------------------
sem_som = []
if (proj / "eventos.json").exists():
    ev = json.loads((proj / "eventos.json").read_text())
    ts = [m["t"] for m in usados["tocam"]]
    perto = lambda t, folga: any(abs(t - x) <= folga for x in ts)
    for mo in ev.get("modos", []):
        if not perto(mo["t"] + mo["dur"] * 0.35, 0.5): sem_som.append(f"{mo['t']:.2f} s · troca de tela ({mo['nome']}) sem swoosh")
    for tx in ev.get("textos", []):
        if tx["f"] - tx["i"] > 0.5 and not perto(tx["i"], 0.6): sem_som.append(f"{tx['i']:.2f} s · texto entra sem som")
ts = sorted(m["t"] for m in usados["tocam"])
vazio = max(((b - a, a) for a, b in zip([0] + ts, ts + [dur])), default=(0, 0))

# --- música contra a voz -------------------------------------------------------------
mus_txt = "sem música"
if mu is not None:
    mdb = rms_db(mu); n = min(len(mdb), len(fala))
    com_fala = float(np.median(mdb[:n][fala[:n]])) - Lv
    pausa = mdb[:n][~fala[:n]]
    sem_fala = float(np.median(pausa)) - Lv if len(pausa) > 4 else None
    vm = "ok"
    if com_fala > -16: vm = "ALTA (ele reclamou de −18 dB: \"muito alta\")"
    elif com_fala < -32: vm = "SUMIU"
    mus_txt = (f"`{Path(mus['arquivo']).name}` · sob a fala {com_fala:+.1f} dB da voz"
               + (f" · nas pausas {sem_fala:+.1f} dB" if sem_fala is not None else "") + f" → {vm}")
    if vm != "ok": defeitos.append("música: " + vm)

# --- mix final ----------------------------------------------------------------------
final = Path(sys.argv[2]) if len(sys.argv) > 2 else None
if final is None and (proj / "saida").exists():
    mp4 = sorted((proj / "saida").glob("*.mp4"), key=lambda p: p.stat().st_mtime)
    final = mp4[-1] if mp4 else None
mix_txt = "sem mp4 final ainda"
if final and final.exists():
    r = subprocess.run([FF, "-hide_banner", "-i", str(final), "-af", "ebur128=peak=true", "-f", "null", "-"],
                       capture_output=True, text=True).stderr
    res = r[r.rfind("Summary:"):]
    I = float(re.search(r"I:\s+(-?[\d.]+) LUFS", res).group(1))
    TP = float(re.search(r"Peak:\s+(-?[\d.]+) dBFS", res).group(1))
    okm = -16 <= I <= -13 and TP <= -1
    mix_txt = f"`{final.name}` · {I:.1f} LUFS · pico real {TP:.1f} dBTP → {'ok' if okm else 'FORA (alvo −14 LUFS, pico ≤ −1 dBTP)'}"
    if not okm: defeitos.append("mix final fora do alvo: " + mix_txt)

# --- relatório ---------------------------------------------------------------------
por_tipo = {}
for m in usados["tocam"]: por_tipo[m["tipo"]] = por_tipo.get(m["tipo"], 0) + 1
R = [f"# Som — {proj.name}", "",
     f"Voz: nível típico {Lv:.1f} dBFS, pico {Pv:.1f} dBFS (na haste, antes do loudnorm).",
     f"Efeitos: {len(usados['tocam'])} tocam ({', '.join(f'{k} {v}' for k, v in sorted(por_tipo.items()))}); "
     f"maior trecho sem efeito: {vazio[0]:.1f} s a partir de {vazio[1]:.1f} s.",
     f"Música: {mus_txt}", f"Mix: {mix_txt}", "",
     "## Veredito", ""]
R += [f"- {d}" for d in defeitos] or ["- Nada fora da faixa."]
if sem_som: R += ["", "## Entradas sem som (regra 28: swoosh em troca de tela e título, pop em chip/bolha, tick em lista)", ""] + [f"- {s}" for s in sem_som]
R += ["", "## Efeito por efeito (tempo cortado)", "",
      "| t | tipo | arquivo | média × voz (dB) | pico × pico da voz (dB) | |", "|---:|---|---|---:|---:|---|", *linhas, "",
      f"Faixa boa: média do efeito entre {MAX_REL:.0f} e {MIN_REL:.0f} dB da voz, pico abaixo do pico da voz. "
      "Ajuste: `vol` na marca `som(t, tipo, vol)`, arquivo em `projetos/<p>/sons-escolha.json`, música em `musica.volume`.", ""]
(proj / "SOM.md").write_text("\n".join(R))
print("\n".join(R[2:6]))
print(f"{'SOM OK' if not defeitos else 'SOM COM DEFEITO'} · {len(defeitos)} apontamentos · {len(sem_som)} entradas sem som → {proj / 'SOM.md'}")
for d in defeitos[:8]: print("  -", d)
