# som.py — efeitos sonoros sintetizados a partir das marcas das cenas.
#
# As cenas chamam som(t, tipo, vol); o render grava sons.json. Aqui cada
# tipo vira uma forma de onda (ruído filtrado, seno com queda de tom,
# clique) e tudo é somado numa trilha que entra por baixo da voz.
# Sem banco de áudio, sem crédito: o mesmo roteiro dá sempre o mesmo som.
#
# uso: .venv/bin/python bin/som.py projetos/<p>
import json, sys, wave
from pathlib import Path
import numpy as np

SR = 48000
proj = Path(sys.argv[1])
marcas = json.loads((proj / "sons.json").read_text())
dur = json.loads((proj / "palavras.json").read_text())["duracao"] + 1
rng = np.random.default_rng(7)

def env(n, a, d, forma=2.0):
    t = np.arange(n) / SR
    e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) / d)
    return e ** (forma / 2)

def passa_banda(x, f0, f1, q=1.2):
    """biquad band-pass com centro que varre de f0 a f1 (o 'vuuush')"""
    y = np.zeros_like(x)
    fc = np.geomspace(f0, f1, len(x))
    x1 = x2 = y1 = y2 = 0.0
    for i in range(len(x)):
        w = 2 * np.pi * fc[i] / SR
        al = np.sin(w) / (2 * q)
        b0, b2, a0, a1, a2 = al, -al, 1 + al, -2 * np.cos(w), 1 - al
        yi = (b0 * x[i] + b2 * x2 - a1 * y1 - a2 * y2) / a0
        x2, x1, y2, y1 = x1, x[i], y1, yi
        y[i] = yi
    return y

def seno(n, f0, f1):
    f = np.geomspace(f0, f1, n)
    return np.sin(2 * np.pi * np.cumsum(f) / SR)

def whoosh():
    """swoosh leve: curto, banda estreita (menos 'vento'), sobe e some rápido"""
    n = int(0.30 * SR)
    t = np.arange(n) / SR
    e = np.sin(np.pi * np.clip(t / 0.30, 0, 1)) ** 3.0
    x = passa_banda(rng.standard_normal(n), 700, 2100, 2.6) * e
    # tira o chiado de cima: média móvel curta faz de passa-baixa
    x = np.convolve(x, np.ones(6) / 6, mode="same")
    return x / (np.abs(x).max() + 1e-9) * 0.22

def impacto():
    n = int(0.7 * SR)
    grave = seno(n, 120, 38) * env(n, 0.004, 0.22)
    corpo = passa_banda(rng.standard_normal(n), 900, 180, 0.7) * env(n, 0.002, 0.07)
    x = grave * 0.9 + corpo / (np.abs(corpo).max() + 1e-9) * 0.5
    return x / np.abs(x).max() * 0.45

def pop():
    n = int(0.09 * SR)
    x = seno(n, 1100, 520) * env(n, 0.002, 0.025)
    return x * 0.5

def tick():
    n = int(0.03 * SR)
    x = seno(n, 3200, 2600) * env(n, 0.0005, 0.006)
    return x * 0.45

def papel():
    n = int(0.16 * SR)
    x = passa_banda(rng.standard_normal(n), 2500, 5000, 1.5) * env(n, 0.005, 0.05)
    return x / (np.abs(x).max() + 1e-9) * 0.3

def erro():
    n = int(0.3 * SR)
    x = (np.sign(seno(n, 220, 180)) * 0.3 + seno(n, 220, 180)) * env(n, 0.005, 0.12)
    return x * 0.25

def moeda():
    n = int(0.5 * SR)
    x = (seno(n, 2600, 2600) + 0.6 * seno(n, 3900, 3900)) * env(n, 0.001, 0.12)
    return x * 0.25

def sucesso():
    n = int(0.45 * SR)
    a = seno(n, 880, 880) * env(n, 0.003, 0.18)
    b = np.zeros(n); k = int(0.09 * SR)
    b[k:] = seno(n - k, 1320, 1320) * env(n - k, 0.003, 0.2)
    return (a + b) * 0.22

def clique():
    n = int(0.06 * SR)
    x = passa_banda(rng.standard_normal(n), 3000, 1500, 2) * env(n, 0.0005, 0.01)
    return x / (np.abs(x).max() + 1e-9) * 0.5

def riser():
    n = int(1.4 * SR)
    t = np.arange(n) / SR
    e = (t / 1.4) ** 2.5
    x = passa_banda(rng.standard_normal(n), 300, 4000, 1.4) * e
    return x / (np.abs(x).max() + 1e-9) * 0.35

GERA = dict(whoosh=whoosh, impacto=impacto, pop=pop, tick=tick, papel=papel, erro=erro,
            moeda=moeda, sucesso=sucesso, clique=clique, riser=riser)

# --- biblioteca dele (assets/sons): tem prioridade sobre o sintetizado ---
# tipo da cena -> categorias do catálogo, em ordem de preferência; e o nível na mistura
PREF = {"whoosh": (["whoosh"], 0.4), "pop": (["pop", "clique"], 0.5), "tick": (["clique", "digital"], 0.35),
        "papel": (["papel"], 0.4), "impacto": (["impacto", "boom"], 0.28), "erro": (["erro"], 0.4),
        "moeda": (["sino", "notificacao"], 0.45), "sucesso": (["notificacao", "sino"], 0.5),
        "clique": (["clique"], 0.4), "riser": (["riser"], 0.3)}
BIB = Path(__file__).resolve().parent.parent / "assets/sons"
catalogo = []
if (BIB / "catalogo.json").exists():
    cat = json.loads((BIB / "catalogo.json").read_text())
    catalogo = cat if isinstance(cat, list) else cat.get("sons", [])
escolha = json.loads((BIB / "padrao.json").read_text()) if (BIB / "padrao.json").exists() else {}
if (proj / "sons-escolha.json").exists():
    escolha.update(json.loads((proj / "sons-escolha.json").read_text()))

def ler_wav(caminho):
    import subprocess as sp
    raw = sp.run([(__import__("shutil").which("ffmpeg") or str(Path.home() / ".local/bin/ffmpeg")), "-v", "error", "-i", str(caminho), "-ac", "1",
                  "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()

def candidatos(tipo):
    if tipo in escolha:
        ok = [BIB / e if not str(e).startswith("/") else Path(e) for e in escolha[tipo]]
        ok = [x for x in ok if x.exists()]
        if ok: return ok
    cats, _ = PREF.get(tipo, ([], 0))
    for c in cats:
        ok = [x for x in catalogo if x.get("categoria") == c and not x.get("evitar") and (BIB / x["arquivo"]).exists()]
        ok.sort(key=lambda x: -x.get("nota", 0))
        if ok:
            return [BIB / x["arquivo"] if not str(x["arquivo"]).startswith("/") else Path(x["arquivo"]) for x in ok[:3]]
    return []

cache = {}
usados = {}
trilha = np.zeros(int(dur * SR))
# o mesmo som não repete em menos de 0,4 s (dois whooshes juntos somavam e estouravam)
marcas = sorted(marcas, key=lambda m: m["t"])
ultimo = {}
filtradas = []
descartadas = []
for m in marcas:
    if m["t"] - ultimo.get(m["tipo"], -9) < 0.4: descartadas.append(m); continue
    ultimo[m["tipo"]] = m["t"]; filtradas.append(m)
marcas = filtradas
registro = []                               # o que tocou de verdade: medir-som.py lê daqui
for m in marcas:
    tipo = m["tipo"]
    lista = candidatos(tipo)
    if lista:
        # alterna entre os 3 melhores para não repetir o mesmo som seguido
        k = usados.get(tipo, 0); usados[tipo] = k + 1
        arq = lista[k % len(lista)]
        if arq not in cache:
            w = ler_wav(arq)
            teto = int(1.6 * SR)            # cauda longa não arrasta: corta com fade
            if len(w) > teto:
                w = w[:teto].copy(); w[-int(0.3 * SR):] *= np.linspace(1, 0, int(0.3 * SR))
            cache[arq] = w
        x = cache[arq] * PREF.get(tipo, ([], 0.3))[1] * m.get("vol", 1) / 0.5
        adianta = 0.12 if tipo == "whoosh" else 0.0
        fonte = str(arq.relative_to(BIB)) if arq.is_relative_to(BIB) else str(arq)
    elif tipo in GERA:
        if tipo not in cache or tipo in ("whoosh", "papel"):
            cache[tipo] = GERA[tipo]()
        x = cache[tipo] * m.get("vol", 1)
        adianta = 0.15 if tipo == "whoosh" else 0.0
        fonte = "sintetizado"
    else:
        continue
    registro.append({"t": m["t"], "tipo": tipo, "vol": m.get("vol", 1), "arquivo": fonte,
                     "inicio": round(max(0, m["t"] - adianta), 3), "dur": round(len(x) / SR, 3)})
    i = max(0, int((m["t"] - adianta) * SR))
    j = min(len(trilha), i + len(x))
    trilha[i:j] += x[: j - i]

trilha = np.tanh(trilha * 1.1) * 0.9
pcm = (np.clip(trilha, -1, 1) * 32767).astype(np.int16)
with wave.open(str(proj / "efeitos.wav"), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes(pcm.tobytes())
(proj / "sons-usados.json").write_text(json.dumps({"tocam": registro, "descartadas": descartadas}, ensure_ascii=False))
print(f"{len(marcas)} efeitos → efeitos.wav" + (f" ({len(descartadas)} descartados por repetir o tipo em < 0,4 s)" if descartadas else ""))
