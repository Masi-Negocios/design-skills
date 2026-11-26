# Estilo · motion SaaS (interface, bola, morph)

Filmes do cliente de IA sem pessoa contando a história: "Superpoderes" / "agente de IA" (`exemplo-motion-2/`, "ficaram muito
bons"), reels "quem somos" (`exemplo-reels-quem-somos/ae/`, v10 "tá bem melhor"), reels do CRM estilo Oto
(`exemplo-reels-crm/ae/`). Régua de referência: pins de SaaS (Emma roxo, o do morph verde 140806235056160, Sanctum),
Open Manager e o OtoCriativo. Formato vertical 9:16 na maior parte; montado no After por script.

Regras que mandam aqui: `REGRAS-MOTION.md` (câmera com gráfico de velocidade, 44–47), `REGRAS-SOM.md` (16b–16d),
`ae/REGRAS-AE.md`, skill `marca` (cliente de IA: paleta da tela de 30/09, "atendente de IA", 10X, +300).

## 1. A linguagem

- **Protagonista que nunca para**: a bola/orbe/pílula atravessa os ambientes; nunca fica parada nem DENTRO de nada
  (furo do "o", zero do 10X): gira em volta, menor no começo, uma cópia só, sem zoom que encosta na tela e sem piscar.
- **Morph é o mesmo elemento**: ponto → disco → pílula → cartão → tela; a cena corta só quando a forma assentou.
  Nunca um quadrado ou PNG novo por cima da forma que muda (`morfo()` em `exemplo-reels-crm/ae/lib2.jsx`).
- **Passagem = a câmera entra** na abertura (o anel, o "o", o botão clicado que vira a cor da próxima cena) e o
  ambiente seguinte mora dentro; o elemento não cresce até virar fundo.
- **Interface real do cliente de IA** (print do CRM, conversa com "cliente de IA atendendo", "Conecte com WhatsApp / Agenda / CRM", mesa
  de cartões); nada de ícone ou tile desenhado por mim ("cara de Claude"). Entrar num bloco = clique (afunda e volta).
- **Física com peso**: quique, estica, squash no pouso, cartão arremessado (assada por quadro).

## 2. Câmera (diferente da colagem)

Gesto com gráfico de velocidade: pico na batida (`G(.5,.9)`, pico a 32% do tempo), cauda e continuação no MESMO
sentido até o pico do gesto seguinte; corte pico com pico (quem sai acelera até o pico, quem entra sai do pico na mesma
velocidade e sentido). Poses numa curva C1, nunca soma de gestos com ease até zero ("várias paradas"), nada de soco de
zoom. Medir: `bin/grafico-velocidade.mjs` / `medir-camera.py`, nenhum trecho abaixo de ~25 px/s.

## 3. Fundo, texto, ritmo

- Fundo = cor chapada da paleta + UMA luz grande desfocada (ou claro com névoa que some no branco); anéis finos com
  brilho só onde servem. Reprovados: gradiente líquido ("parece GPT"), mancha radial, campo de anéis pequenos nítidos.
- Tela nunca chapada: grão fino (~4,5%), vinheta leve, borrão de zoom com luz no pico das passagens.
- Texto por palavra, no instante em que é dita, bloco ancorado pela base (as linhas antigas sobem; o objeto não desce);
  nada que a voz não diga; leitura e ação em tempos separados. Título Anton/Montserrat Black na cor de destaque.
- Algo novo a cada ~0,8 s; nenhum segundo morto; blocos de voz colados (buraco ≤ 0,35 s), sem rabo mudo.

## 4. Som

Música CONHECIDA escolhida por ele (Loser instrumental via Demucs foi a que pegou); nunca gerar faixa inteira no escuro
nem sintetizar. ~28 gestos com som (não 110), grave/sub atrás dos golpes, riser antes das viradas, impacto de trailer
na marca. Eco/delay na voz: proibido para sempre. Sessão de som no Premiere pela ponte (comp do After sai muda).

## 5. Abertura e fecho

Abre na marca ou direto no pedido: três aberturas de "dor com relógio" foram reprovadas seguidas ("uma cacetada de
tempo"). Fecho com a marca e a CTA da peça; nada de quadro grande sumindo do nada antes de sair da tela.
