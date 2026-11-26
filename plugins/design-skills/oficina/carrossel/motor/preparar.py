# Prepara os assets do carrossel: capa no 3:4, coluna aparada, texturas de papel em faixa única.
# Uso: python3 motor/preparar.py   (rodar da pasta <carrossel>/)
from PIL import Image, ImageFilter
import numpy as np
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
A = RAIZ / 'assets'
PAG_W, PAG_H = 1080, 1440
MAX_PAGINAS = 8  # a faixa de textura cobre até 8 páginas sem repetir


def capa():
    # A arte original é 1122x1402 (4:5). Escala pela altura e corta o excesso dos dois lados.
    # o macOS bloqueia a leitura do arquivo em Downloads: ele precisa estar em assets/capa-original.jpg
    src = A / 'capa-original.jpg'
    if not src.exists():
        print('capa: falta assets/capa-original.jpg (arrastar o arquivo para a pasta)')
        return
    im = Image.open(src).convert('RGB')
    s = PAG_H / im.height
    w = round(im.width * s)
    im = im.resize((w, PAG_H), Image.LANCZOS)
    x0 = (w - PAG_W) // 2
    im.crop((x0, 0, x0 + PAG_W, PAG_H)).save(A / 'capa-4-formas.jpg', quality=96)
    print('capa: escala', round(s, 4), 'corte x0', x0)


def coluna():
    im = Image.open(A / 'colunas' / 'coluna-jonica-recorte-bruto.png').convert('RGBA')
    al = np.asarray(im)[..., 3]
    ys, xs = np.where(al > 8)
    # eixo medido pela média das bordas do fuste (linhas 700-2100 da geração)
    centros = []
    for y in range(700, 2100, 50):
        row = np.where(al[y] > 128)[0]
        centros.append((row.min() + row.max()) / 2)
    eixo = float(np.median(centros))
    meia = max(eixo - xs.min(), xs.max() - eixo) + 4
    box = (round(eixo - meia), ys.min() - 2, round(eixo + meia), ys.max() + 3)
    c = im.crop(box)
    c.save(A / 'colunas' / 'coluna-jonica.png', optimize=True)
    print('coluna:', c.size, 'eixo centralizado em', c.width / 2)


def _cobrir(im, w, h):
    s = max(w / im.width, h / im.height)
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    x0, y0 = (im.width - w) // 2, (im.height - h) // 2
    return im.crop((x0, y0, x0 + w, y0 + h))


def texturas():
    # Escala NATIVA da foto (ampliar 2,1x deixou o dente grosso demais: "textura grande demais", 30/09).
    # O CSS usa a 0,8x e cada sala pega um pedaço diferente da foto, sem repetir.
    t = A / 'texturas'
    p1 = Image.open(t / 'Paper001_4K-JPG_Color.jpg').convert('L')
    L = np.asarray(p1).astype(np.float32)
    b1 = np.asarray(p1.filter(ImageFilter.GaussianBlur(6))).astype(np.float32)
    b2 = np.asarray(p1.filter(ImageFilter.GaussianBlur(60))).astype(np.float32)
    fino = L - b1
    manchas = b1 - b2
    fino /= (np.abs(fino).std() + 1e-6)
    manchas /= (np.abs(manchas).std() + 1e-6)
    out = 128 + 13 * fino + 4 * manchas
    Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)).save(t / 'tex-dente.png', optimize=True)
    p2 = Image.open(t / 'Paper002_4K-JPG_Color.jpg').convert('L').rotate(90, expand=True)
    L2 = np.asarray(p2).astype(np.float32)
    base = np.asarray(p2.filter(ImageFilter.GaussianBlur(24))).astype(np.float32)
    fib = np.clip(L2 / (base + 1e-6), 0, 1.0)
    fib = 1 - (1 - fib) * 1.4
    Image.fromarray(np.clip(fib * 255, 0, 255).astype(np.uint8)).save(t / 'tex-fibras.png', optimize=True)
    print('texturas: dente', p1.size, 'fibras', p2.size)


if __name__ == '__main__':
    capa()
    coluna()
    texturas()
