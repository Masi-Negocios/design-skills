# analisar.py <nome> [...]: BPM, batidas, tom (Krumhansl sobre o croma) e "drops" (maiores saltos de energia) de cada
# <nome>.wav desta pasta; grava em analise.json (mesmo formato que o som5/som4 leem).
import sys, json, numpy as np, librosa
from pathlib import Path
AQ = Path(__file__).parent; A = json.load(open(AQ / 'analise.json'))
MAI = np.array([6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88]); MEN = np.array([6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17])
NOMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
for n in sys.argv[1:]:
    y, sr = librosa.load(AQ / f'{n}.wav', sr=22050, mono=True)
    tempo, bt = librosa.beat.beat_track(y=y, sr=sr); beats = librosa.frames_to_time(bt, sr=sr)
    bpm = float(np.atleast_1d(tempo)[0]); bpm = 60 / np.median(np.diff(beats)) if len(beats) > 8 else bpm
    ch = librosa.feature.chroma_cqt(y=y, sr=sr).mean(1); best = (-9, '')
    for k in range(12):
        for perf, modo in ((MAI, 'maior'), (MEN, 'menor')):
            c = np.corrcoef(ch, np.roll(perf, k))[0, 1]
            if c > best[0]: best = (c, f'{NOMES[k]} {modo}')
    hop = 512; rms = librosa.feature.rms(y=y, hop_length=hop)[0]; t = librosa.frames_to_time(np.arange(len(rms)), sr=sr, hop_length=hop)
    w = int(4 * sr / hop); db = 20 * np.log10(rms + 1e-6); salto = []
    for i in range(w, len(db) - w, int(0.25 * sr / hop)):
        salto.append((db[i:i + w].mean() - db[i - w:i].mean(), t[i]))
    salto.sort(reverse=True); drops = []
    for s, tt in salto:
        if all(abs(tt - d) > 12 for d in drops): drops.append(round(float(tt), 4))
        if len(drops) == 4: break
    # o drop vai para a batida mais próxima
    drops = [round(float(beats[np.argmin(np.abs(beats - d))]), 4) for d in drops]
    A[n] = dict(bpm=round(float(bpm), 3), beats=[round(float(b), 4) for b in beats], tom=best[1], drops=drops, dur=round(len(y) / sr, 2))
    print(n, f'{bpm:.1f} BPM', best[1], 'drops', drops, f'{len(y) / sr:.0f} s')
json.dump(A, open(AQ / 'analise.json', 'w'))
