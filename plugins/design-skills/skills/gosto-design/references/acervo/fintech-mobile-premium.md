# Fintech mobile premium — coleção EXEMPLOS.zip (6 shots)

**Segmento:** Fintech / carteira digital / dashboard financeiro mobile
**Estudado em:** 2026-08-19
**Veredito em uma linha:** Seis variações do mesmo mecanismo — UMA cor dona da
tela, número-herói com decimais rebaixados, e transação com logo de marca que
transforma lista contábil em feed de vida real.

Shots (sem URL, vieram como prints): 1) Makmur (investimento, verde-jade),
2) carteira Nina Skrbic (lavanda claro + barra preta), 3) app dark + aurora lima
(ES), 4) Stomatrade (verde escuro, glassmorphism), 5) carteira verde+lima
(Darlington, transações com logo Spotify/GoDaddy/MTN), 6) app de mobilidade
laranja (bento grid dark sobre fundo laranja).

## Ideia forte
**Monocromia com um acento vivo + hierarquia de UM número.** Todas as seis telas
escolhem uma família de cor (verde-jade, lavanda, lima-sobre-preto, laranja) e
usam variações de luminosidade dela para TODAS as superfícies; o acento aparece
em pouquíssimos pontos (pílula de %, botão primário, item ativo da nav). E toda
tela tem exatamente um número gigante — o resto é apoio em cinza.

## Hero (o primeiro segundo)
Saudação pequena ("Hi Ben!", "Hello, Darlington") em cima, número-herói no
centro com **cifra e centavos a ~40% do tamanho dos inteiros**, pílula de
variação (+2.10%) colada nele, dois botões de ação logo abaixo. Três alturas de
informação, zero concorrência. O usuário entende a tela em <1s.

## Espinha do scroll (anatomia vertical comum)
1. Header colorido/escuro com saudação + avatar
2. Número-herói + pílula de variação
3. Ações rápidas (2 pílulas grandes OU 4 círculos com ícone)
4. **"Sheet" branca/clara que sobe por cima do header com raio grande (24-32px)**
   — a costura entre as duas zonas é o momento mais premium da tela
5. Cards de conteúdo: sparkline de renda, chips de carteira, metas com barra
6. Lista "Recent Activity" com **logo da marca em círculo** + nome + tempo
   relativo + valor com sinal (+verde / − neutro)
7. Nav inferior flutuante em pílula, com FAB central destacado

## Truque técnico
- **Logos de marca nas transações** (Spotify, GoDaddy, MTN, Dribbble): círculo
  36-40px com o glifo da marca na cor oficial. É reconhecimento instantâneo —
  a lista deixa de ser texto e vira memória visual. Fallback: inicial da
  categoria num círculo com a cor da categoria.
- **Aurora no dark** (shot 3): radial-gradient lima/pastel ancorado no topo,
  vazando por trás do primeiro card. Custo ~zero (CSS puro), efeito alto.
- **Zonas empilhadas**: header colorido + sheet clara com border-radius só em
  cima e sombra negativa — dá profundidade sem nenhuma imagem.
- **Progresso com gradiente** nas metas (shot 3): barra com gradiente da cor
  de acento, fundo da barra na cor da superfície.
- Glassmorphism no card de saldo (shot 4): blur + borda 1px translúcida. Bonito
  em marketing, caro em runtime — usar com parcimônia.

## Tipografia e cor
- Uma família só, sans geométrica/grotesk, do light ao bold. Peso faz a
  hierarquia, não tamanho de família.
- Número-herói: 700, tracking negativo, `tabular-nums`, decimais e cifra a
  ~0.4em em peso menor e cor rebaixada.
- Labels em caixa-alta pequenos e espaçados OU minúsculos cinza — nunca os dois
  competindo.
- Regra de cor: superfícies = variações de luminosidade da cor-mãe; acento em
  no máximo 3 pontos por tela; verde/vermelho só para semântica de dinheiro.

## Roubar (aplicável hoje no app da família)
1. **Logo/avatar de marca em toda transação** com dicionário local de marcas
   conhecidas (iFood, Uber, Netflix, Spotify, farmácia, mercado...) + fallback
   de inicial colorida por categoria. É o upgrade de maior impacto por real
   investido.
2. **Número-herói com decimais rebaixados + pílula de variação colada** —
   já temos `.valorao`, falta colar a pílula e animar count-up.
3. **Arquitetura de duas zonas** (header aceso + sheet que sobe com raio
   grande) no mobile — hoje o app é uma coluna plana de cards iguais.
4. **Ações rápidas como fileira de círculos/pílulas** logo abaixo do herói.
5. **Nav inferior em pílula flutuante** com item ativo preenchido, em vez de
   barra colada de borda a borda.
6. **Aurora CSS ancorada no topo** — já existe (`.ceu`), pode ganhar a segunda
   camada vazando por trás do primeiro card.

## Não copiar
- Glassmorphism com `backdrop-filter` em lista rolável — mata máquina fraca.
- Saldo em light lavanda (shot 2) e header verde-jade: são OUTRA paleta; o
  mecanismo migra, a cor não. Nossa cor-mãe é a noite quente + laranja.
- Mock 3D de telefone/mão — é linguagem de shot de Dribbble, não de produto.
- Esconder a lista atrás de "See all" com só 2 itens visíveis — em app de
  família a lista é o produto, não teaser.
- Bento com foto recortada de carro/comida (shot 6) — não temos assets desse
  nível; sem asset real, vira slop.
