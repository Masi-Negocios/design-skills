# Recorte de papel com fervura (06/10/2026, pedido dele: "efeito de colagem de papel vai mudando a pessoa").
# Gera N variantes do mesmo recorte: borda branca de papel cortado à tesoura (irregular, diferente em cada variante),
# textura de papel diferente por cima e no verso, para o After trocar a cada 3 quadros (stop-motion).
# uso: python recorte_papel.py <recorte.png> <pasta-saida> [--n 4] [--borda 5] [--margem 24] [--seed 1] [--tinta 0.12]
# saída: <pasta>/v00000.png … (sequência), mesma área do recorte + margem em volta (o centro não muda).
import sys, os, argparse, glob
import numpy as np
from PIL import Image
from scipy import ndimage as nd

TEX = sorted(glob.glob(os.path.join(os.path.dirname(__file__), '..', '..', '..', 'motor', 'textura', 'papel-*.jpg')))

def campo(h, w, esc, rng):
    """ruído suave em [-1, 1] com grão de 'esc' px"""
    g = rng.uniform(-1, 1, (max(2, h // esc + 2), max(2, w // esc + 2))).astype(np.float32)
    im = Image.fromarray(g).resize((w + 2 * esc, h + 2 * esc), Image.BICUBIC)
    o = rng.integers(0, esc)
    return np.asarray(im)[o:o + h, o:o + w]

def textura(h, w, rng):
    t = Image.open(TEX[rng.integers(0, len(TEX))]).convert('L')
    if t.width < w or t.height < h:
        f = max(w / t.width, h / t.height) * 1.05; t = t.resize((int(t.width * f) + 1, int(t.height * f) + 1))
    x, y = rng.integers(0, t.width - w + 1), rng.integers(0, t.height - h + 1)
    a = np.asarray(t.crop((x, y, x + w, y + h))).astype(np.float32) / 255
    return a / max(1e-3, np.median(a))          # 1 = papel médio

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('img'); ap.add_argument('saida')
    ap.add_argument('--n', type=int, default=4); ap.add_argument('--borda', type=float, default=5)
    ap.add_argument('--margem', type=int, default=24); ap.add_argument('--seed', type=int, default=1)
    ap.add_argument('--tinta', type=float, default=0.12)     # força da textura de papel sobre a figura
    ap.add_argument('--cor', default='244,238,224')          # cor do papel da borda
    a = ap.parse_args()
    os.makedirs(a.saida, exist_ok=True)
    for f in glob.glob(os.path.join(a.saida, 'v*.png')): os.remove(f)
    im = Image.open(a.img).convert('RGBA')
    M = a.margem
    big = Image.new('RGBA', (im.width + 2 * M, im.height + 2 * M), (0, 0, 0, 0)); big.paste(im, (M, M))
    rgba = np.asarray(big).astype(np.float32) / 255
    rgb, al = rgba[..., :3], rgba[..., 3]
    h, w = al.shape
    dentro = al > 0.5
    # tapa furinhos e fiapos do recorte antes da borda (a tesoura não entra em vão de 3 px)
    dentro = nd.binary_closing(dentro, iterations=3)
    d = nd.distance_transform_edt(~dentro).astype(np.float32)
    papel = np.array([int(c) for c in a.cor.split(',')], np.float32) / 255
    rng0 = np.random.default_rng(a.seed)
    for k in range(a.n):
        rng = np.random.default_rng(rng0.integers(1 << 30))
        ruido = 0.65 * campo(h, w, 22, rng) + 0.35 * campo(h, w, 7, rng)
        lim = a.borda * (1 + 0.55 * ruido)
        borda = np.clip(lim - d + 0.5, 0, 1)                       # borda irregular com 1 px de antisserrilhado
        alfa = np.maximum(al, borda)
        tx = textura(h, w, rng)
        cor_borda = papel[None, None, :] * np.clip(0.94 + 0.06 * tx, 0.85, 1.04)[..., None]
        fig = rgb * (1 - a.tinta * np.clip(1 - tx, -0.6, 0.6))[..., None]
        # leve variação de impressão entre variantes (como cópias diferentes da mesma foto)
        fig = np.clip(fig * (1 + rng.uniform(-0.018, 0.018)), 0, 1)
        out = np.where((al > 0.02)[..., None], fig * al[..., None] + cor_borda * (1 - al[..., None]), cor_borda)
        o = np.dstack([np.clip(out, 0, 1), alfa])
        Image.fromarray((o * 255 + 0.5).astype(np.uint8), 'RGBA').save(os.path.join(a.saida, f'v{k:05d}.png'))
    print(a.saida, a.n, 'variantes', w, 'x', h, 'margem', M)

main()
