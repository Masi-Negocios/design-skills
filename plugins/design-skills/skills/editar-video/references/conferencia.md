# Conferência: achar o defeito antes dele, barato

A revisão antiga era um agente que refazia à mão o que é mecânico: 11 minutos e centenas de milhares de tokens por
vídeo. Agora a máquina faz a parte mecânica em segundos e quem revisa só lê um relatório e abre poucas folhas.

## Reels

```
.venv/bin/python bin/conferir.py projetos/<p>      # o fazer.py já chama
```

`CONFERENCIA.md` tem cinco partes. Ler nesta ordem e parar na primeira que reprovar:

1. **Verificador do motor**: tem de dar "nada encontrado". Ele acusa briga de tween (piscada), texto encostando
   em texto, decoração que sobrou sem o texto, arte invadindo o box, arte ou legenda sobre o rosto, pingue-pongue
   de box, peça antes de o box abrir, box vazio, legenda perdida, que pisca ou que some e volta.
   Proposital se marca com `data-sobre="1"`; o resto se corrige.
2. **Textos da arte** (avisos): margem menor que 90 px, fora da área segura do Reels (y 190 a 1650; 120 px da
   direita na metade de baixo), menos de 1 s na tela, palavra ou número que a fala não diz. Rótulo de interface
   ("SAIBA MAIS", "ligando…") pode; frase e número inventados não.
3. **Som**: resumo do `SOM.md`. "SOM COM DEFEITO" bloqueia; ver `som.md`.
4. **Folhas** (em `projetos/<p>/conferencia/`), no máximo seis imagens:
   - `filme-N.jpg`: o vídeo inteiro a 2 quadros por segundo, com a área segura riscada em vermelho. Procurar:
     peça em cima do rosto, texto que não é branco, box vazio, a mesma linguagem repetida, peça que fica depois de a
     fala acabar, coisa fora das linhas vermelhas.
   - `trocas-N.jpg`: cada entrada, saída e troca de tela em 8 quadros. Procurar: peça que aparece antes da hora,
     some e volta, duas coisas no mesmo lugar, decoração que sobra, legenda atravessando o rosto na troca.
   - `legenda.jpg`: a faixa da legenda a 3 por segundo, de cima para baixo. Procurar: dois blocos juntos, bloco
     cortado, palavra errada (o nome da marca é "cliente de IA").
5. **O que a máquina não vê**: a lista do fim do relatório, mais o pedido dele relido item por item.

Estado que só existe no render (e não na espiada) aparece nas folhas, porque elas saem do mp4 final.

### Quando reprovar

Reprova: qualquer linha do verificador; texto sobre rosto; número ou frase fora da fala; som com defeito; texto
cortado pela borda ou por outro elemento; piscada. Aviso que não reprova sozinho: margem entre 80 e 90 px numa peça
com fundo próprio, rótulo de interface fora da fala.

Uma passada. Corrigiu, roda `fazer.py` de novo e olha só a folha do trecho mexido.

## Filme de motion

A rotina está em `filme-motion.md` (seção Conferência) e na seção 5 de `REGRAS-MOTION.md`: gráfico de velocidade,
`parado.py`, tira de cada corte, áudio, e a lista do que a ferramenta não vê.

## After

`ver.sh` nos instantes de cada corte e de cada leitura, `sonda.jsx` + `medir-camera.py` para o gráfico, e as regras
de `REGRAS-AE.md` conferidas no `.jsx` (uma câmera por trecho, um mundo, dois nulos intercalados, curva em toda chave).

## Revisão por agente (`regulador-video`)

Só quando ele pedir, ou num vídeo-piloto de um formato novo. O agente recebe a pasta do projeto, lê o
`CONFERENCIA.md` pronto e as folhas, e devolve APROVADO ou REPROVADO com instante e arquivo de evidência.
Não refaz medida que a ferramenta já fez e não lê o código do motor.
