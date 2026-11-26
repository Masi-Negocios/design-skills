# preparar.py — do vídeo cru ao BRIEFING.md num comando só.
#
# Faz, na ordem certa e em paralelo onde dá: projeto.json (se não existir), fala.wav,
# transcrição + corte de respiros (juntos), rosto por quadro, contraste do branco nas
# faixas livres, batidas da música. No fim escreve projetos/<p>/BRIEFING.md: é a ÚNICA
# coisa que se lê para planejar (fala com o tempo de cada palavra, zonas livres, onde o
# branco solto não lê, possíveis retakes, música).
#
# uso (de dentro de <oficina>/):
#   .venv/bin/python bin/preparar.py ~/Downloads/IMG_4390.MOV [--tema exemplo|neutro] [--nome img4390]
#   .venv/bin/python bin/preparar.py projetos/img4390              refaz só o que falta
#   .venv/bin/python bin/preparar.py projetos/img4390 --recortar   mudou inicio/remover/manter: só corte em diante
#   .venv/bin/python bin/preparar.py projetos/img4390 --de-novo    refaz tudo, inclusive a transcrição
import json, re, subprocess, sys, time, unicodedata
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
FF = (__import__("shutil").which("ffmpeg") or str(Path.home() / ".local/bin/ffmpeg"))
PY = sys.executable
args = [a for a in sys.argv[1:] if not a.startswith("--")]
def opc(k, d=None):
    return sys.argv[sys.argv.index(k) + 1] if k in sys.argv else d
if not args:
    sys.exit(__doc__ or "uso: preparar.py <video | projetos/<p>>")

alvo = Path(args[0]).expanduser()
TROCAS_EXEMPLO = {}      # palavras que a transcrição erra → grafia certa (ex.: {"Node": "minhamarca"}); valem no tema `exemplo`
if alvo.is_dir():
    proj = alvo.resolve()
else:
    nome = opc("--nome") or re.sub(r"[^a-z0-9]+", "", alvo.stem.lower())
    proj = RAIZ / "projetos" / nome
    proj.mkdir(parents=True, exist_ok=True)
    if not (proj / "projeto.json").exists():
        tema = opc("--tema", "exemplo")
        cfg0 = {"video": str(alvo.resolve()), "fps": 30, "obturador": 0.6, "tema": tema, "recorte": False,
                "trocas": TROCAS_EXEMPLO if tema == "exemplo" else {}, "fortes": [], "nome": ""}
        (proj / "projeto.json").write_text(json.dumps(cfg0, ensure_ascii=False, indent=2))
        print("projeto novo →", proj / "projeto.json")
cfg = json.loads((proj / "projeto.json").read_text())
video = cfg["video"]
if not Path(video).exists():
    sys.exit(f"vídeo não encontrado: {video}")
de_novo, recortar = "--de-novo" in sys.argv, "--recortar" in sys.argv
T0 = time.time()
def passo(txt):
    print(f"[{time.time() - T0:5.0f}s] {txt}", flush=True)

# --- o arquivo: tamanho, rotação, duração ---------------------------------
info = subprocess.run([FF, "-hide_banner", "-i", video], capture_output=True, text=True).stderr
m = re.search(r"Video:.*?(\d{3,5})x(\d{3,5})", info)
W, H = (int(m.group(1)), int(m.group(2))) if m else (0, 0)
rot = re.search(r"rotation of (-?\d+)", info)
if rot and abs(int(rot.group(1))) in (90, 270): W, H = H, W
avisos = []
if W and abs(W / H - 9 / 16) > 0.02:
    avisos.append(f"o vídeo é {W}x{H} (não é 9:16): o corte estica para 1080x1920. Recortar/converter antes.")

# --- fala.wav → transcrição e corte, juntos --------------------------------
wav = proj / "fala.wav"
if de_novo or not wav.exists():
    subprocess.run([FF, "-y", "-v", "error", "-i", video, "-ac", "1", "-ar", "16000", str(wav)], check=True)
rodando = []
if not recortar and (de_novo or not (proj / "palavras.json").exists()):
    passo("transcrevendo…")
    rodando.append(("transcrição", subprocess.Popen([PY, "bin/transcrever-mlx.py", str(proj), video], cwd=RAIZ,
                    stdout=open(proj / "transcricao.log", "w"), stderr=subprocess.STDOUT,
                    env={**__import__("os").environ, "PATH": f"{Path.home()}/.local/bin:" + __import__("os").environ.get("PATH", "")})))
precisa_corte = de_novo or recortar or not (proj / "cortes.json").exists() or not (proj / "quadros-video").exists()
if precisa_corte:
    passo("cortando respiros e extraindo quadros…")
    rodando.append(("corte", subprocess.Popen([PY, "bin/cortar.py", str(proj)], cwd=RAIZ,
                    stdout=open(proj / "cortar.log", "w"), stderr=subprocess.STDOUT)))
mus = cfg.get("musica")
if mus and Path(mus["arquivo"]).exists() and not Path(mus["arquivo"] + ".batidas.json").exists():
    rodando.append(("batidas", subprocess.Popen([PY, "bin/batidas.py", mus["arquivo"], "60"], cwd=RAIZ,
                    stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)))
for nome_p, p in rodando:
    if p.wait() != 0:
        log = {"transcrição": "transcricao.log", "corte": "cortar.log"}.get(nome_p)
        sys.exit(f"{nome_p} falhou" + (f": ver {proj / log}" if log else ""))
    passo(f"{nome_p} ok")

# --- rosto por quadro (o verificador e as zonas dependem disto) ------------
if precisa_corte or not (proj / "rosto.json").exists():
    passo("medindo o rosto…")
    subprocess.run(["swift", "bin/rosto.swift", str(proj / "quadros-video"), str(proj / "rosto.json"), "3"],
                   cwd=RAIZ, check=True, capture_output=True)

# --- leitura do que saiu ----------------------------------------------------
pal = json.loads((proj / "palavras.json").read_text())
cortes = json.loads((proj / "cortes.json").read_text())
rosto = json.loads((proj / "rosto.json").read_text())
trocas = cfg.get("trocas", {})
P = []
for w in pal["palavras"]:
    p = w["p"].strip()
    limpo = re.sub(r"[,.;:!?]+$", "", p)
    if limpo in trocas: p = p.replace(limpo, trocas[limpo])
    P.append({**w, "p": p})

def norm(s):
    s = unicodedata.normalize("NFD", s.lower())
    return re.sub(r"[^a-z0-9]", "", "".join(c for c in s if unicodedata.category(c) != "Mn"))

# frases: fecha em . ! ? ou pausa > 0,6 s; vírgula fecha só se a frase já passou de 12 palavras
frases, cur = [], []
for k, w in enumerate(P):
    cur.append(w)
    prox = P[k + 1] if k + 1 < len(P) else None
    fim = re.search(r"[.!?]$", w["p"]) or (prox and prox["i"] - w["f"] > 0.6) or (len(cur) >= 12 and w["p"].endswith(","))
    if fim or not prox:
        frases.append(cur); cur = []

# possível retake: frase que começa com as mesmas 3 palavras de uma das 2 anteriores
retakes = []
for k, f in enumerate(frases):
    ini = [norm(w["p"]) for w in f[:3]]
    for j in range(max(0, k - 2), k):
        if len(ini) == 3 and ini == [norm(w["p"]) for w in frases[j][:3]]:
            retakes.append((frases[j][0]["i"], f[0]["i"], " ".join(w["p"] for w in f[:5])))
pausas = [(a["f"], b["i"]) for a, b in zip(P, P[1:]) if b["i"] - a["f"] > 1.0]
segs = cortes["segmentos"]
fora = [(a[1], b[0]) for a, b in zip(segs, segs[1:]) if b[0] - a[1] > 0.5]

# rosto: topo mais alto (p2) e queixo mais baixo (p95)
def pct(v, q):
    v = sorted(v); return v[min(len(v) - 1, int(len(v) * q))] if v else None
topo, queixo = pct([r["y0"] for r in rosto], 0.02), pct([r["y1"] for r in rosto], 0.95)
xe, xd = pct([r["x0"] for r in rosto], 0.05), pct([r["x1"] for r in rosto], 0.95)
cobertura = len(rosto) * 3 / max(1, len(list((proj / "quadros-video").glob("*.jpg"))))

# contraste do branco solto por faixa (mesma conta do contraste.py), a cada 1,5 s
import numpy as np
from PIL import Image
def lum(a):
    a = a / 255.0; a = np.where(a <= 0.04045, a / 12.92, ((a + 0.055) / 1.055) ** 2.4)
    return 0.2126 * a[..., 0] + 0.7152 * a[..., 1] + 0.0722 * a[..., 2]
FAIXAS = {"alto (y 200–470)": (200, 470), "peito (y 1430–1560)": (1430, 1560), "legenda (y 1560–1660)": (1560, 1660)}
quadros = sorted((proj / "quadros-video").glob("*.jpg"))
contr = {k: [] for k in FAIXAS}
for q in quadros[::45]:
    im = np.asarray(Image.open(q).convert("RGB")).astype(float)
    for k, (a, b) in FAIXAS.items():
        contr[k].append(1.05 / (np.percentile(lum(im[a:b, 90:990]), 75) + 0.05))

# música: batidas e faixas já usadas em outros projetos (regra 22: não repetir a mesma em todos)
usadas = {}
for pj in sorted((RAIZ / "projetos").glob("*/projeto.json")):
    try:
        a = json.loads(pj.read_text()).get("musica", {}).get("arquivo")
        if a and pj.parent != proj: usadas.setdefault(Path(a).name, []).append(pj.parent.name)
    except Exception:
        pass

# --- BRIEFING.md --------------------------------------------------------------
L = [f"# Briefing — {proj.name}", "",
     f"Vídeo: `{video}` · {W}x{H} · fala {pal['duracao']:.2f} s → cortado {cortes['duracao']:.2f} s "
     f"({len(segs) - 1} cortes, −{cortes['original'] - cortes['duracao']:.2f} s) · tema `{cfg.get('tema', '—')}`", ""]
for a in avisos: L.append(f"> ATENÇÃO: {a}")
L += ["## Fala (tempo ORIGINAL — é o tempo que vai no cenas.js)", ""]
for f in frases:
    L.append(f"**{f[0]['i']:.2f}–{f[-1]['f']:.2f}** {' '.join(w['p'] for w in f)}")
    L.append("`" + " · ".join(f"{w['p']} {w['i']:.2f}" for w in f) + "`")
    L.append("")
L += ["## O que conferir antes de planejar", ""]
if P and P[0]["i"] > 0.8: L.append(f"- A fala só começa em {P[0]['i']:.2f} s: tropeço ou silêncio de começo? (`inicio` no projeto.json)")
for a, b, txt in retakes:
    L.append(f"- Possível retake: \"{txt}…\" começa em {a:.2f} e de novo em {b:.2f}. Ouvir e, se for, `remover: [[{a:.2f}, {b:.2f}]]` (regra 27).")
for a, b in pausas: L.append(f"- Pausa longa na fala: {a:.2f}–{b:.2f} ({b - a:.1f} s).")
for a, b in fora: L.append(f"- Corte grande: saiu {a:.2f}–{b:.2f} ({b - a:.1f} s). Se ali tinha coisa que não é silêncio (vídeo no monitor), `manter`.")
if not (retakes or pausas or fora): L.append("- Nada suspeito no corte (sem retake aparente, sem pausa > 1 s, sem corte > 0,5 s).")
L += ["", "## Zonas (px de 1080×1920, medidas no rosto por quadro)", ""]
if topo is None:
    L.append("- Rosto NÃO detectado: medir o enquadramento à mão em 5 quadros espalhados antes de pôr texto em tela cheia.")
else:
    L.append(f"- Rosto: testa mais alta em y {topo} (o cabelo sobe ~150–230 acima), queixo mais baixo em y {queixo}, "
             f"largura x {xe}–{xd}. Detectado em {min(100, cobertura * 100):.0f}% dos quadros.")
    livre = topo - 190
    L.append(f"- Alto livre para texto de tela cheia: de y 190 até a testa em y {topo} ({max(0, livre)} px). "
             "O título pode cobrir teto e ponta do cabelo, nunca olho, boca ou queixo."
             + (" Pouco espaço: uma linha só, ou vai para o box." if livre < 200 else ""))
    L.append(f"- Legenda: " + (f"o queixo desce até {queixo}; a padrão (y 1575) encosta nele → definir `legendaY`." if queixo > 1515
             else "a padrão (y 1575) fica abaixo do queixo: ok."))
    L.append(f"- Box: o motor corta o cartão acima da cabeça sozinho (ct pelo rosto). Se houver elemento gravado no vídeo "
             f"(caixinha do Instagram, tela, bolha), anotar a caixa dele e fixar `MODOS.cartao` no cenas.js.")
if cobertura < 0.6: L.append("- Rosto some em boa parte dos quadros (vira de lado, sai do quadro ou há 2 câmeras): conferir a folha antes de confiar nas zonas.")
L += ["", "## Contraste do texto BRANCO solto (mínimo · mediana; abaixo de 3:1 não lê)", ""]
for k, v in contr.items():
    if not v: continue
    ruim = sum(1 for x in v if x < 3) / len(v)
    L.append(f"- {k}: {min(v):.1f}:1 · {float(np.median(v)):.1f}:1 → "
             + ("branco solto lê." if ruim < 0.1 else f"NÃO lê em {ruim * 100:.0f}% do vídeo: só peça com fundo próprio (placa, chip, botão) ou box."))
L += ["", "## Música", ""]
if mus:
    bj = Path(mus["arquivo"] + ".batidas.json")
    b = json.loads(bj.read_text()) if bj.exists() else {}
    L.append(f"- `{Path(mus['arquivo']).name}` · {b.get('bpm', '?')} BPM · início sugerido {b.get('sugestaoInicio', '?')} s "
             f"(configurado: {mus.get('inicio', 0)}) · volume {mus.get('volume', -24)} dB, abaixa {mus.get('abaixa', 6)}.")
    if Path(mus["arquivo"]).name in usadas:
        L.append(f"- Esta faixa já foi usada em: {', '.join(usadas[Path(mus['arquivo']).name])}. Não repetir a mesma em todos.")
else:
    L.append("- Sem música no projeto.json. Perguntar qual ele quer (comercial costuma ser bloqueada em anúncio pago). "
             "Padrão: `\"musica\": {\"arquivo\": \"…\", \"inicio\": 0, \"volume\": -24, \"abaixa\": 6}`.")
    if usadas: L.append("- Já usadas: " + "; ".join(f"{k} ({len(v)}x)" for k, v in usadas.items()) + ".")
L += ["", "## Próximo passo", "",
      "Escrever `cenas.js` com o plano no cabeçalho (molde e peças em `KIT.md`; regras em `REGRAS-EDICAO.md` e `REGRAS-SOM.md`), "
      f"depois `.venv/bin/python bin/fazer.py {proj.relative_to(RAIZ) if proj.is_relative_to(RAIZ) else proj}`.", ""]
(proj / "BRIEFING.md").write_text("\n".join(L))
passo(f"pronto → {proj / 'BRIEFING.md'}")
print(f"  fala {pal['duracao']:.1f}s → {cortes['duracao']:.1f}s · {len(frases)} frases · "
      f"retakes suspeitos {len(retakes)} · rosto y {topo}–{queixo}")
