"""Gera as chamadas do use_figma que montam uma peça editável no Figma (07/10/2026).

Lê figma-p13-p14-p7/figma/<peca>/camadas.json (motor/extrair_figma.mjs), converte as imagens para PNG no tamanho de
uso e escreve chamada-NN.js com __PAGE__ e __FRAME__ para trocar pelos ids. A chamada 01 cria o painel (frame do
panorama, fundos por página, fatias de exportação e o título); as seguintes empilham as camadas na ordem do DOM.

uso: python3 motor/gerar_figma.py p13-claude-chatgpt "P13 · Claude ou ChatGPT" 0
"""
import json
import sys
from pathlib import Path

from PIL import Image, ImageOps

RAIZ = Path(__file__).resolve().parent.parent
peca, titulo, y0 = sys.argv[1], sys.argv[2], int(sys.argv[3])
pasta = RAIZ / 'figma-p13-p14-p7' / 'figma' / peca
(pasta / 'img').mkdir(exist_ok=True)
dados = json.loads((pasta / 'camadas.json').read_text())
n = dados['n']
W, H = 1080, 1440
LIMITE = 36000          # caracteres de dados por chamada


def r1(v):
    return round(v, 1)


def cor(c):
    return None if not c else [round(c['r'], 3), round(c['g'], 3), round(c['b'], 3), round(c['a'], 3)]


def sombra(ss):
    return [[cor(s['c']), r1(s['x']), r1(s['y']), r1(s['blur']), r1(s.get('spread', 0)), 1 if s.get('mult') else 0] for s in ss or []]


# ---------------------------------------------------------------- imagens: PNG no tamanho de uso (1,5x, sem passar do original)
arquivos = {}   # nome da camada -> png local


def preparar_imagem(src, nome, w, flip=False, escala=1.5):
    origem = (RAIZ / 'pecas' / peca / src).resolve()
    chave = f'{origem.stem}{"-esp" if flip else ""}-{int(w)}'
    destino = pasta / 'img' / f'{chave}.png'
    if not destino.exists():
        im = Image.open(origem).convert('RGBA')
        alvo = min(im.width, int(w * escala))
        if alvo < im.width:
            im = im.resize((alvo, round(im.height * alvo / im.width)), Image.LANCZOS)
        if flip:
            im = ImageOps.mirror(im)
        im.save(destino, optimize=True)
    arquivos[nome] = str(destino.relative_to(RAIZ))


# texturas e fundos
for f, alvo, nome in [('assets/texturas/tex-dente.png', 2048, '_textura · papel'),
                      ('assets/texturas/tex-dente-telha.png', 2048, 'textura da capa'),
                      ('assets/texturas/grao.png', 256, 'grão')]:
    d = pasta / 'img' / Path(f).name
    if not d.exists():
        im = Image.open(RAIZ / f)
        if im.width > alvo:
            im = im.resize((alvo, round(im.height * alvo / im.width)), Image.LANCZOS)
        im.save(d, optimize=True)
    arquivos[nome] = str(d.relative_to(RAIZ))
for i in range(1, n + 1):
    arquivos[f'fundo · {i:02d}'] = str((pasta / f'fundo-{i:02d}.jpg').relative_to(RAIZ))

# ---------------------------------------------------------------- camadas compactas
fontes = ['Montserrat|Bold']


def fonte(f):
    k = f"{f['family']}|{f['style']}"
    if k not in fontes:
        fontes.append(k)
    return fontes.index(k)


def texto(L):
    return {'t': 'tx', 'n': L['nome'], 'x': r1(L['x']), 'y': r1(L['y']), 'w': r1(L['w']), 'lh': r1(L['lh']), 'al': L['al'][0],
            'q': 1 if L['quebra'] else 0,
            'r': [[r['t'], fonte(r['f']), r1(r['fs']), cor(r['c']), r1(r['ls']), 1 if r['up'] else 0, r1(r['sw'])] for r in L['runs']]}


saida = []
cam = dados['camadas']
i = 0
while i < len(cam):
    L = cam[i]
    t = L['t']
    if t == 'texto':
        saida.append(texto(L))
    elif t == 'caixa':
        # grade de 100 quadrados vira um elemento só
        if L['w'] == 22 and L['h'] == 22:
            cel = []
            while i < len(cam) and cam[i]['t'] == 'caixa' and cam[i]['w'] == 22:
                cel.append(cam[i]); i += 1
            on = [c for c in cel if c['fundo']['a'] > 0.5]
            off = [c for c in cel if c['fundo']['a'] <= 0.5]
            saida.append({'t': 'gr', 'x': r1(cel[0]['x']), 'y': r1(cel[0]['y']), 'on': len(on),
                          'c1': cor(on[0]['fundo']), 'c0': cor(off[0]['fundo']), 'nc': len(cel)})
            continue
        saida.append({'t': 'cx', 'n': L['nome'], 'x': r1(L['x']), 'y': r1(L['y']), 'w': r1(L['w']), 'h': r1(L['h']),
                      'f': cor(L['fundo']), 'rd': r1(L['raio']), 's': sombra(L['sombra'])})
    elif t == 'svg' and L['nome'] == 'logo exemplo':
        import re
        if 'LOGO' not in globals():
            LOGO = re.sub(r'fill="#[0-9a-f]{6}"', 'fill="__C__"', L['svg'], count=1)
        saida.append({'t': 'lg', 'x': r1(L['x']), 'y': r1(L['y']), 'c': re.search(r'fill="(#[0-9a-f]{6})"', L['svg']).group(1)})
    elif t == 'svg':
        saida.append({'t': 'sv', 'n': L['nome'], 'x': r1(L['x']), 'y': r1(L['y']), 'svg': L['svg']})
    elif t == 'img':
        preparar_imagem(L['src'], L['nome'], L['w'], L['flip'])
        saida.append({'t': 'im', 'n': L['nome'], 'x': r1(L['x']), 'y': r1(L['y']), 'w': r1(L['w']), 'h': r1(L['h']), 's': sombra(L['sombra'])})
    elif t == 'capa':
        rs = []
        for k, R in enumerate(L['rostos']):
            preparar_imagem(R['src'], R['nome'], R['w'], R['flip'])
            rs.append({'n': R['nome'], 'x': r1(R['x']), 'y': r1(R['y']), 'w': r1(R['w']), 'h': r1(R['h']),
                       's': sombra([{'c': {'r': 60 / 255, 'g': 20 / 255, 'b': 8 / 255, 'a': .28}, 'x': 0, 'y': 30, 'blur': 40}])})
        saida.append({'t': 'capa', 'rs': rs})
    elif t == 'capa-tex':
        saida.append({'t': 'ctex'})
    elif t == 'faixa':
        tx = texto(L['texto'])
        saida.append({'t': 'fx', 'n': L['nome'], 'x': r1(L['x']), 'y': r1(L['y']), 'pad': [r1(p) for p in L['pad']],
                      'f': cor(L['fundo']), 's': sombra(L['sombra']), 'gap': r1(L['gap']), 'esp': r1(L['espaco']),
                      'tx': tx, 'seta': L['seta']['svg'] if L['seta'] else None})
    elif t == 'print':
        nome = L['nome']
        preparar_imagem(L['src'], nome, L['iw'], escala=2)
        saida.append({'t': 'pr', 'n': nome, 'cx': r1(L['cx']), 'cy': r1(L['cy']), 'w': r1(L['w']), 'h': r1(L['h']),
                      'rot': round(L['rot'], 3), 'pad': r1(L['pad']), 'f': cor(L['fundo']), 's': sombra(L['sombra']),
                      'iw': r1(L['iw']), 'ih': r1(L['ih'])})
    i += 1

# ---------------------------------------------------------------- runtime do Figma (o mesmo em toda chamada)
RUNTIME = r'''
const page = await figma.getNodeByIdAsync('__PAGE__');
await figma.setCurrentPageAsync(page);
const S = (c) => ({ type: 'SOLID', color: { r: c[0], g: c[1], b: c[2] }, opacity: c[3] });
const FX = (a) => (a || []).map((s) => ({ type: 'DROP_SHADOW', color: { r: s[0][0], g: s[0][1], b: s[0][2], a: s[0][3] },
  offset: { x: s[1], y: s[2] }, radius: s[3], spread: s[4], visible: true, blendMode: s[5] ? 'MULTIPLY' : 'NORMAL' }));
const PH = [{ type: 'SOLID', color: { r: .81, g: .78, b: .75 }, opacity: .35 }];
const FT = FONTES.map((k) => { const [family, style] = k.split('|'); return { family, style }; });
await Promise.all(FT.map((f) => figma.loadFontAsync(f)));
const AL = { L: 'LEFT', R: 'RIGHT', C: 'CENTER' };
const ids = [];
function tx(L, pai, solto) {
  const t = figma.createText(); pai.appendChild(t);
  t.fontName = FT[L.r[0][1]];
  t.characters = L.r.map((r) => r[0]).join('');
  let i = 0;
  for (const r of L.r) {
    const a = i, b = i + r[0].length; i = b; if (b <= a) continue;
    t.setRangeFontName(a, b, FT[r[1]]); t.setRangeFontSize(a, b, r[2]);
    if (r[3]) t.setRangeFills(a, b, [S(r[3])]);
    if (r[4]) t.setRangeLetterSpacing(a, b, { unit: 'PIXELS', value: r[4] });
    if (r[5]) t.setRangeTextCase(a, b, 'UPPER');
  }
  t.lineHeight = L.lh ? { unit: 'PIXELS', value: L.lh } : { unit: 'AUTO' };
  t.textAlignHorizontal = AL[L.al];
  if (L.q) { t.textAutoResize = 'HEIGHT'; t.resize(L.w + 3, t.height); } else t.textAutoResize = 'WIDTH_AND_HEIGHT';
  t.name = L.n;
  if (!solto) {
    t.x = L.al === 'R' ? L.x + L.w - t.width + (L.q ? 0 : 0) : L.al === 'C' ? L.x + (L.w - t.width) / 2 : L.x;
    if (L.q && L.al === 'R') t.x = L.x - 3;
    t.y = L.y;
  }
  ids.push(t.id); return t;
}
function cx(L, pai) {
  const r = figma.createRectangle(); pai.appendChild(r); r.name = L.n; r.resize(Math.max(L.w, .01), Math.max(L.h, .01));
  r.x = L.x; r.y = L.y; r.fills = L.f ? [S(L.f)] : []; r.cornerRadius = L.rd || 0; r.effects = FX(L.s); ids.push(r.id); return r;
}
function im(L, pai) {
  const r = figma.createRectangle(); pai.appendChild(r); r.name = L.n; r.resize(L.w, L.h); r.x = L.x; r.y = L.y;
  r.fills = PH; r.effects = FX(L.s); ids.push(r.id); return r;
}
function sv(L, pai) {
  const s = figma.createNodeFromSvg(L.svg); pai.appendChild(s); s.name = L.n; s.x = L.x; s.y = L.y; s.fills = []; ids.push(s.id); return s;
}
function gr(L, pai) {
  const g = figma.createFrame(); pai.appendChild(g); g.name = 'grade · ' + L.on + ' em ' + L.nc; g.fills = []; g.clipsContent = false;
  g.resize(10 * 30 - 8, Math.ceil(L.nc / 10) * 30 - 8); g.x = L.x; g.y = L.y;
  for (let k = 0; k < L.nc; k++) { const q = figma.createRectangle(); g.appendChild(q); q.resize(22, 22); q.x = (k % 10) * 30; q.y = Math.floor(k / 10) * 30;
    q.fills = [S(k < L.on ? L.c1 : L.c0)]; q.name = k < L.on ? 'marcado' : 'vazio'; }
  ids.push(g.id); return g;
}
function fx(L, pai) {
  const f = figma.createAutoLayout('HORIZONTAL', { name: L.n }); pai.appendChild(f);
  f.paddingTop = L.pad[0]; f.paddingRight = L.pad[1]; f.paddingBottom = L.pad[2]; f.paddingLeft = L.pad[3];
  f.counterAxisAlignItems = 'CENTER'; f.fills = [S(L.f)]; f.effects = FX(L.s); f.itemSpacing = L.seta ? L.gap : L.esp;
  // uma camada de texto por cor (o contorno do Anton acompanha a cor de cada trecho)
  const grupos = [];
  for (const r of L.tx.r) { const g = grupos[grupos.length - 1]; const k = JSON.stringify(r[3]);
    if (g && g.k === k) g.r.push(r.slice()); else grupos.push({ k, r: [r.slice()] }); }
  for (const g of grupos) {
    g.r[0][0] = g.r[0][0].replace(/^\s+/, ''); g.r[g.r.length - 1][0] = g.r[g.r.length - 1][0].replace(/\s+$/, '');
    const t = tx(Object.assign({}, L.tx, { r: g.r }), f, true);
    if (L.tx.q) t.layoutSizingHorizontal = 'FIXED';
    const sw = g.r[0][6]; if (sw) { t.strokes = [S(g.r[0][3])]; t.strokeWeight = sw / 2; t.strokeAlign = 'OUTSIDE'; }
  }
  if (L.seta) { const s = figma.createNodeFromSvg(L.seta); f.appendChild(s); s.name = 'seta'; s.fills = []; }
  f.x = L.x; f.y = L.y; ids.push(f.id); return f;
}
function pr(L, pai) {
  const f = figma.createFrame(); pai.appendChild(f); f.name = L.n; f.resize(L.w, L.h); f.fills = [S(L.f)]; f.effects = FX(L.s);
  const r = figma.createRectangle(); f.appendChild(r); r.name = L.n; r.resize(L.iw, L.ih); r.x = L.pad; r.y = L.pad; r.fills = PH;
  const a = L.rot * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
  f.relativeTransform = [[c, s, L.cx - (c * L.w / 2 + s * L.h / 2)], [-s, c, L.cy - (-s * L.w / 2 + c * L.h / 2)]];
  ids.push(f.id, r.id); return f;
}
function capa(L, pai) {
  const f = figma.createFrame(); pai.appendChild(f); f.name = 'capa · rostos e luz'; f.resize(1080, 1440); f.x = 0; f.y = 0;
  f.fills = []; f.clipsContent = true;
  for (const R of L.rs) im(R, f);
  const laranja = figma.createRectangle(); f.appendChild(laranja); laranja.name = 'luz laranja (soft light)'; laranja.resize(1080, 1440);
  laranja.fills = [{ type: 'GRADIENT_LINEAR', gradientTransform: [[1, 0, 0], [0, 1, 0]], gradientStops: [
    { position: .38, color: { r: 1, g: .549, b: .275, a: 0 } }, { position: 1, color: { r: 1, g: .463, b: .204, a: .6 } }] }];
  laranja.blendMode = 'SOFT_LIGHT';
  const base = figma.createRectangle(); f.appendChild(base); base.name = 'sombra do pé'; base.resize(1080, 1440);
  base.fills = [{ type: 'GRADIENT_LINEAR', gradientTransform: [[0, -1, 1], [1, 0, 0]], gradientStops: [
    { position: 0, color: { r: .157, g: .055, b: .024, a: .42 } }, { position: .34, color: { r: .157, g: .055, b: .024, a: 0 } }] }];
  ids.push(f.id, laranja.id, base.id); return f;
}
function ctex(L, pai) {
  const r = figma.createRectangle(); pai.appendChild(r); r.name = 'textura da capa'; r.resize(1080, 1440); r.x = 0; r.y = 0;
  r.fills = PH; r.blendMode = 'SOFT_LIGHT'; r.opacity = .5; ids.push(r.id); return r;
}
function lg(L, pai) { const s = figma.createNodeFromSvg(LOGO.replace('__C__', L.c)); pai.appendChild(s); s.name = 'logo exemplo'; s.x = L.x; s.y = L.y; s.fills = []; ids.push(s.id); return s; }
const FAZ = { tx, cx, im, sv, gr, fx, pr, capa, ctex, lg };
'''

PRIMEIRA = r'''
const FR = figma.createFrame(); page.appendChild(FR);
FR.name = TITULO + ' · panorama ' + N + ' × 1080×1440'; FR.resize(N * 1080, 1440); FR.x = 0; FR.y = Y0; FR.fills = []; FR.clipsContent = true;
for (let i = 0; i < N; i++) {
  const r = figma.createRectangle(); FR.appendChild(r); r.name = 'fundo · ' + String(i + 1).padStart(2, '0');
  r.resize(1080, 1440); r.x = i * 1080; r.y = 0; r.fills = PH; ids.push(r.id);
}
const tex = figma.createRectangle(); FR.appendChild(tex); tex.name = '_textura · papel'; tex.resize(64, 64); tex.visible = false; ids.push(tex.id);
const rot = figma.createText(); page.appendChild(rot); rot.fontName = { family: 'Montserrat', style: 'Bold' };
rot.characters = TITULO + '   ·   exportar: selecione as fatias ' + SIGLA + '-01 a ' + SIGLA + '-' + String(N).padStart(2, '0') + ' e exporte em PNG 1x';
rot.fontSize = 40; rot.fills = [{ type: 'SOLID', color: { r: .16, g: .15, b: .13 } }]; rot.x = 0; rot.y = Y0 - 90; rot.name = 'título · ' + TITULO;
for (let i = 0; i < N; i++) {
  const sl = figma.createSlice(); FR.appendChild(sl); sl.resize(1080, 1440); sl.x = i * 1080; sl.y = 0;
  sl.name = SIGLA + '-' + String(i + 1).padStart(2, '0'); sl.exportSettings = [{ format: 'PNG', constraint: { type: 'SCALE', value: 1 } }];
  ids.push(sl.id);
}
'''

FINAL = r'''
const grao = figma.createRectangle(); FR.appendChild(grao); grao.name = 'grão (travado)'; grao.resize(N * 1080, 1440); grao.x = 0; grao.y = 0;
grao.fills = PH; grao.blendMode = 'OVERLAY'; grao.opacity = .16; ids.push(grao.id);
'''

sigla = titulo.split(' ')[0]
blocos, atual, tam = [], [], 0
for L in saida:
    s = json.dumps(L, ensure_ascii=False, separators=(',', ':'))
    if tam + len(s) > LIMITE and atual:
        blocos.append(atual); atual, tam = [], 0
    atual.append(L); tam += len(s)
blocos.append(atual)

for k, bloco in enumerate(blocos, 1):
    cab = (f"const FONTES = {json.dumps(fontes, ensure_ascii=False)};\nconst N = {n}; const Y0 = {y0};\n"
           f"const TITULO = {json.dumps(titulo, ensure_ascii=False)}; const SIGLA = {json.dumps(sigla)};\n"
           f"const LOGO = {json.dumps(LOGO)};\n"
           f"const D = {json.dumps(bloco, ensure_ascii=False, separators=(',', ':'))};\n")
    corpo = PRIMEIRA if k == 1 else "const FR = await figma.getNodeByIdAsync('__FRAME__');\n"
    fim = FINAL if k == len(blocos) else ''
    js = cab + RUNTIME + corpo + "for (const L of D) FAZ[L.t](L, FR);\n" + fim + \
        "return { frame: FR.id, criados: ids.length, ultimos: ids.slice(-3) };\n"
    (pasta / f'chamada-{k:02d}.js').write_text(js)
    print(f'chamada-{k:02d}.js', len(js), 'caracteres,', len(bloco), 'camadas')

(pasta / 'arquivos.json').write_text(json.dumps(arquivos, ensure_ascii=False, indent=1))
print('imagens:', len(arquivos))
