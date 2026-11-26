# Open Manager (Oto): análise completa, cena por cena

Feita em 16/10/2026 a pedido dele ("essa é a referência que eu quero que você use… analisar tudo do mesmo jeito que a
gente analisa tudo"). Fonte: `../openmanager.mp4`, o vídeo "Open Manager - Completo" da página
otocriativo.com.br/#/projeto/openmanager (Vimeo 1208389600; 1440×2560, 30 qps, 41,4 s). O Vimeo bloqueou um download
novo (401), mas é o mesmo arquivo de 01/10, com a mesma duração.

Complementa o `../ESTUDO.md` (números gerais, som, roteiro) e o `exemplo-reels-crm/ae/MAPA-OM.md` (morph, fundo, painel,
cursor). Aqui está o que faltava: **cada cena com o que entra, como entra, quem mexe (câmera ou elemento), como sai, e a
câmera medida quadro a quadro**.

## Arquivos

| arquivo | o que é |
|---|---|
| `folhas/fNN.jpg` | 3 s por folha, 10 qps, com o tempo em cada quadro (14 folhas cobrem o vídeo) |
| `tiras/tNN-*.jpg` | as 32 transições a 30 qps, com o número do quadro |
| `quadros/NN-t.jpg` | 37 quadros-chave (um por cena, já assentada), 720 px |
| `camera/camera.csv` | câmera por quadro: zoom %/quadro, dx/dy % da largura, giro, confiança (ECC afim) |
| `camera/grafico-a/b/c.png` | gráfico de velocidade da câmera com as palavras da fala em cima |
| `camera/gestos.txt` | cada trecho entre cortes: chegada, deriva do meio, saída |
| `camera_om.py`, `grafico_om.py`, `entrada.py` | os scripts (refazem tudo) |

## As 12 coisas que fazem o Open Manager ser o Open Manager

1. **Cada frase tem cena própria e troca em 0,4 a 1,5 s.** São 33 cenas em 34,6 s de fala, ou seja, uma a cada ~1,05 s.
   Nenhuma cena dura mais de 2,7 s, e as mais longas são as de "respiro" (Funil, Quais empresas, logo final).
2. **A câmera nunca para durante a fala.** Ela mexe em 86% dos quadros, fica parada em só 7% (quase todos no cartão
   final) e recua em 62% deles. O gesto padrão de cada cena tem três tempos:
   - **chegada:** nasce rápido, de 6 a 12% de zoom por quadro, e freia em exponencial. A constante mediana é k ≈ 9/s,
     ou seja, τ ≈ 0,11 s, numa faixa de 0,04 a 0,25 s;
   - **meio:** deriva lenta, de 0,05 a 0,5% por quadro, sem nunca chegar a zero;
   - **saída:** acelera em exponencial até o corte (k mediano ≈ 11/s, de 5 a 24/s) e chega ao corte no pico.

   **O pico de velocidade fica sempre NO CORTE**, que é a regra "transição de lugar, pico na ponta". Dentro da cena não
   há segundo gesto: é um impulso só, que freia e vira deriva.
3. **O que entra no corte já chega em movimento.** São quatro jeitos, e o vídeo alterna entre eles:
   - **chicote:** o elemento entra com borrão direcional forte por 3–4 quadros, com a entreletra aberta fechando
     ("ERP", "Enquanto", "Gestão", "News");
   - **chegar do zoom:** o elemento entra gigante e borrado e a câmera recua até ele assentar ("Tudo isso", 3× → 1× em 8
     quadros);
   - **de um ponto:** o elemento nasce de um ponto e cresce passando da medida ("Para vender", o ícone, "Leads");
   - **de baixo:** o elemento sobe junto com uma superfície (maré ou painel).
4. **Uma forma vira a próxima (morph), sem forma nova por cima.** O conteúdo velho some DENTRO da forma antes de ela
   mudar, e o novo só aparece quando a forma assenta. As cadeias medidas:
   - **Leads → Widgets** (f282–297): o personagem encolhe para dentro do disco (4 q); o disco achata em pílula (2 q); a
     pílula estica (3 q); o texto entra.
   - **Widgets → Formulários** (f311–320): a pílula incha até virar cartão. O cartão balança como gelatina, mais largo,
     depois mais alto, depois assenta (6 q). As letras sobem uma a uma.
   - **Tela → ícone** (f368–383): o conteúdo apaga a 60% (3 q); a tela cheia vira cartão de canto redondo; o cartão
     encolhe em 5 q (100 → 90 → 75 → 60 → 50 → 40%); o quadrado achata em pílula; a pílula vira o ícone; o selo conta
     (44 → 97).
   - **Caixa do chat → loader** (f612–621): a caixa de texto encolhe a quadrado e o quadrado vira o spinner.
5. **Superfícies que sobem carregam a frase.** Os quatro usos medidos:
   - **Maré reta** (f328–342 e f864–874): a borda é horizontal e nítida. Ela fica parada no pé por ~0,4 s (já
     anunciando a troca, com um chevron "^" em cima), depois sobe de 5% a 95% da tela em 7–10 quadros, rápido no
     começo e freando no fim (exponencial). Uma pílula sobe montada na borda.
   - **Painel diagonal** (f180–191 e f801–808): o topo é inclinado 8–10° e passa das bordas. Ele sobe em ~11 quadros,
     com a mão de agarrar empurrando a quina de cima e um ícone de link na borda. O texto vem dentro dele e o que
     estava em cima sobe junto e se reorganiza (a pílula "Orçamentos" gira para a vertical).
   - **Segundo painel por cima do primeiro** (f825–832): é mais escuro, e o texto do primeiro empalidece.
6. **Inundação de cor a partir de uma forma.** Em "para vender" (f54–60), um disco verde-pálido nasce no centro e enche a
   tela em 6 quadros. A cor fica pálida (o verde a ~10% de força), nunca saturada. A pílula nasce de dois pontos dentro
   dele.
7. **Três camadas de profundidade em toda cena.**
   - **Na frente:** bolhas fora de foco (roxa e verde no gancho; avatares azuis em "Clientes").
   - **No meio:** o assunto, nítido.
   - **Atrás:** linhas finas de círculo ou elipse girando devagar, discos pálidos concêntricos com o centro fora do quadro
     e a **palavra-fantasma**: a mesma palavra da cena, gigante e a 8–12% de opacidade, atrás do elemento ("Widgets",
     "Formulários", "CENTRO DA OPERAÇÃO", "Acompanhe").
8. **A interação conta a história.** São três cursores, cada um com um papel:
   - **mão de apontar:** clica e sublinha ("ainda usa..", toggle, kanban);
   - **mão de agarrar:** arrasta e empurra (painel, cartão do negócio);
   - **seta clássica:** aponta e seleciona texto ("plataforma" com a seleção azul).

   Os cursores são GRANDES, com 10 a 18% da largura do quadro, contorno preto, corpo branco e sombra. **A seta gira
   para o lado em que anda** (f29–38: entra apontando →, gira para ↑ quando sobe). O cursor nasce pequeno e cresce em 2–3
   quadros, e sai andando.
9. **A tipografia é a cena.** A palavra-chave ocupa de 40% a 60% da largura ("ERP" ~55%, "Entram" ~58%, "Funil" ~40%). A
   palavra de ligação fica pequena ("Um", "Cada", "Em uma") e o complemento entra como pílula ("Completo",
   "completamente", "visual", "Lucro", "Faturamento"). A fonte é sans geométrica de "a" de um andar, peso bold, com a
   entreletra fechada. As letras entram de várias formas:
   - **em pé:** cada letra vem deitada (rotateX ~80°) e levanta, com 1 quadro de defasagem entre letras ("Open" no logo,
     f117–124 e f954–962);
   - **subindo:** a letra sobe de baixo em escada, com cópias-eco atrás ("Entram automaticamente", f337–345);
   - **embaralhando:** os caracteres trocam ao acaso por 4–6 quadros até formar a palavra ("Bom dia, Oto",
     "Consultando..");
   - **digitando:** a frase pequena aparece letra a letra (o prompt da IA e a assinatura).
10. **Contadores e microdetalhes deixam o produto vivo.** São eles:
    - os acessos contam a cada quadro (388 → 846);
    - o selo do ícone conta (44 → 97);
    - os badges do kanban (2 → 3);
    - o ponto vermelho de notificação pulsa;
    - as linhas de log aparecem ("Loading dataset…", "Processing sales history…");
    - a barra de progresso enche.

    Nada fica parado mesmo quando a câmera está calma.
11. **A cor muda com a narrativa.** O problema é rosa e vermelho ("Várias ferramentas"), o meio-termo é verde-pálido
    ("Para vender") e, a partir de "Conheça", tudo fica azul da marca. O azul é #3888C0 nos fundos de maré, #4890C8 nas
    letras e #70A8D0 / #B0D0E0 nas versões claras, sempre sobre #F8F8F8. Quando há fundo azul, a letra é branca, com
    disco 10% mais claro atrás.
12. **No fecho a câmera para.** Depois da última palavra (34,6 s) vêm cortes secos e quadros estáticos: a URL sozinha
    (2 s), "Seu parceiro em ERP" (1,6 s), o símbolo (2,3 s), com a música subindo 14 dB. É o único trecho parado do
    vídeo.

## Cena por cena

Tempos em segundos (quadro = t × 30). "Câm." é o que a medição mostra; "entra/sai" é o que se vê nas tiras.

| # | tempo | fala | o que está na tela | entra | câm. | sai |
|---|---|---|---|---|---|---|
| 1 | 0,00–0,87 | Sua empresa ainda usa | "Sua" e "ainda usa.." pequenos e cinza, com o chip do ícone de maleta entre eles; a mão de apontar desenha um arco sob a frase; arco pálido subindo do pé | palavras de 0,1 em 0,1 s | zoom + leve | chicote: tudo desliza para a direita com borrão (f24–27) |
| 2 | 0,90–1,77 | várias ferramentas | "Várias" grande e "ferramentas" menor, em rosa e vermelho, com sublinhado; ícones do Google (Agenda, Meet, Drive, WhatsApp) orbitam num círculo fino; bolhas roxa e verde desfocadas na frente; seta | entra do canto de baixo à esquerda com borrão diagonal (f29–33); a seta entra → e gira para ↑ | zoom + acelerando até o corte (k 18/s) | tudo desfoca, e a câmera entra (f52–54) |
| 3 | 1,80–2,45 | para vender | um disco verde-pálido inunda a tela (f54–60); a pílula "Para vender" com o botão de seta nasce de 2 pontos e passa da medida; a seta desce e clica | inundação a partir do centro | recua devagar | apaga clareando (f69–75) |
| 4 | 2,45–2,95 | e gerenciar | a pílula de contorno "Gerenciar" com a engrenagem e o botão de seta; a pílula verde some acima | pop com quique | zoom + forte no botão | a câmera ENTRA no botão, com borrão (f85–88) |
| 5 | 2,95–3,60 | clientes? | círculo azul com o avatar "Clientes", chip "$" e anel de progresso; avatares desfocados na frente e atrás; a mão clica | nasce do botão | zoom + 10%/q decaindo | pisca 2× em 4 quadros (f105–108) e os avatares explodem para fora (f111) |
| 6 | 3,75–5,10 | Conheça o Open Manager | logo: o símbolo desliza da esquerda (f114–116) e as letras levantam uma a uma (f117–124); elipses finas girando; microtexto editorial ("CRM inteligente", "Gestão Comercial" e o parágrafo no pé) | ver ao lado | recuo lento, −3 → −0,3%/q | o recuo acelera até o logo virar um ponto (f149–155) |
| 7 | 5,20–6,05 | um ERP completo | "Um" pequeno em cima de "ERP" gigante, com degradê na letra; seta desenhada; nuvem de pílulas inclinadas (Inteligência artificial, Orçamentos, Funil de Vendas, CRM); pílula escura "Completo" | chicote da direita, com borrão horizontal e entreletra fechando (f157–160); as pílulas nascem pequenas e passam da medida (f160–164) | chega com +3,4 e deriva | a seta se apaga e o painel chega |
| 8 | 6,05–7,25 | com CRM inteligente | painel diagonal azul, com "CRM" branco e "inteligente" abaixo, "↑" decorativo e ícone de link; o grupo do ERP sobe e se reorganiza | painel sobe em 11 q com a mão de agarrar na quina (f180–191) | sobe junto e o zoom + acelera até o corte (k 11/s) | chicote para baixo (f218–219) |
| 9 | 7,30–9,15 | no centro da sua operação | círculo fino com pontos orbitando; o ícone do app nasce pequeno no centro e cresce; halo pálido; fantasma "CENTRO DA OPERAÇÃO" atrás | do ponto, com quique | push-in +4,9 → +0,5%/q contínuo | desfoca para o branco |
| 10 | 9,20–9,55 | Os leads chegam | ponto → disco com o personagem "Leads" | do ponto | zoom + | o personagem encolhe para dentro do disco |
| 11 | 9,55–10,40 | por widgets | a pílula "Widgets" com o contador de acessos; fantasma atrás; toggle com a mão | o disco achata em pílula e estica (f287–297) | entra no toggle, depois recua | a pílula incha |
| 12 | 10,40–11,10 | e formulários | cartão "Formulários" com campos, "Enviar dados" e ponto vermelho; fantasma; o chevron e a faixa azul já aparecem no pé | a pílula vira cartão com balanço (f311–320); as letras sobem | recuo | maré |
| 13 | 11,10–12,40 | entram automaticamente | fundo azul; "Entram" grande e "automaticamente" abaixo, brancos; ícone de medidor desenhado; chevron gigante pálido no pé | maré reta sobe (f333–342), levando uma pílula; as letras sobem em escada com eco | quase parada (−0,3) | a tela vira cartão |
| 14 | 12,40–13,25 | no sistema | ícone do app com selo contando; legenda "No sistema"; discos concêntricos pálidos | tela → cartão → quadrado → pílula → ícone (f372–383) | zoom + decaindo | desfoca e clareia |
| 15 | 13,30–13,75 | Acompanhe | "Acom/panhe" gigante e pálido; a mão de agarrar arrasta o cartão de negócio (carrinho roxo) em 3D; arco; seta ↑ | o cartão vem arrastado da direita | pan forte | corte |
| 16 | 13,80–14,40 | cada oportunidade | coluna "Proposta" do kanban, com selo 2 → 3; o cartão pousa; outras colunas espiando; "Cada oportunidade" com seta desenhada | o cartão cai na coluna | recua, −12 → −1 | desfoca e um ponto nasce |
| 17 | 14,50–16,10 | de um funil completamente visual | "Funil" grande; funil 3D azul e lupa; pílulas "completamente" e "visual"; brilhos; disco pálido | do ponto, com brilhos | chega com +12 e deriva −0,2 | uma pílula nasce, cruza na diagonal e a câmera vai junto |
| 18 | 16,10–17,40 | da prospecção | kanban "Prospecção" e "Qualificação" com logo; a mão de agarrar clica (anel de pulso) | chicote da direita, guiado pela pílula (f490–498) | pan e zoom | a câmera recua |
| 19 | 17,40–18,30 | ao fechamento | o kanban inteiro em perspectiva 3D (Proposta, Fechamento); a mão de apontar gigante embaixo, com arco | a câmera recua e inclina | pan 1,8%/q | chicote diagonal para cima (f547–552) |
| 20 | 18,40–18,90 | Enquanto isso | "Enquanto" com "isso" subindo embaixo; chevron "<" que gira para "^"; círculo fino | chicote da direita (f553–556) | recua | desfoca |
| 21 | 19,00–20,50 | a inteligência artificial da Open Manager | interface do chat da IA: símbolo, "Bom dia, Oto" embaralhado, campo "Qual empresa tem mais potencial no CRM?" digitado, etiqueta "v3.1 Manager AI"; arco pálido | sobe do pé, com desfoque | quase parada | a caixa encolhe e vira o loader |
| 22 | 20,50–22,80 | analisa os dados, consulta informações públicas | "Manager AI v3.1" no canto, spinner, "Analisando dados" e depois "Consultando..", com as linhas de log aparecendo; barra de progresso no pé | o loader nasce da caixa; o texto embaralha | quase parada | a frase encolhe a um ponto |
| 23 | 22,90–23,50 | e mostra | "E mostra" | chicote da esquerda (f692–695) | quase parada | o fundo vira degradê azul-pálido |
| 24 | 23,60–26,10 | quais empresas têm mais potencial de negócio | cartão em 3D: "Quais empresas" grande, "tem mais potencial de negócio" pequeno, colchetes em arco, pílula escura "Lucro", pílula "Faturamento", cartões-fantasma empilhados atrás | sobe do pé com borrão e inclinação (f708–720) | chega com +7 e deriva 0 | desfoca para o branco em 7 q (f778–785) |
| 25 | 26,20–26,70 | Tudo isso | "Tudo" e "isso" com elipse orbitando; disco pálido | chega do zoom: gigante e borrado, assenta em 8 q (f787–795) | recua forte, −9 | o painel sobe |
| 26 | 26,70–27,45 | integrado com | painel diagonal com "Integrado com" e ícone de link; "Tudo isso" sobe | painel | recuo leve | o 2º painel cobre |
| 27 | 27,45–28,20 | automações | 2º painel, mais escuro, com "Automações" e engrenagem; o 1º empalidece | painel por cima | sobe | chicote |
| 28 | 28,30–28,85 | newsletters | "News Letters" com aviãozinho de papel; disco pálido | chicote (f849–853) | chega com +2,7 | a maré cobre e a palavra encolhe |
| 29 | 28,85–29,95 | e gestão inteligente | fundo azul; "Gestão" e "inteligente" brancos, gráfico de barras crescendo, parêntese em arco, disco mais claro | maré sobe em 10 q (f864–874); "Gestão" em chicote | chega com +10 | o azul dissolve em branco em 0,3 s |
| 30 | 30,00–30,75 | em uma única | "Em", "uma" e "única" saltando uma a uma, de tamanhos diferentes, com símbolo de arco | pop por palavra | recuo | chicote lateral |
| 31 | 30,80–31,65 | plataforma | "plataforma" com a seleção azul de texto e a seta clássica selecionando; oval pálido | chicote | pan seguindo a seleção | apaga |
| 32 | 31,70–34,60 | Open Manager, seu parceiro ERP para vender mais | um anel nasce pequeno e cresce; "Open" levanta letra a letra dentro dele; um arco grosso varre a volta, afina até virar fio e some; a assinatura é digitada pequena embaixo | anel → logo (f951–962) | recuo lento até parar | corte seco |
| 33 | 34,70–41,0 | (sem fala) | a URL sozinha (2 s), depois "Seu parceiro em ERP" (1,6 s), depois o símbolo (2,3 s) | cortes secos | PARADA | fim |

## Receita para o After (o que copiar, com número)

- **Câmera por cena:** um impulso só. A chave de entrada sai com velocidade alta e freia em exponencial (τ 0,1 s, até
  0,25 s nas cenas longas), e depois fica numa deriva de 0,1–0,5% por quadro. Os últimos 0,2–0,4 s antes do corte
  aceleram em exponencial (k ≈ 11/s) até 6–12% por quadro no corte. A cena seguinte nasce já nessa velocidade, que é o
  "pico no corte" do rig dele. O recuo predomina (62% dos quadros), e o push-in é usado na cena do "centro".
- **Chicote:** 3–4 quadros de borrão direcional forte (motion blur com obturador alto ou Directional Blur animado), com
  a entreletra abrindo para fechar.
- **Chegar do zoom:** escala de 300 → 100% em 8 quadros, com saída exponencial e o desfoque de câmera indo de forte a
  zero junto.
- **Maré reta:** a borda fica parada no pé por ~0,4 s e depois sobe de 5 → 95% em 7–10 quadros (exponencial), com uma
  pílula na borda. O texto sobe depois, letra a letra, com eco.
- **Painel diagonal:** topo a 8–10°, sobe em ~11 quadros, com a mão de agarrar na quina; o conteúdo de cima sobe junto
  e se reorganiza.
- **Inundação:** um disco cresce do centro e enche a tela em 6 quadros, em cor pálida.
- **Morph:** o conteúdo some primeiro, depois a forma muda (quadrado ↔ pílula em 2 quadros com squash, pílula → cartão
  em 6 quadros com balanço), e o conteúdo novo entra com a forma assentada.
- **Letra em pé:** rotateX de 80° → 0, com 1 quadro de defasagem entre as letras e ~6 quadros cada, passando da medida
  na vertical (o estica e encolhe do ESTUDO: escala Y 1,27 → 1,0).
- **Pop com quique:** escala 0 → 1,1 → 1,0 em ~5 quadros, por expressão de inércia. Os nossos valores medidos são
  amp 0,033, freq 1,9 e decay 7,25.
- **Saída por desfoque:** 5–7 quadros de desfoque crescendo e opacidade caindo para o branco.
- **Pisca:** 2 piscadas de opacidade em 4 quadros antes de explodir.
- **Embaralhar:** 4–6 quadros de caracteres ao acaso antes da palavra certa.
- **Palavra-fantasma:** a mesma palavra a 8–12% de opacidade, 2–3× maior, atrás do elemento.

## O que levar para o cliente de IA (e o que não)

- **Levar:**
  - uma cena por frase;
  - câmera em impulso com pico no corte;
  - os morphs de forma única;
  - maré e painel carregando a frase;
  - os três cursores;
  - palavra-fantasma;
  - contadores vivos;
  - fecho parado com URL e símbolo.
- **Trocar a cor:** azul por terracota, e #F8F8F8 pelo linho do cliente de IA. O problema pode ter uma cor própria e "suja" (o
  Oto usa rosa) antes de a marca entrar no "Conheça".
- **Não levar:** a fonte dele (usar a do cliente de IA), o cursor dele (usar `<oficina>/ae/assets/cursor.svg` e as nossas mãos)
  e telas inventadas (usar telas reais da plataforma do cliente de IA).
