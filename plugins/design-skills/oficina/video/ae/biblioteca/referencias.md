# Referências dissecadas (o que cada uma ensina, em receita)

## 1. Reel do código de barras — "projeto absurdo" (IG DdtaQr_O7w7, 38 s, vertical)
Linguagem: **mixed media**. É foto realista (gerada ou de banco) mais motion gráfico em textura de papel, com
grão e vinheta. Cada cena troca de "material": prateleira real, mesa escura, papel quadriculado laranja,
jornal velho, cartão de papel com letra 3D, papel branco e grade azul com nuvens.

| cena | receita |
|---|---|
| produto no centro com **linhas de velocidade radiais** em volta (túnel) | Repetidor em "linha" girando em volta do centro (cópias 40, rotação 9°), escala animada para fora + Desfoque direcional/CC Radial Fast Blur; produto PNG com sombra projetada |
| **scanner com laser vermelho** varrendo produto | PNG do scanner; laser = sólido fino vermelho + Deep Glow + máscara em cone com difusão; linha horizontal descendo em Adicionar |
| **carrossel de produtos** com colchetes de mira e linha vermelha | produtos PNG em fila (nulo pai andando com expo), colchetes = 4 cantos de forma com traço, linha vermelha com glow parada no centro |
| **ano grande "1974"** em fundo de papel quadriculado | fonte condensada itálica; fundo = textura de papel + grade (Grade ou Repetidor) em Multiplicar; zoom lento |
| **jornal velho** caindo na mesa | foto do jornal com Sombra projetada; entra girando com motion blur; câmera faz close com Desfoque da lente (iris) |
| **letra 3D extrudada em cartão de papel** ("CHECKOUT BECAME FASTER") | texto 3D com extrusão (Renderizador Avançado) OU gambiarra: 8–15 cópias do texto deslocadas 1 px em z/y escurecendo = "falsa extrusão" |
| **pop-up de UI sobre foto** ("INVENTORY 36") | cartão de vidro pequeno com sombra, entra com escala e overshoot junto do bip do scanner |
| **grade azul com nuvens e objetos 3D** | fundo de grade técnica + nuvens (PNG/vídeo em Tela) + objetos recortados flutuando com wiggle e profundidade de campo |

**Lição para nós:** o cliente de IA pode ser contada assim, com foto de verdade (estátuas, pilares, escritório) mais
papel e textura mais UI, trocando de material a cada frase.

## 2. Tutorial "como fazer esse estilo" — recorte de papel (IG DdfHFpZpD4C, 1 min 52 s, PT-BR)
O efeito é o de personagem de papel recortado no palito, num cenário de teatro de papel com profundidade.
Passo a passo que ele mostra:
1. Desenho/recorte com **textura de papel** aplicada (antes, no Photoshop). Borda de papel recortado.
2. Cada elemento é uma **camada 3D** separada, com o ponto de âncora na **ponta do palito** (base), para
   girar como boneco de palito.
3. **Rotação X/Y/Z** com expressão **`wiggle(3,10)`**: o boneco balança sozinho.
4. **Luz** (camada de luz, Ponto/Spot) com **"Projeta sombras: Ativado"** nas camadas, e "Aceita sombras" no
   fundo. É a sombra real do papel no cenário.
5. **Câmera** com **profundidade de campo**: distância do foco no personagem, abertura (≈ 52 px no exemplo),
   nível de desfoque 100%. O que está na frente e atrás desfoca.
6. **Paralaxe**: câmera com leve movimentação, elementos em profundidades diferentes (cenário, prédios,
   lixeira na frente).
7. Acabamento que "vende" o papel: **CC Lens** (distorção de lente) mais **Vinheta**, e textura "PAPEL" sobre o
   vídeo.

**Lição:** luz com sombra de verdade e âncora na base, mais wiggle e profundidade de campo, deixam qualquer
recorte com cara de maquete física. Serve direto para **estátuas e pilares do cliente de IA em cenário de papel ou
mármore**.

## 3. Tutorial do card neon — "Fake 3D shader" (IG Dd1tzIgtMeq, 21 s)
Receita em camadas, na ordem que ele lista, para um cartão de UI escuro com borda acendendo em roxo:
1. **Fake 3D shader**: gradiente escuro no cartão simulando volume (mais claro em cima).
2. **Light sweep**: CC Light Sweep passando.
3. **Inner glow**: brilho interno (Estilo de camada "Brilho interno", ou borda desfocada dentro de máscara).
4. **Light sweep** de novo, uma segunda passada mais larga.
5. **Shape layer**: a linha de luz, um traço em U na base e lateral do cartão com Trim Paths.
6. **Glow**: Deep Glow na linha.
7. **Radial fast blur**: CC Radial Fast Blur para "estourar" a luz em raios.

**Lição, que ele mesmo fala:** o efeito bom é a soma de 5 a 7 camadas simples. Saber descrever o que está
"errado" num design é o que salva, não a ferramenta.

## 4. Antes (pins): Dink.ai, fintech pinwheel, reel roxo, reel vertical com HUD
Ver `ESTUDO-AE.md` e `ESTUDO-AE-3.md`.
