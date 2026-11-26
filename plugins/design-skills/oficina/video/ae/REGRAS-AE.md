# Regras de After Effects (dele) — ler ANTES de montar qualquer projeto no After

Tudo aqui saiu de retorno direto dele. Regra nova entra aqui.

## Câmera
1. **A câmera nunca para.** Rig com DOIS nulos (ex.: `CAM_MOVE_A` pai de `CAM_MOVE_B`, câmera filha do B):
   os keyframes dos dois são INTERCALADOS. Enquanto o movimento de um está terminando, o do outro já começou.
   Não é só gráfico de velocidade: os VALORES também se sobrepõem (um faz o push, o outro já está no pan
   seguinte). Faço isso com tudo, não só com a câmera.
2. Giro da câmera no próprio eixo (yaw) pequeno: ±3° já tira o elemento do centro. Órbita se faz girando o
   nulo pai em volta do assunto, não virando a câmera.
3. Elemento principal CENTRALIZADO no quadro em todo momento de leitura (conferir quadro a quadro).

4b. **A regra dos nulos vale para TODO movimento** (29/09): estátua, mão, cartão, logo — pai nulo de gesto
   principal + nulo de respiro, keyframes intercalados; nada fica parado entre dois gestos.
4c. Marionete: script NÃO cria pino utilizável (nasce em [0,0], cinza). Pinos cravados à mão, depois
   animados por script (de preferência ligados a nulos por expressão).

4d. **Preferir 2D com paralaxe** (29/09): 3D pesa para renderizar. Paralaxe barata = camadas 2D deslocadas pela
   câmera 2D (dois nulos intercalados) multiplicada pela "profundidade" de cada elemento, por expressão.
4e. Distorção de lente (CC Lens) no máximo sutil — no templo ficou forte demais.

4f. **Cópia fiel** (29/09): baixar a referência, folha com carimbo de tempo, medir cor (conta-gotas) e TAMANHO de
   cada elemento em proporção do quadro (errei 2x para menos no primeiro passe), montar cada cena como pré-comp
   nos tempos do original e comparar lado a lado nos mesmos instantes antes de mostrar.

4g. **A CÂMERA É UMA SÓ PARA O VÍDEO TODO** (29/09, "a câmera é geral, não em cada pré-comp"): como no projeto
   dele da atendente de IA, todas as cenas moram no MESMO mundo e um único rig (dois nulos intercalados) viaja entre elas;
   corte seco = key de parada (hold) no rig; transição = o rig andando/zoom (a palavra gigante É o chip visto de
   perto). Nunca animar "câmera" dentro de cada pré-comp.
4h. **Morph e sombra viva**: ícones que trocam = morph (caminho/tamanho/arredondamento), não troca de camada;
   sombra longa acompanha o movimento (direção e comprimento calculados a partir de uma luz fixa, por expressão).
4i. Não inventar efeito que a referência não tem (o desfoque direcional nos cortes da v3 era meu).
4j. Comparar a cópia EM MOVIMENTO (os dois vídeos empilhados, quadro a quadro), não com quadros soltos.

4k. **Uma frase = UM texto** (29/09): nada de uma camada por palavra; palavras entram/trocam com Animador de
   texto + Seletor de intervalo (ou digitacao por seletor). Alinhamento medido no original: margem, linha de
   base, colunas (nome/hora/mensagem na lista), paragrafo alinhado — nao "centro de cada camada".
4l. **O original quase NÃO corta: a câmera anda diante dos elementos** (29/09, correção dele). É uma
   cadeia de revelações: cada cena mora DENTRO da seguinte, e a câmera se afasta, entra ou passa de lado.
   A palavra gigante vira o chip; os checks grandes viram os checks do "20:25"; o círculo da logo encolhe e
   vira a bolinha da onda; a onda vira a faixa da célula "Aa"; o cartão "Cc Zz" vira uma célula da
   colagem; a câmera entra no cartão das bolinhas; ela anda de lado da fileira de bolinhas até a foto.
   Montar o mundo ENCAIXADO (escalas aninhadas) antes de animar. Onde há transição, ela é essa, nunca um efeito.
4m. **Animação por expressão e presets dele** (ver `biblioteca/plugins-dele.md`: Brazu, Flex GUI Pro, BadEdits);
   não precisa ser tudo keyframe.

4n. **Gráfico de velocidade e corte no pico** (01/10, manifesto): toda chave de câmera leva curva de velocidade
   (Easy Ease com influência forte, saída ~50% e chegada ~90%, o pico cedo e em cima da batida); movimento com
   velocidade constante é "lento, vai devagar". Transição entre ambientes: a câmera que sai termina NO PICO e a
   que entra começa no pico, mesmo sentido e mesma velocidade. Nenhum movimento vai, para e volta.
4p. **"Zoom travado"** (03/10, "quem somos" v2): gesto curto na batida + deriva lenta até a próxima batida = a câmera
   para entre os gestos, mesmo com dois nulos. O certo (como no manifesto aprovado): uma POSE em quase cada ataque da
   música; cada gesto vai da pose anterior à seguinte com o pico na batida e NASCE NO MEIO do gesto anterior, no outro
   nulo (tempo e valor sobrepostos). Vão maior que ~0,7 s ganha pose intermediária. Medir: `confereCamera()` no fim da
   montagem (velocidade < 15% da mediana por > 0,12 s = parada) e o gráfico `quadros/_velocidade.png`. Motor:
   `Camera.poses([[t, pose], ...])` em `exemplo-reels-quem-somos/ae/src/01-lib.jsx`.
4o. **Tudo é um plano, no mesmo ambiente** (01/10): "na câmera 3D, tudo é um plano"; sem parallax; pode ter corte
   e mais de uma câmera (uma acaba, a outra começa); "blocos 1, 2, 3 e 4 são uma coisa só: tira o zoom do 1 e leva
   para o 4, com efeitos de movimento". Regras completas de motion em `../REGRAS-MOTION.md`.

## Linguagem (reprovado em 28/09: "monte de coisa escrita, animação esquisita")
4. Motion SaaS = ambiente vivo + UI + efeitos, não texto animado. Fundo sempre em movimento (Fractal Noise,
   arcos de luz, partículas/bokeh em profundidade), UI de vidro com borda acesa, profundidade de campo.
5. Usar os efeitos que ele tem: Deep Glow 2 (`PEDG2`), Shadow Studio 3 (`PESS3`), CC Radial Fast Blur,
   CC Light Sweep, CC Particle World, Fractal Noise. Formas prontas (SVG da internet/assets) em vez de desenhar tudo.
6. Logo oficial: `~/Downloads/logo exemplo ATUAL.svg` (importa direto no AE).
7. Não repetir o outro vídeo (atendente de IA) — criar ideia nova a partir das referências.

## Quando ele mexe no projeto à mão (01/10, manifesto)
- "Pega o meu projeto de agora para editar, acabei de salvar": a partir daí o projeto dele é a fonte. Nunca remontar do
  zero pelo script gerador (apaga os ajustes dele). Guardar uma cópia do arquivo salvo, conferir que o projeto aberto é
  o dele (`app.project.file.name`), editar só o que foi pedido com um script pequeno e salvar com NOME NOVO.
- Antes de editar, ver o que ele mudou: despejar o projeto dele e o gerado em texto (`despejo.jsx`) e comparar. O que
  ele ajusta à mão é gosto dele e volta para a fonte (página/dados): em 01/10 ele moveu o "&?!" e o "Aa" da grade.
- O que ele pode querer reescrever (frase, legenda) entra como TEXTO NATIVO, não como imagem.
- Trocar uma peça muda o sentido das vizinhas: sócios no lugar dos recortes deixaram a mensagem do atendimento "sem
  sentido". Ao trocar imagem, reler o texto que está na mesma cena.

## Armadilhas técnicas (medidas)
- **Ternário encadeado sem parênteses** (`a ? x : b ? y : z`) é lido pelo ExtendScript como `(a ? x : b) ? y : z`, sem
  erro: âncora no canto errado, fonte errada. Sempre parênteses, ou `if`. (01/10, manifesto)
  Pegou de novo em 25/11 (programa de aceleração cine: a versão "eco" montou com as palavras da "comente" e parou em `tempos[k]` undefined).
  O ensaio a seco em Node NÃO pega (o Node lê certo): o `cine/ae/ensaio-cine.mjs` agora procura o padrão no texto e o `fazer-cine.sh` para.
- **Câmera 3D de verdade que funcionou** (01/10, `exemplo-manifesto-motion/ae/`): camadas 3D todas em z = 0 num mundo só,
  cada plano num nulo com posição e escala (planos vizinhos lado a lado, planos encaixados um dentro do outro); câmera de
  um nó (`autoOrient = NO_AUTO_ORIENT`, zoom 2666,67) filha de dois nulos; zoom = distância (z = −2666,67 ÷ zoom);
  gestos alternados entre os nulos com `KeyframeEase(velocidade, influência)` e tangente espacial zerada (caminho reto);
  corte = outra câmera com in/out no quadro exato (o desfoque não vaza de uma para a outra). Medir com
  `sonda-camera.jsx` + `medir-camera.mjs`. Molde: `exemplo_manifesto.jsx` e `montar.mjs`.
- Sombra longa por expressão: `createPath` de um quadrilátero por aresta, todos no MESMO grupo + Mesclar caminhos
  (Adicionar) + um preenchimento; com um preenchimento por quadrilátero aparece emenda.
- Fosco de controle (track matte) com camadas 3D no mesmo plano funciona (`setTrackMatte`), e a camada-fosco pode
  continuar visível (`enabled = true` depois).
- **Parentear por script em pai com escala: usar `layer.setParentWithJump(pai)`**; `layer.parent = pai` COMPENSA a
  escala do filho (lista virou 400% dentro de grupo a 25%). E nulo com inPoint nao esconde os filhos.
- ExtendScript: arquivo só ASCII (acento em `\u00xx`), `in` não pode ser chave de objeto; rodar via
  `DoScript "$.evalFile(...)"` com try/catch gravando o erro num arquivo (DoScriptFile engole o erro).
- Shadow Studio 3 aplicado num plano 3D grande cobre as camadas filhas na frente: no painel grande usar
  Sombra projetada nativa; Shadow Studio só em peças pequenas.
- Conteúdo de um painel 3D é filho da PRÓPRIA forma do painel, não de um nulo irmão (descolava).
- Chão em grade com Repetidor: evitar a borda dura visível (ficou "bugado"); precisa de fade por máscara com
  difusão ou degradê de opacidade na distância.
- Conferir com `comp.saveFrameToPng(t, arquivo)` antes de entregar.
- **CC Ball Action some em camada 3D debaixo de câmera** (sem erro): o efeito mora numa pré-composição 2D e o plano 3D
  é o resultado. Mosaico de pontos que resolve numa imagem = Grid Spacing em degraus (18 → 0, chaves de parada) + Ball
  Size subindo (40 → 130) + Shading 0. (01/10, `exemplo-prompt-motion`)
- **Variável global fica viva no After entre uma execução e outra**: um `SAIDA` de outra sessão salvou o projeto com o
  nome errado e um `SOMENTE` antigo montou só parte das cenas. Todo script declara as globais que lê. (01/10)
- **Efeito em camada de forma ou de texto é aplicado depois da transformação**: desfoque de 18 numa elipse escalada 30×
  continua 18 px de tela. E máscara em camada de imagem usa a coordenada da imagem, não a da comp. (01/10)
- `DoScriptFile` pode ficar preso sem erro enquanto o After grava quadros de `saveFrameToPng`: matar o osascript e
  rodar de novo. Rascunho de movimento: `aerender -RStemplate "Configurações de rascunho"` (metade da resolução, 1 min
  para 44 s, sem desfoque). Molde de filme feito direto no After: `exemplo-prompt-motion/ae/src/00-lib.jsx`. (01/10)

- **Rampa de gradiente em camada de texto ou de forma vive no espaço da COMPOSIÇÃO** (medido com sonda em 01/10,
  `exemplo-motion-2/ae/sonda-efeitos.jsx`): o efeito roda depois da transformação, então a camada desliza por baixo de um
  degradê parado. Os pontos da rampa vão por expressão `toComp([x, y])` (x, y no espaço da camada). Em sólido e em
  pré-comp a rampa anda com a camada.
- **Desfoque gaussiano grande em camada de forma sai cortado na caixa da forma** (retângulo duro em volta da mancha).
  Mancha macia = sólido do tamanho da comp com máscara em elipse e difusão (`mascaraElipse` em `exemplo-motion-2/ae/lib.jsx`),
  de preferência numa pré-comp, que então gira e escala sem problema. Desfoque do CSS (desvio padrão) × 2,4 = Desfoque
  gaussiano do After; difusão de máscara ≈ esse valor × 1,15.
- **Animador de Espaçamento do texto não usa a unidade do painel Caractere** (saiu umas 3× mais largo). Espaçamento
  animado = expressão no Texto de origem: `text.sourceText.style.setTracking(effect("Espaçamento")(1))`, com as chaves
  num controle deslizante.
- **Camada que entra no quadro N: `inPoint = N/30 − 0,002`.** No tempo exato, o arredondamento atrasa um quadro. Em
  expressão que conta letras por tempo, comparar com `time + 0.0005`.
- Luz e brilho sobre fundo escuro: sólido com Rampa radial (cor → preto) em modo Adicionar, escalado em elipse; duas
  somadas (larga + miolo) reproduzem um degradê de três paradas.
- Janela fixa na tela para camada que escala: fosco de controle (sólido com máscara e difusão), não máscara na
  própria camada (a máscara escala junto).
- Desfoque de lente da câmera (`ADBE Camera Lens Blur`): 1 = raio, 10 = camada do mapa, 11 = canal, 14 = inverter mapa.
  Brilho (`ADBE Glo2`): 2 = limite, 3 = raio, 4 = intensidade.

## Motion blur sempre (01/10/2026, ele)

"Eu ativei o motion blur em todas as camadas que você não tinha ativado. Inclusive em alguns outros projetos seus você
também não fez motion blur. O que dá uma diferença bem grande, principalmente na suavidade."

- Todo projeto gerado por script liga o motion blur da composição (`comp.motionBlur = true`, obturador 180) e de TODAS
  as camadas (`layer.motionBlur = true`), inclusive nas pré-comps. É a última linha do gerador (`blurTudo` em
  `exemplo-motion-2/ae/lib.jsx`). Conferir no fim: nenhuma camada sem blur.
- Fase do obturador = 0 (como ele deixa). Com −90 o After avalia a expressão do Texto de origem um quarto de quadro
  ANTES do quadro: o contador mostrava o número anterior.
- Texto digitado por expressão com motion blur: a contagem de letras usa o tempo travado no quadro
  (`tq = Math.floor(time * 30 + 0.02) / 30`); com `time` cru o conteúdo muda no meio do obturador e sai texto fantasma
  (duas letras e dois cursores sobrepostos).
- Render de conferência da página com o mesmo desfoque: `render.mjs <peça> 16` (16 subquadros).

## Foco, fundo e câmera (retorno dele de 01/10 sobre o `exemplo-motion-2`)

- "Não senti o foco": o foco do tutorial entra LIGADO. Desfoque de lente da câmera numa camada de ajuste, mapa = pré-comp
  com degradê radial (preto = nítido) cujo centro anda com chaves de uma palavra para a outra; Níveis no mapa (preto de
  entrada 0,2) deixa o assunto inteiro nítido. O alcance (onde o desfoque chega ao máximo) é largo onde há frase para
  ler. Função `foco()` em `exemplo-motion-2/ae/lib.jsx`. Propriedades: 1 raio, 10 camada do mapa, 11 canal, 21 borda.
- "A mancha de fundo eu não gostei": fundo de filme do cliente de IA não leva mancha desfocada nem degradê solto. É cor chapada da
  paleta + anéis com brilho (linha fina + cópia mais grossa desfocada que respira: `anelBrilho`), como no "Só você".
- "A câmera tá um pouco dura": além do motion blur, vale o gráfico de velocidade em cópia de referência também. Depois
  de cada gesto o valor SEGUE no mesmo sentido, devagar (nada de patamar); nada cresce e depois encolhe devagar;
  corte termina no pico e começa no pico. Medir com `bin/grafico-velocidade.mjs` antes de montar.
- Comentário `//` posto no meio de uma linha com mais código engole o resto dela (aconteceu de novo em 01/10, erro de
  sintaxe só na hora de rodar). O `montar.sh` agora roda o ensaio a seco antes de tocar no After; comentário no meio
  de linha é `/* ... */`.

## Preparar sem rodar (01/10/2026)

Quando ele está com o After ocupado ("prepara tudo, deixa pronto e não sobe ainda"), o script não roda lá. Para não
entregar script cego: ensaio a seco em Node com a API simulada (`exemplo-motion-2/ae/ensaio.mjs`: todo objeto aceita
qualquer propriedade e chamada). Pega erro de sintaxe, nome de função errado, dado faltando em `dados.jsx`, chaves
fora de ordem, `KeyframeEase` com NaN e sintaxe das expressões. Não pega matchName errado nem expressão que não
avalia: dizer isso a ele e contar com uma a três voltas na primeira rodada de verdade (em 01/10 as duas peças montaram sem
erro na 1ª rodada; as voltas foram de aparência: rampa, desfoque cortado, espaçamento). Bloco opcional (animador de
texto, efeito) vai dentro de `tenta(nome, f)`, que grava no log e deixa o resto montar.
- **`.velocity` dentro do Seletor de expressão de texto dá NaN** (01/10, `exemplo-motion-2/ae/f3.jsx`): o After desliga a
  expressão sem avisar no log e o seletor volta a 100%, então o animador (desfoque) pega TODAS as letras e a frase inteira
  sai borrada. No Texto de origem a mesma `.velocity` funciona. Velocidade de controle em seletor = diferença
  `valueAtTime(time) - valueAtTime(time - 1/30)`, e sempre `if (isNaN(b)) b = 0`. E efeito endereçado por índice
  (`property(1)`) pega o Controle deslizante que entrou antes: endereçar pelo matchName.

## Reels no estilo Oto (01/10/2026, `exemplo-reels-crm/ae/`)

Pedido dele: "você está esquecendo o bounce e a fluidez estilo líquido, tudo tem muito morph, tudo tem muito movimento".
Medido contra o Open Manager com `referencias/otocriativo/analise/ritmo.py`: o Oto tem 36% de quadros quase parados; a v2
em página tinha 70% e a primeira montagem no After, 58%. O que levou a 48%:
- **Quique com assentamento longo**: chega em ~0,3 s, passa do ponto 12% e assenta em ~0,9 s (`elastico`, `nasce` com
  estica e encolhe). Com 0,6 s, tudo para seco.
- **Nada estaciona depois de pousar**: depois de assentar, a escala continua subindo uns 1,8%/s (`respira`).
- **Palavra por palavra com quique amortecido**: Seletor de expressão (por palavra) com `exp(-4,6u) cos(10,2u)` em 0,95 s.
- **A forma vira a próxima**: a mesma camada de retângulo morfa ponto → pílula → cartão → botão → tela (tamanho e
  arredondamento com chave), e a tela cheia encolhe e vira o ícone da agenda.
- **A câmera e o fundo também andam**: a pré-comp de cada cena deriva cerca de 2,8%/s, mais posição e um giro de ±0,6°;
  as manchas do fundo flutuam 60 px.
- Mãos e chips que vão ser clicados logo depois de nascer usam o quique curto (0,36 s); com o longo, o clique cai no
  meio do assentamento.

Armadilhas que custaram voltas:
- `setParentWithJump` NÃO compensa: o filho fica com os valores locais e pula de lugar. Para manter a posição de tela,
  usar `layer.parent = pai`.
- `layer.parent = pai` compensa usando o pai NO TEMPO 0: se nesse instante o pai está com escala 0 (porque ainda vai
  nascer), não compensa nada. Parentear ANTES de pôr as chaves no pai.
- `do` é palavra reservada no ExtendScript, inclusive como chave de objeto.
- `sourceRectAtTime(0)` mede o texto já deformado pelo animador (palavras a 35%); medir no fim da comp.
- Forma criada depois do texto fica por cima dele: na pílula, `texto.moveBefore(forma)`.
- `desfoca` tem de partir da opacidade que a camada tem naquele instante, senão anel a 20% volta para 100.
- Render completo com motion blur no `aerender` ("Melhores configurações"): 1 min 14 s para 31 s em 1080x1920.

### v3 reprovada, v4 refeita quadro a quadro (01/10/2026, noite)

O que ele disse da v3:

- "transições ruins, movimento de câmera ruim, o encaixe das coisas ruim, uma forma saindo, aparecendo fundo com uma
  mancha no meio";
- "gradiente de merda... você coloca uma bola no meio... o começo do gradiente não pode estar aparecendo na tela";
- "É assim que se faz morph? Adicionando outro quadrado por cima ou transformando o próprio elemento que já existe? E
  depois fazendo um corte pro outro quando ele já estiver completo na tela";
- sobre o painel diagonal: "Não dando pra ver nada. Cortado?";
- sobre o cursor: "ele fica pingando para um lado ou para o outro e piscando".

Mapa do Open Manager, cena a cena: `exemplo-reels-crm/ae/MAPA-OM.md`. Peças novas: `exemplo-reels-crm/ae/lib2.jsx`.

**Morph**

- O morph é UM elemento: `morfo()` põe chaves de tamanho, arredondamento, posição e cor na mesma forma. Cada pouso
  passa da medida numa direção e encolhe na outra (squash).
- O conteúdo velho some antes de a forma mudar. O novo entra com a forma pronta, e só então a cena corta.
- Nunca outra forma por cima, nem um PNG desbotando sobre a forma.
- O arredondamento parte do raio EFETIVO, `min(l, a)/2`. Partindo de 9999, a pílula que vira cartão passa por uma oval.
- A forma que morfa fica SEM borrão de movimento: o encolher sai borrado, e no Open Manager ele é nítido.

**Fundo**

- Discos pálidos chapados, com o centro fora do quadro: um arco subindo do pé ou um brilho saindo da borda.
- Nada de mancha gaussiana colorida no meio.
- O borrão forte é só de objeto na frente, e é um sólido com máscara de cantos arredondados e difusão:
  - desfoque em camada de forma corta reto na caixa;
  - desfoque em PNG de ícone corta num quadrado.

**Painel diagonal**

- Monta-se no lugar final, os textos são presos a ele e só então ele recebe as chaves.
- Ocupa a largura toda, cobre a metade de baixo, e o texto vai dentro, inteiro e na horizontal.

**Cursor**

- Só a partida e a chegada freiam. Os pontos do meio usam bezier automático contínuo.
- Velocidade zero em cada ponto = mão pingando.
- `inPoint` no primeiro ponto. Antes dele, a mão ficava parada a 8% de escala, visível como um pontinho.

**Palavra por palavra**

- O quique de 116% encavalava as palavras vizinhas ("suasperguntas").
- Por palavra: nasce em 75% e passa no máximo 2,5%.
- Por letra: nasce em 40% e pode passar 18%.

**Câmera**

- Cada cena é uma comp MAIOR que o quadro (margem de 200 e 260 px), com tudo preso a um nulo PALCO. Assim a câmera
  recua e anda de lado sem mostrar borda.
- Zoom contínuo de 2,5 a 3,5% por segundo.
- Sem balanço aleatório de posição e giro, que lia como câmera ruim.

Armadilhas novas:

- **A opacidade e o desfoque do pai NÃO passam para o filho.** O ícone ficava na tela depois de o chip sumir. Sumir
  vale para a camada e os descendentes (`some()` / `comFilhos()`).
- **`P(l).value` vem com 3 números mesmo em camada 2D.** Misturado com uma chave de 2 números, a suavização dá NaN
  ("NaN não é um número", linha 26 da lib).
- **Cor escura dissolvendo para o branco passa por um cinza chapado.** A noite sai varrendo de lado.
- Parentear antes de animar a escala do pai continua valendo: o texto do botão e os vistos ficaram invisíveis porque
  o `nasce()` do pai veio antes do `parent`.

## Armadilhas medidas na campanha no After (01/10/2026, `video-colagem/ae/`)
- **`'texto' + [1, 2]` quebra** ("resultado numérico inválido (divisão por zero?)"): uma extensão instalada sobrecarrega o
  operador + de Array no motor de script do After (matemática de vetor). Array vira texto só com `.join(',')`; erro vira
  texto com `e.message` (concatenar o objeto Error também quebra).
- **Gaussian Blur 2, Desfoque rápido de caixa e Desfoque de lente NÃO saem no `saveFrameToPng`** (só o legado
  `ADBE Gaussian Blur`). Para conferir por script, usar o legado; fator medido: desfoque do After = 2,33 × desvio padrão.
- Tirar todas as chaves do Remapeamento de tempo desliga o remapeamento (e o próximo setValueAtTime dá "propriedade
  oculta"): pôr as chaves novas primeiro e tirar as velhas.
- Alternar canais: 2 vermelho, 3 verde, 4 azul, 10 desligado. Relâmpago avançado: 2 origem, 3 direção. Deslocamento
  turbulento: 6 = evolução. Ruído fractal: 10 = escala.
- Forma que muda de tamanho muito rápido (anel da íris) some com o borrão de movimento ligado: essa camada fica sem.
- Colagem 2,5D do motor no After = projeção exata: camada de profundidade D em z = D·U com escala D·100%, câmera de um nó
  com zoom s·U; câmera e foco saem do motor como chaves de Hermite (velocidade + influência 33,3%). Comparar lado a lado
  com o motor (`video-colagem/ae/comparar.sh`) antes de mostrar.

## Retorno dele na campanha no After (02/10/2026)
- **"A câmera nunca pode começar parada e depois fazer o movimento"**: toda cena entra já em movimento (se a curva
  começa parada, a cena entra uns décimos dentro do próprio movimento); na transição a cena B NÃO congela o 1º quadro:
  ela já roda (meia velocidade durante a transição) e a cena A segue viva na pós-rolagem da comp.
- **Borda preta é defeito**: a câmera nunca puxa a imagem além do fundo. Auditar quadro a quadro (exportar.mjs
  calcula quanto o fundo precisa crescer); no eletricista a câmera foi refeita para caber.
- **Código/texto digitado fica centralizado e cresce do centro** (Texto de origem = parte digitada, justificado ao centro).
- **Gesto de personagem é contínuo e "sonhando"**: braço tenta pegar, volta um pouco, vai de novo; bezier contínuo,
  nada de anda-para ("tum tum tum"). Só o impacto (tapa) é quina.
- **Tela acesa é acesa desde o começo**: brilho nasce da própria tela (cópia só das partes claras + brilho), não de
  um degradê que aparece depois.
- **Palavra que já disse pode ficar** ("deixa o pagando bem ali"): a câmera sai dela, ela não precisa sumir.
- **VHS tem que aparecer**: aberração cromática VR (Desvios cromáticos para VR), croma sangrando, texturas reais de
  VHS (BadEdits: VHS Texture A/B, TV Flicker, Vignette Flicker), linhas, faixa de tracking. O VCR de antes era fraco
  demais ("no meu ver não tem nenhum").
- No After ele quer ir além da cópia da página: desfoque de lente de verdade, mergulho 3D da câmera nas transições,
  flash de lente, brilho que atravessa a palavra.

## Referências de câmera 3D que ele mandou (02/10, `video-colagem/refs/camera3d/`)
- Homem-Aranha (Dd8kyrpsQUR): planos recortados no espaço 3D; a câmera anda de lado e um objeto do primeiro plano
  (poste, papel voando) passa colado na lente e VIRA o corte. Transição = objeto da cena, não efeito.
- After + Photoshop (DdbYGMogM8R): a imagem é separada em planos no Photoshop (personagem recortado, fundo preenchido
  atrás, céu ESTENDIDO) para a câmera do After ter espaço de andar sem borda e com paralaxe real.
- Anos 30 (DdUVW9IAyHu): uma câmera só, contínua: céu → prédio → janela → retrato → recua para o jornal → passa atrás
  de uma pilastra (cortina) → escritório. Todo corte escondido por objeto ou por entrar num objeto que contém a próxima.
- Aplicado na campanha: mergulho 3D (entrar na capa do GTA, no IA, no letreiro, no monitor); lanterna → luz estoura →
  nasce colado na tela do notebook e recua; cabeça e dedos separados (cabeça em camada própria com o fundo limpo atrás,
  dedos por mapa de deslocamento); pré e pós-rolagem em toda cena.

## Retorno dele de 02/10 (v2 → v3)
- Aberração cromática VR no centro ficou "mal feita": QUEDA INVERTIDA (zero no meio, forte nas bordas).
- Light sweep em texto: o espaço do efeito é uma caixa do tamanho da comp com a origem do texto no CENTRO
  (medido); sem isso o brilho cobre só o começo da palavra.
- Brilho/flash que pisca rápido ("tremidinha bizarra") é defeito: luz respira devagar.
- Texto não precisa sumir: "colega eletricista pode continuar lá". Se dois textos disputam o lugar, o novo entra
  embaixo do anterior (28 → PROGRAMADOR, CHEAT → INTELIGÊNCIA ARTIFICIAL).
- Personagem digitando: nada de o corpo inteiro tremer; só dedos (e cabeça separada, devagar).
- Som: ambiente baixo e contínuo; som de imitação só na palavra que cita a coisa e baixo; o que não tem sentido sai.
- Transição: a cena que entra NUNCA congela e NUNCA muda de velocidade (meia velocidade virou tranco): pré-rolagem
  de verdade (comp com início negativo, câmera extrapolada para trás).
- **Camada filha NÃO some com a mãe e NÃO herda a opacidade** (02/10, cliente de IA quem somos): o texto do cartão aparecia
  antes do cartão. Ao dar tempo de vida ou esmaecer um cartão, aplicar nos filhos também (`vida` e `esmaece` em
  `exemplo-reels-quem-somos/ae/src/02-visual.jsx` descem para os filhos). A escala e a posição herdam; a opacidade não.
- **Desfoque gaussiano em camada de forma corta no limite da forma**: mancha de luz desfocada vira retângulo. Luz de fundo
  = sólido MAIOR que a comp (2,6 × 2) com máscara elíptica de difusão grande; se o sólido for do tamanho da comp, a borda
  aparece quando a luz anda.
- **O efeito Preencher (`ADBE Fill`) nasce VERMELHO**: ao chavear a cor dele, a primeira chave tem de ser a cor original
  da camada, senão o vermelho vale do começo do filme até a chave.
- **CC Light Sweep**: propriedade 3 = forma (1 a 3), 4 = largura, 5 = intensidade.
- Repetidor em camada de forma: a referência ao primeiro repetidor morre quando se adiciona o segundo; buscar de novo
  pelo índice do grupo raiz.
- Texto que precisa ser lido enquanto a câmera anda vai como camada 2D (não anda com a câmera nem desfoca no foco).
- Física de verdade no After: calcular no script (mola, queda, arremesso) e assar uma chave por quadro com
  `setValuesAtTimes`; o desfoque de movimento sai das chaves. Molde: `exemplo-reels-quem-somos/ae/src/02-visual.jsx` (`assa`).

## Armadilhas medidas no projeto de TCC no After (05/10/2026, `projeto-tcc/motion/ae/`)
- **Referência a propriedade morre quando o grupo ganha outra propriedade** ("O objeto é inválido", sem dizer qual): o
  retângulo guardado antes do `addProperty('ADBE Vector Graphic - Fill')` não serve mais. Buscar de novo pelo matchName.
- **`saveFrameToPng` é assíncrono no After 2026**: o script termina e os PNGs chegam segundos depois. Esperar os arquivos.
- **Leave Color separa só por matiz**: pilar bege (matiz 55°, saturação 0,09) ficou colorido junto do casaco (36°, 0,52).
  P&B seletivo de verdade = fora do After, quadro a quadro (saturação > 0,22 e faixa de matiz), e o After só recebe o vídeo pronto.
- **A ferramenta de escrita do Claude converte a sequência barra-u + código na própria letra** dentro do .jsx (o arquivo deixa
  de ser ASCII). Escrever a barra dobrada, e nunca "normalizar para ASCII" o arquivo inteiro (tira o acento dos textos de tela).
- Linha desenhada por caminho nasce com a posição no centro da comp: zerar a posição antes de usar coordenada de comp.
- Transformação de câmera e de transição calculada em JS (lista de eventos de escala/deslocamento/opacidade compostos e assados
  quadro a quadro com âncora 0,0) deixa casar pico com pico por conta e reaproveitar a mesma conta para saber onde um ponto
  da cena está na tela (o mergulho no miolo do F e no ponto do "?"). Molde: `projeto-tcc/motion/ae/src/00-base.jsx` (`affEm`).

## Armadilhas de 07/10/2026 (`projetos/colega0917/ae/`)
- **O molde `ae/img4412/img4412.jsx` fecha o projeto aberto SEM salvar** (`app.project.close(DO_NOT_SAVE_CHANGES)` no topo). Script novo nunca fecha projeto: se `app.project.dirty`, para e avisa no log; senão `app.newProject()`.
- **Conferir ASCII do .jsx com Python** (`bytes > 127`), nunca com `LC_ALL=C grep '[^[:print:]]'`: no macOS o grep deu limpo com um "·" e um "ç" dentro. E nunca reescrever o .jsx com `write_text(encoding='ascii')` sem validar a string antes: o encode falhou no meio e deixou o arquivo com 0 bytes.

## Tracking e fosco (13/10/2026, img4640)
- O rastreador do After não roda por script (o "Analisar" só existe no painel). Track de perspectiva feito por
  `projetos/img4640/track.py` (SIFT + RANSAC contra o quadro de referência, só pontos claros, vizinhança do alvo porque o
  monitor é curvo) e gravado como chaves de **Corner Pin** (`ADBE Corner Pin`: 1 sup-esq, 2 sup-dir, 3 inf-esq, 4 inf-dir)
  numa pré-comp do tamanho da caixa com âncora e posição em [0,0] (espaço da camada = espaço da comp). O Corner Pin
  desenha fora dos limites da camada: funciona.
- **Limiar (`ADBE Threshold2`) por `property(1)` deixou o fosco todo preto**: o fosco que deixa a mão por cima é
  Extração (`ADBE Extract`: 3 ponto preto, 5 suavidade de preto) + fosco ALFA. Camada de fosco com `enabled = false`
  continua valendo como fosco (`setTrackMatte(camada, TrackMatteType.ALPHA)`).
- Camada de forma nasce com posição no centro da comp: caminho escrito em coordenada da comp precisa de `P(l) = [0, 0]`.
- `final` é palavra reservada no ExtendScript (como `do` e `in`).
- `comp.saveFrameToPng` volta na hora e grava depois: esperar os arquivos aparecerem antes de ler.

## Legenda de corte de podcast no After (20/10/2026, `exemplo-corte-podcast/ae/convidado.jsx`)
- Pedido dele: "use o After para fazer essas legendas, encaixadinhas… olha o movimento de câmera que vai para a direita,
  ela aparece na direita dele, tem texto que aparece atrás". Molde: vídeo ORIGINAL 16:9 escalado (250%) numa comp 9:16,
  rig CAM_A (onde a cabeça fica na tela) > CAM_B (zoom em volta da cabeça) > vídeo com âncora na cabeça; blocos com a
  palavra em EB Garamond Bold Italic + pequenas em Archivo Light coladas na tinta dela (`sourceRectAtTime`); texto
  "atrás" = blocos entre o vídeo e a pessoa recortada (`bin/mascara.swift` → PNG 1920x1080 → fosco de luminância).
- Topo do quadro coberto: cabeça em y ≤ (y da cabeça no original × escala × zoom). Texto atrás da cabeça: só o pé das
  letras passa atrás do cabelo (baseline ~30 px abaixo do topo da cabeça), senão a palavra não lê.
- **Referência a efeito fica inválida depois de somar outro efeito na mesma camada** ("O objeto é inválido"): buscar de
  novo pelo matchName (`layer.property('ADBE Effect Parade').property('ADBE Gaussian Blur 2')…`).
- Render: `aerender -project … -rqindex 1 -mp` (17,4 s a 60 qps com motion blur em 45 s).

## Mundo 3D único e camadas por cima (23/10/2026, `evento-motion/ae/`)
- **Num mundo só, o que está longe continua no quadro**: a sala da cena 7 aparecia pequena no fundo do filme inteiro (nada
  tapa um cartão a 20 mil px). Cada ambiente ganha janela de vida: entra ~1 s antes de a câmera mergulhar nele e sai
  depois que ela vai embora (`janela()` em `10-cenas.jsx`). Conferir uma folha de quadros procurando peça perdida.
- **Subir as camadas 2D para o topo na ordem em que nasceram**: o bloco de destaque registrado DEPOIS das palavras sobe
  por cima delas e o texto some dentro do bloco. Registrar o bloco antes das palavras (`regLinha`).
- Renderizadores no After 2026: `ADBE Advanced 3d` (padrão, faz profundidade de campo e é rápido), `ADBE Calder` (o
  clássico), `ADBE Ernst` (Cinema 4D). `maskMode` é atributo do grupo da máscara, não propriedade.

## Armadilhas medidas no evento do cliente de consultoria v2 (23/10/2026, `evento-motion/ae/v2/`)
- **Laço de vídeo antes da camada**: `item.mainSource.loop = N` só vale para camadas criadas DEPOIS; posto depois, o clipe
  acaba no tempo dele e o cartão mostra a rampa do "escurece" (multiplicar sobre nada = branco). Laço primeiro, depois
  `layers.add`, e `outPoint = DUR`.
- **Deep Glow 2 (`PEDG2`)**: o painel diz "Unlicensed", mas renderiza sem marca d'água no aerender (conferido). Raio
  `PEDG2-0017`, exposição `PEDG2-0018` de 0 a 20 (negativo dá erro), limite `PEDG2-0020`.
- **Brilho global numa camada de ajuste pega no texto branco** (vira neon, e o DS proíbe brilho atrás de texto): brilho só
  em cada peça de luz (borda, X, nó, cabeça da linha).
- **Halo maior que a pré-comp corta em quadrado** (o "glow quadrado" da v1): pré-comp com folga de pelo menos o raio.

## Armadilhas medidas no evento do cliente de consultoria v3 (23/10/2026, `evento-motion/ae/v3/`)
- **Camadas 3D quase no mesmo plano são ordenadas pela distância da ÂNCORA até a câmera**: o bloco vermelho 1,5 px atrás
  da frase, com a âncora na borda esquerda dele, passava NA FRENTE e tapava a palavra quando a câmera andava de lado
  ("frente a frente" virou um retângulo vermelho por 0,4 s). Peça colada em outra: âncora no MESMO ponto da outra (alguns
  px atrás) e o que cresce é o retângulo dentro da camada de forma, não a escala da camada (`blocoPalavras` em `src/08`).
- **Peça grande perto do texto também briga pela ordem**: o recorte do jornal 10 px atrás do bloco da frase disputava a
  frente. Separar em profundidade (≥ 100 px) ou em x/y.
- **Texto que tem de ler grande: fonte maior e câmera mais longe, não câmera mais perto** (agente motion, medido): com a
  câmera perto, a peça toma o quadro e o trilho fica sem espaço para andar sem tranco.
- Conferência sem o After: `medir/enquadra.mjs` projeta cada frase e peça pela mesma conta da câmera e reprova o que sai
  da área segura (±870 × ±450) durante a leitura, com a letra em px na tela. Rodar antes de montar.
- A frase fica na tela até a SAÍDA, não só até a última palavra: a conferência de margem vai do 1º quadro até a saída (a
  1ª linha do N2 deslizou a 66 px da borda nos 0,5 s finais e o `enquadra` antigo, que parava na última palavra + 0,45 s,
  não viu). Se a câmera já está indo embora, a frase sai ANTES de tocar a margem (mínimo de ~0,45 s depois da última palavra).
- Cartão de cenário na frente da frase tapa palavra: deixar um corredor livre em volta de cada frase (o "e" de "e volta pra
  casa" sumiu atrás de um cartão do túnel).

## Tracking 3D de câmera e vlog com iPhone (24/10/2026, `projetos/apresentador-vlog-carro/`)
- **O 3D Camera Tracker do After não sai por script**: o "Track Camera" até começa a análise pelo menu, mas "Criar
  câmera/nulo" só existe por clique no painel (a Adobe confirma: os pontos são dado opaco do efeito). O que entrou no
  lugar, com o mesmo resultado no projeto (câmera + nulo + texto 3D preso no nulo): solver de câmera do Blender sem
  interface (`track/rastrear.py` → `.blend`; `track/resolver.py` com quadros-chave FIXOS, focal travada na 1ª passada e
  limpeza gradual 30 → 0,8 px; a escolha automática de quadros-chave errou com 222 px) → plano da superfície por cantos
  triangulados (`superficie.py`) ajustado contra a textura (`ecc.py --ajusta`) → resíduo por quadro medido por ECC e
  embutido na câmera como micro-giro de pan/tilt (`corrige.py`, regra 58) → `exporta_ae.py`. Fachada da montadora: solve
  0,68 px, colagem final mediana 0,5 px (conferida com 3 referências diferentes). Medir a colagem levando a textura do
  quadro de referência até cada quadro pelo plano (ECC direto), nunca com LK encadeado (escorrega sozinho em tijolinho).
- **Orientação do After = Rx·Ry·Rz** (giros em X, depois Y, depois Z, matrizes destras no espaço X dir, Y baixo, Z para
  dentro), igual para câmera e camada; projeção x = W/2 + zoom·Xc/Zc. Medido com sonda (`scratchpad/sonda_orient.jsx`):
  erro 0. Blender → After: mundo ·diag(1, −1, −1), câmera R_ae = D·R_b·D.
- **Desfoque de lente da câmera**: distância focal (propriedade 13) vai de 0 a 1, não 0–255; 10 = camada do mapa,
  11 = canal, 12 = posicionamento (2 = esticar), 1 = raio. Mapa de profundidade (Depth Anything V2 Small, MPS, ~0,1 s
  por quadro; o Large leva 1,5 s) normalizado POR QUADRO com limites suavizados no tempo: alinhar ao quadro anterior
  encadeado achatou o contraste até o mapa ficar de uma cor só.
- **iPhone HDR (HLG, 10 bits)**: `zscale t=linear npl=203 → tonemap hable desat 0 → bt709` foi a única que não estourou
  fachada e carro branco. O .MOV vem com quadro faltando (59,97 qps): regravar em `fps=60` cravado, senão o quadro N
  deixa de ser N/60 depois do buraco e a câmera rastreada descola do vídeo no After.

### aerender cai com tarefa pesada em paralelo (25/10/2026)
Dois renders seguidos caíram no meio (quadros 3801 e 2936, `aerendercore` abortando em `Ag::AeroEngine::~AeroEngine`,
relatório em `~/Library/Logs/DiagnosticReports/aerendercore-*.ips`) enquanto eu mixava som (Python + x264 slow) e abria
projeto no After. Rodando sozinho, o mesmo projeto saiu inteiro. Regra: durante aerender, nada pesado em paralelo
(mix, Depth, ffmpeg longo, abrir projeto no After); conferir a saída pela duração (`ffmpeg -i`), não pelo código de
saída, porque o .m4v temporário fica no lugar e o laço segue.

## Remapeamento de tempo cria chave no fim da fonte (03/11/2026, tela final do montar_anuncio.jsx)
"Uma pequena piscadinha preta quando vai travar a tela final." Ao ligar `timeRemapEnabled`, o After cria chaves em 0 e no fim da
fonte (T → T). O script apagava só as chaves depois do congelamento; a do fim da fonte ficava no meio da rampa: no quadro T a
pré-comp era lida no próprio fim (quadro preto em 5 cortes do colega; 7 quadros mais claros nos anúncios) e o vídeo não freava.
Ao montar o remapeamento, apagar TODAS as chaves que não são as suas. Conferir medindo o brilho quadro a quadro em volta do corte.

## Projeto dele com recorte pronto (10/11/2026, `projetos/apresentador-reel-titulo/ae/`)
- **`copyToComp` NÃO põe a cópia no topo**: ela entra perto do índice que a camada tinha na origem. `Q.layer(1)` logo depois
  pegou a camada errada e o corte do gancho caiu no vídeo. Achar a cópia nova comparando as camadas de antes e de depois
  (e pelo nome), depois reordenar com `moveBefore`/`moveToEnd`.
- **Recorte dele (Fosco do objeto, `ADBE Samurai`, congelado) entra como a PRÓPRIA comp dele aninhada**, sem copiar a
  camada (não duplica nem recalcula a propagação). O que não é o recorte vira **camada-guia** lá dentro (`guideLayer = true`):
  continua aparecendo quando ele abre a comp, mas não passa para o aninhado. Desligar o olho não serve: ele religa para
  conferir e o vídeo cheio cobre as inserções de trás.
- Vídeo do Instagram baixado vem em VP9: o After importa só o áudio (a camada não tem transformação e o `setValue` dá
  "propriedade oculta"). Converter para H.264 antes.
- Rotação de camada 2D é `ADBE Rotate Z` (`ADBE Rotation` volta null).
- `DoScriptFile` com o After ocupado (ele dando play) volta erro do AppleScript e o script não roda: ler o log, nunca o
  arquivo de saída antigo.

## Anúncios do programa de aceleração com filmagem real (11/11/2026, `projetos/programa-comunidade/ae/montar.jsx`)
- **Disco antes de renderizar**: com 2,3 GB livres o After FECHOU no meio da fila (sem relatório de falha; o osascript volta
  "A conexão não é válida (-609)" e o mp4 fica sem moov). O cache de disco dele tinha 26 GB e voltou a encher ~20 GB num render
  de 2 min. Ver `df -h ~` antes; abaixo de ~15 GB, pedir para esvaziar o cache (`~/Library/Caches/Adobe/After Effects/26.5/Disk
  Cache*`; ele autorizou em 11/11).
- **Montserrat é variável** (`Montserrat-editor.ttf`): para não depender da interface, instâncias fixas `MontserratEstatico-Bold`
  e `-SemiBold` em `~/Library/Fonts` (fontTools, mesmo molde do `instanciar.py`).
- **Duas sombras projetadas na mesma camada**: `FX(l).property("ADBE Drop Shadow")` pega sempre a PRIMEIRA; endereçar pelo
  `propertyIndex` devolvido pelo `addProperty`.
- **Vazamentos do Pexels são rajadas de 1–2 quadros**: medir brilho e cobertura por quadro antes (leak-30042778: 4,75 s 25%, 5,00 s
  37%, 6,00 s 42%; leak-30042779: 3,58 s e 4,83 s cobrem 97–100% = clarão tapando a tela, e o orbe de 5,5 s encheu o fundo do
  cartão). Girado 90° um 1920x1080 cobre o 1080x1920 sem escala. A borda tem franja verde: Tinta (preto → preto, branco → creme
  1/0,80/0,55) em 100%.
- Plano exportado em 1440x2560 (4/3 do quadro) e posto a 75%: o estouro de zoom de até 133% não amolece.
- Fila de render no After aberto: `renderQueue.items.add` + modelos "Melhores configurações" e "H.264 - Corresponder
  configurações de renderização - 40 Mbps"; 41 s + 3 × 20,6 s em ~2 min. O som final entra depois pelo ffmpeg (o wav mixado
  em −14 LUFS), não o AAC do After.
- O projeto dele estava aberto e salvo: `app.newProject()` e, no fim, `app.open` do arquivo dele (`reabrir_dele.jsx`).

## After dividido entre abas (13/11/2026, professor da empresa perfeita v3)
- O pedido dele: "o After abre um projeto por vez e outras abas também usam: antes de abrir, veja qual projeto está aberto. Se for de
  outra aba, adiante o trabalho e espere." Ler o projeto aberto (`qual.jsx` grava `app.project.file`) NÃO basta se o comando seguinte
  já vem encadeado: eu li "comunidade-4…aep" e o `montar.jsx` rodou na sequência, trocou o projeto da outra aba (estava salvo, nada se
  perdeu; reabri na hora). Regra mecânica: o gerador para sozinho quando o projeto aberto é de outra pasta
  (`app.project.file.fsName` fora da pasta do filme → `throw`), e o render longo espera o `aerender` da outra aba acabar
  (`pgrep -x aerendercore`, pelo NOME do processo: `pgrep -f "aerender -project"` dentro de um laço de espera acha a própria linha de
  comando do laço e espera para sempre; pego na v4, 13/11).

## Tremor aleatório em camada de forma com âncora na origem (24/11/2026, `programa-eua-motion/papel/ae/filme-acel.jsx`)
- A "vida própria" do molde de papel (`rv.expression = random(-0,45, 0,45)` em toda camada do MUNDO) também pegava os traços à mão
  (`traco()`, camada de forma com âncora em [0, 0] e o caminho em coordenada do mundo). Girar 0,45° em volta da origem a ~15 mil px de
  distância desloca o traço ±100 px: o ✓ e o círculo em volta da etiqueta pulavam de lugar a cada quadro (12,5 qps). Camada de forma
  (`!layer.source`) leva só o tremor de posição, nunca giro aleatório. O mesmo vale para o programa de aceleração nos EUA (filme-v7.jsx), nas cenas de baixo.

## Troca só de imagem com o After ocupado por outra aba (24/11/2026, `programa-eua-motion/papel/ae/render-so-foto.sh`)
- O .aep salvo aponta para o arquivo no disco: trocar SÓ o conteúdo de um PNG (mesmo nome e tamanho) e rodar o `aerender` do .aep salvo
  já sai com a imagem nova, sem remontar nem abrir/fechar o projeto da outra aba. Esperar o After livre antes (`pgrep -f DoScriptFile`,
  `pgrep -x aerendercore`). Contar quadros com `ffmpeg -i x -map 0:v -f null -` (não há ffprobe em `~/.local/bin`).

## Sonda também mexe no projeto da outra aba (25/11/2026, reel da comparativo de culturas)
- Uma "sonda" de leitura que cria e apaga uma comp vazia deixa o projeto aberto SUJO. Com o After compartilhado, isso trava o
  pipeline da outra aba (os scripts dela param em "projeto sujo"). Nenhum script que cria coisa roda com projeto de outra pasta
  aberto, nem sonda: o `rodar.sh` do `comparativo-culturas/video/ae/` agora para sozinho. Sonda de API vai DENTRO do gerador (que abre
  projeto novo e reabre o da outra aba no fim) ou espera o After livre. Fechar/reabrir o projeto da outra aba por conta própria é barrado.
- **Sequência de imagens importa a PASTA inteira** (25/11, reel da Cultura): o `imp(…, seq)` da lib usa `forceAlphabetical = true`, que junta
  todos os PNGs da pasta em ordem alfabética. Fosco (`m*.png`) e frente (`f*.png`) do wipe na mesma pasta viraram uma sequência de 110
  quadros, e a "frente" mostrou o fosco preto→branco por quase 1 s. Cada sequência na sua própria pasta (`wipeA-m/`, `wipeA-f/`), e conferir o
  brilho quadro a quadro em volta de toda transição antes de mostrar.

## Render que leva horas (25/11/2026, Método do cliente de consultoria KV: 5:22 a 60 qps, ~1 s por quadro = ~5h20)
Ele: "a gente fez um monte de vídeo hoje de 30 segundos que renderizou em 5 minutos… já tem que saber o que tá fazendo essa merda e parar
de usar para sempre". Medido com `sample <pid do aerendercore> 6` (macOS, sem parar o render): não era plugin de terceiros. O tempo ia para
(1) o Avançado 3D fazendo luz e sombra no processador (spot com sombra + preenchimento + profundidade de campo + desfoque de movimento),
(2) as expressões de "vida própria" com `random()` em toda camada e seletores de expressão nos textos (~20%, motor V8), (3) o cache em
disco comprimindo quadros durante o render (~20%, `dvacompressionengine`), (4) projeto em 16 bits. O render em vários quadros estava
LIGADO, mas o aerender ocupava 13,9 GB dos 24 GB e fazia ~1 quadro por vez (o After decide a simultaneidade pela memória livre).
Regras:
- Antes de render longo (> 30 s de filme), estimar: quadros × s/quadro medido num trecho de 2–3 s. Passou de 30 min, avisar antes e cortar custo.
- Luz 3D com sombra só se a cena pedir; tremido aleatório de vida própria vira chave assada (ou seno), não `random()` por quadro em cada camada.
- 8 bits por canal salvo degradê que precise de 16; desfoque de movimento com 8 amostras (adaptativo 32) basta.
- Look que posteriza (cine a 12 qps): renderizar o After direto em 12 qps com obturador 180 × 12/30 = 72° (mesmo rastro) e repetir os
  quadros na grade de 30 depois (`fazer-relogio.sh`): 2,5× menos quadros.
- Não rodar dois aerender juntos (25/10 continua valendo); medir com `sample`, não chutar.
- **Mundo gigante numa camada 3D só = o After desenha o mundo inteiro a cada quadro** (25/11 noite, Método do cliente de consultoria KV): o MUNDO 2D de
  2700 × 29020 px como UMA camada 3D custava ~1 s por quadro. Dividido em faixas (comp 2D do tamanho da faixa com o MUNDO dentro,
  deslocado; o After só desenha o que cai no recorte), cada faixa no mesmo lugar do mundo e viva só enquanto o centro do quadro passa
  perto (janela pelo caminho da câmera, ± 0,32·D + 700 px e 0,4 s de folga), corte no vão entre atos: 0,33 s por quadro (3×). Mesma janela
  nos ladrilhos de vídeo da mesa. Medido depois com `sample`: o resto é amostragem 2D das peças com desfoque, luz e foco no 3D e cache em
  disco (~10%). `filme-kv.jsx` ("faixas") e `render-kv-partes.sh` (4 partes conferidas por contagem de quadros).
