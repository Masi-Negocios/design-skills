# Papéis que voam e objetos de papel do filme (06/10/2026): folhas impressas, listagem de computador, gráfico, post-it,
# recortes rasgados, jornal, recorte da frase do Dario, páginas da constituição, folhas de calendário, letras de revista
# do "Claude", pasta "pronto", balões de conversa. Tudo sobre as texturas de papel reais do motor (ambientCG, CC0).
# uso: python3 -I ae/prep/folhas.py   (de dentro de 02-como-nasceu-o-claude/)  → ae/img/*.png
import os, glob, math, random
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops

R = os.path.dirname(os.path.abspath(__file__)) + '/../'
OUT = R + 'img/'
os.makedirs(OUT, exist_ok=True)
TEX = sorted(glob.glob(R + '../../motor/textura/papel-*.jpg'))
SUP, LIB, USR = '/System/Library/Fonts/Supplemental/', '/System/Library/Fonts/', os.path.expanduser('~/Library/Fonts/')
rnd = random.Random(7)

def fonte(nome, tam, peso=None):
    f = ImageFont.truetype(nome, tam)
    if peso is not None:
        try: f.set_variation_by_axes([peso])
        except Exception: pass
    return f
GAR = lambda t, p=500: fonte(USR + 'EBGaramond[wght].ttf', t, p)
GARI = lambda t, p=500: fonte(USR + 'EBGaramond-Italic[wght].ttf', t, p)
CAV = lambda t, p=600: fonte(USR + 'Caveat[wght].ttf', t, p)
COUR = lambda t: fonte(SUP + 'Courier New.ttf', t)
COURB = lambda t: fonte(SUP + 'Courier New Bold.ttf', t)
TIMESB = lambda t: fonte(SUP + 'Times New Roman Bold.ttf', t)
TINTA = (38, 34, 30)

def papel(w, h, cor=(240, 234, 218), var=0.10):
    t = Image.open(rnd.choice(TEX)).convert('L')
    f = max(w / t.width, h / t.height) * 1.02
    if f > 1: t = t.resize((int(t.width * f) + 2, int(t.height * f) + 2))
    x, y = rnd.randint(0, t.width - w), rnd.randint(0, t.height - h)
    a = np.asarray(t.crop((x, y, x + w, y + h))).astype(np.float32) / 255
    a = a / max(1e-3, np.median(a))
    rgb = np.array(cor, np.float32)[None, None, :] * np.clip(1 - var + var * a, 0.7, 1.08)[..., None]
    # sombra fina na borda (papel tem espessura) + vinheta leve
    yy, xx = np.mgrid[0:h, 0:w]; d = np.minimum(np.minimum(xx, w - 1 - xx), np.minimum(yy, h - 1 - yy)).astype(np.float32)
    rgb *= (1 - 0.10 * np.exp(-d / 5))[..., None]
    v = ((xx - w / 2) / (w / 2)) ** 2 + ((yy - h / 2) / (h / 2)) ** 2
    rgb *= (1 - 0.05 * v)[..., None]
    return Image.fromarray(np.clip(rgb, 0, 255).astype(np.uint8)).convert('RGBA')

def tinta(base, desenho, cor=TINTA, forca=0.92, borrao=0.6):
    """aplica a tinta (máscara L) sobre o papel com espalhamento e falha de impressão"""
    m = desenho.filter(ImageFilter.GaussianBlur(borrao))
    a = np.asarray(m).astype(np.float32) / 255
    falha = np.asarray(Image.effect_noise(base.size, 40).filter(ImageFilter.GaussianBlur(1.2))).astype(np.float32) / 255
    a = a * forca * np.clip(0.75 + 0.5 * falha, 0, 1)
    b = np.asarray(base).astype(np.float32)
    for c in range(3): b[..., c] = b[..., c] * (1 - a) + cor[c] * a
    return Image.fromarray(b.astype(np.uint8), 'RGBA')

def borda_rasgada(im, amp=4, passo=6, lados='tblr'):
    """recorte com a borda rasgada (alfa), só nos lados pedidos"""
    w, h = im.size; m = Image.new('L', (w, h), 0); d = ImageDraw.Draw(m)
    pts = []
    def lado(p0, p1, rasga):
        n = max(2, int(math.dist(p0, p1) / passo))
        for i in range(n):
            u = i / n; x = p0[0] + (p1[0] - p0[0]) * u; y = p0[1] + (p1[1] - p0[1]) * u
            if rasga:
                nx, ny = -(p1[1] - p0[1]), (p1[0] - p0[0]); L = math.hypot(nx, ny); j = rnd.uniform(0, amp)
                x += nx / L * j; y += ny / L * j
            pts.append((x, y))
    lado((0, 0), (w, 0), 't' in lados); lado((w, 0), (w, h), 'r' in lados); lado((w, h), (0, h), 'b' in lados); lado((0, h), (0, 0), 'l' in lados)
    d.polygon(pts, fill=255)
    im = im.copy(); im.putalpha(ImageChops.multiply(im.getchannel('A'), m)); return im

PALAVRAS = ('the model loss scale data compute training parameters tokens results we find that larger models are more '
            'sample efficient performance improves smoothly as a power law with dataset size and amount of compute used '
            'for training safety review alignment evaluation next steps budget cluster GPU hours run batch').split()
def linhas(d, x, y, w, n, f, ent=26, cor=255, quebra=0.12):
    for i in range(n):
        if rnd.random() < quebra: y += ent * 0.6; continue
        s, larg = '', w * (0.55 + 0.45 * rnd.random()) if rnd.random() < 0.2 else w
        while True:
            p = rnd.choice(PALAVRAS); t = (s + ' ' + p).strip()
            if d.textlength(t, font=f) > larg: break
            s = t
        d.text((x, y), s, font=f, fill=cor); y += ent
    return y

def salvar(im, nome): im.save(OUT + nome + '.png'); print(nome, im.size)

# ── folhas de texto impresso
TIT = ['Notes on scaling', 'Safety review (draft)', 'Compute plan 2020', 'Next steps', 'Results: larger models', 'Memo']
for k in range(6):
    w, h = 600, 848; im = papel(w, h); m = Image.new('L', (w, h)); d = ImageDraw.Draw(m)
    d.text((64, 70), TIT[k], font=GAR(38, 700), fill=255)
    d.line((64, 124, 64 + rnd.randint(180, 420), 124), fill=255, width=2)
    linhas(d, 64, 150, w - 128, 24, GAR(19, 450))
    im = tinta(im, m)
    if k % 2: im = borda_rasgada(im, 3, 5, 't')
    salvar(im, f'folha-texto-{k}')

# ── listagem de computador (formulário contínuo, faixas verdes, furos de tracionador)
for k in range(4):
    w, h = 640, 860; im = papel(w, h, (236, 236, 222)); d = ImageDraw.Draw(im)
    for y in range(0, h, 72): d.rectangle((40, y, w - 40, y + 36), fill=(208, 228, 206, 255))
    for y in range(18, h, 36):
        d.ellipse((12, y - 7, 26, y + 7), fill=(0, 0, 0, 0)); d.ellipse((w - 26, y - 7, w - 12, y + 7), fill=(0, 0, 0, 0))
    d.line((36, 0, 36, h), fill=(180, 180, 170, 255), width=1); d.line((w - 36, 0, w - 36, h), fill=(180, 180, 170, 255), width=1)
    m = Image.new('L', (w, h)); dm = ImageDraw.Draw(m); f = COUR(17)
    dm.text((60, 20), f'RUN {1000 + rnd.randint(0, 8999)}   PARAMS {rnd.choice(["1.5E9", "1.3E10", "1.75E11"])}   LOSS', font=COURB(17), fill=255)
    for i, y in enumerate(range(52, h - 20, 22)):
        vals = [rnd.uniform(0.1, 9.9) for _ in range(5)]
        dm.text((60, y), f'{i:04d}  ' + '  '.join(f'{v:6.3f}' for v in vals), font=f, fill=255)
    im = tinta(im, m, (52, 50, 60), 0.85, 0.5)
    salvar(im, f'folha-numeros-{k}')

# ── gráfico (a curva das leis de escala, em papel quadriculado)
for k in range(2):
    w, h = 600, 848; im = papel(w, h); d = ImageDraw.Draw(im)
    for x in range(70, w - 50, 24): d.line((x, 200, x, 720), fill=(196, 214, 222, 255), width=1)
    for y in range(200, 721, 24): d.line((70, y, w - 54, y), fill=(196, 214, 222, 255), width=1)
    m = Image.new('L', (w, h)); dm = ImageDraw.Draw(m)
    dm.text((64, 70), 'Scaling Laws for Neural' if k == 0 else 'Loss vs. compute', font=GAR(34, 700), fill=255)
    if k == 0: dm.text((64, 112), 'Language Models', font=GAR(34, 700), fill=255)
    dm.line((80, 190, 80, 712, w - 60, 712), fill=255, width=3)
    for i in range(14):
        u = i / 13; x = 90 + u * (w - 170); y = 700 - 470 * u ** (1.8 if k == 0 else 0.6) + rnd.uniform(-8, 8)
        dm.ellipse((x - 5, y - 5, x + 5, y + 5), fill=255)
    dm.text((80, 740), 'compute (PF-days)' if k else 'dataset size, parameters, compute', font=GARI(20, 450), fill=255)
    im = tinta(im, m)
    m2 = Image.new('L', (w, h)); d2 = ImageDraw.Draw(m2)
    pts = [(90 + u * (w - 170), 700 - 470 * u ** (1.8 if k == 0 else 0.6)) for u in np.linspace(0, 1, 40)]
    d2.line(pts, fill=255, width=4, joint='curve')
    im = tinta(im, m2, (40, 66, 120), 0.9, 0.8)
    salvar(im, f'folha-grafico-{k}')

# ── folha pautada em branco e post-its
for k in range(2):
    w, h = 600, 848; im = papel(w, h, (242, 238, 226)); d = ImageDraw.Draw(im)
    for y in range(150, h - 40, 30): d.line((40, y, w - 40, y), fill=(178, 196, 214, 255), width=1)
    d.line((96, 0, 96, h), fill=(214, 150, 150, 255), width=2)
    salvar(borda_rasgada(im, 3, 5, 't') if k else im, f'folha-pautada-{k}')
NOTAS = ['testar mais', 'segurança', 'v0.1', 'dados?', 'rodar de novo', 'regras']
for k in range(6):
    w = h = 300; im = papel(w, h, rnd.choice([(246, 222, 110), (240, 214, 96), (236, 200, 150)]), 0.06)
    m = Image.new('L', (w, h)); d = ImageDraw.Draw(m); f = CAV(58, 650)
    tw = d.textlength(NOTAS[k], font=f); d.text(((w - tw) / 2, 110), NOTAS[k], font=f, fill=255)
    salvar(tinta(im, m, (40, 44, 70), 0.9, 0.7), f'postit-{k}')

# ── retalhos rasgados (confete de papel)
fontes_ret = sorted(glob.glob(OUT + 'folha-*.png'))
for k in range(16):
    src = Image.open(rnd.choice(fontes_ret)); w, h = rnd.randint(50, 120), rnd.randint(40, 110)
    x, y = rnd.randint(0, src.width - w), rnd.randint(0, src.height - h)
    salvar(borda_rasgada(src.crop((x, y, x + w, y + h)).convert('RGBA'), 5, 7), f'retalho-{k:02d}')

# ── jornal de 1º de dezembro de 2022
w, h = 1000, 1340; im = papel(w, h, (226, 220, 200), 0.14); m = Image.new('L', (w, h)); d = ImageDraw.Draw(m)
d.text((w / 2, 70), 'O DIÁRIO', font=fonte(SUP + 'Didot.ttc', 110), fill=255, anchor='mt')
d.line((40, 200, w - 40, 200), fill=255, width=3); d.line((40, 208, w - 40, 208), fill=255, width=1)
d.text((40, 216), 'Quinta-feira, 1º de dezembro de 2022', font=GAR(26, 500), fill=255)
d.text((w - 40, 216), 'Tecnologia', font=GARI(26, 500), fill=255, anchor='ra')
d.line((40, 254, w - 40, 254), fill=255, width=1)
f = TIMESB(84); y = 286
for linha in ['OpenAI lança o ChatGPT', 'e robô que conversa', 'vira febre na internet']:
    d.text((w / 2, y), linha, font=f, fill=255, anchor='mt'); y += 96
d.text((w / 2, y + 12), 'Programa responde perguntas por escrito, como numa conversa', font=GARI(30, 500), fill=255, anchor='mt')
for c in range(3):
    x0 = 40 + c * (w - 80) / 3 + 10; linhas(d, x0, y + 80, (w - 80) / 3 - 30, 30, GAR(19, 450), 26)
im = tinta(im, m, (30, 28, 26), 0.95, 0.7)
salvar(borda_rasgada(im, 3, 6, 'b'), 'jornal')

# ── recorte de revista com a frase do Dario (foto real: "Dario Amodei in 2023", Commons, CC BY 2.0)
w, h = 760, 980; im = papel(w, h, (240, 236, 226), 0.08)
foto = Image.open(R + '../imagens/dario-commons/Dario_Amodei_in_2023.jpg').convert('L')
foto = foto.crop((150, 120, 1250, 1140)).resize((680, 630), Image.LANCZOS)
fa = np.asarray(foto).astype(np.float32); fa = np.clip((fa - 20) * 1.15, 0, 255)
fc = np.dstack([fa * 1.0, fa * 0.97, fa * 0.9, np.full_like(fa, 255)]).astype(np.uint8)
im.alpha_composite(Image.fromarray(fc, 'RGBA'), (40, 40))
m = Image.new('L', (w, h)); d = ImageDraw.Draw(m)
f = GARI(46, 600); y = 700
for linha in ['“Provavelmente perdemos', 'a liderança por causa', 'disso.”']:
    d.text((44, y), linha, font=f, fill=255); y += 56
d.text((44, y + 18), 'Dario Amodei, sobre segurar o Claude', font=GAR(24, 500), fill=255)
im = tinta(im, m, (30, 28, 26), 0.95, 0.6)
salvar(borda_rasgada(im, 5, 6), 'recorte-dario')

# ── páginas da constituição
REGRAS = ['Ser útil, honesto e inofensivo.', 'Não enganar a pessoa.', 'Recusar o que pode causar dano.',
          'Dizer quando não sabe.', 'Respeitar a privacidade.', 'Tratar todos com respeito.']
for k in range(3):
    w, h = 640, 880; im = papel(w, h, (242, 238, 228)); m = Image.new('L', (w, h)); d = ImageDraw.Draw(m)
    if k == 0:
        d.text((w / 2, 80), 'Constituição', font=GAR(62, 700), fill=255, anchor='mt')
        d.text((w / 2, 156), 'os princípios que o Claude segue', font=GARI(28, 500), fill=255, anchor='mt')
        d.line((w / 2 - 120, 206, w / 2 + 120, 206), fill=255, width=2); y = 250
        for i, r in enumerate(REGRAS[:5]):
            d.text((64, y), f'{i + 1}.', font=GAR(30, 700), fill=255); d.text((110, y), r, font=GAR(30, 500), fill=255)
            y = linhas(d, 110, y + 44, w - 180, 2, GAR(19, 450), 25, quebra=0) + 22
    else:
        d.text((64, 70), f'{"II" if k == 1 else "III"}.', font=GAR(40, 700), fill=255); linhas(d, 64, 140, w - 128, 26, GAR(19, 450), 26)
    salvar(tinta(im, m), f'constituicao-{k}')

# ── folhas de calendário de parede (2022: julho a novembro) e os anos de mesa (2021 e 2022)
MESES = ['JULHO', 'AGOSTO', 'SETEMBRO', 'OUTUBRO', 'NOVEMBRO']; INI = [4, 0, 3, 5, 1]; DIAS = [31, 31, 30, 31, 30]   # 1º dia: seg=0
for k, mes in enumerate(MESES):
    w, h = 520, 620; im = papel(w, h, (244, 241, 232), 0.07); d = ImageDraw.Draw(im)
    d.rectangle((0, 0, w, 120), fill=(196, 70, 58, 255) if k == 4 else (84, 110, 140, 255))
    m = Image.new('L', (w, h)); dm = ImageDraw.Draw(m)
    dm.text((w / 2, 30), f'{mes} 2022', font=GAR(54, 700), fill=255, anchor='mt')
    im = tinta(im, m, (246, 240, 228), 0.95, 0.4)
    m = Image.new('L', (w, h)); dm = ImageDraw.Draw(m)
    for i, s in enumerate('STQQSSD'): dm.text((40 + i * 66 + 22, 140), s, font=GAR(26, 700), fill=255, anchor='mt')
    for dia in range(1, DIAS[k] + 1):
        p = INI[k] + dia - 1; cx, cy = 40 + (p % 7) * 66 + 22, 196 + (p // 7) * 70
        dm.text((cx, cy), str(dia), font=GAR(34, 600 if dia != 30 or k != 4 else 800), fill=255, anchor='mt')
    im = tinta(im, m)
    if k == 4:   # 30 de novembro circulado à mão, em vermelho
        p = INI[4] + 29; cx, cy = 40 + (p % 7) * 66 + 22, 196 + (p // 7) * 70 + 18
        m = Image.new('L', (w, h)); dm = ImageDraw.Draw(m)
        pts = [(cx + 36 * math.cos(a) * (1 + 0.06 * math.sin(3 * a)), cy + 30 * math.sin(a)) for a in np.linspace(-0.3, 2 * math.pi + 0.5, 40)]
        dm.line(pts, fill=255, width=6, joint='curve'); im = tinta(im, m, (196, 40, 36), 0.9, 0.8)
    d = ImageDraw.Draw(im)
    for x in range(40, w - 20, 34): d.ellipse((x, 8, x + 10, 18), fill=(0, 0, 0, 0))   # furos da espiral
    salvar(im, f'calendario-{k}')
for ano in (2021, 2022):
    w, h = 560, 400; im = papel(w, h, (244, 241, 232), 0.07); m = Image.new('L', (w, h)); d = ImageDraw.Draw(m)
    d.text((w / 2, 30), str(ano), font=GAR(150, 700), fill=255, anchor='mt')
    for i in range(12):
        x0, y0 = 40 + (i % 6) * 82, 220 + (i // 6) * 82
        for r in range(4): d.line((x0, y0 + 14 + r * 14, x0 + 64, y0 + 14 + r * 14), fill=150, width=3)
        d.text((x0, y0 - 6), ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'][i], font=GAR(18, 700), fill=255)
    salvar(tinta(im, m), f'ano-{ano}')

# ── letras de revista para "Claude" (cada uma de um impresso diferente)
LET = [('C', fonte(SUP + 'Didot.ttc', 230), (24, 22, 20), (240, 236, 226)), ('l', fonte(SUP + 'Arial Black.ttf', 210), (244, 240, 230), (186, 52, 44)),
       ('a', GARI(250, 700), (30, 30, 34), (242, 214, 96)), ('u', fonte(SUP + 'Rockwell.ttc', 220), (240, 236, 226), (34, 52, 84)),
       ('d', fonte(SUP + 'Futura.ttc', 230), (28, 26, 24), (226, 212, 186)), ('e', fonte(SUP + 'Bodoni 72.ttc', 240), (186, 52, 44), (244, 240, 230))]
for i, (ch, f, ctinta, cpapel) in enumerate(LET):
    tmp = ImageDraw.Draw(Image.new('L', (10, 10))); bb = tmp.textbbox((0, 0), ch, font=f)
    w, h = bb[2] - bb[0] + 70, bb[3] - bb[1] + 70
    im = papel(w, h, cpapel, 0.08); m = Image.new('L', (w, h)); d = ImageDraw.Draw(m)
    d.text((35 - bb[0], 35 - bb[1]), ch, font=f, fill=255)
    salvar(borda_rasgada(tinta(im, m, ctinta, 0.96, 0.5), 3, 6).rotate(rnd.uniform(-6, 6), expand=True, resample=Image.BICUBIC), f'letra-{i}')

# ── pasta "Claude · pronto" (arquivo morto)
w, h = 640, 470; im = Image.new('RGBA', (w, h)); base = papel(w, h - 50, (214, 184, 128), 0.12)
tab = papel(220, 70, (214, 184, 128), 0.12); im.alpha_composite(tab, (40, 0)); im.alpha_composite(base, (0, 50))
m = Image.new('L', (w, h)); d = ImageDraw.Draw(m); d.text((60, 14), 'CLAUDE', font=COURB(42), fill=255)
d.text((60, 130), 'modelo pronto · meio de 2022', font=CAV(48, 600), fill=255)
im = tinta(im, m, (40, 34, 30), 0.9, 0.6)
m = Image.new('L', (w, h)); d = ImageDraw.Draw(m)
d.rounded_rectangle((300, 250, 600, 360), 10, outline=255, width=7); d.text((450, 305), 'PRONTO', font=fonte(SUP + 'Arial Black.ttf', 58), fill=255, anchor='mm')
m = m.rotate(-8, resample=Image.BICUBIC, center=(450, 305))
salvar(tinta(im, m, (178, 40, 36), 0.8, 0.9), 'pasta-claude')

# ── balões de conversa de papel (o medo do dono)
BAL = [('e se ela falar besteira', 'com o cliente?'), ('prometeu um desconto', 'que não existe'), ('errou o preço', ''), ('?', '')]
for k, (l1, l2) in enumerate(BAL):
    f = GAR(44, 600); tmp = ImageDraw.Draw(Image.new('L', (10, 10)))
    tw = max(tmp.textlength(l1, font=f), tmp.textlength(l2, font=f)) if l1 != '?' else 60
    w, h = int(tw + 90), (170 if l2 else 110) + 40
    if l1 == '?': f = GAR(110, 700); w, h = 170, 190
    im = papel(w, h, (246, 244, 238), 0.06); m = Image.new('L', (w, h), 0); d = ImageDraw.Draw(m)
    d.rounded_rectangle((0, 0, w - 1, h - 41), 34, fill=255); d.polygon([(46, h - 42), (40, h - 2), (96, h - 42)], fill=255)
    im.putalpha(m); m = Image.new('L', (w, h)); d = ImageDraw.Draw(m)
    if l1 == '?': d.text((w / 2, (h - 40) / 2), '?', font=f, fill=255, anchor='mm')
    else:
        d.text((45, 26), l1, font=f, fill=255)
        if l2: d.text((45, 82), l2, font=f, fill=255)
    salvar(tinta(im, m, (34, 32, 30), 0.95, 0.5), f'balao-{k}')
print('ok')
