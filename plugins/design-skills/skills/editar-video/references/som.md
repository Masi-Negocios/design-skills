# Sound design: como fazer

A lei é `<oficina>/REGRAS-SOM.md` (ler antes). Aqui está o procedimento. Eu não ouço: todo julgamento de som é
medida, e o que eu digo a ele é o que foi medido.

## Reels (a voz manda)

1. **Marcas.** As peças do kit já marcam o próprio som. Depois de escrever o `cenas.js`:
   ```
   node bin/render4.mjs projetos/<p> --verificar       # grava sons.json e eventos.json
   .venv/bin/python bin/medir-som.py projetos/<p>      # SOM.md em ~2 s
   ```
2. **Ler o `SOM.md`** e corrigir pela ordem:
   - *entrada sem som*: troca de tela ou texto que entra calado → `som(t, tipo, vol)` no `cenas.js` (tabela de
     tipos em `REGRAS-SOM.md` regra 1);
   - *NÃO TOCOU*: dois do mesmo tipo a menos de 0,4 s → trocar o tipo de um deles (pop ↔ tick ↔ clique) ou afastar;
   - *INAUDÍVEL*: subir o `vol` da marca (dobrar o `vol` dá +6 dB);
   - *ALTO* ou *ESTOURA*: baixar o `vol`, ou trocar o arquivo em `projetos/<p>/sons-escolha.json`
     (`{ "whoosh": ["biblioteca/whoosh/swoosh-vento-suave.wav"] }`);
   - nunca o mesmo arquivo três vezes seguidas: dar dois ou três por tipo no `sons-escolha.json`.
3. **Música.**
   - Qual: a que ele disser. Sem indicação, perguntar; o `BRIEFING.md` lista as já usadas (não repetir a mesma em
     todos). Comercial: avisar do bloqueio em anúncio pago.
   - Onde começa: `.venv/bin/python bin/batidas.py <faixa> <duração>` dá BPM, batidas e o trecho mais cheio.
     Trocas de tela a até 0,12 s de uma batida, quando não brigar com a fala.
   - Nível: `volume` −24, `abaixa` 6. No `SOM.md`, sob a fala perto de −20 dB da voz; acima de −16 está alta.
4. **Refazer só o som**: `.venv/bin/python bin/fazer.py projetos/<p> --som` (não renderiza a imagem).
5. **Fechar**: `SOM.md` sem apontamento, mix em −14 LUFS e pico ≤ −1 dBTP.

Não lapidar além disso (regra 11: ele não quer preciosismo; quer ouvir os efeitos, a música sem brigar e nada
estourado).

## Filme de motion (a música manda)

1. Trilha antes da animação. Grade medida no áudio: reta ajustada aos ataques do bumbo, fase do primeiro ataque,
   em que batidas o bumbo cai, onde entram bateria e virada.
2. Padrão: só música. Efeito entra em cena de interface (clique, digitação, notificação, check) ou a pedido, baixo
   e pouco. Quando ele PEDE sound design: grave com presença (regra 20a, molde `exemplo-prompt-motion/audio/sound-design.py`).
   Música: três trechos de 12 s para ele ouvir antes da faixa inteira (20c); faixa gerada se mede e se edita (20d,
   `editar-musica.py`). O som do filme se faz por script, não no After (20b). Molde de mix em Python com a biblioteca: `exemplo-prompt-motion/audio/mix.py`.
3. Locução: voz por cima, música abaixando quando ela fala; isolar a voz só com o ok dele (custa crédito).
4. Mix em −14 LUFS, pico até −1 dBTP. Entregar com música, só música (se houver efeitos) e mudo.
5. Ao refazer a câmera, os tempos de batida não mudam. Trilha nova para filme pronto: mesmo BPM, bumbo em toda batida.

## Biblioteca

- `assets/sons/CATALOGO.md`: 91 sons em 12 categorias, com nota de 0 a 100 e os marcados EVITAR (estourado ou
  áspero). `catalogo.json` tem as medidas. `padrao.json` é a escolha por tipo quando o projeto não diz nada.
- Faltou um som: banco livre na internet (ele liberou). Medir antes de usar (clip, pico real, energia acima de
  6 kHz) e guardar em `biblioteca/<categoria>/` com entrada no catálogo.
- Efeito sonoro não se gera. Música só se gera com o ok dele e o custo dito antes.
