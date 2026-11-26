# Premiere por script (01/10/2026, Premiere Pro 2026 26.5.2)

O Premiere não tem "do script" no AppleScript (o After tem). A ponte é um painel CEP invisível que eu instalei:
`~/Library/Application Support/Adobe/CEP/extensions/com.exemplo.ponte/`. Ele abre junto com o Premiere, escuta só em
`127.0.0.1:47823` e roda o ExtendScript que chegar por POST. Para extensão sem assinatura carregar foi ligado o modo de
desenvolvedor do CEP (`defaults write com.adobe.CSXS.<9..13> PlayerDebugMode 1`). Log: `~/Library/Logs/ponte-premiere.log`.

```bash
./pr.sh -e 'app.version'                 # roda código
./pr.sh arquivo.jsx                      # roda arquivo
../.venv/bin/python sessao.py <hastes> <video.mp4> "<nome>" && ./pr.sh _sessao.jsx   # monta a sessão de som
./pr.sh efeitos.jsx                      # efeitos do Premiere por faixa (reverb de estúdio, compressor, ganho)
./pr.sh exportar.jsx                     # exporta o áudio (WAV float, sem master) -> depois audio/v5/master.py
```

## O que funciona (testado)

- **ExtendScript continua vivo na 26.5.2**, mais o QE (`app.enableQE()`): criar projeto, importar, criar sequência,
  adicionar e nomear faixas (`qs.addTracks`, `setName`), pôr clipe (`track.overwriteClip(item, segundos)`), pôr efeito
  de áudio por clipe (`qeItem.addAudioEffect(qe.project.getAudioEffectByName(...))`) e ajustar os parâmetros pelo DOM
  (`clip.components[j].properties[p].setValue(v, true)`), exportar (`seq.exportAsMediaDirect` com preset `.epr`).
- **Os efeitos têm nome em português** (o Premiere está em pt-BR): "Reverberação de estúdio", "Reverberação de
  convolução", "Equalizador paramétrico", "Compactador de banda simples", "Compactador de multibanda", "Limitador
  pesado", "Masterização", "DeEsser", "Aprimorador de voz", "Expansor de estéreo"… (`qe.project.getAudioEffectList()`).
- **Parâmetros são normalizados de 0 a 1** (não em dB/ms). Volume do clipe: 0 dB = 0,1778; nível = 10^((dB − 15)/20).
- Reverberação de estúdio: Tamanho da sala, Decréscimo, Largura, Difusão, Amortecimento, Reflexões anteriores,
  Nível de saída original (seco) e úmido, cortes de baixa e alta.

## Armadilhas pagas

1. **XML do Final Cut importa os arquivos, mas não pôs nenhum clipe nas faixas de áudio** e marcou os arquivos como
   "dois canais mono" (cada som estéreo passou a ocupar duas faixas). Montar por script, importando direto.
2. **`app.newProject` abre outro projeto mas `app.project` continua o antigo.** Fechar o antigo
   (`app.projects[i].closeDocument(0, 0)`) antes de montar.
3. **Clipes que se sobrepõem na mesma faixa se cortam** (`overwriteClip` sobrescreve). `sessao.py` distribui em faixas
   paralelas (Notas 1, Notas 2…): o agente longo deu 36 faixas.
4. Faixa de efeito do master não aparece no DOM: o master (compressor + limitador + −11 LUFS) é feito depois, em
   `exemplo-motion-2/audio/v5/master.py`.
5. O reverb é efeito de CLIPE: a cauda termina quando o clipe termina (as notas já vêm com cauda longa).

## Sessão feita

`exemplo-motion-2/premiere/exemplo_som_v5_sessao.prproj`, sequência "cliente de IA agente longo - som v5" (Marea + narração):
157 sons em 36 faixas, 132 com efeito do Premiere, os 38 de texto secos (receita aprovada). Exportada e masterizada:
`saida/v5/com narracao/3 agente de IA longo v5 - musica A Marea + narracao (mixado no Premiere).mp4`.
Medido contra a versão Python no mesmo volume: grave −2,8 dB, médio +0,6, presença −2,1, brilho −4,3 (o reverb do
Premiere corta mais agudo).

## Sessão do reels do cliente de IA v4 (01/10, noite)

`exemplo-reels-crm/premiere/exemplo_reels_som_v4.prproj`, sequência "cliente de IA reels v4 - som (Premiere)": 332 clipes em 57
faixas.

Fluxo:

1. `som4.py marea hastes` gera os clipes.
2. `sessao.py` monta a sessão.
3. `efeitos4.jsx` aplica o reverb, sem ganho, porque o nível já vem no clipe.
4. `exportar.jsx` exporta, com `SAIDA` definido antes.
5. `exemplo-reels-crm/audio/master4.py` faz o master.

Armadilhas novas:

- O vídeo do After vinha com o áudio antigo embutido, que caiu na faixa Narração. Foi removido por script
  (`clip.remove(0, 0)`).
- `app.newProject` com o projeto velho salvo e depois fechado: o `app.project` passou para o novo.

## campanha da escola de programação (02/10)

`video-colagem/ae/premiere_sessao.py` monta a sessão em cima do mp4 do After (`premiere/colagem_som.prproj`, 183 clipes em
27 faixas); `ae/master.py` faz o master do export. Armadilha nova: o `overwriteClip` encaixa o início do clipe no quadro
da sequência (até ±16,7 ms a 30 qps). Por isso a soma não bate com a mix Python por correlação (agudo deslocado meio
quadro descorrelaciona), mas cada clipe bate 1,00 na posição do quadro. Export direto do Premiere sai com pico real
−0,1 dBTP: o teto vem do master.py (ou de um Limitador pesado a −1 dB no Mix, posto à mão).
