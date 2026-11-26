# A oficina de vídeo

## Instalar

No Claude Code: **configurar o estúdio** e diga que vai editar vídeo. Ou na mão:

```bash
bash <plugin>/scripts/instalar.sh --video               # ~/oficina-video
bash <plugin>/scripts/instalar.sh --video ~/Videos/oficina --entregas ~/Movies/Entregas --fontes
```

`<plugin>` é a pasta onde o Claude Code instalou o plugin: o Claude informa no início da sessão, e ela fica na chave
`plugin` de `~/.claude/design-skills/config.json` depois da primeira configuração.

| precisa | para quê | como |
|---|---|---|
| Mac com Apple Silicon | transcrição (`mlx-whisper`), rosto e recorte (Vision), ponte com After e Premiere | |
| `ffmpeg` | cortar, montar, medir | `brew install ffmpeg` |
| `node` 20+ | o render (Chromium) e os ganchos | `brew install node` |
| Python 3.10+ | as ferramentas de medição e de som | `brew install uv` ajuda |
| ferramentas do Xcode | os scripts em Swift | `xcode-select --install` |
| After Effects | só o caminho com After | testado no 2026 |

O instalador baixa o Chromium do Playwright e monta o ambiente Python em `<oficina>/.venv` (uns 2 GB). A primeira
transcrição baixa o modelo do Whisper (1,6 GB).

## Dois jeitos de fazer: com o After ou só com o Claude

| | com o After Effects | só com o Claude |
|---|---|---|
| para quem | já usa o After ou quer o vídeo com o melhor acabamento | não tem o After ou quer o caminho mais fácil |
| o que sai | o projeto `.aep` nasce de um script e fica aberto para você mexer: câmera 3D de dois nulos, foco de lente, desfoque de movimento, colagem em camadas, texto dentro da cena e os plugins que você tiver | o Claude monta e renderiza sozinho: reels com legenda palavra por palavra, texto, box, cortes e som; e filme de motion tipográfico feito numa página e gravado quadro a quadro, com desfoque de movimento de verdade |
| precisa | After Effects instalado e aberto (testado no 2026), com a permissão de script ligada | Node, ffmpeg e o Chromium que a oficina instala |
| limite | leva mais tempo, depende do After aberto e você precisa saber abrir e renderizar o projeto | o visual é mais limpo e gráfico: sem profundidade de campo de lente, sem brilho e luz de plugin, sem rotoscopia fina e sem a colagem de papel em camadas |

Os dois funcionam. O resultado só com o Claude sai um pouco diferente, e é melhor saber disso antes de começar. Você
escolhe uma vez, quando o Claude pergunta (skill `escolher-estilo`), e a escolha fica na chave `caminho_video` de
`~/.claude/design-skills/config.json`. Para mudar: "trocar o estilo".

O mesmo filme de exemplo (11 s) vem nos dois moldes, `moldes/filme-pagina/` e `moldes/after/`, para você comparar os
caminhos com o mesmo roteiro e a mesma câmera.

## Os estilos prontos

Quando você pede um vídeo, o Claude mostra na conversa as referências que servem ao pedido. O que vem no pacote:

| modelo | caminho | onde está |
|---|---|---|
| Reels com pessoa falando | Claude ou After | `src/v4/` (peças em `KIT.md`) e `skills/editar-video/references/reels.md` |
| Filme de motion tipográfico | só com o Claude | `moldes/filme-pagina/` |
| Filme de motion no After, por script | After | `moldes/after/` |
| Colagem de papel, história narrada | After | `moldes/colagem-historia/` e `skills/editar-video/references/estilos/colagem-historia.md` |
| Motion de produto: interface, orbe e morph | After | `skills/editar-video/references/estilos/saas-interface.md` |

Mais nove referências de vídeo já estudadas (Vox style, documentário de arquivo, textura de impresso, reels com quadro
estendido e outras), cada uma com a análise em `referencias/` e o link do original. Os vídeos são de terceiros e não
vêm no pacote. Se nenhuma servir, o Claude busca outras na internet na hora, ou você manda a sua: ele estuda e guarda.

## Os três tipos de trabalho

| chegou | é | o Claude lê antes | como sai |
|---|---|---|---|
| vídeo cru com pessoa falando | reels ou anúncio | `REGRAS-EDICAO.md` + `REGRAS-SOM.md` | `preparar.py` → `cenas.js` → `fazer.py` → `entregar.py` |
| copy sem pessoa (manifesto, anúncio animado, abertura) | filme de motion | `REGRAS-MOTION.md` + `REGRAS-SOM.md` | página GSAP renderizada (`moldes/filme-pagina/`) ou After por script (`moldes/after/`) |
| "copia esse vídeo" | cópia fiel | `REGRAS-MOTION.md` regra 42 | referência dissecada efeito por efeito, comparada quadro a quadro (`bin/comparar.mjs`) |

## O que é medido antes de chegar até você

- **Imagem:** texto em cima de texto, rosto coberto, margem, área segura do Reels, leitura (`bin/conferir.py` →
  `CONFERENCIA.md` com folhas de quadros).
- **Som:** cada efeito contra a voz, música contra a voz, LUFS e pico do final (`bin/medir-som.py` → `SOM.md`).
- **Câmera:** gráfico de velocidade (vale ÷ picos vizinhos ≥ 0,25), nada parado (`bin/grafico-velocidade.mjs`,
  `bin/parado.py`).
- **Revisão:** o agente `regulador-video` lê os relatórios e as folhas e dá APROVADO ou REPROVADO com o instante.

## Sons e músicas

Vêm vazios. O motor sintetiza os efeitos quando não há biblioteca. No Mac:

```bash
cd <oficina> && .venv/bin/python bin/sons-do-mac.py
```

monta uma biblioteca inicial com os sons do próprio sistema. Para pôr os seus: `<oficina>/assets/sons/LEIA-ME.md`.

## Suas regras

`<oficina>/MINHAS-REGRAS.md` vale acima das regras do pacote. O Claude escreve nela quando você aprova ou reprova
algo, com a sua frase e a data. Atualizar o plugin nunca mexe nesse arquivo.
