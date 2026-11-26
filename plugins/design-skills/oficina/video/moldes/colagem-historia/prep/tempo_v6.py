# tempo das imagens na v5: a voz teve silencios cortados (saltos) e acelerou 1,12x; as imagens nao podem pular, entao
# cada salto vira uma aceleracao suave (gaussiana de 0,35 s). Gera a tabela filme(v5) -> tempo antigo (v4) e grava
# ae/src/_tempo-v6.jsx para o filme.jsx remapear as tiras, e ae/tempo-v6.json para o som.
import json, numpy as np
MAPA = json.load(open('narracao/mapa-v6.json')); VEL = 1.12; SIG = 0.35
old = np.array([m[0] for m in MAPA]); new = np.array([m[1] for m in MAPA])
# saltos: onde o tempo antigo anda sem o novo andar (trechos cortados)
saltos = []
for k in range(1, len(old)):
    dn, do = new[k] - new[k - 1], old[k] - old[k - 1]
    if dn < 1e-4 and do > 1e-3: saltos.append((new[k], do))
fim_new = new[-1]; dt = 1 / 120; t = np.arange(0, fim_new + dt, dt)
r = np.full_like(t, VEL)
for tk, dk in saltos: r += dk * np.exp(-0.5 * ((t - tk) / SIG) ** 2) / (SIG * np.sqrt(2 * np.pi))
o = np.concatenate([[0], np.cumsum((r[1:] + r[:-1]) / 2 * dt)])
o *= old[-1] / o[-1]                       # fecha exatamente no fim antigo
erro = [abs(np.interp(n, t, o) - od) for od, n in zip(old, new)]
print('saltos', len(saltos), '| erro de sincronia max', round(max(erro), 3), 's, medio', round(float(np.mean(erro)), 3), '| velocidade max', round(float(r.max()), 2))
amostra = np.arange(0, fim_new + 1e-6, 0.1); val = np.interp(amostra, t, o)
json.dump({'novo': [round(float(a), 3) for a in amostra], 'antigo': [round(float(v), 4) for v in val], 'fim': round(float(fim_new), 3)}, open('ae/tempo-v6.json', 'w'))
with open('ae/src/_tempo-v6.jsx', 'w') as f:
    f.write('// gerado por ae/prep/tempo_v5.py: tempo do filme v5 (a cada 0,1 s) -> tempo antigo (v4) das tiras\n')
    f.write('var T5_NOVO = [' + ','.join(f'{a:.3f}' for a in amostra) + '];\n')
    f.write('var T5_ANTIGO = [' + ','.join(f'{v:.4f}' for v in val) + '];\nvar T5_FIM = ' + f'{fim_new:.3f}' + ';\n')
