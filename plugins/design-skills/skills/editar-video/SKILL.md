---
name: editar-video
description: Edição de vídeo de ponta a ponta — reels e anúncio com pessoa falando (legenda, texto, box, cortes de respiro, sound design, música), filme de motion em página GSAP (câmera com gráfico de velocidade, corte na batida), projeto montado no After Effects por script, cópia fiel de referência e colagem 2,5D. Use quando ele mandar um vídeo cru (IMG_*.MOV/.MP4) para editar, pedir "edita esse vídeo", "faz o motion", "faz um filme/manifesto/anúncio animado", "monta no After", "coloca legenda/música/efeito", "o som tá baixo/alto", "troca a música", "copia esse vídeo", ou mandar ajustes numa edição já entregue.
---

# Editar vídeo

Oficina: `<oficina>/`, a pasta que a skill `configurar-estudio` montou (o caminho real está na chave `oficina_video`
de `~/.claude/design-skills/config.json`; sem esse arquivo, rode `configurar-estudio` antes de qualquer coisa).
Rodar tudo de dentro dela. O diário de quem usa é `<oficina>/CONTINUAR-AQUI.md`.

As regras vieram do autor do pacote (o "ele" dos textos): cada uma com a frase de quem reprovou e a data. São o ponto
de partida. O que VOCÊ aprovar ou reprovar entra em `<oficina>/MINHAS-REGRAS.md`, com data, e vale acima delas.
Caminhos como `exemplo-…/`, `projetos/apresentador-…/` ou `video-colagem/` citam projetos do autor que não vêm no
pacote: valem como origem da regra. Os moldes que vêm estão em `<oficina>/moldes/`.

## 0. Usar tudo o que existe (23/10/2026, "de extrema importância")

Um filme de evento saiu com a skill carregada e mesmo assim sem abrir as regras de câmera, sem agente e sem medir:
"parece que você não usou nada do que a gente tem de conhecimento de edição de vídeo". Por isso, antes da primeira
chave e antes de dar opinião sobre um vídeo:

1. Abrir com Read as regras da linha da tabela abaixo, inteiras, e mais `ae/ESTUDO-CAMERA-DELE.md`,
   `ae/biblioteca/INDICE.md` e `MINHAS-REGRAS.md`. Passar o olho no título não conta como ler.
2. Dissecar a referência efeito por efeito (`REGRAS-MOTION.md` 42b) e medir a câmera dela com a mesma régua do nosso.
3. Filme de motion: câmera com o agente `motion`; `regulador-video` antes de mostrar (seção 4).
4. Medir antes de mostrar: gráfico de velocidade, `parado.py`, tiras de cada corte, lado a lado com a referência.
5. Na resposta, dizer quais regras foram abertas e quais agentes rodaram.

## Antes de tudo: o caminho e o estilo de quem pediu

Dois jeitos de fazer vídeo aqui. **Com o After Effects** o acabamento é melhor: o `.aep` nasce de um script e fica
aberto para mexer. **Só com o Claude** é mais fácil e mais rápido (motor de reels e filme em página, renderizados sem
nada da Adobe), e o resultado sai um pouco diferente: mais gráfico, sem lente e sem efeito de plugin. Quem decide é a
pessoa, uma vez, na skill `escolher-estilo`, que também mostra as referências e guarda o estilo, o tom e a paleta na
ficha da marca (bloco "Escolhas de estilo" em `~/.claude/design-skills/marcas/<slug>.md`; o caminho fica na chave
`caminho_video` do `config.json`).

- Marca sem esse bloco para vídeo: rodar `escolher-estilo` antes do primeiro vídeo. Com o bloco: usar o que está
  salvo, dizer em uma linha qual é, e ler o manual e a análise que ele aponta.
- Caminho `claude`: nada de script no After. Vale a coluna "sem After" (motor v4 e `<oficina>/moldes/filme-pagina/`).
  Pedido que só existe no After (colagem de papel, motion de produto): dizer antes o que se perde e qual modelo
  chega mais perto. Nunca prometer acabamento de After por este caminho.
- Caminho `after`: vale a regra zero de `references/after.md` (o After é de quem usa: não rodar script com ele em uso).

## 1. Que trabalho é este

| chegou | é | regras (ler ANTES, inteiras) | como fazer |
|---|---|---|---|
| vídeo cru com pessoa falando | reels / anúncio | `REGRAS-EDICAO.md` + `REGRAS-SOM.md` §1 | `references/reels.md` |
| ajuste numa edição já entregue | reels, versão nova | as mesmas | `references/reels.md` (fim) |
| "o som tá baixo", "troca a música", "não ouço os efeitos" | só som | `REGRAS-SOM.md` | `references/som.md` |
| filme sem pessoa: manifesto, anúncio animado, abertura | filme de motion em página | `REGRAS-MOTION.md` + `REGRAS-SOM.md` §2 + marca | `references/filme-motion.md` |
| "faz no After", "monta no After", `.aep` | After por script | `ae/REGRAS-AE.md` + `REGRAS-MOTION.md` | `references/after.md` |
| "copia esse vídeo", referência para refazer igual | cópia fiel | `REGRAS-MOTION.md` regra 42 | `references/filme-motion.md` (cópia fiel) |
| cenas geradas, colagem, trailer | colagem 2,5D | `REGRAS-MOTION.md` 31–38 | `references/filme-motion.md` (colagem) |
| vídeo só para eu ver ou analisar | referência | — | skill `assistir-video` |

### Estilo do filme (decidir junto com o tipo)

O tipo diz COMO produzir; o estilo diz como a câmera anda, como uma cena vira a outra, o ritmo e o acabamento. Cada
estilo tem o seu manual (ler inteiro antes de planejar) e um projeto aprovado que serve de molde.

| estilo | quando | manual | molde / projeto aprovado |
|---|---|---|---|
| **colagem de papel (historinha narrada)** | história real contada por voz, 16:9, papel impresso 2,5D, "Vox style" | `references/estilos/colagem-historia.md` | `<oficina>/moldes/colagem-historia/` |
| **motion SaaS** | marca/produto sem pessoa, interface, bola/orbe, morph, 9:16 | `references/estilos/saas-interface.md` | `<oficina>/moldes/after/` |
| **reels com pessoa falando** | vídeo cru dele ou de cliente | `references/reels.md` + `<oficina>/referencias/reels-preenchimento/ANALISE.md` | os seus em `<oficina>/projetos/` |

A lista inteira, com os modelos, as referências já estudadas, as prévias e os links, é o catálogo
`<plugin>/estilos/estilos.json`, que a skill `escolher-estilo` mostra para a pessoa escolher.

Estilo novo que ele aprovar ganha o próprio arquivo em `references/estilos/` (o que deu certo com números, o que foi
reprovado com a frase dele) e uma linha aqui. Câmera e transição de um estilo não migram para o outro sem ele pedir.

Os quatro arquivos de regra moram em `<oficina>/` e são a lei: tudo ali saiu da boca do autor, com data. Esta
skill e as referências dizem COMO fazer; quando divergirem, vale o arquivo de regra.

## 2. Leis do processo (valem para qualquer vídeo)

1. **Regras primeiro.** Ler o arquivo do tipo antes de planejar. Nunca ler `motor.js` nem `kit.js` para planejar:
   a cola é `KIT.md` (gerada por `node bin/kit-doc.mjs`).
2. **Sozinho e em sequência.** Sem fork e sem agente por conta própria: um vídeo por vez, respostas curtas. Agente
   só quando ELE pedir (seção 4). Cinco planejadores em paralelo travaram 50 min; o revisor torrou 300 mil tokens.
3. **O primeiro filme inteiro vai para ele o quanto antes.** Polimento é v2. Segurar a entrega esperando revisão
   foi bronca ("achei que você era rápido").
4. **Medir em vez de olhar.** Verificador, `conferir.py`, `medir-som.py`, `grafico-velocidade.mjs`. Eu não ouço
   nem vejo movimento: o que garante é o número e a folha de quadros.
5. **Nada inventado.** Texto que a fala não diz, número, prazo, nome de cliente: vira pergunta para ele. Juntar
   as perguntas e seguir com tudo o que não depende da resposta.
6. **Crédito.** Imagem pode (rascunho barato antes do final). Efeito sonoro nunca é gerado. Música e voz isolada
   só com o ok dele e o custo dito antes.
7. **Regra nova de quem usa entra em `<oficina>/MINHAS-REGRAS.md` na hora**, com a frase e a data; se for mecânica, vira checagem
   (`verificar()` do motor, `conferir.py`, `medir-som.py`, `grafico-velocidade.mjs`).
8. **Entrega.** Reels: `bin/entregar.py` (copia para `<entregas>/<dia>/NOVOS/` e, se houver, `<salvos>/<cliente>/reels/<assunto>/`;
   as duas pastas estão em `config.json`). Filme: `<salvos>/<cliente>/filmes/<formato> <nome curto>/` (`16x9`, `9x16`, `1x1`; SEM data no nome),
   versão nova com sufixo `v2` na mesma pasta. Dizer o caminho, o
   que mudou e o que depende da decisão dele.

## 3. Ferramentas (todas em `<oficina>/bin/`)

| comando | faz | leva |
|---|---|---|
| `.venv/bin/python bin/preparar.py <video>` | projeto + transcrição + corte + rosto + contraste → `BRIEFING.md` | ~2 min |
| `node bin/kit-doc.mjs` | regenera `KIT.md` (rodar depois de mexer no kit) | 1 s |
| `.venv/bin/python bin/fazer.py projetos/<p>` | verificador → render → montagem → conferência | ~2–3 min |
| `… fazer.py projetos/<p> --som` | refaz só som + montagem + conferência | ~1 min |
| `.venv/bin/python bin/conferir.py projetos/<p>` | `CONFERENCIA.md` + folhas de quadros + `SOM.md` | 10–40 s |
| `.venv/bin/python bin/medir-som.py projetos/<p>` | nível de cada efeito e da música contra a voz | 2 s |
| `.venv/bin/python bin/entregar.py projetos/<p>` | copia o final para EDITADOS e Salvos, versiona o anterior | 1 s |
| `node bin/grafico-velocidade.mjs <url>` | gráfico de velocidade da câmera de um filme em página | ~20 s |
| `python bin/parado.py <mp4>` | trechos quase parados no vídeo pronto | ~10 s |
| `node bin/comparar.mjs <ref> [cópia]` | página (5880): referência e cópia no mesmo relógio, cenas pelos cortes reais, quadro a quadro, diferença/cebola/cortina/lupa, curva da diferença por quadro | abre em ~2 s |
| `node bin/comparar.mjs <ref> --cenas` | tabela das cenas da referência (corte do ffmpeg), sem abrir nada | ~2 s |
| `node bin/comparar.mjs <ref> <cópia> --dif [--desloc N]` | diferença média por cena e os 10 piores quadros, em texto | ~1 s |
| `node bin/animatic.mjs <url do storyboard>` | o storyboard tocando (`ferramentas/animatic/`) vira MP4 com a música, 540×960 (`--inteiro` 1080×1920) | ~30 s para 38 s |

## 4. Agentes (filme de motion: `regulador-video` antes de mostrar; os outros a pedido dele)

**Câmera sem agente quando já existe molde** (11/11: "esse agente toma muito crédito… movimento de câmera é algo simples, não é algo que tem que ser tão pensado… 302k de token"). Estender ou ajustar uma câmera que já tem `camera_plano.py` (do mesmo vídeo ou de um molde aprovado) eu faço direto: mexo na lista de gestos, rodo o script e confiro a medida (vale ÷ picos ≥ 0,25, sem parada, sem vai e volta). O `motion` fica para câmera nova e complexa, e com prompt curto.

| agente | entra quando | recebe | devolve |
|---|---|---|---|
| `planejador-video` | ele quer ideias de inserção antes de eu editar, ou há vários vídeos | `BRIEFING.md` + `KIT.md` | o cabeçalho-plano do `cenas.js` |
| `executor-video` | plano aprovado e ele quer paralelo | o plano | `cenas.js`, filme, `CONFERENCIA.md` |
| `sonoplasta-video` | "cuida do som", troca de música, efeitos que não se ouvem | `SOM.md` + `REGRAS-SOM.md` | marcas, níveis e música ajustados, `SOM.md` limpo |
| `regulador-video` | ele pede revisão independente | `CONFERENCIA.md` + folhas | APROVADO / REPROVADO com instante e evidência |
| `motion` | câmera ou coreografia de um filme | `REGRAS-MOTION.md` + o filme | o código da câmera, medido |
| `engenheiro-de-prompt` | qualquer geração de imagem, vídeo ou música | o pedido + referências | prompt, modelo e custo |

No máximo dois ao mesmo tempo, sempre agente novo com prompt enxuto (nunca fork). O prompt leva só: a pasta do
projeto, o que fazer, o que já foi decidido e o limite ("não leia motor.js nem kit.js; leia KIT.md"). O relatório
do agente não chega a ele: eu repasso o que importa.

## 5. Onde está cada conhecimento

- Regras dele: `REGRAS-EDICAO.md`, `REGRAS-MOTION.md`, `REGRAS-SOM.md`, `ae/REGRAS-AE.md`.
- Peças e API do motor: `KIT.md`. O molde de cena está no fim de `KIT.md`.
- Sons: a biblioteca é sua (`assets/sons/`, ver `assets/sons/LEIA-ME.md`); sem ela o motor sintetiza. A régua de notas
  do autor está em `assets/sons/CATALOGO-do-autor.md`.
- After: `ae/biblioteca/INDICE.md` (efeitos, gambiarras, transições, plugins dele) e `ae/ESTUDO-AE*.md`.
- Marca (paleta, tipo, o que é proibido): skill `marca`, `<casa>/marcas/<cliente>.md`.
- Movimento em geral (curvas, colagem 2,5D, armadilhas): `<plugin>/skills/gosto-design/references/movimento.md`.
- Moldes de filme: `<oficina>/moldes/filme-pagina/` (página GSAP, sem After), `<oficina>/moldes/after/` (o mesmo
  filme por script) e `<oficina>/moldes/colagem-historia/` (história narrada em papel).
