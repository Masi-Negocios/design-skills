---
name: assistir-video
description: Assistir a um vídeo local ou baixado - extrai quadros em folha de contato, lê o que aparece na tela, descreve o ritmo do corte e transcreve a fala. Use quando o usuário mandar um .mp4/.mov/.webm como referência, pedir para "ver este vídeo", analisar uma edição, ou quando precisar entender o conteúdo de um vídeo antes de reproduzir o estilo dele.
---

# Assistir a um vídeo

Claude não recebe vídeo direto, mas **vê** um vídeo do mesmo jeito que uma
pessoa folheia um storyboard: quadros em sequência, mais o áudio transcrito.
Esta skill monta isso.

## Setup

O ffmpeg vem do pacote `imageio-ffmpeg` (não precisa instalar o ffmpeg do
sistema):

```bash
python -m pip install -q imageio-ffmpeg pillow
```

## 1. Ficha técnica

Antes de olhar, saiba o que é: duração, resolução, taxa de quadros e se tem
áudio. Um reels vertical de 8 s e um filme 16:9 de 3 min pedem leituras
diferentes.

```bash
python -c "
import imageio_ffmpeg, subprocess, sys
exe = imageio_ffmpeg.get_ffmpeg_exe()
r = subprocess.run([exe, '-i', sys.argv[1]], capture_output=True, text=True)
for l in r.stderr.splitlines():
    if 'Duration' in l or 'Stream #' in l: print(l.strip())
" "CAMINHO/DO/VIDEO.mp4"
```

## 2. Folha de contato

Extraia N quadros distribuídos na duração e monte uma grade única. **Sempre
uma folha só**: abrir 20 imagens separadas gasta contexto à toa e perde a
sequência, que é justamente o que importa num vídeo.

```bash
python - <<'PY'
import imageio_ffmpeg, subprocess, os
from PIL import Image, ImageDraw
VIDEO = "CAMINHO/DO/VIDEO.mp4"
SAIDA = "folha-video.png"
DUR   = 12.0     # duração em segundos (da ficha técnica)
N     = 16       # quadros

exe = imageio_ffmpeg.get_ffmpeg_exe()
tmp = "_q"
os.makedirs(tmp, exist_ok=True)
tempos = [DUR * i / (N - 1) for i in range(N)]
for i, t in enumerate(tempos):
    subprocess.run([exe, "-y", "-ss", f"{t:.2f}", "-i", VIDEO, "-frames:v", "1",
                    "-vf", "scale=420:-1", f"{tmp}/f{i:02d}.png"], capture_output=True)

ims = [Image.open(f"{tmp}/f{i:02d}.png").convert("RGB") for i in range(N)
       if os.path.exists(f"{tmp}/f{i:02d}.png")]
cols = 4
cw, ch = ims[0].width, ims[0].height + 22
linhas = (len(ims) + cols - 1) // cols
folha = Image.new("RGB", (cols * cw, linhas * ch), (16, 16, 20))
d = ImageDraw.Draw(folha)
for i, im in enumerate(ims):
    x, y = (i % cols) * cw, (i // cols) * ch + 22
    folha.paste(im, (x, y))
    d.text((x + 4, y - 18), f"{tempos[i]:.1f}s", fill=(255, 220, 120))
folha.save(SAIDA)
print(SAIDA, folha.size)
PY
```

Depois: **leia a folha com o Read**. É aí que você assiste.

## 3. Onde o corte acontece

Para entender o RITMO da edição (que é quase sempre o ponto quando alguém
manda um vídeo de referência), meça as trocas de plano em vez de adivinhar:

```bash
python -c "
import imageio_ffmpeg, subprocess, sys, re
exe = imageio_ffmpeg.get_ffmpeg_exe()
r = subprocess.run([exe, '-i', sys.argv[1], '-filter:v', \"select='gt(scene,0.35)',showinfo\",
                    '-f', 'null', '-'], capture_output=True, text=True)
ts = [float(m) for m in re.findall(r'pts_time:([\d.]+)', r.stderr)]
print('cortes em:', [round(t,2) for t in ts])
if len(ts) > 1:
    d = [round(ts[i+1]-ts[i],2) for i in range(len(ts)-1)]
    print('duração dos planos:', d)
    print('plano médio:', round(sum(d)/len(d),2), 's')
" "CAMINHO/DO/VIDEO.mp4"
```

Plano médio abaixo de 1 s é corte seco de reels; acima de 4 s é respiro de
filme institucional. Isso muda o que você vai reproduzir.

## 4. A fala

Se houver faixa de áudio e a fala importar, extraia e transcreva:

```bash
python -c "
import imageio_ffmpeg, subprocess, sys
exe = imageio_ffmpeg.get_ffmpeg_exe()
subprocess.run([exe,'-y','-i',sys.argv[1],'-vn','-ac','1','-ar','16000','audio.wav'],capture_output=True)
print('audio.wav pronto')
" "CAMINHO/DO/VIDEO.mp4"
```

Para transcrever, use o que estiver conectado na sessão (o MCP do Magnific tem
ferramentas de áudio). Não invente a fala a partir das imagens: se não deu para
transcrever, diga que o áudio não foi lido.

## 5. O que reportar

Vídeo de referência quase nunca é sobre "o que aparece", e sim sobre **como**.
Descreva nesta ordem:

1. **O que é** — formato, duração, se é peça pronta ou captura de tela.
2. **O ritmo** — plano médio, se o corte acompanha música, se há tempo de leitura.
3. **O movimento** — câmera, ou animação de elemento; entrada e saída de texto.
4. **A régua visual** — paleta, tipografia, se tem grão/vinheta/transição.
5. **O que dá para trazer** — e o que não dá, com o motivo.

Aponte o segundo exato quando citar um momento ("aos 3,4 s o texto entra por
baixo"). É o que permite reproduzir de verdade.

## Vídeo que não está no disco

- **URL direta** (.mp4): baixe com `curl -sL -o video.mp4 URL`.
- **YouTube/Vimeo/Instagram**: precisa de `yt-dlp` (`python -m pip install -q yt-dlp`,
  depois `python -m yt_dlp -f "mp4[height<=720]" -o video.mp4 URL`). Se falhar por
  bloqueio da plataforma, diga isso e peça o arquivo.
- **Muito longo** (> 5 min): faça a folha de contato do trecho que interessa, não
  do arquivo inteiro. Pergunte qual trecho se não estiver claro.

## Limites, para não prometer o que não entrega

- Você vê **quadros**, não movimento contínuo: interpolação, motion blur e
  micro-timing só dá para inferir pela diferença entre quadros vizinhos.
- Áudio só é "ouvido" se for transcrito. Música, mixagem e sincronia fina não.
- Não afirme que "assistiu" a um vídeo do qual só extraiu 8 quadros: diga
  quantos quadros você viu e de que trechos.
