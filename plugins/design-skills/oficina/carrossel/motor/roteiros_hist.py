"""Roteiros dos carrosséis de história (v4, 05/10/2026). Copy passada pela ban list
(<plugin>/skills/gosto-design/references/ban-list-copy.md); fatos em historias/FONTES.md.
Cada roteiro: capa (pergunta), história nas telas 2–6, e o bloco final (virada → lição → problema → solução → prova → CTA)."""

# formas comuns do bloco final: disco atrás da virada (p7), anel na estátua do problema (p9) e na atendente (p11)
FORMAS_BLOCO = {
    7: '<div class="disco" style="--cx:7300; --cy:1380; --r:360"></div>'
       '<div class="anel" style="--cx:8920; --cy:1360; --r:290; --esp:56"></div>',
    10: '<div class="anel" style="--cx:11630; --cy:1390; --r:250; --esp:52"></div>',
}
ATENDENTE = '<img class="estatua no-claro" src="../../assets/estatuas/atendente.webp" style="left:11420px; width:420px; bottom:-40px">'


def formas(**extra):
    f = dict(FORMAS_BLOCO)
    for k, v in extra.items():
        f[int(k[1:])] = f.get(int(k[1:]), '') + v
    return f


CARROSSEIS = [
    # ------------------------------------------------------------------ 1 · NOBEL
    {
        'id': 'hist-1-nobel', 'titulo': 'Como alguém ganhou o Nobel de Química usando IA',
        'rosto': 'hassabis', 'rx': -195, 'ry': -181, 'rw': 1451,
        'capa': ('Como alguém', 'ganhou o Nobel', 'com IA?', 'E NEM ERA QUÍMICO'),
        'salas': [(2, 4, 'clara'), (5, 6, 'terracota')], 'colunas': [4],
        'formas': formas(p2='<div class="anel" style="--cx:2740; --cy:1330; --r:400; --esp:70"></div>'),
        'estatuas': '''
<img class="estatua no-claro" src="../../assets/estatuas/proteina.webp" style="left:1792px; width:356px; bottom:-34px">
<img class="estatua cruza no-claro" src="../../assets/estatuas/menino-xadrez.webp" style="left:2547px; width:900px; bottom:-60px">
<img class="estatua cruza no-terracota" src="../../assets/estatuas/go.webp" style="left:4854px; width:1010px; bottom:-56px; filter: drop-shadow(18px 20px 22px rgba(30,10,6,.38))">
<img class="estatua no-escuro" src="../../assets/estatuas/preocupado.webp" style="left:8700px; width:400px; bottom:-140px">
''' + ATENDENTE,
        'historia': [
            {'p': 2, 'x': 210, 'titulo': '50 anos<br><em>sem resposta</em>', 'fs': 110, 'cabe': 560,
             'corpo': 'Descobrir o formato de uma única proteína podia levar anos de laboratório, e o corpo humano tem mais de 20 mil.', 'w': 440},
            {'p': 3, 'x': 90, 'titulo': 'Quem resolveu<br>era <em>de videogame</em>', 'fs': 88, 'cabe': 680,
             'corpo': 'Demis Hassabis programava jogo aos 17 anos e era mestre de xadrez aos 13. Química, ele nunca estudou na faculdade.', 'w': 470},
            {'p': 4, 'dir': True, 'xd': 872, 'numero': '2016', 'titulo': 'Ensinou uma IA<br>a <em>jogar sozinha</em>', 'fs': 88, 'cabe': 640,
             'corpo': 'O AlphaGo ganhou de um dos maiores campeões de Go com um lance que os especialistas acharam que era erro.', 'w': 560},
            {'p': 5, 'x': 243, 'titulo': 'Aí apontou a IA<br>pro problema<br><em>de 50 anos</em>', 'fs': 92, 'cabe': 700,
             'corpo': 'A IA estudou as 170 mil proteínas que a ciência já conhecia e previu o formato de 200 milhões em dois anos.', 'w': 350},
            {'p': 6, 'dir': True, 'xd': 872, 'numero': '2024', 'titulo': 'E o Nobel<br><em>veio junto</em>', 'fs': 100, 'cabe': 640,
             'corpo': 'Hassabis e John Jumper dividiram o prêmio de Química, e hoje mais de 2 milhões de pesquisadores usam o AlphaFold.', 'w': 560},
        ],
        'virada': {
            'licao_t': 'O problema era<br>o ritmo de<br><em>um por um</em>',
            'licao_c': 'Os cientistas eram ótimos e trabalhavam uma proteína por vez, à mão. A IA assumiu o trabalho repetido e deixou os cientistas com o que só gente faz.',
            'prob_t': 'O seu comercial<br>tem o mesmo<br><em>gargalo</em>',
            'prob_c': 'O lead chega no WhatsApp e espera alguém da equipe ter tempo de responder, um de cada vez, enquanto os outros esfriam na fila.',
            'sol_c': 'Do mesmo jeito: uma IA faz a parte repetida e o seu time fica com a venda.',
            'cta_t': 'Ouça a IA<br><em>atendendo você</em>',
        },
    },
    # ------------------------------------------------------------------ 2 · GOOGLE
    {
        'id': 'hist-3-google', 'titulo': 'Por que o Google escondeu a IA que ele mesmo criou',
        'rosto': 'pichai', 'rx': -195, 'ry': -181, 'rw': 1451,
        'capa': ('O Google tinha', 'um ChatGPT', 'na gaveta', 'POR QUE ELE NÃO LANÇOU'),
        'salas': [(2, 3, 'escura'), (4, 6, 'clara')], 'colunas': [3],
        'formas': formas(p4='<div class="anel" style="--cx:4300; --cy:1250; --r:470; --esp:74"></div>'),
        'estatuas': '''
<img class="estatua no-escuro" src="../../assets/estatuas/preocupado.webp" style="left:1700px; width:500px; bottom:-60px">
<img class="estatua cruza no-claro" src="../../assets/estatuas/gaveta.webp" style="left:3902px; width:760px; bottom:-40px">
<img class="estatua no-claro" src="../../assets/estatuas/em-pe-contrato.webp" style="left:5460px; width:300px; bottom:-60px">
<img class="estatua no-escuro" src="../../assets/estatuas/mesa-dormindo.webp" style="left:8680px; width:600px; bottom:-30px">
''' + ATENDENTE,
        'historia': [
            {'p': 2, 'x': 210, 'titulo': 'O T do ChatGPT<br><em>é do Google</em>', 'fs': 88, 'cabe': 600,
             'corpo': 'GPT quer dizer Generative Pre-trained Transformer, e o Transformer saiu de oito pesquisadores do Google em 2017.', 'w': 420},
            {'p': 3, 'dir': True, 'xd': 872, 'numero': '2020', 'titulo': 'Ele já tinha um robô<br><em>que conversava</em>', 'fs': 80, 'cabe': 660,
             'corpo': 'Noam Shazeer e Daniel De Freitas criaram o chatbot e pediram pra lançar, mas a diretoria segurou.', 'w': 560},
            {'p': 4, 'x': 243, 'titulo': 'O medo era<br>o robô falar<br><em>besteira</em>', 'fs': 100, 'cabe': 640,
             'corpo': 'Um erro com o nome da maior empresa de busca do mundo parecia arriscado demais, e os dois pediram as contas.', 'w': 400},
            {'p': 5, 'dir': True, 'xd': 984, 'numero': '2022', 'titulo': 'Aí a OpenAI<br><em>lançou o ChatGPT</em>', 'fs': 88, 'cabe': 660,
             'corpo': 'Em dois meses eram 100 milhões de pessoas usando, e o Google declarou alerta vermelho dentro de casa.', 'w': 520},
            {'p': 6, 'dir': True, 'xd': 872, 'titulo': 'US$ 2,7 bi pra ter<br>um deles<br><em>de volta</em>', 'fs': 92, 'cabe': 640,
             'corpo': 'Em 2024 o Google pagou pela startup do Shazeer, e em junho deste ano ele saiu de novo, dessa vez pra OpenAI.', 'w': 470},
        ],
        'virada': {
            'licao_t': 'O Google pagou<br>caro pelo tempo<br><em>que esperou</em>',
            'licao_c': 'Ele tinha a tecnologia e as pessoas, e ficou parado com medo do erro enquanto outra empresa colocou no ar e aprendeu com o uso.',
            'prob_t': 'O medo na sua<br>empresa é<br><em>o mesmo</em>',
            'prob_c': 'Todo dono que pensa em IA no atendimento pergunta se ela vai falar besteira, e enquanto decide, o lead da noite compra de quem respondeu.',
            'sol_c': 'Você testa antes de colocar no ar, e a gente monta a IA com as informações da sua empresa.',
            'cta_t': 'Veja você mesmo<br>se ela <em>fala besteira</em>',
        },
    },
    # ------------------------------------------------------------------ 3 · NETFLIX
    {
        'id': 'hist-4-netflix', 'titulo': 'Como a Netflix sabe o que você quer assistir',
        'rosto': 'hastings', 'rx': -195, 'ry': -181, 'rw': 1451,
        'capa': ('Como a Netflix', 'sabe o que', 'você quer ver?', 'ELA PAGOU US$ 1 MI PRA DESCOBRIR'),
        'salas': [(2, 3, 'clara'), (4, 6, 'terracota')], 'colunas': [3],
        'formas': formas(p2='<div class="anel" style="--cx:2000; --cy:1250; --r:380; --esp:68"></div>'),
        'estatuas': '''
<img class="estatua no-claro" src="../../assets/estatuas/dvd.webp" style="left:1800px; width:360px; bottom:-34px">
<img class="estatua no-terracota" src="../../assets/estatuas/musas-banco.webp" style="left:3580px; width:700px; bottom:0; filter: drop-shadow(18px 20px 22px rgba(30,10,6,.38))">
<img class="estatua cruza no-terracota" src="../../assets/estatuas/sofa-controle.webp" style="left:4900px; width:1000px; bottom:-30px; filter: drop-shadow(18px 20px 22px rgba(30,10,6,.38))">
<img class="estatua no-escuro" src="../../assets/estatuas/lead-celular.webp" style="left:8710px; width:240px; bottom:-40px">
''' + ATENDENTE,
        'historia': [
            {'p': 2, 'x': 210, 'numero': '2006', 'titulo': 'Ela ofereceu<br><em>US$ 1 milhão</em>', 'fs': 88, 'cabe': 560,
             'corpo': 'O prêmio era pra quem deixasse a recomendação de filmes 10% mais certeira, quando ela ainda mandava DVD pelo correio.', 'w': 440},
            {'p': 3, 'dir': True, 'xd': 872, 'titulo': 'O vencedor<br>ganhou por<br><em>20 minutos</em>', 'fs': 100, 'cabe': 640,
             'corpo': 'Times do mundo inteiro tentaram por três anos, e em 2009 o BellKor bateu os 10% e ganhou porque enviou 20 minutos antes do segundo lugar.', 'w': 540},
            {'p': 4, 'x': 243, 'numero': '2012', 'titulo': 'E a Netflix<br><em>nunca usou</em>', 'fs': 100, 'cabe': 640,
             'corpo': 'Colocar aquilo pra rodar dava mais trabalho do que o ganho valia, porque ela já tinha achado um caminho melhor.', 'w': 560},
            {'p': 5, 'dir': True, 'xd': 984, 'titulo': 'Parou de perguntar<br>e começou a<br><em>observar</em>', 'fs': 88, 'cabe': 700,
             'corpo': 'Com o streaming, a IA passou a ver o que você termina, onde pausa e o que maratona, sem pedir nota pra nada.', 'w': 520},
            {'p': 6, 'dir': True, 'xd': 872, 'numero': '80%', 'titulo': 'do que você assiste,<br><em>a IA indicou</em>', 'fs': 80, 'cabe': 640,
             'corpo': 'E no fim do episódio a próxima sugestão já está na tela, enquanto você ainda está com vontade de ver mais.', 'w': 520},
        ],
        'virada': {
            'licao_t': 'Ela ganha<br>no <em>minuto certo</em>',
            'licao_c': 'A sugestão aparece quando o seu interesse ainda está quente, e é esse minuto que segura mais de US$ 1 bilhão por ano em assinatura.',
            'prob_t': 'Seu lead também<br>tem um<br><em>minuto certo</em>',
            'prob_c': 'É quando ele manda a primeira mensagem com vontade de comprar. Se a resposta chega duas horas depois, a vontade já passou.',
            'sol_c': 'Uma IA responde nesse minuto, e o lead não esfria esperando alguém ter tempo.',
            'cta_t': 'Receba a resposta<br><em>no minuto certo</em>',
        },
    },
    # ------------------------------------------------------------------ 4 · XADREZ
    {
        'id': 'hist-2-xadrez', 'titulo': 'Um grande mestre ou dois amadores com computador',
        'rosto': 'kasparov', 'rx': -195, 'ry': -181, 'rw': 1451,
        'capa': ('Um campeão', 'ou 2 amadores', 'com computador?', 'QUEM GANHOU EM 2005'),
        'salas': [(2, 3, 'escura'), (4, 6, 'terracota')], 'colunas': [3],
        'formas': formas(p2='<div class="disco" style="--cx:2160; --cy:1270; --r:470"></div>'),
        'estatuas': '''
<img class="estatua cruza no-escuro" src="../../assets/estatuas/xadrez-maquina.webp" style="left:1540px; width:1060px; bottom:-70px">
<img class="tombada" src="../../assets/colunas/tombada-quebrada.webp" style="left:3670px; top:1087px; width:1300px">
<img class="estatua no-terracota" src="../../assets/estatuas/dupla-3pcs.webp" style="left:5440px; width:760px; bottom:-46px; filter: drop-shadow(18px 20px 22px rgba(30,10,6,.38))">
<img class="estatua no-escuro" src="../../assets/estatuas/sentado.webp" style="left:8700px; width:440px; bottom:-110px">
''' + ATENDENTE,
        'historia': [
            {'p': 2, 'x': 200, 'numero': '1997', 'titulo': 'A máquina vence<br><em>o campeão</em>', 'fs': 84, 'cabe': 640,
             'corpo': 'Kasparov perde pro Deep Blue da IBM, e a manchete no mundo inteiro é que o computador venceu o homem.', 'w': 340},
            {'p': 3, 'dir': True, 'xd': 872, 'numero': '2005', 'titulo': 'Um torneio onde<br><em>valia tudo</em>', 'fs': 84, 'cabe': 640,
             'corpo': 'Kasparov tinha criado um xadrez com computador liberado, e entraram grandes mestres, supercomputador e qualquer um que quisesse.', 'w': 520},
            {'p': 4, 'x': 243, 'titulo': 'Os favoritos<br><em>foram caindo</em>', 'fs': 112, 'cabe': 680,
             'corpo': 'O supercomputador perdeu pra gente com notebook comum, e na final sobrou um time de grande mestre.', 'w': 560},
            {'p': 5, 'dir': True, 'xd': 984, 'titulo': 'Do outro lado,<br><em>dois amadores</em>', 'fs': 100, 'cabe': 700,
             'corpo': 'Steven Cramton e Zackary Stephen jogavam por hobby, com nota de jogador de clube, e ganharam a final.', 'w': 540},
            {'p': 6, 'dir': True, 'xd': 872, 'titulo': 'Eles usavam<br>3 PCs ao<br><em>mesmo tempo</em>', 'fs': 96, 'cabe': 640,
             'corpo': 'Cada computador analisava um caminho, e os dois decidiam juntos qual seguir.', 'w': 470},
        ],
        'virada': {
            'licao_t': 'Ganha quem<br>sabe usar<br><em>a máquina</em>',
            'licao_c': 'O próprio Kasparov escreveu que gente comum, com máquina e um bom método, ganhou de gênio com método ruim.',
            'prob_t': 'O seu vendedor<br>faz tudo<br><em>sozinho</em>',
            'prob_c': 'Responde lead, qualifica, agenda e ainda tem que vender, e o tempo de fechar negócio vai embora no meio do caminho.',
            'sol_c': 'A IA fica com a parte repetida e o vendedor entra só na reunião, com o cliente já interessado.',
            'cta_t': 'Veja a máquina<br><em>jogando no seu time</em>',
        },
    },
    # ------------------------------------------------------------------ 5 · DESERTO
    {
        'id': 'hist-5-deserto', 'titulo': 'Em 2004, nenhum carro sem motorista passou dos 12 km',
        'rosto': 'thrun', 'rx': -195, 'ry': -181, 'rw': 1451,
        'capa': ('Em 2004,', 'nenhum carro', 'sem motorista', 'PASSOU DOS 12 KM'),
        'salas': [(2, 4, 'terracota'), (5, 6, 'clara')], 'colunas': [4],
        'formas': formas(p5='<div class="disco" style="--cx:5400; --cy:1320; --r:420"></div>'),
        'estatuas': '''
<img class="quebrada" src="../../assets/colunas/coluna-quebrada.webp" style="left:1994px; width:332px; bottom:-120px">
<img class="tombada" src="../../assets/colunas/tombada-quebrada.webp" style="left:2590px; top:1087px; width:1300px">
<img class="estatua cruza no-claro" src="../../assets/estatuas/volante.webp" style="left:4929px; width:760px; bottom:-40px">
<img class="estatua no-escuro" src="../../assets/estatuas/frustrado.webp" style="left:8680px; width:520px; bottom:-30px">
''' + ATENDENTE,
        'historia': [
            {'p': 2, 'x': 200, 'numero': '2004', 'titulo': 'US$ 1 milhão<br>pra atravessar<br>o <em>deserto</em>', 'fs': 80, 'cabe': 560,
             'corpo': 'O Pentágono desafiou qualquer um a fazer um carro sem ninguém dentro andar 228 km no Mojave, e quinze largaram.', 'w': 440},
            {'p': 3, 'dir': True, 'xd': 960, 'titulo': 'O melhor<br>andou <em>11,9 km</em>', 'fs': 110, 'cabe': 700,
             'corpo': 'O favorito enroscou num barranco e o pneu pegou fogo, teve carro que nem saiu do lugar e ninguém levou o prêmio.', 'w': 560},
            {'p': 4, 'dir': True, 'xd': 872, 'titulo': 'Pra cada pedra,<br><em>uma regra</em>', 'fs': 100, 'cabe': 640,
             'corpo': 'Os carros seguiam instruções escritas à mão, e o deserto sempre tinha uma pedra ou buraco que ninguém tinha previsto.', 'w': 520},
            {'p': 5, 'x': 243, 'titulo': 'Stanford deixou<br>o carro<br><em>aprender</em>', 'fs': 100, 'cabe': 700,
             'corpo': 'O time do Sebastian Thrun fez o carro comparar o laser com a câmera até aprender sozinho o que era estrada.', 'w': 360},
            {'p': 6, 'dir': True, 'xd': 872, 'numero': '2026', 'titulo': '500 mil corridas<br><em>por semana</em>', 'fs': 84, 'cabe': 640,
             'corpo': 'Em 2005 o carro de Stanford completou 212 km e venceu. Thrun foi pro Google montar o projeto que virou a Waymo, hoje em 10 cidades dos EUA.', 'w': 470},
        ],
        'virada': {
            'licao_t': 'Regra escrita<br>à mão sempre<br><em>acha uma pedra</em>',
            'licao_c': 'Funciona até aparecer a situação que ninguém previu, e no mundo real ela sempre aparece. O carro só andou quando aprendeu sozinho.',
            'prob_t': 'O chatbot de<br>“digite 1” é o<br><em>carro de 2004</em>',
            'prob_c': 'Ele segue regra escrita à mão, e o cliente sempre aparece com a pergunta que ninguém previu, então desiste e compra de outro.',
            'sol_c': 'Com uma IA que entende o que o cliente escreve, do jeito que ele escrever.',
            'cta_t': 'Faça a pergunta<br><em>que ninguém previu</em>',
        },
    },
]
