# Continuar aqui

O diário desta oficina. Cada vídeo ganha uma entrada: o que foi pedido, o comando que roda tudo de novo, o que foi
aprovado ou reprovado e a armadilha do dia. Quem abre a oficina depois de um tempo começa lendo este arquivo.

## Como se trabalha aqui

A skill `editar-video` é a porta de entrada. Reels em três comandos, sem agente:

    .venv/bin/python bin/preparar.py ~/Downloads/IMG_0000.MOV --tema neutro   # → projetos/img0000/BRIEFING.md
    (escrever projetos/img0000/cenas.js: plano no cabeçalho, peças do KIT.md)
    .venv/bin/python bin/fazer.py projetos/img0000                           # verificador → render → montagem → conferência
    .venv/bin/python bin/entregar.py projetos/img0000                        # copia para a pasta de entregas

- `KIT.md` é a cola do motor e das peças (gerada por `node bin/kit-doc.mjs`): ninguém lê `motor.js` nem `kit.js` para planejar.
- `bin/preparar.py` monta o projeto, transcreve, acha rosto, contraste e batidas e escreve o `BRIEFING.md`.
- `bin/fazer.py` é o ciclo inteiro e para antes do render se o verificador acusar; `--som` refaz só o áudio.
- `bin/conferir.py` escreve `CONFERENCIA.md` com as folhas de quadros; `bin/medir-som.py` escreve `SOM.md`.

## Vídeos
