---
name: configurar-estudio
description: Prepara as Design Skills nesta máquina, uma vez: cria a casa de quem usa (fichas de marca, leis próprias, acervo), instala a oficina de vídeo e a de carrossel com as dependências e confere se tudo roda. Use quando a pessoa disser "configurar o estúdio", "instalar a oficina de vídeo", "configurar as design skills", "atualizar a oficina", quando uma skill reclamar que falta o `config.json` ou a oficina, e depois de atualizar o plugin.
---

# Configurar o estúdio

O plugin traz o conhecimento (skills, agentes, regras, motor). O que é de quem usa fica FORA dele, para sobreviver às
atualizações. Esta skill monta esse lado, uma vez:

| lugar | o que é | onde |
|---|---|---|
| `<casa>` | fichas de marca, leis próprias, acervo de referências, escolhas de estilo, `config.json` | `~/.claude/design-skills/` |
| `<oficina>` | a oficina de vídeo: motor, regras, moldes, e os projetos, sons e músicas de quem usa | pasta que a pessoa escolhe (padrão `~/oficina-video`) |
| `<carrossel>` | a oficina de carrossel: motor e receitas | pasta que a pessoa escolhe (padrão `~/oficina-carrossel`) |
| `<entregas>` / `<salvos>` | para onde o vídeo pronto é copiado | `config.json` |

O instalador é `${CLAUDE_PLUGIN_ROOT}/scripts/instalar.sh` (se essa variável aparecer sem valor, o caminho do plugin está
na linha "Design Skills" do início da sessão ou na chave `plugin` de `~/.claude/design-skills/config.json`).

## Passo a passo

1. **Diga em três linhas o que vai acontecer** e pergunte só o que muda o resultado (uma pergunta só, com opções):
   - Vai editar vídeo aqui? A oficina de vídeo pede Mac, `ffmpeg` e `node`, baixa o Chromium do render e monta um
     ambiente Python (uns 2 GB no total; a primeira transcrição baixa o modelo do Whisper, mais 1,6 GB). Sem ela, tudo
     o que é design, página, marca e estratégia funciona igual.
   - Vai fazer carrossel panorâmico? (O motor vem; a biblioteca de imagens é de cada marca.)
   - Onde ficam as oficinas e a pasta de entregas, se o padrão não servir.
2. **Confira o que falta antes de instalar** e avise numa linha: `command -v node ffmpeg python3 uv`, `uname -sm`.
   Sem `node`, pare e diga como instalar (`brew install node` ou nodejs.org). Sem `ffmpeg`, a oficina instala e não
   renderiza: diga `brew install ffmpeg`.
3. **Rode o instalador** com o que ela escolheu. Exemplos:

   ```bash
   bash "${CLAUDE_PLUGIN_ROOT}/scripts/instalar.sh"                                  # só a casa
   bash "${CLAUDE_PLUGIN_ROOT}/scripts/instalar.sh" --video                          # + oficina de vídeo em ~/oficina-video
   bash "${CLAUDE_PLUGIN_ROOT}/scripts/instalar.sh" --video ~/Videos/oficina --carrossel --entregas ~/Movies/Entregas
   ```

   `--fontes` copia as fontes do motor para `~/Library/Fonts` (só se ela for usar o After Effects: pergunte antes).
   `--extra` instala profundidade e recorte por IA (torch, uns 2 GB): só se ela pedir. `--salvos PASTA` liga a cópia
   por cliente. A instalação de vídeo leva alguns minutos: rode em segundo plano se ela quiser seguir conversando.
4. **Confira** e mostre o resultado em poucas linhas:
   - `cat ~/.claude/design-skills/config.json`
   - vídeo: dentro da oficina, `.venv/bin/python -c "import numpy, PIL, scipy; print('python ok')"`, `node bin/kit-doc.mjs`
     e `ffmpeg -version | head -1`. No Mac, ofereça `.venv/bin/python bin/sons-do-mac.py` (biblioteca inicial de sons
     com os que já vêm no sistema).
   - carrossel: `ls <carrossel>/motor` e leia para ela o `LEIA-ME-PRIMEIRO.md` em duas linhas.
5. **Feche com o próximo passo**, um só: escolher o estilo da primeira marca (skill `escolher-estilo`: mostra os
   modelos e as referências, explica os dois jeitos de fazer vídeo, pergunta tom, padrão da marca, cor e paleta, e grava
   na ficha) ou já mandar o primeiro trabalho. Para ver tudo o que vem no pacote: "testar as design skills".

## Atualizar

Depois de atualizar o plugin, rode o instalador de novo com as mesmas opções (elas estão no `config.json`): o motor, os
moldes e os estudos são atualizados; `MINHAS-REGRAS.md`, `CONTINUAR-AQUI.md`, `projetos/`, sons e músicas ficam como
estão. Regra do pacote que mudou chega como `REGRAS-*.md.novo` ao lado da que ela já tinha: mostre a diferença e
pergunte se troca.

## Ganchos

O plugin liga quatro ganchos sozinho. Se ela quiser desligar, é no `config.json`:

| gancho | o que faz | desligar |
|---|---|---|
| início da sessão | informa ao Claude onde ficam a casa e as oficinas e qual estilo está salvo | (não gasta nada relevante) |
| pedido de vídeo | lembra do caminho e do estilo escolhidos, de abrir as regras inteiras, medir a câmera e chamar o revisor antes de mostrar | `"gancho_video": false` |
| fim de sessão com interface | pede uma passada para registrar o que a pessoa aprovou ou reprovou | `"aprendizado": false` |

## Complementos que valem instalar (de terceiros, cada um com a sua licença)

Nada disso vem no pacote; as skills daqui citam e funcionam melhor com eles:

- **GSAP oficial** (`greensock/gsap-skills`, MIT): o filme de motion em página e as animações de landing são GSAP.
- **playwright-skill** (`lackeyjb/playwright-skill`, MIT): screenshot em 390/1280/1366/1920 e medição da dobra.
- **yt-dlp** (`brew install yt-dlp`): baixar vídeo de referência.
- **Um conector de geração de imagem e vídeo**, se ela usar (Higgsfield, Magnific ou outro). Geração gasta crédito: pedir antes.
- **Plugin oficial do Figma** para montar anúncio e carrossel editável.
