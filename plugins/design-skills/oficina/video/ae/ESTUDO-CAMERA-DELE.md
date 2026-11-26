# O jogo de câmera dele, medido no projeto que ELE montou (05/10/2026)

Fonte: `~/Documents/Projeto sem título cópia.aep` (despejo em `<oficina>/desafios/atendente/ae-projeto.json`), comp
"Composição 2". Rig: `Nulo 2` → pai de `Camera Control` → pai da `BRAZU Camera`. As 53 mudanças de posição e escala dos
dois nulos, com a curva calculada do ease de cada chave (velocidade + influência):

1. **Sobreposição:** 39 de 53 movimentos começam antes de o anterior acabar; posição e escala em nulos diferentes.
2. **Duas curvas:** ATAQUE (saída 17, chegada 72–100: pico a 8–17% do tempo, 2,2–2,9× a média) e CHEGADA (saída 89–100,
   chegada 11–29: pico a 80–92%). S equilibrado (33/33) só no começo do filme.
3. **Passagem no pico:** um nulo termina em CHEGADA quando o outro começa em ATAQUE (13,3–14,7 s: pico a 86% no Camera
   Control, 17% no Nulo 2). A velocidade troca de nulo e a costura some.
4. **Corte em movimento:** posição salta milhares de px em 1 quadro e segue com a mesma velocidade (31,50→31,52 s:
   2.134 px, 132 px/s dos dois lados), às vezes com orientação nova (34°) no mesmo quadro.
5. **Escala é a viagem:** Camera Control de 233 a 65 em 0,25 s, até 11 e de volta a 386 (35×).
6. Gesto típico: 1,0 s (0,12–3,9), pico a 43% do tempo, pico = 2× a média. Rig parado 25% do tempo (nas leituras).

Aplicado em `videos-historias-ia/01-loja-fechada/camera-plano.py` (A = 17/75, C = 90/20, S = 60/72; corte de mergulho
casando a taxa de expansão vz/(D−z) do que cobre a lente nos dois lados).
