# conferir.py — a conferência inteira num comando, sem agente.
#
# O regulador como agente custava 11 min e centenas de milhares de tokens por vídeo porque refazia
# à mão o que é mecânico. Aqui a parte mecânica vira relatório, e quem revisa (eu ou o agente) só
# lê CONFERENCIA.md e abre 2 a 4 folhas:
#
#   verificador do motor (briga de tween, texto encostando, rosto, pingue-pongue, legenda…)
#   textos da arte: margem de 90 px, área segura do Reels, tempo de leitura, palavra que a fala não diz
#   som: nível de cada efeito e da música contra a voz, entradas sem som, mix final (medir-som.py)
#   folhas: o filme inteiro (2 qps, com a área segura riscada), cada troca de tela quadro a quadro,
#           e a faixa da legenda
#
# uso: .venv/bin/python bin/conferir.py projetos/<p> [final.mp4] [--sem-folhas]
import json, re, subprocess, sys, tempfile, time, unicodedata, os
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

RAIZ = Path(__file__).resolve().parent.parent
FF = (__import__("shutil").which("ffmpeg") or str(Path.home() / ".local/bin/ffmpeg"))
ENV = {**os.environ, "PATH": f"{Path.home()}/.local/node/bin:{Path.home()}/.local/bin:" + os.environ.get("PATH", "")}
proj = Path(sys.argv[1]).resolve()
extra = [a for a in sys.argv[2:] if not a.startswith("--")]
cfg = json.loads((proj / "projeto.json").read_text())
T0 = time.time()
fora = proj / "conferencia"; fora.mkdir(exist_ok=True)
rel = lambda p: str(Path(p).relative_to(RAIZ)) if Path(p).is_relative_to(RAIZ) else str(p)

# --- 1. verificador do motor (grava também eventos.json) ------------------------------------
r = subprocess.run(["node", "bin/render4.mjs", str(proj), "--verificar"], cwd=RAIZ, env=ENV, capture_output=True, text=True)
verif = [l for l in r.stdout.strip().splitlines() if l.strip() and l.strip() != "nada encontrado"]
erros_pagina = [l.strip() for l in r.stderr.splitlines() if "[página]" in l]
quebrou = r.returncode != 0          # a página não montou: nada do que vem abaixo vale
ev = json.loads((proj / "eventos.json").read_text()) if (proj / "eventos.json").exists() else {}
dur = ev.get("duracao") or json.loads((proj / "cortes.json").read_text())["duracao"]

# --- 2. textos da arte ---------------------------------------------------------------------
def norm(s):
    s = unicodedata.normalize("NFD", s.lower())
    return re.sub(r"[^a-z0-9 ]", " ", "".join(c for c in s if unicodedata.category(c) != "Mn"))
trocas = cfg.get("trocas", {})
ditas = set()
for w in json.loads((proj / "palavras.json").read_text())["palavras"]:
    p = re.sub(r"[,.;:!?]+$", "", w["p"].strip())
    ditas.update(norm(trocas.get(p, p)).split())
# número na tela vale se a fala o diz por extenso
EXTENSO = {"0": "zero", "1": "um uma", "2": "dois duas", "3": "tres", "4": "quatro", "5": "cinco", "6": "seis", "7": "sete",
           "8": "oito", "9": "nove", "10": "dez", "11": "onze", "12": "doze", "15": "quinze", "20": "vinte", "24": "vinte",
           "30": "trinta", "40": "quarenta", "50": "cinquenta", "60": "sessenta", "70": "setenta", "80": "oitenta",
           "90": "noventa", "100": "cem cento", "200": "duzentos", "300": "trezentos", "500": "quinhentos", "1000": "mil"}
avisos = []
for t in ev.get("tela", []):
    quem = f'"{t["txt"][:44]}" ({t["io"]:.2f} s)'
    if t["f"] - t["i"] < 1.05: avisos.append(f"leitura curta · {quem} fica {t['f'] - t['i']:.1f} s na tela (mínimo 1,2 s; regra 7)")
    if t.get("caixa"):
        l, tp, rt, b = t["caixa"]
        if l < 88 or rt > 992: avisos.append(f"margem · {quem} vai de x {l} a {rt} (mínimo 90 px de cada lado; regra 6)")
        if tp < 190: avisos.append(f"área segura · {quem} começa em y {tp} (acima de 190 o Reels cobre)")
        if b > 1650: avisos.append(f"área segura · {quem} desce até y {b} (abaixo de 1650 o Reels cobre)")
        if rt > 960 and b > 960: avisos.append(f"botões do Reels · {quem} entra nos 120 px da direita na metade de baixo")
    falta = [w for w in norm(t["txt"]).split() if len(w) > 2 and not w.isdigit() and w not in ditas]
    numeros = [w for w in norm(t["txt"]).split() if w.isdigit() and w not in ditas and not (set(EXTENSO.get(w, "").split()) & ditas)]
    if falta or numeros:
        avisos.append(f"fora da fala · {quem}: " + ", ".join(falta + numeros)
                      + (" ← NÚMERO que a fala não diz (regra 12)" if numeros else " (botão/rótulo de interface pode; frase inventada não)"))

# --- 3. som ---------------------------------------------------------------------------------
mp4 = Path(extra[0]) if extra else None
if mp4 is None and (proj / "saida").exists():
    c = sorted((proj / "saida").glob("*.mp4"), key=lambda p: p.stat().st_mtime)
    mp4 = c[-1] if c else None
som_txt, som_ok = "sem sons.json ainda (rode o render)", True
if (proj / "sons.json").exists():
    rs = subprocess.run([sys.executable, "bin/medir-som.py", str(proj)] + ([str(mp4)] if mp4 else []),
                        cwd=RAIZ, env=ENV, capture_output=True, text=True)
    som_txt = rs.stdout.strip() or rs.stderr.strip()[-400:]
    som_ok = "SOM OK" in rs.stdout

# --- 4. folhas ---------------------------------------------------------------------------------
folhas = []
def fonte(tam):
    for f in ("/System/Library/Fonts/Supplemental/Arial.ttf", "/System/Library/Fonts/Helvetica.ttc"):
        if Path(f).exists(): return ImageFont.truetype(f, tam)
    return ImageFont.load_default()
def quadros(tempos, larg, crop=None):
    """um quadro por instante do mp4 final, já reduzido, numa passada só do ffmpeg (select por
    número de quadro); crop = (y0, y1) em px de 1920. Extrair um por um com -ss levava 38 s."""
    tmp = Path(tempfile.mkdtemp())
    ns = [max(0, min(int(round(t * 30)), int(dur * 30) - 1)) for t in tempos]
    unicos = sorted(set(ns))
    vf = ("select='" + "+".join(f"eq(n\\,{n})" for n in unicos) + "',"
          + (f"crop=1080:{crop[1] - crop[0]}:0:{crop[0]}," if crop else "") + f"scale={larg}:-2")
    subprocess.run([FF, "-v", "error", "-y", "-i", str(mp4), "-vf", vf, "-fps_mode", "passthrough", "-q:v", "4",
                    str(tmp / "%05d.jpg")], check=True)
    arq = {n: tmp / f"{k + 1:05d}.jpg" for k, n in enumerate(unicos)}
    return [Image.open(arq[n]).copy() if arq[n].exists() else None for n in ns]
def riscar_segura(im, larg):
    d = ImageDraw.Draw(im); k = larg / 1080
    for y in (190, 1650): d.line([(0, y * k), (larg, y * k)], fill=(255, 60, 60), width=1)
    d.line([(960 * k, 960 * k), (960 * k, 1650 * k)], fill=(255, 60, 60), width=1)

if mp4 and mp4.exists() and "--sem-folhas" not in sys.argv:
    # (a) o filme inteiro, 2 quadros por segundo (1,5 se passar de 70 s), área segura riscada
    passo = 0.5 if dur <= 70 else 0.67
    ts = [k * passo for k in range(int(dur / passo) + 1)]
    COL, LW = 12, 150
    LH = round(LW * 16 / 9)
    for parte in range(0, len(ts), COL * 5):
        pts = ts[parte: parte + COL * 5]
        ims = quadros(pts, LW)
        lin = -(-len(pts) // COL)
        folha = Image.new("RGB", (COL * LW, lin * (LH + 16)), (18, 18, 18))
        d = ImageDraw.Draw(folha); fo = fonte(12)
        for k, (t, im) in enumerate(zip(pts, ims)):
            if im is None: continue
            riscar_segura(im, LW)
            x, y = (k % COL) * LW, (k // COL) * (LH + 16)
            folha.paste(im, (x, y + 16)); d.text((x + 4, y + 2), f"{t:.1f}", fill=(240, 240, 240), font=fo)
        a = fora / f"filme-{parte // (COL * 5) + 1}.jpg"; folha.save(a, quality=82); folhas.append((a, "o filme inteiro, 2 quadros por segundo; linhas vermelhas = área segura do Reels"))
    # (b) cada troca de tela e cada entrada/saída de texto, quadro a quadro
    # instantes de entrada e de saída agrupados (itens de uma lista saem juntos: uma linha só, não uma por item)
    inst = [(m["t"], m["t"] + m["dur"], f"troca → {m['nome']}") for m in ev.get("modos", [])]
    for t in ev.get("tela", []):
        inst.append((t["i"], t["i"] + 0.45, f"entra \"{t['txt'][:22]}\""))
        inst.append((t["f"] - 0.35, t["f"], f"sai \"{t['txt'][:22]}\""))
    inst.sort()
    grupos = []
    for a, b, rot in inst:
        if grupos and a - grupos[-1][1] < 0.3 and b - grupos[-1][0] < 1.6:
            g = grupos[-1]; g[1] = max(g[1], b); g[2].append(rot)
        else: grupos.append([a, b, [rot]])
    linhas = [(f"{a:.2f}  " + " · ".join(dict.fromkeys(rots))[:150], [a - 0.1 + k * (b - a + 0.25) / 7 for k in range(8)])
              for a, b, rots in grupos]
    LW2 = 168; LH2 = round(LW2 * 16 / 9)
    for parte in range(0, len(linhas), 6):
        grupo = linhas[parte: parte + 6]
        ims = quadros([t for _, ts8 in grupo for t in ts8], LW2)
        folha = Image.new("RGB", (8 * LW2, len(grupo) * (LH2 + 18)), (18, 18, 18))
        d = ImageDraw.Draw(folha); fo = fonte(13)
        for j, (rot, ts8) in enumerate(grupo):
            d.text((4, j * (LH2 + 18) + 2), f"{rot}   [{ts8[0]:.2f} → {ts8[-1]:.2f}]", fill=(255, 210, 120), font=fo)
            for k in range(8):
                im = ims[j * 8 + k]
                if im is not None: folha.paste(im, (k * LW2, j * (LH2 + 18) + 18))
        a = fora / f"trocas-{parte // 6 + 1}.jpg"; folha.save(a, quality=84)
        folhas.append((a, "cada troca de tela e cada entrada/saída de texto (tempo cortado): procurar piscada, peça em cima de peça, peça que sobra"))
    # (c) a faixa da legenda, 3 quadros por segundo
    ly = sorted({int(cfg.get("legendaY", 1575)), int(cfg.get("legendaYBox", 1600))})
    y0, y1 = max(0, min(ly) - 50), min(1920, max(ly) + 150)
    if y1 - y0 <= 420:
        ts3 = [k / 3 for k in range(int(dur * 3))]
        ims = quadros(ts3, 360, (y0, y1))
        fh = round(360 * (y1 - y0) / 1080); COL3 = 5
        lin = -(-len(ts3) // COL3)
        folha = Image.new("RGB", (COL3 * 360, lin * fh), (18, 18, 18))
        d = ImageDraw.Draw(folha); fo = fonte(11)
        for k, (t, im) in enumerate(zip(ts3, ims)):
            if im is None: continue
            # coluna a coluna: o tempo corre de cima para baixo
            x, y = (k // lin) * 360, (k % lin) * fh
            folha.paste(im, (x, y)); d.text((x + 3, y + 2), f"{t:.1f}", fill=(255, 210, 120), font=fo)
        a = fora / "legenda.jpg"; folha.save(a, quality=80)
        folhas.append((a, f"faixa da legenda (y {y0}–{y1}), 3 por segundo, lida de cima para baixo: nunca dois blocos juntos, nunca cortada"))

# --- 5. relatório ----------------------------------------------------------------------------
graves = len(verif) + (1 if quebrou else 0) + (0 if som_ok else 1)
R = [f"# Conferência — {proj.name}", "",
     f"Filme: `{rel(mp4) if mp4 else 'ainda não renderizado'}` · {dur:.1f} s · gerada em {time.strftime('%d/%m %H:%M')} ({time.time() - T0:.0f} s)", "",
     "## 1. Verificador do motor (tem de dar nada)", ""]
R += [f"- {l}" for l in verif] or ["- nada encontrado"]
if quebrou: R += ["", "**A CENA QUEBROU: a página não montou. Nada abaixo vale até corrigir.**", ""] + [f"- {l}" for l in (erros_pagina or r.stderr.strip().splitlines())[-10:]]
elif erros_pagina: R += ["", "Avisos da página (conferir):", ""] + [f"- {l}" for l in erros_pagina[:10]]
R += ["", "## 2. Textos da arte (avisos: quem revisa decide)", ""]
R += [f"- {a}" for a in avisos] or ["- margens, área segura, tempo de leitura e fidelidade à fala: nada a apontar"]
R += ["", "## 3. Som", "", "```", som_txt, "```", "Detalhe por efeito em `SOM.md`.", "",
      "## 4. Folhas para olhar (nesta ordem; pare na primeira que reprovar)", ""]
R += [f"- `{rel(a)}` — {oq}" for a, oq in folhas] or ["- sem mp4 final: renderize e rode de novo"]
R += ["", "## 5. O que a máquina não vê (olhar nas folhas)", "",
      "- texto ou arte em cima do rosto num quadro em que o rosto não foi detectado; arte sobre elemento gravado no vídeo (caixinha, tela)",
      "- a mesma linguagem de inserção repetida no vídeo (regra 13); texto que não é branco (regra 1); texto que cresce sozinho (regra 4)",
      "- peça que não sai quando a fala daquilo acaba (regra 7); box que ficou \"durão\" (regra 25)",
      "- contraste: branco solto sobre teto claro (ver `BRIEFING.md`, seção contraste)",
      "- o que ele pediu item por item: reler o pedido e marcar cada um no quadro", ""]
(proj / "CONFERENCIA.md").write_text("\n".join(R))
print(f"verificador: {len(verif) or 'nada'} · avisos de texto: {len(avisos)} · som: {'ok' if som_ok else 'COM DEFEITO'} · folhas: {len(folhas)}")
print(("PASSOU na parte mecânica" if graves == 0 else f"NÃO PASSOU ({graves} bloqueios)") + f" → {rel(proj / 'CONFERENCIA.md')}  ({time.time() - T0:.0f} s)")
sys.exit(0 if graves == 0 else 2)
