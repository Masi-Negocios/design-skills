# Anúncio do Cortex (alexzad0): o som que ele achou "foda" (02/10/2026)

Fonte: a gravação de tela dele, exportada do Fotos para `ad.mp4` (20,9 s; o anúncio vai de 0,5 a 19,8 s). Os
arquivos de apoio:
- camadas separadas com o Demucs em `hastes/`;
- a fala em `palavras.json`;
- o espectrograma em `espectro.png`;
- os quadros em `folha.jpg`;
- as janelas reconhecidas pelo Shazam (shazamio) em `jan/`.

**Correção (02/10):** a primeira leitura deste estudo dizia que o anúncio "não tem música, só sound design de
trailer". Estava errada; ele corrigiu ("tem música sim, tem várias músicas, inclusive conhecidas"). Os "tons em
degraus" do espectrograma eram música, espalhada pelo Demucs entre as camadas de bateria, grave e resto. Lição:
**antes de concluir que não há música, rodar o Shazam em janelas de 5 s da cama sem a voz.**

## O que ele faz (medido)

1. **Duas músicas conhecidas, trocadas na virada da história.**
   - 0,5–6,5 s: "Loser", do Tame Impala, do começo da faixa (o Shazam acha a posição andando 1 para 1: 0,7, 2,2,
     3,7 e 5,2 s). Vai na dor: "Todo editor conhece isso, né? Seis horas travado…".
   - 6,5 s em diante: "Where Have You Been", da Rihanna. Vai na virada: "Pra ela aparecer por poucos segundos, para
     de montar do zero".
   - **A troca vai coberta por um golpe grave:** em 6,55 s a cama baixa e o golpe entra 13 dB acima.
2. **O drop cai quando o produto aparece.** Aos ~11,2 s ("Tipo essa aqui") a imagem troca para o produto; o Shazam
   reconhece ali o trecho do drop da faixa.
3. **A montagem corta na batida do drop.** De 12,1 a 15,9 s os golpes vêm a cada ~0,47 s (128 BPM, o andamento da
   faixa), e as trocas de imagem do "edita, adapta, usa" caem neles.
4. **A música vem alta e grossa.** Na faixa de 200 Hz a 6 kHz a cama fica a −14,7 dB da voz; na faixa larga, a
   +3,6 dB, pelo grave e pelo bumbo das músicas. 95% da energia da cama fica abaixo de 120 Hz.
5. Pouco efeito além da música: golpes graves nas trocas grandes, nenhum som de interface. A marca entra no fim
   (15,9 s) com golpe e cauda.

## O que virou no reels do cliente de IA

- **Opção F** (`som4.py cortex-receita`):
  - "Loser" sem voz no gancho (0–2,9 s);
  - a troca na virada ("Conheça o cliente de IA"), coberta por um golpe grave;
  - o drop de "Where Have You Been" sem voz no "cliente de IA" (3,44 s);
  - a música a −13,9 dB da voz, master em −12,1 LUFS.
- **O que ainda falta:** a montagem cortando na batida do drop. Isso é imagem, e precisa do After, que está com ele.
- **A opção E** (`SOM=trailer`, "sem música, só drone e golpes") saiu da leitura errada e não vale como cópia do
  anúncio.
