# Moldes de filme de motion

Dois caminhos para o mesmo filme. O exemplo é o mesmo nos dois (11 s, 120 BPM): três ideias num mundo só,
chicote com corte pico com pico, a câmera entrando num ponto e o plano final recuando até o último quadro.

| pasta | caminho | precisa |
|---|---|---|
| `filme-pagina/` | **sem After**: página GSAP renderizada quadro a quadro com desfoque de movimento real | Node + Playwright + ffmpeg |
| `colagem-historia/` | **historinha de papel no After** (estilo colagem): câmera de dois nulos pousa-e-desliza, troca com papel rente à lente em 0,32 s, pessoa de papel que ferve, texto 3D impresso | After aberto + Python |
| `after/` | **com After**: o projeto `.aep` nasce de um script (câmera de dois nulos, curva em toda chave) | After Effects aberto |

## Sem After (`filme-pagina/`)

    cd moldes/filme-pagina
    node servidor.mjs                       # http://127.0.0.1:5900  (espaço toca, setas andam quadro a quadro, g = grade)
    node espiar.mjs b "0,2,4.5,9,13"        # capturas em batidas → capturas/folha.jpg
    BPM=120 T0=0 node ../../bin/grafico-velocidade.mjs "http://127.0.0.1:5900/?render"   # tem de dar APROVADO
    node render.mjs rascunho                # saida/rascunho.mp4 em segundos: é o que se mostra primeiro
    node render.mjs                         # final com desfoque (32–64 amostras por quadro); com audio/trilha.* sai saida/filme.mp4

O filme é `js/filme.js` (planos e tempos em batidas) + `index.html` (os mundos). O motor de câmera é `js/camera.js`:
`.entra()`, `.vai()`, `.sai()`, `.fim()`. Copie a pasta para começar um filme novo.

## Com After (`after/`)

    cd moldes/after
    node montar.mjs                         # junta src/*.jsx em filme.jsx (só ASCII)
    ./rodar.sh filme.jsx                    # monta no After ABERTO e salva exemplo.aep; erro sai com a etapa
    ./ver.sh "0.5,3,6.5,10"                 # quadros do After numa folha
    # gráfico da câmera: ./rodar.sh sonda.jsx && python3 medir-camera.py

`src/00-config.jsx` (tamanho, duração, BPM e fase medidos), `src/01-lib.jsx` (câmera e utilitários, não mexer sem
motivo), `src/10-*.jsx` (as cenas, uma por bloco `if (faz(n))`), `src/99-fim.jsx`. `node montar.mjs 2,3` monta só
essas cenas. Fontes do exemplo: Anton e Montserrat instaladas no sistema (o `instalar.sh` do pacote instala).
Rascunho: `aerender -project exemplo.aep -comp FILME -RStemplate "Configurações de rascunho"`.

Regras dos dois: `REGRAS-MOTION.md` e, no After, `ae/REGRAS-AE.md`.

Som de filme (`som/`): `mix-filme.py` (trilha + efeitos da biblioteca em −14 LUFS), `sound-design.py` (grave com
presença em cada gesto, regra 20a de `REGRAS-SOM.md`) e `editar-musica.py` (laço emendado na batida medida, 20d). São
os scripts reais de um filme: troque os tempos pelos do seu.
