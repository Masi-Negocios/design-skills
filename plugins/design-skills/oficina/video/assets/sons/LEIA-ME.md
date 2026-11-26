# Sua biblioteca de sons

A biblioteca do autor não vem no pacote: ela junta pacotes de terceiros que não podem ser redistribuídos. Sem biblioteca
o motor SINTETIZA cada efeito (`bin/som.py`), então tudo roda com esta pasta vazia. Com som de verdade fica melhor.

## Começar em segundos (Mac)

    .venv/bin/python bin/sons-do-mac.py

Converte os sons que já vêm no macOS (Pop, Bottle, Tink, Glass, Ping, Basso, Funk, o obturador da captura de tela, a
lixeira…) para `biblioteca/<categoria>/*.wav`, escreve o `catalogo.json` e, se ainda não existir, o `padrao.json`. Cobre
`pop`, `tick`, `clique`, `papel`, `erro`, `moeda` e `sucesso`. Para `whoosh`, `impacto` e `riser` o motor continua
sintetizando até você pôr os seus.

## Pôr os seus sons

1. Copie o arquivo para `biblioteca/<categoria>/` (WAV 48 kHz de preferência). Categorias que o motor procura:
   `whoosh`, `pop`, `clique`, `digital`, `papel`, `impacto`, `boom`, `erro`, `sino`, `notificacao`, `riser`.
2. Acrescente uma entrada em `catalogo.json` (`{"sons": [ … ]}`):

       {"arquivo": "biblioteca/whoosh/meu-whoosh.wav", "categoria": "whoosh", "nota": 90, "evitar": false,
        "uso": "troca de tela", "origem": "de onde veio e a licença"}

   O motor pega os três de maior `nota` de cada categoria e alterna entre eles. `evitar: true` tira o som do sorteio.
3. Para fixar a escolha de um tipo de cena, use `padrao.json`:

       {"whoosh": ["biblioteca/whoosh/meu-whoosh.wav"], "pop": ["biblioteca/pop/pop.wav"]}

   Um projeto pode ter o seu `sons-escolha.json` com o mesmo formato, que vale só para ele.

Anote a origem e a licença de cada som: é o que você vai conferir antes de usar numa peça comercial. A régua que o autor
usou para dar nota (pico, ruído de fundo, clip, duração) está em `CATALOGO-do-autor.md`.

## Músicas

`assets/musicas/` é sua também. `analisar.py` mede batida e trechos de uma faixa. Música comercial conhecida serve para
estudo e para vídeo orgânico onde a plataforma licencia; em anúncio pago, use faixa licenciada.
