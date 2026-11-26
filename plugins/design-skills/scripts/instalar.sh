#!/bin/bash
# instalar.sh — prepara o que é de quem instala as Design Skills. Pode rodar de novo quando quiser: nada seu é apagado.
#
#   bash instalar.sh                       só a casa (~/.claude/design-skills: marcas, leis, acervo, config.json)
#   bash instalar.sh --video [PASTA]       + a oficina de vídeo (padrão: ~/oficina-video)
#   bash instalar.sh --carrossel [PASTA]   + a oficina de carrossel (padrão: ~/oficina-carrossel)
#
# opções:
#   --entregas PASTA   onde o vídeo pronto é copiado (padrão: ~/Movies/Entregas)
#   --salvos PASTA     arquivo por cliente, opcional (ex.: ~/Documents/Salvos)
#   --extra            instala também torch, transformers e rembg (profundidade e recorte; uns 2 GB de modelos)
#   --fontes           copia as fontes da oficina para ~/Library/Fonts (o After Effects usa as do sistema)
#   --sem-dependencias copia os arquivos e não instala npm, Chromium nem Python (para conferir ou instalar depois)
#
# Na atualização do plugin, rode de novo com as mesmas opções: o motor é atualizado; suas regras, seu diário, seus
# projetos, seus sons e suas músicas ficam como estão. Regra do pacote que mudou chega como `ARQUIVO.novo`.
set -e
AQUI="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; PLUGIN="$(dirname "$AQUI")"
CASA="$HOME/.claude/design-skills"; CONFIG="$CASA/config.json"
VIDEO=""; CARROSSEL=""; ENTREGAS=""; SALVOS=""; EXTRA=0; FONTES=0; DEPS=1

while [ $# -gt 0 ]; do
  case "$1" in
    --video)      if [ -n "$2" ] && [ "${2#--}" = "$2" ]; then VIDEO="$2"; shift; else VIDEO="$HOME/oficina-video"; fi ;;
    --carrossel)  if [ -n "$2" ] && [ "${2#--}" = "$2" ]; then CARROSSEL="$2"; shift; else CARROSSEL="$HOME/oficina-carrossel"; fi ;;
    --entregas)   ENTREGAS="$2"; shift ;;
    --salvos)     SALVOS="$2"; shift ;;
    --extra)      EXTRA=1 ;;
    --fontes)     FONTES=1 ;;
    --sem-dependencias) DEPS=0 ;;
    -h|--help)    sed -n '2,17p' "$0" | sed 's/^# \{0,1\}//'; exit 0 ;;
    *) echo "opção desconhecida: $1 (use --help)"; exit 2 ;;
  esac
  shift
done
caminho() { case "$1" in "~"*) echo "$HOME${1#\~}" ;; /*) echo "$1" ;; *) echo "$PWD/$1" ;; esac; }
[ -n "$VIDEO" ] && VIDEO="$(caminho "$VIDEO")"; [ -n "$CARROSSEL" ] && CARROSSEL="$(caminho "$CARROSSEL")"
[ -n "$ENTREGAS" ] && ENTREGAS="$(caminho "$ENTREGAS")"; [ -n "$SALVOS" ] && SALVOS="$(caminho "$SALVOS")"
command -v node >/dev/null 2>&1 || { echo "falta o Node.js (os ganchos, o render e o instalador usam): https://nodejs.org ou 'brew install node'"; exit 1; }

# ---------------------------------------------------------------------------------------------- 1. a casa
mkdir -p "$CASA/marcas" "$CASA/leis" "$CASA/acervo" "$CASA/design-loop"
[ -f "$CASA/marcas/_modelo.md" ] || cp "$PLUGIN/skills/marca/marcas/_template.md" "$CASA/marcas/_modelo.md"
[ -f "$CASA/LEIA-ME.md" ] || cat > "$CASA/LEIA-ME.md" <<'TXT'
# Sua casa nas Design Skills

Tudo o que é seu fica aqui, fora do plugin, e por isso sobrevive a toda atualização.

- `marcas/<slug>.md`   a ficha de cada marca com que você trabalha (copie `_modelo.md`). A skill `marca` lê daqui.
- `leis/*.md`          o que VOCÊ aprovou ou reprovou. Mesmo nome dos arquivos da base (`composicao.md`, `anti-slop.md`,
                       `movimento.md`, `fontes.md`, `entrega.md`). Valem acima da base do pacote.
- `acervo/`            as referências que você mandou dissecar (skill `dissecar-referencia`).
- `escolhas.json`      o estilo, o tom e a paleta que você escolheu para cada marca (skill `escolher-estilo`); o mesmo
                       conteúdo vai no bloco "Escolhas de estilo" da ficha da marca. `estilos.json` são as SUAS referências.
- `config.json`        onde fica cada oficina e as pastas de entrega. Para desligar os ganchos:
                       `"gancho_video": false` e `"aprendizado": false`.
TXT
echo "✓ casa: $CASA"

# ---------------------------------------------------------------------------------------------- 2. oficina de vídeo
if [ -n "$VIDEO" ]; then
  ORIGEM="$PLUGIN/oficina/video"; mkdir -p "$VIDEO"
  # o motor, os moldes, os estudos e as bibliotecas vêm do pacote; o que é de quem usa não é tocado
  rsync -a --exclude 'REGRAS-*.md' --exclude 'ae/REGRAS-AE.md' --exclude 'MINHAS-REGRAS.md' --exclude 'CONTINUAR-AQUI.md' \
        --exclude 'projetos/' --exclude 'node_modules/' --exclude '.venv/' "$ORIGEM/" "$VIDEO/"
  mkdir -p "$VIDEO/projetos" "$VIDEO/assets/sons" "$VIDEO/assets/musicas"
  for f in MINHAS-REGRAS.md CONTINUAR-AQUI.md; do [ -f "$VIDEO/$f" ] || cp "$ORIGEM/$f" "$VIDEO/$f"; done
  for f in REGRAS-EDICAO.md REGRAS-MOTION.md REGRAS-SOM.md ae/REGRAS-AE.md; do
    if [ ! -f "$VIDEO/$f" ]; then cp "$ORIGEM/$f" "$VIDEO/$f"
    elif ! cmp -s "$ORIGEM/$f" "$VIDEO/$f"; then cp "$ORIGEM/$f" "$VIDEO/$f.novo"; echo "  regra do pacote mudou: veja $f.novo (a sua não foi tocada)"; fi
  done
  echo "✓ oficina de vídeo: $VIDEO"
  if [ "$DEPS" = 1 ]; then
    command -v ffmpeg >/dev/null 2>&1 || echo "  AVISO: falta o ffmpeg (brew install ffmpeg). Sem ele nada renderiza."
    [ "$(uname)" = "Darwin" ] || echo "  AVISO: a transcrição (mlx-whisper), o rosto e o recorte (Vision) e a ponte com After/Premiere são de Mac. Fora dele rodam o render e o som."
    [ "$(uname)" = "Darwin" ] && { xcode-select -p >/dev/null 2>&1 || echo "  AVISO: sem as ferramentas do Xcode (xcode-select --install): rosto e recorte não rodam."; }
    ( cd "$VIDEO" && npm install --silent --no-fund --no-audit && npx --yes playwright install chromium >/dev/null 2>&1 ) \
      && echo "  ✓ Node: playwright, gsap, three e o Chromium do render" || echo "  AVISO: npm install falhou; rode 'npm install' dentro de $VIDEO"
    ( cd "$VIDEO"
      REQ=requirements.txt
      if [ "$(uname)" != "Darwin" ] || [ "$(uname -m)" != "arm64" ]; then grep -v '^mlx-whisper' requirements.txt > .requirements-sem-mlx.txt; REQ=.requirements-sem-mlx.txt; fi
      if command -v uv >/dev/null 2>&1; then uv venv -q --python 3.12 .venv 2>/dev/null || uv venv -q .venv; uv pip install -q -p .venv/bin/python -r "$REQ"
      else python3 -m venv .venv && .venv/bin/pip install -q --upgrade pip && .venv/bin/pip install -q -r "$REQ"; fi
      if [ "$EXTRA" = 1 ]; then
        if command -v uv >/dev/null 2>&1; then uv pip install -q -p .venv/bin/python -r requirements-extra.txt; else .venv/bin/pip install -q -r requirements-extra.txt; fi
      fi ) && echo "  ✓ Python: ambiente em $VIDEO/.venv" || echo "  AVISO: o ambiente Python falhou; veja requirements.txt em $VIDEO"
    ( cd "$VIDEO" && node bin/kit-doc.mjs >/dev/null 2>&1 ) && echo "  ✓ KIT.md gerado a partir do motor" || true
  fi
  if [ "$FONTES" = 1 ] && [ "$(uname)" = "Darwin" ]; then
    mkdir -p "$HOME/Library/Fonts"; n=0
    for f in "$VIDEO"/assets/fontes/*.ttf; do [ -f "$HOME/Library/Fonts/$(basename "$f")" ] || { cp "$f" "$HOME/Library/Fonts/"; n=$((n+1)); }; done
    echo "  ✓ $n fontes novas em ~/Library/Fonts"
  fi
fi

# ---------------------------------------------------------------------------------------------- 3. oficina de carrossel
if [ -n "$CARROSSEL" ]; then
  mkdir -p "$CARROSSEL/assets" "$CARROSSEL/pecas" "$CARROSSEL/saida" "$CARROSSEL/historias"
  rsync -a --exclude 'node_modules/' "$PLUGIN/oficina/carrossel/" "$CARROSSEL/"
  echo "✓ oficina de carrossel: $CARROSSEL"
  if [ "$DEPS" = 1 ]; then
    ( cd "$CARROSSEL" && npm install --silent --no-fund --no-audit && npx --yes playwright install chromium >/dev/null 2>&1 ) \
      && echo "  ✓ Node: playwright e Chromium" || echo "  AVISO: npm install falhou; rode 'npm install' dentro de $CARROSSEL"
    python3 -c "import numpy, PIL, scipy" 2>/dev/null || echo "  AVISO: os scripts de imagem pedem numpy, pillow e scipy (pip install numpy pillow scipy)"
  fi
fi

# ---------------------------------------------------------------------------------------------- 4. config.json
[ -z "$ENTREGAS" ] && ENTREGAS_PADRAO="$HOME/Movies/Entregas" || ENTREGAS_PADRAO=""
PLUGIN="$PLUGIN" VIDEO="$VIDEO" CARROSSEL="$CARROSSEL" ENTREGAS="$ENTREGAS" ENTREGAS_PADRAO="$ENTREGAS_PADRAO" SALVOS="$SALVOS" CONFIG="$CONFIG" node -e '
const fs = require("fs"); const e = process.env;
let c = {}; try { c = JSON.parse(fs.readFileSync(e.CONFIG, "utf8")); } catch {}
c.plugin = e.PLUGIN;
if (e.VIDEO) c.oficina_video = e.VIDEO;
if (e.CARROSSEL) c.oficina_carrossel = e.CARROSSEL;
if (e.ENTREGAS) c.entregas = e.ENTREGAS; else if (!c.entregas) c.entregas = e.ENTREGAS_PADRAO;
if (e.SALVOS) c.salvos = e.SALVOS;
if (c.gancho_video === undefined) c.gancho_video = true;
if (c.aprendizado === undefined) c.aprendizado = true;
c.configurado = c.configurado || new Date().toISOString().slice(0, 10);
fs.writeFileSync(e.CONFIG, JSON.stringify(c, null, 2) + "\n");
console.log("✓ " + e.CONFIG); console.log(JSON.stringify(c, null, 2));'
echo
echo "Pronto. No Claude Code, peça: \"testar as design skills\" para ver o que tem, \"quero ver os estilos\" para escolher a referência e a paleta da sua marca, ou já mande o trabalho."
