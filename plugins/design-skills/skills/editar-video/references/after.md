# After Effects por script

Antes: `<oficina>/ae/REGRAS-AE.md` inteiro, `REGRAS-MOTION.md`, e `ae/biblioteca/INDICE.md` para saber que
efeito, gambiarra e plugin existem na máquina dele.

## Regra zero: o After é dele

- **Não rodar script no After aberto sem ele pedir.** Ele pode estar trabalhando ou renderizando.
- **Projeto que ele salvou depois de mexer à mão é a fonte.** Copiar o arquivo dele, conferir
  `app.project.file.name`, editar só o pedido com um script pequeno (`editar_vN.jsx`) e salvar com NOME NOVO.
  Nunca remontar pelo gerador por cima. Para saber o que ele mudou: `despejo.jsx` no projeto dele e no gerado,
  e `diff` dos dois textos. O que ele ajusta à mão é gosto dele e volta para a fonte (página, dados).
- Ao trocar uma imagem, reler todo texto que divide a cena com ela.
- Texto que ele pode querer reescrever entra como texto NATIVO, nunca como imagem.

## Como um script roda

`rodar.sh <arquivo.jsx>` (molde em `exemplo-prompt-motion/ae/`): embrulha em `try/catch`, grava o erro e a ETAPA em
`erro.txt` e chama `DoScriptFile` por `osascript`. Sem isso o erro some.

- `.jsx` só ASCII (acento em `\u00xx`); `in` não pode ser chave de objeto; `prompt` é função nativa.
- Toda global que o script lê é declarada nele (variável fica viva no After entre execuções).
- Ternário encadeado sempre com parênteses, ou `if`.
- `layer.setParentWithJump(pai)` para parentear em pai com escala.
- `DoScriptFile` preso sem erro enquanto o After grava quadros: matar o `osascript` e rodar de novo. Render longo
  vai em tarefa de fundo, nunca `nohup … &` no mesmo comando.

## Os dois caminhos

**A. Página → After** (`exemplo-manifesto-motion/ae/`): `exportar.mjs` mede a página (posição, tamanho, linha de base,
cor) e recorta as imagens; `montar.mjs` calcula o mundo único e as chaves dos dois nulos; o `.jsx` monta formas e
textos nativos. Vale quando o filme já existe em página e ele quer o projeto para mexer.

**B. Direto no After** (`exemplo-prompt-motion/ae/`): peças de interface desenhadas em HTML e exportadas como PNG em 2x
(`pranchas/`), filme em `src/NN-*.jsx` (uma cena por bloco), `node montar.mjs [cenas]` junta, `rodar.sh` monta.
Biblioteca de câmera e utilitários: `src/00-lib.jsx`. `node montar.mjs 4,6` monta só as cenas em teste.

## A câmera (o que ele aprovou: "a animação tá perfeita")

- Um mundo só, todas as camadas 3D em z = 0; planos vizinhos lado a lado, planos encaixados um dentro do outro.
  Sem parallax.
- Câmera de um nó (`autoOrient = NO_AUTO_ORIENT`, zoom 2666,67) filha de DOIS nulos com chaves intercaladas: um
  ainda assenta quando o outro já saiu. Zoom é distância (`z = −2666,67 ÷ zoom`).
- Toda chave com `KeyframeEase(velocidade, influência)`: gesto 50% na saída e 90% na chegada, pico cedo em cima
  da batida; tangente espacial zerada (caminho reto). Depois da chegada, uma chave de continuação lenta no mesmo
  sentido.
- Corte = outra câmera com in/out no quadro exato. A que sai termina no pico, a que entra começa no pico, mesma
  velocidade e sentido. A entrada precisa de deslocamento maior que a saída: medir.
- A regra dos dois nulos vale para todo objeto que se move, não só para a câmera.
- Uma frase = UM texto (animador + seletor de intervalo), nunca uma camada por palavra.

- **Câmera por poses** (21/10, works v2, depois de "muito paradão"): `poses([[t, escala, x, y do palco no centro], …], foco)`
  em `works-mba-motion/ae/src/06-pecas-mba.jsx` vira gestos em sino com o pico em cada palavra-chave, sobrepostos, para
  somar ao camK/camKF (`camKF` = zoom em volta de um ponto, a gota). Texto que tem de ser lido enquanto a câmera anda vai
  num nulo preso à tela (`telaFixa`), com uma faixa de papel de borda macia por baixo para o palco passar sob ela.

## Medir e ver

- `ver.sh "t1,t2" [colunas]`: quadros do After nesses tempos numa folha (usa `comp.saveFrameToPng`).
- `sonda.jsx` + `medir-camera.py`: gráfico de velocidade da câmera do After; reprova parada e corte descasado.
- `<oficina>/ae/diagnostico.jsx` (só lê, não muda nada): mídia faltando, expressão com erro e expressão que o
  After desligou depois de um erro, em `diagnostico.txt` ao lado dele. Primeiro passo quando ele disser que o
  projeto "quebrou" ou abriu com aviso: relatar antes de consertar. Roda pelo `rodar.sh`, e só com o ok dele.
  Ainda não rodado no After (escrito em 05/10).
- Rascunho: `aerender -RStemplate "Configurações de rascunho"` (metade da resolução, sem desfoque, 1 min para 44 s).
  É o que vai para ele primeiro. Final 2160² com desfoque: uns 11 min.
- Saída: `-OMtemplate "H.264 - Corresponder configurações de renderização - 40 Mbps"`.

## O que existe e o que não existe na máquina

- Shadow Studio 3 (`PESS3`): só em peça pequena (em plano 3D grande cobre os filhos; ali, Sombra projetada nativa).
- **Deep Glow 2 está sem licença**: não usar. Brilho nativo (`ADBE Glo2`): limite de 0 a 255.
- CC Ball Action some em camada 3D debaixo de câmera: vai numa pré-comp 2D.
- Efeito em forma ou texto é aplicado depois da transformação; máscara em imagem usa coordenada da imagem.
- Pino de marionete não se cria por script.
- Fontes instaladas para o After: Bebas, Montserrat, Anton e as instâncias estáticas `EBGEstatico-*`, `CaveatEstatico-Bold`,
  `InterTightEstatico-*` e `InterEstatico-*` (`~/Library/Fonts`). Fonte variável nova: instância fixa com `fontTools.varLib.instancer`
  e nome de família próprio (molde: `works-mba-motion/ae/instanciar.py <pasta dos ttf variáveis> <saída>`), com o After FECHADO.
- `curso-edicao/motion/ae/svg_para_ae.py` não lê o comando `A` (arco) do SVG: converter o arco em cúbicas antes
  (`arco_em_cubicas` em `works-mba-motion/ae/marca_mba.py`), senão o parser desalinha e quebra no `Z`.
- Presets e plugins dele (Brazu, Flex GUI Pro, BadEdits VHS/StopMotion): `ae/biblioteca/plugins-dele.md`.

## Reels no After

Moldes: `ae/img4412/` (reels inteiro por script: uma camada PESSOA que vira cartão por máscara, rig CAM_A gesto /
CAM_B respiro, frases com animador por expressão nos tempos das palavras) e `ae/img3881/` (vlog: cor quente,
letras que sobem da máscara, brilho atrás do objeto, sombras leves). As regras de `REGRAS-EDICAO.md` e de
`REGRAS-SOM.md` valem igual. O padrão para reels continua sendo o motor v4 (mais rápido); After só se ele pedir.
