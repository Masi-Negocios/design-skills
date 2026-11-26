# parado.py <video> — mede quanto cada quadro difere do anterior e acusa os trechos quase parados
import subprocess, sys, re, os
ff = (__import__('shutil').which('ffmpeg') or 'ffmpeg')
r = subprocess.run([ff, '-i', sys.argv[1], '-vf', 'scale=270:480,tblend=all_mode=difference,signalstats,metadata=print:key=lavfi.signalstats.YAVG', '-f', 'null', '-'], capture_output=True, text=True).stderr
v = [float(x) for x in re.findall(r'YAVG=([\d.]+)', r)]
lim = float(sys.argv[2]) if len(sys.argv) > 2 else .12
print('quadros', len(v), 'média', round(sum(v) / len(v), 3))
ini = None
for i, x in enumerate(v + [9]):
    if x < lim and ini is None: ini = i
    if x >= lim and ini is not None:
        if i - ini >= 8: print(f'  quase parado {ini/30:.2f}–{i/30:.2f} s ({(i-ini)/30:.2f} s)  média {sum(v[ini:i])/(i-ini):.3f}')
        ini = None
print('por segundo:', ' '.join(f'{sum(v[s*30:(s+1)*30])/30:.2f}' for s in range(len(v)//30)))
