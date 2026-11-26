# Oficina de vídeo

Um estúdio de edição que o Claude Code opera por você: reels e anúncio com pessoa falando, filme de motion, projeto de
After Effects montado por script, cópia fiel de referência e colagem 2,5D. Tudo é medido por ferramenta antes de chegar
até você: texto em cima de texto, rosto, margem, área segura do Reels, nível de cada efeito sonoro contra a voz e gráfico
de velocidade da câmera.

Esta pasta é SUA. Ela nasceu de uma cópia que a skill `configurar-estudio` fez do plugin, e a partir daqui você muda o
que quiser. Atualizar o plugin e rodar o `configurar-estudio` de novo atualiza o motor e não toca nas suas regras, no
seu diário, nos seus projetos, nos seus sons nem nas suas músicas.

## De quem são as regras

Os arquivos `REGRAS-*.md` são o gosto do autor do pacote (o "ele" dos textos): cada regra com a frase de quem reprovou
e a data, ao longo de dezenas de vídeos reprovados e aprovados. Use como ponto de partida. O que VOCÊ aprovar ou
reprovar vai para `MINHAS-REGRAS.md`, com data, e vale acima delas. O Claude lê os dois antes de cada vídeo.

Os nomes de cliente e de pessoa foram trocados por rótulos ("cliente de IA", "o apresentador"). Caminhos como
`exemplo-motion-2/…`, `projetos/apresentador-…/` ou `video-colagem/…` citam projetos do autor que não vêm no pacote:
ficam como origem da regra. Os moldes que vêm estão em `moldes/`.

## Dois caminhos: sem After e com After

Com o After Effects o acabamento é melhor: o projeto nasce de um script e fica aberto para você mexer. Sem o After, o
Claude monta e renderiza sozinho, o que é mais fácil e mais rápido, e o resultado sai um pouco diferente: mais gráfico,
sem lente e sem efeito de plugin. Você escolhe uma vez, na skill `escolher-estilo` ("quero ver os estilos"), que também
mostra os modelos prontos e as referências já estudadas e guarda a escolha, e pode trocar quando quiser.

| o que você quer | sem After Effects | com After Effects |
|---|---|---|
| reels ou anúncio com pessoa falando | **motor v4**: legenda palavra a palavra, texto, box, cortes de respiro, sound design, música com ducking (`bin/preparar.py` → `bin/fazer.py`) | motor de reels por script (regras em `ae/REGRAS-AE.md`) |
| filme de motion (manifesto, anúncio animado, abertura) | **`moldes/filme-pagina/`**: página GSAP renderizada com desfoque de movimento real | **`moldes/after/`**: o `.aep` nasce de um script, câmera de dois nulos com curva em toda chave |
| história narrada em papel (estilo explicativo) | não tem | `moldes/colagem-historia/` |
| conferir | `bin/conferir.py`, `bin/medir-som.py`, `bin/grafico-velocidade.mjs`, `bin/parado.py` | `moldes/after/ver.sh`, `sonda.jsx` + `medir-camera.py`, `bin/comparar.mjs` (referência × cópia) |

## O que precisa

- Mac com Apple Silicon para o pacote inteiro (a transcrição usa `mlx-whisper`; o rosto e o recorte usam o Vision da
  Apple; a ponte com After e Premiere é AppleScript). Fora do Mac rodam o render em página e o som.
- Claude Code, `ffmpeg` e `node` (`brew install ffmpeg node`), Python 3.10+ e as ferramentas de linha de comando do
  Xcode (`xcode-select --install`, para os scripts em Swift).
- After Effects só para o caminho com After (testado no 2026).

## Usar

Abra o Claude Code em qualquer pasta e peça. A skill `editar-video` entra sozinha:

- "edita esse vídeo: ~/Downloads/IMG_1234.MOV, música ~/Downloads/faixa.mp3"
- "o som tá baixo, não ouço os efeitos" / "troca a música"
- "faz um filme de motion de 20 s com essa copy, sem After"
- "monta esse filme no After" / "copia esse vídeo" (com a referência)

Ou na mão, daqui de dentro:

    .venv/bin/python bin/preparar.py ~/Downloads/IMG_1234.MOV --tema neutro    # → projetos/img1234/BRIEFING.md
    # escreva projetos/img1234/cenas.js (molde e peças em KIT.md)
    .venv/bin/python bin/fazer.py projetos/img1234                             # verificador → render → montagem → conferência
    .venv/bin/python bin/entregar.py projetos/img1234                          # copia para a pasta de entregas do config.json

## O que tem aqui

| caminho | o que é |
|---|---|
| `REGRAS-EDICAO.md` · `REGRAS-MOTION.md` · `REGRAS-SOM.md` · `ae/REGRAS-AE.md` | a lei do autor: cada regra com a frase de quem reprovou e a data |
| `MINHAS-REGRAS.md` | a SUA lei, que vale acima |
| `CONTINUAR-AQUI.md` | o SEU diário: cada vídeo, o comando que roda tudo de novo e as armadilhas do dia |
| `ESTUDO-MOTION.md` · `ESTUDO-SOM.md` · `ae/ESTUDO-*.md` | os estudos, inclusive a câmera medida de um editor profissional (`ae/ESTUDO-CAMERA-DELE.md`) |
| `KIT.md` | as peças do motor (assinatura, som, uso). Gerado por `node bin/kit-doc.mjs` |
| `bin/` | as ferramentas (preparar, fazer, conferir, medir-som, entregar, gráfico de velocidade, comparar, animatic…) |
| `src/v4/` | o motor de reels (página 1080×1920 composta quadro a quadro) |
| `moldes/` | filme de motion sem After e com After (o mesmo exemplo nos dois) e a colagem de história |
| `ae/biblioteca/` | efeitos, gambiarras, transições, plugins e armadilhas de script do After |
| `referencias/` | as análises escritas das referências dissecadas (os vídeos são de terceiros e não vêm) |
| `premiere/` · `ferramentas/` | a ponte para montar o som no Premiere, o comparador referência × cópia e o animatic |
| `assets/fontes/` | as fontes do motor (Google Fonts, licença aberta) |
| `assets/sons/` · `assets/musicas/` | a SUA biblioteca. Vem vazia: ver `assets/sons/LEIA-ME.md` |
| `projetos/` | os SEUS vídeos, um por pasta |

## O que não vem, e por quê

- **Sons e músicas.** A biblioteca do autor junta pacotes de terceiros e faixas comerciais, que não podem ser
  redistribuídos. O motor sintetiza os efeitos quando a pasta está vazia. No Mac, `python bin/sons-do-mac.py` monta em
  segundos uma biblioteca inicial com os sons que já vêm no sistema. A régua de notas do autor está em
  `assets/sons/CATALOGO-do-autor.md`.
- **Plugins pagos do After** que as regras citam (Deep Glow 2, Shadow Studio 3 e outros): são de terceiros, cada um
  instala os seus. A lista com o que cada um faz está em `ae/biblioteca/plugins-dele.md`.
- **Upscale (Real-ESRGAN)** e os modelos de profundidade e recorte: baixam na primeira vez que são usados
  (`configurar-estudio` com a opção extra).
- **Contas de geração e de voz** (imagem, vídeo, música, narração): cada um liga a sua. Geração gasta crédito: o Claude
  pede antes.
- **Projetos, vídeos e material de cliente do autor.**

## Fazer do seu jeito

- Cores e fontes do reels: `tema` no `projeto.json` (`neutro` é o padrão; `exemplo` mostra como uma marca entra) e
  `src/v4/estilo.css`. O símbolo e o wordmark do tema de exemplo são formas neutras: troque pelos seus em
  `src/v4/kit.js` (`N_EXEMPLO`, `IA_EXEMPLO`) e `src/v4/exemplo-wordmark.svg`.
- Regra nova: em `MINHAS-REGRAS.md`, com a data. Se for mecânica, vira checagem (`conferir.py`, `medir-som.py`).
- Peça nova: no `src/v4/kit.js`, com um comentário de uma linha em cima; depois `node bin/kit-doc.mjs`.
