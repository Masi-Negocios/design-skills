"""Roteiros dos três carrosséis vindos do Figma (07/10/2026): P13 Claude ou ChatGPT, P7 Humano ou ChatGPT, P14 AI slop.
Copy e fatos em figma-p13-p14-p7/ESCOPO.md (ban list aplicada). Montados pelo mesmo motor/montar_hist.py:
P13 e P7 usam o bloco final da exemplo (7–12); P14 tem fecho próprio (comente "PADRÃO").
"""
import math

from roteiros_hist import ATENDENTE, formas

W = 1080
E = '../../assets/estatuas/'


def est(nome, left, width, bottom=-40, tom='no-claro', extra=''):
    return (f'<img class="estatua {tom}" src="{E}{nome}.webp" '
            f'style="left:{left}px; width:{width}px; bottom:{bottom}px{extra}">')


# ---------------------------------------------------------------- elementos de informação
def rosca(p, x, y, pct, rotulo, legenda, cor='#EB6B5A', escuro=True):
    r, esp = 128, 46
    c = 2 * math.pi * r
    trilha = 'rgba(233,229,220,.14)' if escuro else 'rgba(42,38,34,.10)'
    tinta = '#E9E5DC' if escuro else '#2A2622'
    leg = 'rgba(233,229,220,.72)' if escuro else 'rgba(42,38,34,.7)'
    return f'''<div class="el rosca" style="--p:{p}; --x:{x}; --y:{y}">
  <svg viewBox="0 0 320 320" width="320" height="320"><circle cx="160" cy="160" r="{r}" fill="none" stroke="{trilha}" stroke-width="{esp}"/>
  <circle cx="160" cy="160" r="{r}" fill="none" stroke="{cor}" stroke-width="{esp}" stroke-dasharray="{c * pct / 100:.1f} {c:.1f}" transform="rotate(-90 160 160)"/></svg>
  <b style="color:{tinta}">{rotulo}</b><span style="color:{leg}">{legenda}</span></div>'''


def barras(p, x, y, linhas, escala=7.6):
    rows = ''.join(
        f'<div class="row{" foco" if foco else ""}"><span class="nome">{nome}</span><div class="bars">'
        f'<div class="a" style="width:{a * escala:.0f}px"><em>{str(a).replace(".", ",")}%</em></div>'
        f'<div class="b" style="width:{b * escala:.0f}px"><em>{str(b).replace(".", ",")}%</em></div></div></div>'
        for nome, a, b, foco in linhas)
    return (f'<div class="el barras" style="--p:{p}; --x:{x}; --y:{y}; width:760px">'
            f'<div class="leg"><span><i style="background:rgba(233,229,220,.22)"></i>ago 2025</span>'
            f'<span><i style="background:#EB6B5A"></i>ago 2026</span></div>{rows}</div>')


def terminal(p, x, y, w):
    return f'''<div class="el terminal" style="--p:{p}; --x:{x}; --y:{y}; width:{w}px">
  <div class="barra"><i></i><i></i><i></i></div>
<pre><span class="ast">✻</span> <span class="cinza">Welcome to Claude Code!</span>
<span class="eu">&gt; conserta o erro do checkout no cartão</span>
<span class="ast">●</span> Read(src/checkout.ts)
<span class="ast">●</span> Update(src/checkout.ts)
  <span class="cinza">⎿  4 linhas alteradas</span>
<span class="ast">●</span> Bash(npm test)
  <span class="ok">⎿  42 testes passaram</span></pre></div>'''


def grade100(p, x, y, on, legenda):
    q = ''.join('<i class="on"></i>' if i < on else '<i></i>' for i in range(100))
    return (f'<div class="el grade100-leg" style="--p:{p}; --x:{x}; --y:{y}">{legenda}</div>'
            f'<div class="el grade100" style="--p:{p}; --x:{x}; --y:{y + 48}">{q}</div>')


def print_colado(p, x, y, w, arquivo, giro=-2, dir=False):
    pos = f'--xd:{x}' if dir else f'--x:{x}'
    cls = ' dir' if dir else ''
    rot = f'translateX(-100%) rotate({giro}deg)' if dir else f'rotate({giro}deg)'
    return (f'<div class="el print{cls}" style="--p:{p}; {pos}; --y:{y}; width:{w}px; transform:{rot}">'
            f'<img src="../../assets/prints/{arquivo}"></div>')


def ciclo(p, x, y, etapas):
    cx, cy, r = 400, 240, 190
    arcos, setas = [], []
    for centro in (0, 90, 180, 270):
        a1, a2 = math.radians(centro - 33), math.radians(centro + 33)
        x1, y1 = cx + r * math.cos(a1), cy + r * math.sin(a1)
        x2, y2 = cx + r * math.cos(a2), cy + r * math.sin(a2)
        cor = '#F1936F' if centro == 180 else '#EB6B5A'
        arcos.append(f'<path d="M{x1:.1f} {y1:.1f} A{r} {r} 0 0 1 {x2:.1f} {y2:.1f}" fill="none" stroke="{cor}" stroke-width="12"/>')
        t = a2 + math.pi / 2          # tangente no fim do arco (sentido horário)
        n = a2                         # normal (para fora)
        px, py = x2 + 24 * math.cos(t), y2 + 24 * math.sin(t)
        b1x, b1y = x2 + 18 * math.cos(n), y2 + 18 * math.sin(n)
        b2x, b2y = x2 - 18 * math.cos(n), y2 - 18 * math.sin(n)
        setas.append(f'<path d="M{px:.1f} {py:.1f} L{b1x:.1f} {b1y:.1f} L{b2x:.1f} {b2y:.1f} Z" fill="{cor}"/>')
    # rótulos nos quatro cantos, no sentido do ciclo: cima-direita → baixo-direita → baixo-esquerda → cima-esquerda
    pos = [(590, 40, 'left'), (590, 390, 'left'), (-40, 390, 'right'), (-40, 40, 'right')]
    spans = ''.join(f'<span class="{"fim" if i == 3 else ""}" style="left:{lx}px; top:{ly}px; text-align:{al}">{t}</span>'
                    for i, ((lx, ly, al), t) in enumerate(zip(pos, etapas)))
    return (f'<div class="el ciclo" style="--p:{p}; --x:{x}; --y:{y}">'
            f'<svg viewBox="0 0 800 480" width="800" height="480">{"".join(arcos)}{"".join(setas)}</svg>{spans}</div>')


def nota(p, x, y, w, ferramentas, comando, dir=False, tom=''):
    pos = f'--xd:{x}' if dir else f'--x:{x}'
    cls = ' dir' if dir else ''
    return (f'<div class="el nota {tom}{cls}" style="--p:{p}; {pos}; --y:{y}; width:{w}px">'
            f'<div class="rotulo"><b>{ferramentas}</b> · cole no ChatGPT</div><p>{comando}</p></div>')


# ================================================================ P13 · CLAUDE OU CHATGPT
P13 = {
    'id': 'p13-claude-chatgpt', 'titulo': 'Claude ou ChatGPT: quem cresceu', 'elementos': True,
    'rosto': 'dario', 'rx': -280, 'ry': 60, 'rw': 980,
    'capa_attrs': ' data-flip="1" data-rosto2="../../assets/capas/altman.webp" data-rx2="380" data-ry2="40" data-rw2="980" data-flip2="1"',
    'capa': ('Claude ou', 'ChatGPT:', 'quem cresceu?', 'UM DELES QUASE 5 VEZES EM 1 ANO'),
    'salas': [(2, 3, 'escura'), (4, 6, 'clara')], 'colunas': [3],
    'formas': formas(p4='<div class="anel" style="--cx:4320; --cy:1300; --r:400; --esp:70"></div>'),
    'estatuas': '\n'.join([
        est('mesa-relaxado', 4 * W + 40, 500, -60),
        est('frustrado', 8 * W + 40, 560, -30, 'no-escuro'),
    ]) + '\n' + ATENDENTE,
    'historia': [
        {'p': 2, 'x': 210, 'titulo': 'De 73% pra 55%<br><em>em um ano</em>', 'fs': 100, 'cabe': 640,
         'corpo': 'Em agosto do ano passado, 73 de cada 100 acessos a sites de IA no mundo iam pro ChatGPT, e em agosto deste ano foram 55.', 'w': 560},
        {'p': 3, 'x': 120, 'titulo': 'O Claude cresceu<br><em>quase 5 vezes</em>', 'fs': 96, 'cabe': 720,
         'corpo': 'O Gemini, do Google, dobrou e ficou com a maior parte do que o ChatGPT perdeu, mas quem mais cresceu foi o Claude, da Anthropic.', 'w': 640},
        {'p': 4, 'x': 243, 'titulo': 'Quem puxou foi<br><em>o Claude Code</em>', 'fs': 100, 'cabe': 720,
         'corpo': 'É o Claude que programa: lê o projeto inteiro, planeja a mudança, escreve o código, roda os testes e devolve pro programador revisar.', 'w': 640},
        {'p': 5, 'dir': True, 'xd': 984, 'titulo': 'US$ 1 bilhão<br><em>em seis meses</em>', 'fs': 104, 'cabe': 720,
         'corpo': 'Foi o tempo que o Claude Code levou pra faturar no ritmo de US$ 1 bilhão por ano, e hoje 4 de cada 100 alterações de código publicadas no GitHub saem dele.', 'w': 600},
        {'p': 6, 'dir': True, 'xd': 872, 'titulo': '230 milhões<br>perguntam<br><em>de saúde</em>', 'fs': 92, 'cabe': 660,
         'corpo': 'Em janeiro a OpenAI lançou o ChatGPT Health, porque esse tanto de gente já perguntava de saúde pra ele toda semana, e a Anthropic seguiu nas empresas, com mais de 300 mil clientes.', 'w': 600, 'cfs': 31},
    ],
    'extra_historia': '\n'.join([
        rosca(2, 200, 975, 73.3, '73%', 'ago 2025', cor='rgba(233,229,220,.55)'),
        rosca(2, 580, 975, 55.5, '55%', 'ago 2026'),
        barras(3, 120, 960, [('ChatGPT', 73.3, 55.5, False), ('Gemini', 12.9, 25.6, False), ('Claude', 1.9, 9.3, True)]),
        terminal(4, 243, 965, 700),
        grade100(5, 690, 1000, 4, '4 em cada 100'),
        print_colado(6, 872, 1060, 560, 'chatgpt-health.png', giro=-2, dir=True),
    ]),
    'virada': {
        'licao_t': 'A IA que cresce<br>é a que entrega<br><em>a tarefa pronta</em>', 'licao_fs': 92,
        'licao_c': 'O Claude Code cresceu desse jeito porque faz o trabalho do começo ao fim, e o programador só confere o resultado.',
        'prob_t': 'Seu comercial<br>usa IA<br><em>pela metade</em>',
        'prob_c': 'O vendedor pede uma resposta pro ChatGPT, copia, cola no WhatsApp e só depois faz a pergunta seguinte, e o lead que chegou às 22h espera até ele voltar no outro dia.',
        'prob_w': 560,
        'sol_c': 'A nossa IA faz o atendimento inteiro no WhatsApp, do primeiro oi até a reunião marcada.',
        'cta_t': 'Veja a nossa IA<br><em>atendendo você</em>',
    },
}

# ================================================================ P7 · HUMANO OU CHATGPT
P7 = {
    'id': 'p7-humano-chatgpt', 'titulo': 'Humano ou ChatGPT: quem ganhou', 'elementos': True,
    'rosto': 'altman', 'rx': -195, 'ry': -181, 'rw': 1451,
    'capa': ('Humano ou', 'ChatGPT:', 'quem ganhou?', 'E COMO USAR ISSO NA EMPRESA'),
    'salas': [(2, 2, 'escura'), (3, 4, 'clara'), (5, 6, 'terracota')], 'colunas': [2, 4],
    'formas': formas(p3='<div class="anel" style="--cx:3240; --cy:1330; --r:330; --esp:62"></div>',
                     p5='<div class="anel" style="--cx:6000; --cy:1300; --r:360; --esp:64"></div>'),
    'estatuas': '\n'.join([
        est('xadrez-maquina', 1 * W + 300, 560, -40, 'no-escuro'),
        est('em-pe-telefone', 2 * W + 850, 190, -40),
        est('em-pe-notebook', 3 * W + 50, 200, -40),
        est('em-pe-contrato', 4 * W + 860, 180, -40, 'no-terracota', '; filter: drop-shadow(18px 20px 22px rgba(30,10,6,.38))'),
        est('lead-celular', 5 * W + 60, 180, -40, 'no-terracota', '; filter: drop-shadow(18px 20px 22px rgba(30,10,6,.38))'),
        est('mesa-dormindo', 8 * W + 40, 600, -30, 'no-escuro'),
    ]) + '\n' + ATENDENTE,
    'historia': [
        {'p': 2, 'x': 210, 'numero': '85%', 'titulo': 'das vezes, a IA<br><em>empatou ou ganhou</em>', 'fs': 92, 'cabe': 640,
         'corpo': 'A OpenAI deu ao GPT-5.5 tarefas reais de 44 profissões, e especialistas compararam os resultados sem saber quem tinha feito, e o trabalho do humano ficou na frente em só 15% das vezes.', 'w': 600, 'cfs': 31},
        {'p': 3, 'x': 243, 'numero': '01', 'ny': 120, 'kicker': 'Vendas', 'ky': 386, 'titulo': 'Descubra onde<br><em>o lead esfria</em>', 'fs': 92, 'cabe': 600,
         'corpo': 'Grave de 50 a 200 reuniões de venda no tl;dv, avisando o cliente, e cole as transcrições no ChatGPT.', 'w': 540, 'cfs': 31},
        {'p': 4, 'dir': True, 'xd': 872, 'numero': '02', 'ny': 120, 'kicker': 'Operações', 'ky': 386, 'titulo': 'O formulário vira<br><em>tarefa sozinho</em>', 'fs': 88, 'cabe': 620,
         'corpo': 'O cliente preenche o formulário, o n8n puxa os dados e o ChatGPT escreve a tarefa no sistema que o time já usa.', 'w': 540, 'cfs': 31},
        {'p': 5, 'x': 243, 'numero': '03', 'ny': 120, 'kicker': 'RH', 'ky': 386, 'titulo': 'A entrevista<br><em>sai com nota</em>', 'fs': 96, 'cabe': 600,
         'corpo': 'O Fireflies grava e transcreve a entrevista no Google Meet, e quem decide continua sendo você, agora com a fala do candidato na frente.', 'w': 540, 'cfs': 31},
        {'p': 6, 'dir': True, 'xd': 872, 'numero': '04', 'ny': 120, 'kicker': 'Marketing', 'ky': 386, 'titulo': 'O padrão dos<br><em>anúncios que duram</em>', 'fs': 84, 'cabe': 640,
         'corpo': 'Salve no Foreplay uns 500 anúncios do seu nicho que estão no ar há meses, sinal de que dão retorno.', 'w': 540, 'cfs': 31},
    ],
    'extra_historia': '\n'.join([
        nota(3, 243, 950, 560, 'tl;dv + ChatGPT', 'Estas são transcrições de reuniões de venda. Liste as objeções que mais aparecem, as frases que vieram antes de um fechamento e o momento em que o cliente perdeu o interesse.'),
        nota(4, 872, 950, 560, 'n8n + ChatGPT', 'Com os dados deste formulário, escreva uma tarefa para o time com objetivo, prazo, responsável e o que o cliente pediu, no formato do nosso <i>[Notion ou Trello]</i>.', dir=True),
        nota(5, 243, 980, 560, 'Fireflies.ai + ChatGPT', 'Esta é a transcrição de uma entrevista para <i>[vaga]</i>. Dê uma nota de 1 a 5 para cada critério abaixo e mostre o trecho da fala que justifica cada nota: <i>[critérios]</i>.', tom='no-escuro'),
        nota(6, 872, 950, 560, 'Foreplay + ChatGPT', 'Estes são anúncios do meu nicho que estão no ar há mais de 60 dias. Mostre os padrões de gancho, de texto e de chamada que se repetem, com exemplos.', dir=True, tom='no-escuro'),
    ]),
    'virada': {
        'licao_t': 'A IA vai bem<br><em>no que se repete</em>', 'licao_fs': 100,
        'licao_c': 'Nas quatro, ela pega um trabalho que acontece o dia inteiro e sempre do mesmo jeito, e devolve as horas pra quem fazia na mão.',
        'prob_t': 'O que mais<br>se repete no seu<br><em>comercial</em>',
        'prob_c': 'É responder lead, com as mesmas perguntas de preço e prazo e a mesma qualificação, feita pelo vendedor que devia estar fechando venda.',
        'sol_c': 'A nossa IA assume essa parte no WhatsApp e passa pro vendedor só o lead pronto pra conversar.',
        'cta_t': 'Teste a IA que<br><em>atende seu lead</em>',
    },
}

# ================================================================ P14 · AI SLOP (fecho próprio)
FECHO_P14 = '''<div class="el marca" style="--p:10; --y:88"></div>
<h2 class="el titulo na-linha" data-cabe="760" style="--p:10; --x:243; font-size:116px">Então sim,<br><em>a culpa é sua</em></h2>
<p class="el corpo" style="--p:10; --x:243; --y:722; width:600px; font-size:34px">E isso é uma boa notícia, porque o conserto também depende de você.</p>
<div class="el cta-faixas" style="--p:10; --x:243; --y:900">
  <div class="faixa" style="font-size:92px">Comente <span style="color:#AD4427">“PADRÃO”</span></div>
  <div class="faixa texto" style="max-width:600px">e a gente te manda o passo a passo pra montar o perfil de gosto da sua marca.</div>
</div>'''

TERRA = '; filter: drop-shadow(18px 20px 22px rgba(30,10,6,.38))'
P14 = {
    'id': 'p14-ai-slop', 'titulo': 'A IA está piorando seu marketing', 'elementos': True, 'n': 10, 'final': 'proprio',
    'rosto': '../estatuas/musas', 'rx': -170, 'ry': 330, 'rw': 1420,
    'capa': ('A IA está', 'piorando seu', 'marketing', 'E A CULPA É SUA'),
    'salas': [(2, 2, 'escura'), (3, 4, 'clara'), (5, 6, 'escura'), (7, 9, 'terracota'), (10, 10, 'clara')],
    'colunas': [2, 4, 6, 9],
    'formas': {
        3: '<div class="anel" style="--cx:3240; --cy:1330; --r:330; --esp:62"></div>',
        5: '<div class="disco" style="--cx:6300; --cy:1420; --r:330"></div>',
        7: '<div class="anel" style="--cx:8100; --cy:1300; --r:380; --esp:66"></div>',
        10: '<div class="anel" style="--cx:10560; --cy:1380; --r:240; --esp:50"></div>',
    },
    'estatuas': '\n'.join([
        est('em-pe-notebook', 1 * W + 200, 170, -90, 'no-escuro'),
        est('lead-celular', 1 * W + 430, 150, -90, 'no-escuro'),
        est('fecho', 1 * W + 610, 290, -60, 'no-escuro'),
        est('preocupado', 3 * W + 40, 400, -60),
        est('frustrado', 5 * W + 40, 520, -30, 'no-escuro'),
        est('em-pe-contrato', 6 * W + 860, 180, -40, 'no-terracota', TERRA),
        est('atendente', 8 * W + 40, 420, -40, 'no-terracota', TERRA),
        est('mesa-relaxado', 9 * W + 660, 380, -40),
    ]),
    'historia': [
        {'p': 2, 'x': 210, 'titulo': 'Cada um pede<br><em>do seu jeito</em>', 'fs': 104, 'cabe': 640,
         'corpo': 'Quando cada pessoa do time usa a IA com um contexto diferente e ninguém definiu o que é bom, a marca começa a falar dez línguas ao mesmo tempo. <b>E definir esse padrão é trabalho de quem lidera.</b>', 'w': 600, 'cfs': 31},
        {'p': 3, 'x': 243, 'titulo': 'O LinkedIn criou<br><em>um botão pra isso</em>', 'fs': 88, 'cabe': 720,
         'corpo': 'Desde 30 de julho dá pra marcar um post como “Seems like AI slop”, o nome que os gringos deram pro conteúdo genérico feito com IA.', 'w': 390, 'cfs': 30},
        {'p': 4, 'dir': True, 'xd': 872, 'numero': '-40%', 'titulo': 'de alcance pro<br><em>post marcado</em>', 'fs': 96, 'cabe': 640,
         'corpo': 'Foram mais de 1 milhão de cliques em três semanas, e a plataforma onde seu cliente decide se você é referência passou a esconder o tipo de post que seu time pode estar publicando agora.', 'w': 560, 'cfs': 31},
        {'p': 5, 'x': 243, 'titulo': 'Até alguém dizer<br><em>“IA não funciona”</em>', 'fs': 88, 'cabe': 720,
         'corpo': 'Sem padrão, o time aceita a primeira resposta, publica texto genérico, o engajamento cai e a empresa conclui que a IA não serve pra ela.', 'w': 620, 'cfs': 31},
        {'p': 6, 'dir': True, 'xd': 872, 'titulo': 'A IA escreve<br><em>com o que recebe</em>', 'fs': 96, 'cabe': 660,
         'corpo': 'Se o pedido tem uma linha, ela devolve o texto médio da internet, aquele que todo mundo já leu, então a qualidade depende do que a empresa coloca no pedido.', 'w': 560, 'cfs': 31},
        {'p': 7, 'x': 243, 'numero': '01', 'ny': 110, 'kicker': 'Passo 01', 'ky': 352, 'titulo': 'Escreva o que é<br>“bom” na sua<br><em>empresa</em>', 'fs': 80, 'cabe': 600,
         'corpo': 'Pegue os 5 melhores conteúdos que vocês já publicaram e anote por que funcionaram: o tom, o jeito de abrir, o exemplo e a promessa. Se esse critério está só na sua cabeça, o time não tem como acertar, e a IA menos ainda.', 'w': 560, 'cfs': 30},
        {'p': 8, 'x': 130, 'numero': '02', 'ny': 110, 'kicker': 'Passo 02', 'ky': 352, 'titulo': 'Monte o perfil<br>de gosto<br><em>da marca</em>', 'fs': 80, 'cabe': 640,
         'corpo': 'Um documento único com as crenças do seu cliente, as dores que ele reconhece, o que a marca defende e o que ela jamais diria, e esse arquivo vira o contexto de toda IA da empresa.', 'w': 600, 'cfs': 30},
        {'p': 9, 'dir': True, 'xd': 872, 'numero': '03', 'ny': 110, 'kicker': 'Passo 03', 'ky': 352, 'titulo': 'Ponha um<br>revisor de IA<br><em>no fim</em>', 'fs': 80, 'cabe': 600,
         'corpo': 'Uma IA com os seus padrões lê cada rascunho antes de ir pro ar e devolve o que ficou abaixo da régua, o dia inteiro, mesmo quando você está em reunião.', 'w': 540, 'cfs': 30},
    ],
    'extra_historia': '\n'.join([
        print_colado(3, 668, 700, 370, 'linkedin-seems-like-ai-slop.png', giro=2),
        ciclo(5, 230, 940, ['aceita a primeira resposta da IA', 'publica texto genérico', 'o engajamento cai',
                           '“IA não funciona pra gente”']),
        FECHO_P14,
    ]),
}

CARROSSEIS = [P13, P7, P14]


# ================================================================ P7 em preto e branco (07/10, estilo das refs dele)
# Estátuas de busto em pedra cinza, luz dura de cima, fundo preto (assets/estatuas-pb, refs em assets/refs/estilo-pb).
# Uma sala escura do começo ao fim; o busto sai de trás da coluna (o corte do quadro fica escondido nela) e o texto
# vai para o lado oposto. Texto igual ao P7 (a copy nova vem depois).
EPB = '../../assets/estatuas-pb/'


def pb(nome, left, width, bottom=-40):
    return (f'<img class="estatua no-escuro" src="{EPB}{nome}.webp" '
            f'style="left:{left}px; width:{width}px; bottom:{bottom}px; filter: drop-shadow(18px 24px 30px rgba(0,0,0,.55))">')


CSS_PB = '''
  .passos span { color: var(--linho); } .passos b { color: var(--titanio-bruto); }
  .prova .n { background: url("../../assets/texturas/tex-dente.png") 0 0 / 1200px auto, var(--titanio-bruto); background-blend-mode: soft-light;
    -webkit-background-clip: text; background-clip: text; }
  .prova .l { color: var(--linho); }
  .grao-geral { opacity: .22; }
  .cta-faixas.dir .faixa.texto { margin-left: 0; margin-right: 12px; }
  .nota .rotulo { display: block; line-height: 1.35; }
'''

FINAL_PB = '''<div class="el passos" style="--p:10; --x:243; --y:900; width:640px"><div class="pa"><b>01</b><span>Responde o lead em segundos, de dia, de noite e no feriado</span></div><div class="pa"><b>02</b><span>Faz as perguntas de qualificação no WhatsApp</span></div><div class="pa"><b>03</b><span>Marca a reunião direto na agenda do vendedor</span></div></div>
<div class="el marca no-escuro" style="--p:11; --y:88"></div>
<div class="el prova" style="--p:11; --x:88; --y:150">
  <div><div class="n">+300</div><div class="l">empresas já usam</div></div>
  <div><div class="n">3X</div><div class="l">mais leads<br>qualificados</div></div>
</div>
<p class="el corpo no-escuro" style="--p:11; --x:88; --y:1040; width:430px; font-size:34px">Nós da <b>exemplo</b> montamos o atendente de IA dentro do seu comercial e deixamos rodando com o seu time.</p>
<div class="el marca no-escuro" style="--p:12; --y:88"></div>
<h2 class="el titulo no-escuro na-linha dir" data-cabe="880" style="--p:12; --xd:984; font-size:96px">Teste a IA que<br><em>atende seu lead</em></h2>
<div class="el cta-faixas dir" style="--p:12; --xd:984; --y:760">
  <div class="faixa" style="font-size:100px">Comente <span style="color:#AD4427">“TESTE”</span></div>
  <div class="faixa texto" style="max-width:560px">e a gente te manda no privado o link pra receber uma ligação da nossa IA.</div>
</div>'''

P7PB = {
    'id': 'p7-pb', 'titulo': 'Humano ou ChatGPT: quem ganhou (preto e branco)', 'elementos': True, 'n': 12, 'final': 'proprio',
    'rosto': 'altman-pb', 'rx': -195, 'ry': -181, 'rw': 1451,
    'capa': ('Humano ou', 'ChatGPT:', 'quem ganhou?', 'E COMO USAR ISSO NA EMPRESA'),
    'salas': [(2, 12, 'escura')], 'colunas': [2, 4, 6, 9, 11], 'coluna': 'coluna-jonica-pb', 'css': CSS_PB,
    'formas': {2: '<div class="anel" style="--cx:4004; --cy:830; --r:230; --esp:50"></div>'
                  '<div class="anel" style="--cx:6136; --cy:860; --r:230; --esp:50"></div>'
                  '<div class="disco" style="--cx:7300; --cy:1380; --r:360"></div>'
                  '<div class="anel" style="--cx:11566; --cy:800; --r:240; --esp:50"></div>'},
    'estatuas': '\n'.join([
        pb('pensador', 1 * W + 584, 500, -6),
        pb('fone', 2 * W + 100, 600, -150),
        pb('notebook', 3 * W + 480, 580, -40),
        pb('curriculo', 4 * W + 90, 600, -60),
        pb('celular', 5 * W + 490, 600, -40),
        pb('cansado', 8 * W + 520, 620, 0),
        pb('atendente', 10 * W + 500, 620, -40),
        pb('ligacao', 11 * W - 110, 700, -322),
    ]),
    'historia': [
        {'p': 2, 'x': 210, 'numero': '85%', 'titulo': 'das vezes, a IA<br><em>empatou ou ganhou</em>', 'fs': 92, 'cabe': 640,
         'corpo': 'A OpenAI deu ao GPT-5.5 tarefas reais de 44 profissões, e especialistas compararam os resultados sem saber quem tinha feito, e o trabalho do humano ficou na frente em só 15% das vezes.', 'w': 440, 'cfs': 31},
        {'p': 3, 'dir': True, 'xd': 984, 'numero': '01', 'ny': 120, 'kicker': 'Vendas', 'ky': 386, 'titulo': 'Descubra onde<br><em>o lead esfria</em>', 'fs': 92, 'cabe': 600,
         'corpo': 'Grave de 50 a 200 reuniões de venda no tl;dv, avisando o cliente, e cole as transcrições no ChatGPT.', 'w': 480, 'cfs': 31},
        {'p': 4, 'x': 120, 'numero': '02', 'ny': 120, 'kicker': 'Operações', 'ky': 386, 'titulo': 'O formulário vira<br><em>tarefa sozinho</em>', 'fs': 88, 'cabe': 620,
         'corpo': 'O cliente preenche o formulário, o n8n puxa os dados e o ChatGPT escreve a tarefa no sistema que o time já usa.', 'w': 460, 'cfs': 31},
        {'p': 5, 'dir': True, 'xd': 984, 'numero': '03', 'ny': 120, 'kicker': 'RH', 'ky': 386, 'titulo': 'A entrevista<br><em>sai com nota</em>', 'fs': 96, 'cabe': 600,
         'corpo': 'O Fireflies grava e transcreve a entrevista no Google Meet, e quem decide continua sendo você, agora com a fala do candidato na frente.', 'w': 480, 'cfs': 31},
        {'p': 6, 'x': 120, 'numero': '04', 'ny': 120, 'kicker': 'Marketing', 'ky': 386, 'titulo': 'O padrão dos<br><em>anúncios que duram</em>', 'fs': 84, 'cabe': 640,
         'corpo': 'Salve no Foreplay uns 500 anúncios do seu nicho que estão no ar há meses, sinal de que dão retorno.', 'w': 420, 'cfs': 31},
        {'p': 7, 'x': 243, 'titulo': 'Mas o que isso<br>ensina pra nós,<br><em>empresários?</em>', 'fs': 120, 'cabe': 760,
         'corpo': 'Arrasta pro lado, que agora a história é sobre a sua empresa.', 'w': 560},
        {'p': 8, 'x': 88, 'kicker': 'A lição', 'titulo': 'A IA vai bem<br><em>no que se repete</em>', 'fs': 100, 'cabe': 900,
         'corpo': 'Nas quatro, ela pega um trabalho que acontece o dia inteiro e sempre do mesmo jeito, e devolve as horas pra quem fazia na mão.', 'w': 600},
        {'p': 9, 'x': 120, 'kicker': 'Na sua empresa', 'titulo': 'O que mais<br>se repete no seu<br><em>comercial</em>', 'fs': 92, 'cabe': 760,
         'corpo': 'É responder lead, com as mesmas perguntas de preço e prazo e a mesma qualificação, feita pelo vendedor que devia estar fechando venda.', 'w': 440},
        {'p': 10, 'x': 243, 'titulo': 'E como a gente<br><em>resolve isso?</em>', 'fs': 104, 'cabe': 760,
         'corpo': 'A nossa IA assume essa parte no WhatsApp e passa pro vendedor só o lead pronto pra conversar.', 'w': 640},
    ],
    'extra_historia': '\n'.join([
        nota(3, 984, 950, 440, 'tl;dv + ChatGPT', 'Estas são transcrições de reuniões de venda. Liste as objeções que mais aparecem, as frases que vieram antes de um fechamento e o momento em que o cliente perdeu o interesse.', dir=True, tom='no-escuro'),
        nota(4, 120, 950, 440, 'n8n + ChatGPT', 'Com os dados deste formulário, escreva uma tarefa para o time com objetivo, prazo, responsável e o que o cliente pediu, no formato do nosso <i>[Notion ou Trello]</i>.', tom='no-escuro'),
        nota(5, 984, 980, 420, 'Fireflies.ai + ChatGPT', 'Esta é a transcrição de uma entrevista para <i>[vaga]</i>. Dê uma nota de 1 a 5 para cada critério abaixo e mostre o trecho da fala que justifica cada nota: <i>[critérios]</i>.', dir=True, tom='no-escuro'),
        nota(6, 120, 950, 400, 'Foreplay + ChatGPT', 'Estes são anúncios do meu nicho que estão no ar há mais de 60 dias. Mostre os padrões de gancho, de texto e de chamada que se repetem, com exemplos.', tom='no-escuro'),
        FINAL_PB,
    ]),
}

CARROSSEIS.append(P7PB)


# ================================================================ P-HUBSPOT · a carta da CEO (08/10/2026)
# Fatos: carta de Yamini Rangan, 06/10/2026 (hubspot.com/company-news/company-update) e preço por tarefa concluída
# desde 14/04/2026 (hubspot.com/company-news/hubspots-customer-agent-and-prospecting-agent-now-you-pay-when-the-task-is-complete).
# Prints reais com marca-texto em assets/prints/hubspot-*.png. Ponte: o cliente da HubSpot quer o trabalho pronto →
# o dono paga anúncio e sistema e o vendedor ainda faz o trabalho → a exemplo entrega o trabalho feito.
CSS_HUB = '''
  .grade100.esc i { background: rgba(233, 229, 220, .16); } .grade100.esc i.on { background: var(--destaque); }
  .grade100-leg.esc { color: var(--destaque); }
'''


def grade_escura(p, x, y, on, legenda):
    q = ''.join('<i class="on"></i>' if i < on else '<i></i>' for i in range(100))
    return (f'<div class="el grade100-leg esc" style="--p:{p}; --x:{x}; --y:{y}">{legenda}</div>'
            f'<div class="el grade100 esc" style="--p:{p}; --x:{x}; --y:{y + 48}">{q}</div>')


P_HUB = {
    'id': 'p-hubspot-resultado', 'titulo': 'A HubSpot cortou 660 funcionários, culpa da IA?', 'elementos': True, 'css': CSS_HUB,
    'rosto': 'yamini', 'rx': -195, 'ry': -181, 'rw': 1451,
    'capa': ('A HubSpot', 'cortou 660', 'funcionários', 'CULPA DA IA?'),
    'salas': [(2, 3, 'escura'), (4, 5, 'clara'), (6, 6, 'terracota')], 'colunas': [3, 5],
    'formas': formas(p4='<div class="anel" style="--cx:4320; --cy:1300; --r:400; --esp:70"></div>'),
    'estatuas': '\n'.join([
        est('caixa', 1 * W + 770, 280, -40, 'no-escuro'),
        est('balanca', 4 * W + 10, 360, -40),
        est('trio-dennys', 5 * W + 200, 680, -40, 'no-terracota', TERRA),
        est('frustrado', 8 * W + 40, 640, -30, 'no-escuro'),
        est('aperto', 9 * W + 330, 500, -60),
    ]) + '\n' + ATENDENTE,
    'historia': [
        {'p': 2, 'x': 210, 'numero': '660', 'titulo': 'vagas cortadas<br><em>numa carta</em>', 'fs': 100, 'cabe': 640,
         'corpo': 'Na terça, 6 de outubro, a CEO Yamini Rangan escreveu pra empresa inteira que a HubSpot, um dos maiores CRMs do mundo, ia cortar 7% do time.', 'w': 520, 'cfs': 31},
        {'p': 3, 'dir': True, 'xd': 872, 'titulo': 'Ela tirou a IA<br><em>da conta</em>', 'fs': 112, 'cabe': 680,
         'corpo': 'Está escrito na carta que o corte não veio de eficiência de IA, e o motivo que ela deu vem no parágrafo de cima.', 'w': 480, 'cfs': 31},
        {'p': 4, 'x': 243, 'titulo': 'A HubSpot passou<br>a vender<br><em>resultado</em>', 'fs': 96, 'cabe': 720,
         'corpo': 'No último ano, a empresa mudou a estratégia pra entregar com IA o que o cliente quer no fim do mês: gente interessada chegando e negócio fechado.', 'w': 600, 'cfs': 31},
        {'p': 5, 'dir': True, 'xd': 872, 'titulo': 'E cobra quando<br><em>a tarefa termina</em>', 'fs': 92, 'cabe': 680,
         'corpo': 'Desde abril, a IA de atendimento da HubSpot só é cobrada pela conversa que ela resolve, e a de prospecção, pelo lead que entrega pronto pro vendedor.', 'w': 520, 'cfs': 31},
        {'p': 6, 'x': 243, 'titulo': 'O time foi<br>montado em volta<br><em>do resultado</em>', 'fs': 88, 'cabe': 640,
         'corpo': 'Cada time de produto passa a responder por um resultado do cliente, com menos chefes no meio, e as 660 vagas saíram dessa reorganização.', 'w': 560, 'cfs': 31},
    ],
    'extra_historia': '\n'.join([
        grade_escura(2, 210, 1010, 7, '7 em cada 100 saem'),
        print_colado(3, 872, 990, 660, 'hubspot-carta-nao-ia.png', giro=2, dir=True),
        print_colado(4, 243, 990, 720, 'hubspot-carta-estrategia.png', giro=-2),
        print_colado(5, 872, 1050, 470, 'hubspot-preco-resultado.png', giro=-1.5, dir=True),
    ]),
    'virada': {
        'licao_t': 'Quem compra quer<br><em>o trabalho pronto</em>', 'licao_fs': 92,
        'licao_c': 'A HubSpot reorganizou o time e mudou o preço porque o cliente dela quer pagar pelo negócio fechado, sem precisar fazer o trabalho dentro do sistema.',
        'prob_t': 'Você paga a<br>ferramenta e<br><em>faz o trabalho</em>',
        'prob_c': 'O anúncio e o sistema estão pagos, e quem responde cada lead no WhatsApp ainda é o vendedor, um por um, entre uma reunião e outra, enquanto os outros esfriam na fila.',
        'prob_w': 520,
        # 08/10: "do resultado tu linka com a nossa garantia de resultado" (copy do site novo: garantia de resultado em 3 meses)
        'sol_t': 'A gente garante<br><em>o resultado</em>', 'sol_fs': 100, 'passos': None,
        'sol_c': 'Nós da exemplo montamos a IA que atende o seu lead no WhatsApp. Se&nbsp;em <b>3 meses</b> o resultado não aparecer, a gente devolve o dinheiro.',
        'prova_c': 'É o que as empresas veem com o atendente de IA que a gente monta e deixa rodando no comercial delas.',
        'cta_t': 'Veja como funciona<br><em>agora mesmo</em>',
        'cta_c': 'e a gente te manda no privado o link pra nossa IA te ligar e você ver o trabalho feito na hora.',
    },
}
CARROSSEIS.append(P_HUB)
