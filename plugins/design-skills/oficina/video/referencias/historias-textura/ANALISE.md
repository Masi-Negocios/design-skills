# Textura, transição e câmera — 3 refs de 05/10/2026

Pedido dele: "quero esse nível de textura", para vídeos de motion contando histórias de tecnologia (gancho pesado,
awareness, não venda). Junto veio o brief: "o que conta muito são as transições e a textura; câmera bem feita, movimento
simples, nada muito pesado".

| arquivo | autor | formato | o que é |
|---|---|---|---|
| `DbqvQrPTPIS.mp4` | Ayman (@aymaned1ts) | 16:9, 31,1 s, 30 qps | colagem de motion, "Cairo nos anos 1940", locução em inglês |
| `DYmppO4PvrW.mp4` | Rohan Patil (@therohuedits) | 9:16, 25,2 s | gravação da tela do After: em cima o filme pronto (16:9), embaixo a câmera 3D e os nulos. Conta a fábrica dos irmãos Dassler, 1898 (Adidas/Puma). Só música |
| `Dd_6CNmJjjx.mp4` | Paul Salibe Jr. (@silentblackhorse) | 9:16, 41,5 s | tutorial "3 ways to upgrade your textures" (pacote de texturas à venda) |

Folhas em `analise/` (folha-*.jpg = 24 quadros do vídeo inteiro; ayman-transicoes.jpg e rohan-transicoes.jpg = cada
passagem quadro a quadro; ayman-textura-1x1.png = recortes em tamanho real). Falas em `analise/*-fala.txt`.

## 1. Ayman — a textura é de impresso

Cortes medidos (limiar 0,3): 4,73 · 4,93 · 14,53 · 17,27 · 18,60 · 18,87 · 19,13. Plano de 9,6 s (4,93–14,53) e de 12 s
(19,13–31,13): a câmera anda dentro de UM mundo de colagem, quase sem corte.

**A pilha da textura (de baixo para cima), medida:**
1. Colagem 2,5D: foto/imagem recortada em planos (folhas na frente, torre no meio, cidade no fundo), o plano da frente
   desfocado de verdade (folhas a 1,3 s).
2. Cor: sépia quente, preto levantado, pouca saturação com dois acentos (verde do bonde/folhas, vermelho do tarbuche).
3. Papel envelhecido por cima de tudo (manchas, amarelado): fica visível sozinho aos 11,8 s e de 20,4 s ao fim.
4. **Retícula de meio-tom em toda a tela: período 7,96 px a 45° em 1920×1080, presa à tela** (FFT: mesmo pico e mesma
   fase a 6,0 / 6,5 / 7,0 s com o bonde andando e a 21 s no papel liso). É UMA camada por cima de tudo, não efeito por
   camada. Aparece até no papel vazio (pico 67× a mediana do anel).
5. Grão e vinheta (cantos escuros a 0 s).
6. Estados especiais: fotocópia em limiar (rádio vira P&B estourado, 15,9–17,1 s); jornal de época escaneado (17,5–20 s),
   um deles em negativo (18,58 s).

**Transições (cada uma nasce de uma coisa da cena):**
- 3,2–5,2 s: folhas caem; uma folha GRANDE em primeiro plano cruza e cobre a tela (4,29–4,84); o corte (4,73) mora
  embaixo dela; o bonde já entra andando.
- 8,3–9,9 s: o bonde corre; um POSTE em primeiro plano atravessa da esquerda e é a linha da cortina: à esquerda dele
  já é o café (9,17–9,90).
- 10,6–13,2 s: o café se dissolve em papel liso (11,55–11,78), e o BATENTE de uma porta entra da direita (12,0–12,96)
  revelando a sala; caminhada lateral.
- 14,4/14,65 s: corte seco para o rádio em plano fechado; empurrão lento.
- 15,75–17,13 s: a imagem vira fotocópia (limiar), encolhe e vira a foto de uma página de jornal.
- 17,5–20 s: rajada de páginas de jornal (≈0,36 s cada), uma em negativo; termina em papel liso.
- 20,4–28 s: papel liso, frase em serifa itálica pequena entrando letra a letra no centro, folhinha verde de ícone.

Texto: legenda em serifa itálica pequena, baixa, quase sem contraste com a imagem (só apoio da locução).

## 2. Rohan — profundidade e passagem por objeto

Um plano contínuo de 22,9 s (o corte de 22,93 s é a vinheta do logo). Imagens geradas com cara de cinema (luz de
janela, raios, neblina, laranja e azul petróleo) montadas em 3D no After, câmera com vários nulos empilhados.

- 0–2,4 s: "1898" em serifa com brilho, os dígitos entram um a um desfocando para o foco; a câmera anda para a direita
  e o número sai pela esquerda já revelando a sala.
- 2,4–6,1 s: mãe com bebê; câmera entra e anda para a direita.
- 6,05–7,51 s: um homem de costas, fora de foco, passa em primeiro plano e cobre a troca; atrás dele já é a janela
  com os meninos lá fora.
- 8,2–12,6 s: a câmera ATRAVESSA a janela (a grade passa, os meninos entram em foco, fogo à esquerda em primeiro plano).
- 13,6–15,1 s: empurrão nos rostos; um banco de NUVEM passa na frente (15,1) e revela a fachada "GERMANY" (texto 3D
  com brilho laranja preso à parede).
- 18,9–19,75 s: outra nuvem cobre tudo e revela a fábrica "Dassler Shoemaking Factory – Est. 1898", fumaça saindo.

Textura aqui é de cinema (neblina, raio de luz, profundidade de campo, fumaça), sem papel nem retícula. O que ensina é a
câmera: sempre para frente, e toda troca escondida atrás de algo que passa perto da lente.

## 3. Paul — como a textura não quebra a animação (fala transcrita)

1. Modo de mesclagem pela cor da textura: **Escurecer/Multiplicar para textura clara** (papel), **Clarear/Tela para
   textura escura** (poeira, arranhão em preto), **Sobrepor/Luz suave/Luz forte para textura neutra** (cinza médio,
   como a retícula).
2. Ajustar a textura com **Níveis ou Curvas** antes de usar ("a lot of people just settle with the texture they get"):
   textura crua quase sempre está forte ou chapada demais.
3. **Textura animada** em vez de parada quando a cena pede (troca de textura a cada poucos quadros, o "boil"), e
   **mapa de deslocamento + track matte** para o texto e os gráficos pegarem a textura (já está em
   `ae/biblioteca/foco-e-textura.md`, seção 2).

## O que trazer para os vídeos de história

- A pilha do Ayman como padrão de textura: colagem 2,5D → cor → papel (Multiplicar, ajustado em Níveis) → retícula
  8 px/45° presa à tela (Sobrepor) → grão animado → vinheta. Textura vem de fonte real (papel escaneado CC0; jornal de
  época de acervo público), a retícula é a medida acima.
- Toda transição escondida atrás de um objeto da cena passando perto da lente (folha, poste, batente, pessoa, nuvem,
  janela), com a câmera andando para frente ou de lado. Nada de transição de efeito.
- A troca de "material" como transição: foto vira fotocópia vira página de jornal (Ayman 15,7–17,5 s).
- Câmera simples e contínua, plano longo (o Ayman tem dois planos de 10–12 s).

## O que NÃO trazer

- Legenda pequena em serifa itálica quase invisível (o Ayman tem locução; nos nossos ela some no celular).
- O "GERMANY" laranja brilhando em 3D: título de documentário de YouTube.
- O tutorial do Paul vende o pacote dele; a técnica serve, o pacote não precisa.

## Conflito com regra antiga

29/09 ele reprovou "retícula duotom sobre foto" no vídeo da campanha ("não é você adotando uma textura de halftone que vai
funcionar"). O Ayman tem retícula em tudo. A diferença medida: lá a retícula SUBSTITUÍA a colagem (foto chapada com
efeito); aqui ela é a última camada, fina (8 px em 1080p, contraste baixo), por cima de uma colagem 2,5D completa com
papel e grão. Perguntar a ele antes de usar.

## O movimento da textura (medido em 05/10, depois da bronca "a textura tem movimento")

- A imagem inteira anda a **15 qps**: na sala (13 s) a diferença entre quadros é ~14 a cada 2 quadros e ~0 no meio.
- O **papel ferve** no mesmo degrau: no papel liso (21–24 s) a diferença da baixa frequência é 2–4,7 a cada 2
  quadros e ~0 no meio; a cada troca o papel salta 1–2 px na horizontal.
- O **grão é do papel**: correlação 0,99 entre quadros vizinhos (não é ruído novo a cada quadro).
- O **texto fica parado** (deslocamento 0 a 24 s) e o papel ferve por baixo dele.
- Reproduzido em `videos-historias-ia/motor/` (QPS 15, `impresso()`); o teste sai com a mesma cadência (muda a cada 2).
