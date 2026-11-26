"""Monta os carrosséis de história (12 telas) a partir de um roteiro em dados.

Estrutura de conversão (05/10/2026, pedido dele + pesquisa):
  1 capa com pergunta · 2–6 a história · 7 "Mas o que isso ensina pra nós, empresários?" · 8 a lição ·
  9 o mesmo problema na sua empresa · 10 "E como a gente resolve isso?" + 3 passos · 11 a prova · 12 a CTA.
Salas fixas no bloco final: escura 7–9 (virada, lição, problema) | clara 10–12 (solução, prova, CTA), com coluna nas
emendas 6 e 9. A história (2–6) escolhe as próprias salas e estátuas.

uso: python3 motor/montar_hist.py            (escreve pecas/hist-*/index.html)
     depois: node motor/render.mjs hist-1-nobel
"""
from pathlib import Path

from roteiros_hist import CARROSSEIS
from roteiros_figma import CARROSSEIS as FIGMA

CARROSSEIS = CARROSSEIS + FIGMA

RAIZ = Path(__file__).resolve().parent.parent
N = 12
W = 1080
# prova da exemplo: 3X mais leads qualificados (06/10/2026, ele no vídeo "Até agora"; o 10X de 02/10 saiu)
PROVA_2 = ('3X', 'mais leads<br>qualificados')
COR_FIO = {'clara': '#B24941', 'escura': '#EB6B5A', 'terracota': '#2A2622'}
TOM = {'clara': '', 'escura': 'no-escuro', 'terracota': 'no-terracota'}

PASSOS = [
    ('01', 'Responde o lead em segundos, de dia, de noite e no feriado'),
    ('02', 'Faz as perguntas de qualificação no WhatsApp'),
    ('03', 'Marca a reunião direto na agenda do vendedor'),
]


def sala_de(salas, p):
    for de, ate, tipo in salas:
        if de <= p <= ate:
            return tipo
    return 'clara'


def bloco_texto(t, salas):
    """Uma tela de texto: kicker, número, título na linha do horizonte e corpo."""
    p = t['p']
    tom = TOM[sala_de(salas, p)]
    dirr = t.get('dir', False)
    pos = f"--xd:{t['xd']}" if dirr else f"--x:{t['x']}"
    cls_dir = ' dir' if dirr else ''
    h = []
    marca = t.get('marca', '')
    h.append(f'<div class="el marca {marca} {tom}" style="--p:{p}; --y:88"></div>')
    if t.get('kicker'):
        linhas = t['titulo'].count('<br>') + 1
        ky = t.get('ky') or (150 if t.get('numero') else int(642 - linhas * t.get('fs', 92) * 1.1 - 50))
        h.append(f'<div class="el kicker {tom}{cls_dir}" style="--p:{p}; {pos}; --y:{ky}">{t["kicker"]}</div>')
    if t.get('numero'):
        h.append(f'<div class="el numero {tom} ano{cls_dir}" style="--p:{p}; {pos}; --y:{t.get("ny", 180)}">{t["numero"]}</div>')
    h.append(f'<h2 class="el titulo {tom} na-linha{cls_dir}" data-cabe="{t.get("cabe", 700)}" '
             f'style="--p:{p}; {pos}; font-size:{t.get("fs", 92)}px">{t["titulo"]}</h2>')
    if t.get('corpo'):
        h.append(f'<p class="el corpo {tom}{cls_dir}" style="--p:{p}; {pos}; --y:{t.get("cy", 722)}; '
                 f'width:{t.get("w", 520)}px; font-size:{t.get("cfs", 34)}px">{t["corpo"]}</p>')
    return '\n'.join(h)


def fio(salas, marcos, N=N):
    partes, cor_ant, ini = [], None, 1080
    for p in range(2, N + 1):
        c = COR_FIO[sala_de(salas, p)]
        if c != cor_ant and cor_ant is not None:
            partes.append((ini, (p - 1) * W, cor_ant))
            ini = (p - 1) * W
        cor_ant = c
    partes.append((ini, N * W - 88, cor_ant))
    linhas = '\n  '.join(f'<path d="M{a} 676 H{b}" stroke="{c}" stroke-width="2"/>' for a, b, c in partes)
    qs = '\n     '.join(f'<rect x="{x - 8}" y="668" width="16" height="16" fill="{COR_FIO[sala_de(salas, x // W + 1)]}"/>'
                        for x in marcos)
    return f'''<svg class="fio" viewBox="0 0 {N * W} 1440" xmlns="http://www.w3.org/2000/svg">
  {linhas}
  <g>{qs}</g>
</svg>'''


def montar(c):
    N = c.get('n', 12)
    proprio = c.get('final') == 'proprio'   # peça com fecho próprio (sem o bloco 7–12 da exemplo)
    salas = c['salas'] + ([] if proprio else [(7, 9, 'escura'), (10, 12, 'clara')])
    css = '''
  :root { --n: %d; }
  .numero.ano { font-size: 214px; line-height: 1.08; }
  .titulo { line-height: 1.1; }
  .kicker { font-family: M; font-weight: 700; font-size: 26px; letter-spacing: .14em; text-transform: uppercase; color: var(--terracota); }
  .kicker.no-escuro { color: var(--destaque); } .kicker.no-terracota { color: #2A2622; } .kicker.dir { text-align: right; }
  .corpo { line-height: 1.36; }
  .verdade { font-family: Anton; text-transform: uppercase; font-size: 80px; line-height: 1.08; color: #F4F1EA; white-space: nowrap; }
  .verdade em { font-style: normal; color: var(--destaque); }
  .mito2 .rasgo .faixa { font-size: 104px; }
  .quebrada { position: absolute; bottom: 0; height: auto; filter: drop-shadow(18px 20px 22px rgba(30, 10, 6, .38)); }
  .passos { display: flex; flex-direction: column; gap: 30px; }
  .passos .pa { display: flex; align-items: flex-start; gap: 26px; }
  .passos b { font-family: Anton; font-weight: 400; font-size: 76px; line-height: .9; color: var(--terracota); min-width: 96px; }
  .passos span { font-size: 34px; line-height: 1.3; font-weight: 600; color: var(--titanio); padding-top: 6px; }
  .prova { display: flex; flex-direction: column; gap: 34px; }
  .prova .n { font-family: Anton; font-size: 230px; line-height: 1; color: transparent;
    background: url("../../assets/texturas/tex-dente.png") 0 0 / 1200px auto, var(--terracota); background-blend-mode: soft-light;
    -webkit-background-clip: text; background-clip: text; }
  .prova .l { font-family: Anton; text-transform: uppercase; font-size: 64px; line-height: 1.05; color: var(--titanio); margin-top: 0; }
''' % N + c.get('css', '')
    salas_html = []
    for de, ate, tipo in salas:
        extra = c.get('formas', {}).get(de, '')
        cont = '<img class="continuacao" src="../../assets/continuacao/%s.png">' % c['id'] if de == 2 else ''
        salas_html.append(f'<div class="sala {tipo}" style="--de:{de}; --ate:{ate}">\n  {cont}{extra}'
                          f'<div class="tex dente"></div><div class="tex fibras"></div></div>')
    colunas = []
    col = c.get('coluna', 'coluna-jonica')   # P&B: coluna-jonica-pb (07/10)
    for e in c['colunas'] + ([] if proprio else [6, 9]):
        if e in c.get('nichos', []):
            continue
        colunas.append(f'<img class="coluna-sombra" src="../../assets/colunas/{col}.png" style="--emenda:{e}; --sombra:.34">')
        colunas.append(f'<img class="coluna" src="../../assets/colunas/{col}.png" style="--emenda:{e}">')
    for e in c.get('nichos', []):
        colunas.append(f'<img class="coluna-sombra" src="../../assets/colunas/coluna-jonica.png" style="left:{e * W + 133.6}px; --sombra:.3">')
        colunas.append(f'<img class="coluna" src="../../assets/colunas/coluna-jonica.png" style="left:{e * W - 526.4}px">')
        colunas.append(f'<img class="coluna" src="../../assets/colunas/coluna-jonica.png" style="left:{e * W + 133.6}px">')
    nichos = '\n'.join(f'<div class="nicho" style="--emenda:{e}"></div>' for e in c.get('nichos', []))

    telas = [bloco_texto(t, salas) for t in c['historia']]
    telas.append(c.get('extra_historia', ''))
    marcos = []
    for t in c['historia']:
        marcos.append((t['p'] - 1) * W + (t['xd'] - 8 if t.get('dir') else t['x'] + 8))
    if proprio:
        return escrever(c, N, salas, nichos, marcos, colunas, telas, css, salas_html)
    # ---------- bloco final (7–12) ----------
    v = c['virada']
    telas.append(bloco_texto({'p': 7, 'x': 243, 'titulo': 'Mas o que isso<br>ensina pra nós,<br><em>empresários?</em>',
                              'fs': 120, 'cabe': 760, 'corpo': 'Arrasta pro lado, que agora a história é sobre a sua empresa.',
                              'w': 560}, salas))
    telas.append(bloco_texto({'p': 8, 'x': 88, 'kicker': 'A lição', 'titulo': v['licao_t'], 'fs': v.get('licao_fs', 96),
                              'cabe': 900, 'corpo': v['licao_c'], 'w': v.get('licao_w', 600)}, salas))
    telas.append(bloco_texto({'p': 9, 'dir': True, 'xd': 872, 'kicker': 'Na sua empresa',
                              'titulo': v['prob_t'], 'fs': v.get('prob_fs', 92), 'cabe': 760, 'corpo': v['prob_c'],
                              'w': v.get('prob_w', 540)}, salas))
    # final ligado ao assunto (08/10, bronca "você tá fazendo igual para todos"): sol_t, passos=None, prova_c, cta_c
    passos = ''.join(f'<div class="pa"><b>{n}</b><span>{t}</span></div>' for n, t in v.get('passos', PASSOS) or [])
    telas.append(bloco_texto({'p': 10, 'x': 243, 'titulo': v.get('sol_t', 'E como a gente<br><em>resolve isso?</em>'),
                              'fs': v.get('sol_fs', 104), 'cabe': 760, 'corpo': v['sol_c'], 'w': v.get('sol_w', 640)}, salas))
    if passos:
        telas.append(f'<div class="el passos" style="--p:10; --x:243; --y:{v.get("passos_y", 900)}; width:640px">{passos}</div>')
    telas.append('''<div class="el marca" style="--p:11; --y:88"></div>
<div class="el prova" style="--p:11; --x:88; --y:150">
  <div><div class="n">+300</div><div class="l">empresas já usam</div></div>
  <div><div class="n">%s</div><div class="l">%s</div></div>
</div>
<p class="el corpo" style="--p:11; --x:88; --y:1040; width:560px; font-size:34px">%s</p>''' % (PROVA_2 + (v.get('prova_c', 'Nós da <b>exemplo</b> montamos o atendente de IA dentro do seu comercial e deixamos rodando com o seu time.'),)))
    telas.append(f'''<div class="el marca" style="--p:12; --y:88"></div>
<h2 class="el titulo na-linha" data-cabe="880" style="--p:12; --x:88; font-size:96px">{v['cta_t']}</h2>
<img class="estatua no-claro" src="../../assets/estatuas/ligacao-feliz.webp" style="left:{11 * W + 740}px; width:320px; bottom:-40px">
<div class="el cta-faixas" style="--p:12; --x:88; --y:760">
  <div class="faixa" style="font-size:100px">Comente <span style="color:#AD4427">“TESTE”</span></div>
  <div class="faixa texto" style="max-width:560px">{v.get('cta_c', 'e a gente te manda no privado o link pra receber uma ligação da nossa IA.')}</div>
</div>''')

    marcos += [6 * W + 251, 7 * W + 96, 8 * W + 864, 9 * W + 251, 11 * W + 96]
    return escrever(c, N, salas, nichos, marcos, colunas, telas, css, salas_html)


def escrever(c, N, salas, nichos, marcos, colunas, telas, css, salas_html):
    extra_css = '<link rel="stylesheet" href="../../motor/elementos.css">' if c.get('elementos') else ''
    html = f'''<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<title>{c['titulo']}</title>
<link rel="stylesheet" href="../../motor/base.css">
{extra_css}
<style>{css}</style>
</head>
<body>
<!-- gerado por motor/montar_hist.py a partir de motor/roteiros_hist.py (não editar à mão) -->
{chr(10).join(salas_html)}
{nichos}
{fio(salas, marcos, N)}

<div id="capa" data-fundo="{sala_de(salas, 2)}" data-rosto="../../assets/capas/{c['rosto']}.webp" data-rx="{c['rx']}" data-ry="{c['ry']}" data-rw="{c['rw']}"
     data-l1="{c['capa'][0]}" data-l2="{c['capa'][1]}" data-l3="{c['capa'][2]}" data-pe="{c['capa'][3]}"{c.get('capa_attrs', '')}></div>
<script src="../../motor/capa.js"></script>

{c['estatuas']}
{chr(10).join(colunas)}

{chr(10).join(telas)}

<div class="grao-geral" style="--de:0"></div>
</body>
</html>
'''
    destino = RAIZ / 'pecas' / c['id'] / 'index.html'
    destino.parent.mkdir(parents=True, exist_ok=True)
    destino.write_text(html)
    print('ok', destino.relative_to(RAIZ))


if __name__ == '__main__':
    import sys
    so = sys.argv[1:]
    for c in CARROSSEIS:
        if not so or c['id'] in so:
            montar(c)
