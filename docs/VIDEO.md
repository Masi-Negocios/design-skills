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
