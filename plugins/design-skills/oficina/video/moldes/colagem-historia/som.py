# Como nasceu o Claude v3 - som do filme inteiro (98,2 s): narracao (Kore, Gemini 3.1) + Cornfield Chase (a partir de
# 21,3 s da faixa) + efeito em cada gesto que se mexe na tela (papel voando, gaveta, calendario, jornal, carimbo,
# baloes, conversa, celular tocando) e grave atras das trocas. Volume final -14 LUFS medido no arquivo final.
# uso: python3 -I ae/som.py   (de dentro de 02-como-nasceu-o-claude/)
import subprocess, re
F = 'ffmpeg'
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'   # a pasta acima do filme
S = RAIZ + '<oficina>/assets/sons/sonniss/'
BIB = RAIZ + '<oficina>/assets/sons/biblioteca/'
def bib(n): return subprocess.run(['find', BIB, '-name', n], capture_output=True, text=True).stdout.split('\n')[0]
PARCHED = S + '2017/Eiravaein Sound - Parched/'
PEN = PARCHED + 'Parched,drawing,crisp,paper,notebook,pen,stroke,scribble,short,steady.wav'
VOA = PARCHED + 'Parched,paper,movement,linen,shake,crimp,wobble.wav'
AMASSA = PARCHED + 'Parched,drawing,crisp,paper,notebook,crumpling.wav'
PF = S + '2026/Cinematic Sound Design - Paper Foley/'
PAG, PAG2, JORNAL = PF + 'Encyclopedia Glossy Page Turn Muted.wav', PF + 'A4 Printing Paper Rattle Page Turn Tail.wav', PF + 'Newspaper Static Foley Rummage.wav'
UI = S + '2026/Cinematic Sound Design - Interface & Infographics/'
SNAP, POP = UI + 'Interface Percussion Snap.wav', UI + 'Interface Pop High Short.wav'
FOLHA = S + '2019/Airborne Sound - Organic Whooshes/Whoosh,Organic,Fabric,Glove,Airy,Breathy,Punchy.wav'
REDEMOINHO = S + '2019/Articulated Sounds - Magic Elements vol.1/MAGIC AIR Large Whoosh, Swirl, Wind Gust, Foliage 01.wav'
RAJADA = S + '2024/Rescopic Sound - Distinct Whooshes/WHSH_Airy-Whoosh Wind Gust 11_RSCPC_DW.wav'
CONFETE = S + '2026/Cinematic Sound Design - Hybrid Game & UI Elements/Cofetti Whoosh Pluck Spill.wav'
VIBRA = S + '2019/2496SoundEffects - Tech Toys Electronics Pack 1/Cell Phone Vibrate Alert Normal.wav'
TOQUE = S + '2026/CB_Sounddesign - Applicable Sounds - Organic UI and Building Games SFX/UIMisc_Xylophone Ringtone 2_CB Sounddesign_APPlicable Sounds.wav'
A = 'audio/'
SWOOSH, GRAVE = bib('swoosh-vento-suave.wav'), bib('woosh-bass-3.wav')
NOTIF, ENVIA, TINK, TEXTO = bib('notificacao-minimal-suave.wav'), bib('essential-notification.wav'), bib('tink.wav'), bib('texto-sutil-v1.wav')

# mapa da ponte nova (C): tempo da narracao v3 -> v4; MN() marca um tempo que ja e da v4
MAPA = [(62.45, 64.35), (62.72, 64.60), (66.0, 68.6), (66.8, 69.20), (67.62, 69.6), (67.95, 69.9), (68.9, 70.38), (69.6, 71.16), (70.0, 71.92),
        (70.6, 74.1), (70.72, 74.26), (71.3, 75.9), (73.0, 77.5), (73.62, 79.3), (74.3, 80.0), (75.76, 83.74), (76.3, 84.55), (200, 208.25)]
def N(t):
    if t < 62.45: return t
    for (a0, b0), (a1, b1) in zip(MAPA, MAPA[1:]):
        if t <= a1: return b0 + (t - a0) * (b1 - b0) / (a1 - a0)
    return t + 8.25
class MN(float): pass
# (tempo no filme, arquivo, inicio no arquivo, duracao, ganho dB)
EF = [
    # ---- A: corredor
    (1.0, VOA, 0, 1.0, -27), (6.0, VOA, 0, 1.0, -28), (11.6, VOA, 0, 1.0, -27),
    (2.6, FOLHA, 0, 0.46, -18), (10.4, FOLHA, 0, 0.46, -18),
    *[(t, PAG2, 0, 0.35, -30) for t in (1.16, 2.68, 4.84, 6.12, 7.82, 9.14, 10.84)],      # troca das fotos do Dario
    (4.9, PEN, 0, 0.45, -21), (1.0, SNAP, 0, 0.4, -21), (2.72, PEN, 0.1, 0.45, -22),
    (6.12, PEN, 0.3, 0.5, -19), (6.5, PEN, 0.6, 0.35, -21), (6.62, PEN, 0, 0.4, -22),
    (9.95, PEN, 0, 0.7, -18), (10.9, PEN, 0.2, 2.0, -18), (11.9, PEN, 0, 0.3, -21), (12.72, PEN, 0, 0.45, -21), (14.2, PEN, 0, 0.4, -20), (14.84, PEN, 0.5, 0.6, -20),
    (13.6, VOA, 0, 1.0, -21), (14.6, VOA, 0, 1.0, -22), *[(14.8 + 0.4 * k, SNAP, 0, 0.3, -29) for k in range(3)],
    *[(16.25 + i * 0.36, POP, 0, 0.4, -22) for i in range(6)], (16.4, AMASSA, 1.0, 1.2, -27),
    (17.5, A + 'elevador.mp3', 0, 2.0, -15), (19.0, SWOOSH, 0, 1.0, -14), (19.25, FOLHA, 0, 0.46, -15), (19.3, GRAVE, 0, 1.6, -16),
    # ---- B1: a sala de 2021
    (20.86, PEN, 0, 0.5, -22), (24.88, PEN, 0.3, 0.8, -20), (24.92, PEN, 0.1, 0.45, -23), (30.18, PEN, 0.2, 0.45, -22),
    *[(19.55 + t, PAG2, 0, 0.4, -24) for t in (2.0, 3.1, 4.4, 6.0, 7.9)],                 # post-its colando
    (23.38, SNAP, 0, 0.4, -20), (26.55, PAG, 0, 0.5, -15), (26.6, FOLHA, 0, 0.46, -20), (26.95, PEN, 0, 0.5, -18),
    (28.9, REDEMOINHO, 0, 2.29, -16), (30.4, VOA, 0, 1.0, -20), (31.6, REDEMOINHO, 0.3, 1.99, -19), (33.2, VOA, 0, 1.0, -21),
    *[(34.55 + 0.24 * i, SNAP, 0, 0.35, -18) for i in range(6)],                         # letras de "Claude" pousando
    (35.75, SWOOSH, 0, 1.0, -14), (36.05, GRAVE, 0, 1.6, -16),
    # ---- B2: a parede de 2022 a hoje
    (36.6, FOLHA, 0, 0.46, -20), (37.16, PEN, 0.2, 0.45, -23), (40.14, PEN, 0.3, 0.45, -23), (38.25, PAG2, 0, 0.4, -20), (38.65, PAG, 0, 0.4, -24),
    (39.14, A + 'gaveta-metal.mp3', 0.7, 0.9, -12), (39.15, AMASSA, 2.0, 0.6, -26), (39.65, SNAP, 0, 0.4, -20),
    (40.1, PAG, 0, 0.5, -18), (40.4, PAG, 0, 0.5, -19), (40.7, PAG, 0, 0.5, -18), (41.0, PAG, 0, 0.5, -19),
    (41.6, JORNAL, 0, 0.8, -20), (42.75, PAG2, 0, 0.6, -15), (42.78, SNAP, 0, 0.4, -18), (42.5, PEN, 0.2, 1.3, -21),
    (44.2, FOLHA, 0, 0.46, -21), (45.34, SNAP, 0, 0.4, -18), (46.0, PEN, 0, 1.1, -20), (46.86, PEN, 0.4, 0.9, -21),
    # v4: a constituicao na fala nova, uma regra grifada por vez, a cidade acendendo; sem as tiras do faturamento
    (51.3, VOA, 0, 1.0, -21), (52.3, PAG2, 0, 0.4, -20), (52.66, PAG2, 0, 0.4, -21), (53.02, PAG2, 0, 0.4, -20), (53.3, PEN, 0, 0.9, -20),
    *[(t, PEN, 0.1 * i, 0.85, -22) for i, t in enumerate((55.10, 56.48, 57.46, 58.36, 59.30))],
    *[(61.0 + 0.27 * k, TINK, 0, 0.3, -33) for k in range(6)], (61.4, CONFETE, 0, 2.54, -15),
    (MN(63.75), SWOOSH, 0, 1.0, -14), (MN(64.05), JORNAL, 0.2, 0.5, -16), (MN(64.05), GRAVE, 0, 1.6, -16),
    # ---- C: o dono hoje (tempos da v3 passam pelo mapa N da ponte nova)
    (67.62, POP, 0, 0.4, -21), (67.95, POP, 0, 0.4, -22), (68.9, PAG2, 0, 0.35, -21), (69.6, PAG2, 0, 0.35, -22), (70.0, PAG2, 0, 0.35, -22),
    (70.72, RAJADA, 0.3, 2.2, -14), (70.8, VOA, 0, 1.0, -20),
    (71.3, FOLHA, 0, 0.46, -18), (72.05, PAG2, 0, 0.5, -16),
    (73.62, PEN, 0, 1.3, -16), (MN(82.0), PEN, 0.3, 1.1, -17), (76.3, FOLHA, 0, 0.46, -18), (77.05, PAG2, 0, 0.5, -16), (79.48, PEN, 0, 0.4, -22),
    (80.22, PEN, 0.3, 0.55, -16), (81.64, PEN, 0.6, 1.0, -16),
    (83.1, PAG, 0, 0.5, -14), (83.2, FOLHA, 0, 0.46, -19), (83.5, TINK, 0, 0.4, -20), (84.15, POP, 0, 0.4, -18),
    (84.56, SNAP, 0, 0.4, -13), (84.58, GRAVE, 0, 1.2, -19),
    (MN(67.32), PEN, 0.1, 0.45, -23), (MN(79.64), PEN, 0.3, 0.45, -23), (MN(97.93), PEN, 0.2, 0.45, -23),
    (87.62, NOTIF, 0, 1.2, -16), (88.2, TEXTO, 0, 0.45, -26), (88.68, ENVIA, 0, 1.0, -17),
    (89.64, NOTIF, 0, 1.0, -21), (90.05, POP, 0, 0.4, -21), (90.68, NOTIF, 0, 1.0, -21), (91.15, POP, 0, 0.4, -21),
    (90.9, SNAP, 0, 0.4, -14), (90.92, GRAVE, 0, 1.4, -15), (91.7, SWOOSH, 0, 1.2, -15), (91.75, FOLHA, 0, 0.46, -18),
    (91.88, TEXTO, 0, 0.45, -23), (92.48, PEN, 0, 0.45, -17),
    (93.32, VIBRA, 0, 3.0, -13), (93.4, TOQUE, 0, 3.4, -22),
]
import json, numpy as np
TV = json.load(open('ae/tempo-v6.json'))   # v5: silencios cortados + voz 1,12x; as imagens seguem esta tabela
def V5(t): return float(np.interp(t, TV['antigo'], TV['novo']))
DUR = TV['fim']
EF = [(V5(t if isinstance(t, MN) else N(t)), *r) for (t, *r) in EF]
INI_MUS = 41.52 - V5(20.22)        # o orgao cheio continua caindo no "comeco de 2021"
FIM_SWELL = V5(102.39) + 0.2
ent = ['-t', str(DUR), '-i', 'narracao/narracao-v6.wav', '-ss', f'{INI_MUS:.2f}', '-t', str(DUR + 0.5), '-i', A + 'musica-cornfield-chase.m4a']
fil = ['[0:a]aresample=48000,aformat=channel_layouts=stereo[voz]',
       f'[1:a]aresample=48000,aformat=channel_layouts=stereo,volume=-11dB,afade=t=in:d=1.5,'
       f"volume='if(gte(t,{FIM_SWELL:.2f}),1+0.9*min(1,(t-{FIM_SWELL:.2f})/0.8),1)':eval=frame,afade=t=out:st={DUR - 1.4}:d=1.4[mus]"]
for i, (t, arq, ss, d, g) in enumerate(EF):
    ent += ['-ss', str(ss), '-t', str(d), '-i', arq]; ms = int(t * 1000)
    fil.append(f'[{i + 2}:a]aresample=48000,aformat=channel_layouts=stereo,afade=t=out:st={max(0, d - 0.08):.2f}:d=0.08,volume={g}dB,adelay={ms}|{ms}[e{i}]')
fil.append('[voz][mus]' + ''.join(f'[e{i}]' for i in range(len(EF))) + f'amix=inputs={len(EF) + 2}:normalize=0,apad,atrim=0:{DUR},alimiter=limit=0.89[a]')
subprocess.run([F, '-v', 'error', '-y', *ent, '-filter_complex', ';'.join(fil), '-map', '[a]', '-ar', '48000', '-c:a', 'pcm_s16le', 'ae/render/_som.wav'], check=True)
def lufs(f):
    r = subprocess.run([F, '-nostats', '-i', f, '-af', 'ebur128=framelog=quiet', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1])
g = -14 - lufs('ae/render/_som.wav')
for _ in range(3):   # o limitador muda a medida: corrige ate ficar a 0,2 dB do alvo
    subprocess.run([F, '-v', 'error', '-y', '-i', 'ae/render/_som.wav', '-af', f'volume={g:.2f}dB,alimiter=limit=0.89', '-c:a', 'pcm_s16le', 'ae/render/som.wav'], check=True)
    e = -14 - lufs('ae/render/som.wav')
    if abs(e) < 0.2: break
    g += e
print('som pronto:', len(EF), 'efeitos, ganho', round(g, 2), 'dB, final', lufs('ae/render/som.wav'), 'LUFS')
