# v6 (06/10, "voce cortou o silencio mas recortou o final da frase"): corta so silencio de verdade, medido na energia do
# audio (nao no fim da palavra do Whisper, que vem cedo), guardando 0,16 s depois do fim da voz e 0,07 s antes do
# comeco. Alvo do silencio que sobra: ponto 0,30 s, virgula 0,18 s, entre pecas 0,32 s. Depois 1,12x.
import json, subprocess, numpy as np
F = 'ffmpeg'; SR = 48000; VEL = 1.12; DUR = 104.4
J = json.load(open('narracao-v4.json')); W = J['palavras']
raw = subprocess.run([F, '-v', 'error', '-i', 'narracao-v4.wav', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
x = np.frombuffer(raw, np.float32).copy()
H = int(0.01 * SR); n = len(x) // H
rms = np.sqrt(np.mean(x[:n * H].reshape(n, H) ** 2, axis=1) + 1e-12); db = 20 * np.log10(rms)
pico = np.percentile(db, 99); silencio = db < pico - 42          # 42 dB abaixo do pico da voz
def janela_silencio(t0, t1):
    """maior trecho continuo de silencio dentro de [t0, t1] (em s)"""
    a, b = int(t0 * 100), int(t1 * 100); best = (0, 0); k = a
    while k < b:
        if silencio[k]:
            j = k
            while j < b and silencio[j]: j += 1
            if j - k > best[1] - best[0]: best = (k, j)
            k = j
        else: k += 1
    return best[0] / 100, best[1] / 100
def alvo(a, b):
    if b['peca'] != a['peca']: return 0.32
    return 0.30 if a['p'].endswith('.') else 0.18
cortes = []; relatorio = []
s0, s1 = janela_silencio(0, W[0]['i'] + 0.1)
if s1 - s0 > 0.4: cortes.append((s0 + 0.15, s1 - 0.12))
for a, b in zip(W, W[1:]):
    if b['i'] - a['f'] < 0.12: continue
    s0, s1 = janela_silencio(a['f'] - 0.25, b['i'] + 0.25)       # procura o silencio em volta da fronteira
    g = s1 - s0; t = alvo(a, b)
    s0c, s1c = s0 + 0.16, s1 - 0.07                                # margens de seguranca na voz
    tira = min(g - t, s1c - s0c)
    if tira > 0.05:
        c = s0c + ((s1c - s0c) - tira) * 0.5
        cortes.append((c, c + tira)); relatorio.append((a['p'], round(g, 2), round(tira, 2)))
cortes.sort()
partes, ini, m = [], 0.0, int(0.008 * SR)
for a0, a1 in cortes:
    seg = x[int(ini * SR):int(a0 * SR)].copy()
    if len(seg) > 2 * m: seg[:m] *= np.linspace(0, 1, m); seg[-m:] *= np.linspace(1, 0, m)
    partes.append(seg); ini = a1
seg = x[int(ini * SR):].copy(); seg[:m] *= np.linspace(0, 1, m); partes.append(seg)
y = np.concatenate(partes)
subprocess.run([F, '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f'atempo={VEL}', '-ar', str(SR), 'narracao-v6.wav'], input=y.tobytes(), check=True)
def M(t):
    tirado = 0.0
    for a0, a1 in cortes:
        if t >= a1: tirado += a1 - a0
        elif t > a0: tirado += t - a0
    return (t - tirado) / VEL
anc = sorted(set([0.0] + [c for p in cortes for c in p] + [w['i'] for w in W] + [w['f'] for w in W] + [DUR]))
json.dump([[round(t, 3), round(M(t), 3)] for t in anc], open('mapa-v6.json', 'w'))
json.dump({'duracao': round(M(DUR), 3), 'palavras': [{**w, 'i': round(M(w['i']), 3), 'f': round(M(w['f']), 3)} for w in W]}, open('narracao-v6.json', 'w'), ensure_ascii=False, indent=0)
print('cortes', len(cortes), '| tirado', round(sum(b - a for a, b in cortes), 2), 's | fim', round(M(DUR), 2), 's | limiar', round(pico - 42, 1), 'dB')
print('maiores cortes:', sorted(relatorio, key=lambda r: -r[2])[:8])
