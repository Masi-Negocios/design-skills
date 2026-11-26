# Estilo · colagem de papel (historinha narrada)

O filme "Como nasceu o Claude" (06/10/2026, v3 → v6, "muito bom, muito melhor, as transições estão boas"). História
real contada por voz, 16:9, mundo de papel impresso em camadas 2,5D no After, câmera 3D que viaja de lado e a cena
seguinte entrando atrás de um papel que passa rente à lente. Ele vai mandar "um monte de projeto" nesse estilo.

Molde: `<oficina>/moldes/colagem-historia/` (lib, filme, uma tira de exemplo, voz, som). Projeto de referência
completo: `videos-historias-ia/02-como-nasceu-o-claude/` (`PLANO-v3.md` tem cada rodada). Regras gerais que continuam
valendo: `REGRAS-MOTION.md`, `REGRAS-SOM.md`, `ae/REGRAS-AE.md`, skill `marca` (cliente de IA).

## 1. Ordem de trabalho

1. **História real + roteiro** com fonte (`FONTES.md`), na ban list (`gosto-design/references/ban-list-copy.md`).
   Estrutura que funcionou: fato chamativo → os bastidores → a virada → hoje → **ponte que explica o mecanismo** (o que
   é a regra/coisa e por que existe) → "o dono tem o mesmo problema" → atendente do cliente de IA → Comente TESTE. Cada frase do
   roteiro nasce com o LUGAR onde mora na cena e o objeto que passa por cima, cobre ou revela.
2. **Voz**: Gemini 3.1 (Kore, séria) em blocos; depois `narracao/ritmo-v6.py`: corte de silêncio pela ENERGIA (42 dB
   abaixo do pico, 0,16 s depois da voz, 0,07 s antes) e 1,12x. Nunca cortar pelo fim de palavra do Whisper (decepa).
3. **Cenas em tiras panorâmicas** 4096×1152 (estilo papel do Ayman + aprovadas como style), geradas JÁ com as pessoas
   (Nano Banana Pro editando a tira aprovada) → recorte BiRefNet → fundo atrás delas pelo `syntheticFill` do Photoshop.
   Uma tira por ambiente (corredor, sala, parede, dono).
4. **Uma tira por projeto do After** (`src/a.jsx` etc. sobre `src/lib.jsx`), `filme.jsx` junta e põe o acabamento.
   Rodar sem interface: `motor.sh`; conferir: `amostra.sh projeto.aep comp N nome` (folha de quadros).
5. **Som**: `som.py` (narração + música real + efeito em tudo que se mexe, −14 LUFS); palavra-chave ganha som de
   marca-texto. Música que funcionou: Cornfield Chase entrando com o órgão no marco da história.
6. **Sincronia**: as tiras ficam no tempo da voz antiga e o FILME remapeia por `prep/tempo_v6.py` (cada silêncio
   cortado vira aceleração gaussiana de 0,35 s, nunca pulo). Sincronia média medida: 0,07 s.

## 2. Câmera (o que melhorou muito — usar SEMPRE neste estilo)

Câmera 3D de **dois nulos** (`camera(CA, CB, 0, { focoZ })` na lib), zoom 2000 (Z0), câmera em z −2000:
- **CA, a viagem lateral**: o x anda de lado o filme inteiro, alternando **pouso** e **deslize**:
  pouso = pouco x em muito tempo, ease 40/60 (ex.: 930 → 1190 em 9,3 s); deslize = muito x em pouco tempo, ease 50/85
  (ex.: 1190 → 1880 em 1,7 s). Nunca para em zero e nunca volta. A ÚLTIMA chave sai com velocidade 900 px/s para casar
  com o objeto da troca.
- **CB, o respiro** (filho de CA): empurra e recua em z em ondas de 2,5 a 3 s (110 → 200 → 120 → 40 → 230), com 5 a 20 px
  de deriva em x/y. Ease 45/70–75.
- **Foco que segue o assunto** (`focoZ`): um nulo leva o plano em foco entre as pessoas (z −900) e a parede (z −1) quando
  a voz troca de assunto, em ~1 s, ease 45/75; abertura 22, desfoque 100. É o que dá profundidade.
- Profundidades: fundo em z 0, pessoas e objetos entre −150 e −900, papel perto da lente −900 ou mais. Paralaxe nasce daí.
- Motion blur ligado em tudo, shutter 180.
- Reprovado neste estilo: mergulho/zoom para dentro de objeto ("esse zoom na porta está de sacanagem"); câmera parada.

## 3. Transição entre ambientes

`troca(arquivo, nome, CA, CB, 'entra'|'sai', tCorte, { largura: 2600, alto: 1, rz: ±5..6, blur: 7..10 })`:
- Um papel da própria história (folha impressa, jornal, arquivo de metal) passa a z −900, 2600 px de largura, em
  **0,32 s**, velocidade CONSTANTE (chaves lineares), e cobre a tela inteira **só no quadro do corte**.
- A tira que sai termina com ele entrando pela direita; a tira que chega começa com o MESMO objeto saindo pela esquerda,
  na mesma velocidade. Leve giro em z (±5°) e desfoque 7–10.
- Pilastra/objeto grande devagar deixou 0,8 s de tela lisa: reprovado. Oclusor é rápido e da própria cena.

## 4. Pessoas, papel e vida (calibrado na v4–v6)

- **Pessoa = recorte de papel que FERVE**: 4 variantes do mesmo recorte com borda de tesoura e textura de papel
  diferentes (`prep/recorte_papel.py`), trocadas a 10 qps; balanço em degrau preso pelos pés. Pessoa real com várias
  fotos livres (Dario) = bustos alinhados pelos olhos trocando nas tônicas. Sem pinos/deformação (vira borracha).
- **Papel voando** (`folha`, `rajada`, `orbita`): pouco no começo, alguns rente à lente e no fundo, quase nada quando a
  cena chega nas pessoas (corredor 6 folhas, redemoinho 6). Redemoinho dá a volta de verdade: cópia da frente e de trás,
  as de trás num grupo 3D separado por camada 2D (`grupoDeTras`). Papel que pousa assenta reto aos 60% do voo e tem z
  próprio (nada atravessa o de baixo); grudar = voo mais longo e batida.
- **Texto mora na cena**: palavra-chave em quase toda frase, 3D, com tinta de impresso (`txt3d`, `tintaImpressa`,
  `chaveTela` coloca pela posição na tela no meio da fala). Texto claro (o papel multiplica; preto não pega textura).
  Fica no cenário e sai com a câmera; só esmaece (0,9 s) se a próxima ocupar o lugar. Grifo DEVAGAR (1 s por linha),
  círculo e seta à mão desenhando devagar e ficando. Etiqueta com nome de quem aparece.
- **Vida no fundo**: vazamento de luz fractal, poeira em CC Particle World, brilho passando nos vidros, cortina/luz
  da cidade (Wave Warp no recorte do próprio fundo). Objeto que muda de estado não deixa sombra do anterior. Celular
  vibrando = só o aparelho na mão.
- Tudo na tela liga ao que a voz diz naquele instante ("os humanos fazem bem mais coerente").

## 5. Acabamento do filme (`filme.jsx`)

Papel fervendo a 15 qps em Multiplicar 46% (loop de 600 voltas: conferir que a textura dura o filme inteiro), retícula
presa à tela em Luz suave 36%, grão 2,6, saturação −15, vinheta. Glow só com limiar alto (88); Deep Glow no fundo inteiro
lava a imagem. Fonte instalada com o After aberto não carrega.

## 6. Conferência antes de mostrar

Folha de quadros por tira (`amostra.sh`), ouvir a ponta das frases depois do corte de silêncio, medir −14 LUFS, procurar:
tela lisa na troca, papel atravessando papel, texto que some do nada, pessoa sem ferver, foco no plano errado, câmera
com trecho parado. O filme inteiro vai para ele cedo (polimento é a versão seguinte).
