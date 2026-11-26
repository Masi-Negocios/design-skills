# Refs dos stories 9:16 (07/10/2026)

Pedido dele: "vamos criar mais historinhas, em 9:16 para stories". Três refs:

| arquivo | o que é | por que ele mandou |
|---|---|---|
| `ig-DeJ_gTHs-FB.mp4` | reel do sanji.chien (06/10/2026), 41,6 s, 1080×1920, 25 qps. "Animação Vox feita no Claude com o MCP do Higgsfield", 3,4 mil curtidas e 5 mil comentários (isca "comente VOX") | a edição |
| `pin-63965257213334381.png` | "Epigenetics", Lucas Mariano para a Vox (Behance 176695925) | a textura |
| `pin-40673202880594330.mp4` | "Behind Every Hello", Mypromovideos, 9,8 s, 720×1280, 24 qps, painéis OUTPUT / STYLEFRAME / WIP | (terceira ref, sem comentário) |

Folhas de quadros em `quadros/`.

## 1. sanji.chien: a edição (só os trechos de colagem, 0 a 7,2 s e 34 a 41 s)

Cortes medidos (`select=scene`): 0,08–0,48 · 1,32–1,68 · 3,12 · 4,72–4,88 · 5,68 · 7,16. Quatro planos em 7 s, ~1,8 s
cada, o mesmo ritmo do Vox que já tinha dado 1,8 s.

- **0–0,48 s, entrada:** zoom radial (blur de raio) saindo de um ponto vermelho e pousando numa capa do NYT de 1933.
- **0,5–1,3 s:** foco puxa do borrado para o nítido; homem P&B recortado na frente de um prédio de tijolo colorido; as
  palavras entram uma por uma em **etiquetas de papel amarelo rasgado com serifa stencil preta** ("LOOK / AT THIS /
  ANIMATION"), cada uma num canto.
- **1,32–1,68 s, a troca:** a etiqueta "ANIMATION" voa na direção da lente, fica enorme e borrada embaixo e é ela que
  cobre a troca. **O próprio texto vira o oclusor que passa rente à lente** (mesma lógica aprovada da folha de jornal em
  0,32 s, agora com a palavra).
- **1,7–3,1 s:** mesma cena mais perto, papel quadriculado por cima do paletó, faixa de papel preto rasgado com serifa
  branca em caixa alta ("IT FEELS CINEMATIC") e anotação à mão em itálico ("right?").
- **3,12 s:** corte seco para uma foto colada com fita crepe num papelão kraft, levemente torta.
- **4,72–4,88 s, foto → colagem:** a imagem inteira vira **retícula de pontos grossa** e desfoca, e a colagem nasce dela
  (busto P&B reticulado, listras vermelhas na diagonal, número enorme "26" vazado, etiqueta "97", carimbo de data,
  setas e X vermelhos à mão). É a melhor transição do vídeo e cabe em qualquer história com foto real de pessoa.
- **34–41 s, o retrato da série:** busto da pessoa no centro, os prédios da cidade dela atrás (Big Ben, London Eye),
  disco de cor atrás da cabeça, **nome em etiqueta de papel rasgado** embaixo, fundo chapado que troca de cor por
  pessoa (creme, turquesa, cinza, bege com sol laranja). Serve de capa fixa para uma série de histórias em 9:16.
- Legenda do trecho com ele falando: caixa alta sans branca pequena no centro. Não serve para nós (já reprovada).

## 2. Vox "Epigenetics": a textura

- Mesa vista de cima: **papel quadriculado** como chão, fotos com borda branca empilhadas e tortas, clipe, caneta,
  post-it amarelo com letra de pincel atômico ("EPI") colado na palavra em serifa ("Genetics") com sublinhado à mão.
- Dentro da foto, a ilustração (DNA) em fundo escuro com retícula fina; amarelo e azul como únicas cores.
- Acabamento: vinheta forte, grade quente, poeira, sombra macia de cada papel sobre o outro e um leve desalinhamento
  de cor (registro de impressão) nas bordas. A textura convence porque cada papel tem sombra e espessura própria.

## 3. "Behind Every Hello": recorte com contorno + rig

- Foto P&B recortada com **contorno branco de adesivo** (mãos, celular, copo, mulher), formas de cor chapada por cima
  (disco azul cobalto, pontos verde-menta e violeta, cruzinhas e brilhos), faixas de pincel cinza, fundo cinza claro
  com textura de papel.
- O painel WIP mostra os ossos do rig (estilo Duik) nas mãos: as mãos de foto se mexem por rig, sem deformar o rosto.
- Para nós: idioma alternativo ao papel bege, mais limpo e mais "marca", bom para a parte da ponte/atendente.

## 4. O que muda no 9:16

- O travelling lateral aprovado continua, mas a janela é estreita: ou a tira vira vertical (câmera desce pelo mural/
  mesa, oclusor passando rente) ou a tira panorâmica é percorrida por uma janela 9:16. Decidir no primeiro piloto.
- Uma figura por quadro, centralizada, com o lugar atrás: a vertical pede retrato, não plano aberto.
- Área livre de texto: ~14% em cima e embaixo (barra do story, nome do perfil, caixa de resposta).

## 5. sanji.chien medido para copiar (07/10/2026, v3 do Bezos)

Medido em `q25/` (0–7,3 s e 33,4–41,7 s a 25 qps) com registro ORB quadro a quadro, fluxo óptico por região e FFT.

- **Tudo anda "em dois":** o quadro ímpar repete o par (diferença 0,02). Movimento, câmera e entradas mudam a cada
  2 quadros (12,5 qps no filme a 25). Cópia: cenas a 12,5 qps com "preservar taxa" dentro do filme a 25.
- **Etiquetas deslizam com freio exponencial** (0,52–1,08 s): 84, 68, 42, 20, 15, 11, 5 px por degrau, de fora para
  dentro; o fundo (NYT) parado.
- **Soco de entrada no plano novo** (1,56–2,2 s): escala 1,070 → 1,027 → 1,020 → 1,014 → 1,010 → 1,006 → 1,003 por
  degrau (~17% em 0,65 s) e as camadas da frente andam ~3x mais que o fundo (paralaxe de dolly, não de pan).
- **Peças da colagem sobem no lugar** (Dickens, 34,56–35,6 s): −83, −28, −22, −28, −4, −15, −12, −7, −3 px por degrau.
- **Nome datilografado** (35,32–35,92 s): CH → CHA → CHARL → CHARLES, ~12 letras por segundo, numa etiqueta de papel rasgado.
- **Troca com foco:** o plano novo entra borrado e fica nítido em 2–3 degraus (37,72 → 37,84; 38,32 → 38,44).
- **Foto → colagem** (3,12–6,4 s): foto com borda branca e fita crepe nos cantos, torta ~3°, num papelão kraft,
  balançando de leve (único trecho a 25 qps); em 4,72 a câmera entra na foto e ela desfoca; em 4,80 dissolve para a
  colagem no mesmo lugar (mesmo recorte da pessoa, P&B reticulado); em 5,16 fica nítida e vai acumulando carimbo
  (5,52), linhas vermelhas com X desenhadas aos poucos (5,76–6,6), quadradinhos, seta. Nada treme a tela: o "tranco"
  que o registro acusa em 5,56 é o carimbo batendo, não a câmera.
- **Impresso (a textura):** retícula de ponto ÚNICA para a tela inteira, passo 8,2 px, grade a 23°, presa à tela
  (o conteúdo anda por baixo) e saltando 1–2 px de vez em quando (6,04 → 6,12 s). Cada região tem dois tons dela mesma:
  fundo kraft médio (155,126,105) = pontos (120,91,70) + vãos (204,176,155); listra vermelha = (189,66,48) sobre
  (251,223,206). Franja de cor R +1,5 px / B −1,5 px na diagonal. Vinheta ~10%.
- Implementação: `videos-historias-ia/04-bezos-telefone/ae/src/cenas3.jsx` (movimento) e `prep/v3_impressao.py`
  (o impresso sobre o render limpo).
