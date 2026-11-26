"""Continua a borda direita da capa para dentro da página 2, a partir dos pixels reais da capa.

Dentro do círculo da capa (medido pelo arco: ver CIRCULO) a cor da borda segue cheia até o arco;
fora dele a cor esmaece até sumir no escuro da página 2. Sai um PNG 1080x1440 com alfa que entra
na sala da página 2, embaixo da textura.

uso: python motor/continuar_capa.py        (lê assets/capa-4-formas.jpg; sem ela, usa a borda salva)
"""
import numpy as np
from PIL import Image, ImageFilter
from pathlib import Path

A = Path(__file__).resolve().parent.parent / 'assets'
W, H = 1080, 1440
ESC, CORTE = 1440 / 1402, 36                     # capa 1122x1402 → 3:4
CX, CY, R = 756.3 * ESC - CORTE, 579.8 * ESC, 486.8 * ESC   # círculo do arco externo, em px da página
LARG_FORA = 150                                   # quanto a cor de fora do círculo anda antes de sumir


def borda_da_capa(entrada=None):
    if entrada:                                                     # capa molde já renderizada (página 1)
        return np.asarray(Image.open(entrada).convert('RGB')).astype(np.float32)[:, W - 14:W - 2]
    cheia = A / 'capa-4-formas.jpg'
    if cheia.exists():
        return np.asarray(Image.open(cheia).convert('RGB')).astype(np.float32)[:, W - 14:W - 2]
    # provisório: recorte x 700..1122 do original, salvo antes do bloqueio do macOS
    b = Image.open(A / 'capa-borda-direita.jpg').convert('RGB')
    b = b.resize((round(b.width * ESC), H), Image.LANCZOS)
    x_borda = round(1122 * ESC) - CORTE - round(700 * ESC)   # onde fica x=1080 da página dentro do recorte
    return np.asarray(b).astype(np.float32)[:, x_borda - 14:x_borda - 2]


def main(entrada=None, saida=None):
    col = borda_da_capa(entrada).mean(1)                                   # H x 3
    # suaviza na vertical (tira cabelo e ruído), mantém a variação grande de luz
    img = Image.fromarray(np.clip(col[:, None, :].repeat(8, 1), 0, 255).astype(np.uint8))
    col = np.asarray(img.filter(ImageFilter.GaussianBlur((0.1, 18)))).astype(np.float32)[:, 0, :]

    ys, xs = np.mgrid[0:H, 0:W].astype(np.float32)
    px = xs + W                                                      # x no panorama (página 2 começa em 1080)
    d = np.hypot(px - CX, ys - CY)
    dentro = d <= R
    # distância horizontal até o arco (para a faixa de fora esmaecer a partir dele)
    dx_arco = np.sqrt(np.clip(R ** 2 - (ys - CY) ** 2, 0, None)) + CX - W
    ini = np.where(np.abs(ys - CY) < R, np.maximum(dx_arco, 0), 0)
    dx_arco = np.where(np.abs(ys - CY) < R, dx_arco, -1)
    t = np.clip((xs - ini) / LARG_FORA, 0, 1)
    fade = 1 - t * t * (3 - 2 * t)
    # dentro da lente a cor cheia só na emenda; perto do arco ela afina para 0,78 (mais leve, "ficou pesada" 30/09)
    tl = np.clip(xs / np.maximum(ini, 1), 0, 1)
    alfa = np.where(dentro, 1.0 - 0.22 * tl * tl, fade)
    # fora do círculo a capa é mais escura (medido: ~0,6 do tom de dentro)
    linha_entra = dx_arco > 0                                        # nesta altura o círculo invade a página 2
    fora_escuro = np.where(dentro, 1.0, np.where(linha_entra, 0.62, 1.0))
    rgb = col[:, None, :] * fora_escuro[..., None]
    out = np.dstack([rgb, alfa * 255]).clip(0, 255).astype(np.uint8)
    destino = Path(saida) if saida else A / 'capa-continuacao.png'
    destino.parent.mkdir(parents=True, exist_ok=True)
    Image.fromarray(out, 'RGBA').save(destino, optimize=True)
    print(destino.name, ': círculo', round(CX, 1), round(CY, 1), 'r', round(R, 1))


if __name__ == '__main__':
    import sys
    main(*(sys.argv[1:3]))
