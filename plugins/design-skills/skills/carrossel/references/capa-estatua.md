# Capa: famoso virando estátua

Régua: as capas aprovadas do Altman (`4-formas-gpt` e `var-c-mitos`), Jensen e Dario. O que se reconhece é o ESTILO do
título (faixas) e o rosto virando estátua; o fundo segue a cor da tela 2.

## Receita que funcionou (05/10/2026, v5 aprovada: "Perfeito, mano!")

1. **Foto real** frontal da Wikipédia (`?action=query&prop=pageimages&piprop=original`), recortada em cabeça e ombros,
   enviada ao Magnific (`creations_request_upload` → PUT → `creations_finalize_upload`). Fotos em
   `<carrossel>/assets/refs/famosos/`.
2. **Trocar a pessoa na capa aprovada** — Nano Banana Pro (`mode: imagen-nano-banana-2`, 3:4, 2k, count 2), ref 1 =
   Altman v3 (Magnific `eIKzsXGdqL`), ref 2 = foto real:
   > Edit reference image 1. Replace the man in reference image 1 with the man from reference image 2: use his face,
   > identity, skin tone [óculos, barba, cabelo do lado real]. Keep everything else from reference image 1 exactly the
   > same: the same half marble statue effect on the left side with the same carved curly marble hair and marble ear,
   > the same fine cracks, the same framing, the same head size and centered position, the same upward gaze, the same
   > warm orange light from the right, the same dark sweater and the same plain light grey background. Real
   > photograph, no text.
3. **Corrigir o cabelo do mármore** (a troca traz os cachos do Altman junto) — editar a imagem escolhida com SÓ ela
   como ref, count 1:
   > Edit reference image 1 and keep everything exactly the same: same man, same face, [óculos/barba], same marble
   > statue effect on the face, ear and neck, same fine cracks, same framing, same background, same light. Change only
   > the hair on the marble side (the left side of the image): remove all the carved curls completely and carve the
   > marble hair with exactly his own haircut from the real side: [corte]. Both sides of the head have the same
   > haircut and one continuous outline. No curls anywhere. Real photograph, no text.
   - careca: "This man is bald, so the marble side of his head is bald too: a rounded carved marble scalp … like a
     bald classical Roman portrait bust, matte weathered cream marble with subtle veins and a few fine cracks".
   - se rachar o rosto em linha reta: refazer com "Keep his face exactly as it is … Do not add any straight vertical
     line on the face. Change ONLY the hair".
4. **Escolher** pelo checklist: parece a pessoa · cabelo do mármore = corte real · sem linha reta no rosto · sem rede
   de rachadura · olhos e boca humanos · centralizado.
5. **Recorte**: `images_remove_background`, baixar com `curl -sL --doh-url https://1.1.1.1/dns-query`, salvar o PNG
   CHEIO (1792×2400) como `assets/capas/<nome>.webp` — sem `aparar.py`.
6. **Posição**: `rx -195, ry -181, rw 1451` para todos (mesmo enquadramento da capa do Altman). Medir pela largura da
   cabeça falha com careca.

## Mulher de cabelo longo (08/10/2026, Yamini Rangan)

Mesma receita, com "woman" e o cabelo descrito já no passo 2. O 1º resultado deixou o mármore só no alto da cabeça
(abaixo da orelha o cabelo era real) e rede de rachadura na bochecha. O passo 3 que resolveu, com só a imagem
escolhida como ref: "from the top of the head all the way down past the shoulder, all of it is carved in matte
weathered cream marble with her own long straight haircut… no real hair left on that side" + "the marble skin has
only a few long fine hairline cracks, no web of small cracks on the cheek". Enquadramento -195/-181/1451 serviu igual.

## O que foi reprovado (não repetir)

- Gerar o rosto do zero com a capa como estilo: contamina a identidade (Zuckerberg saiu Altman ruivo, 30/09).
- Pedir "metade estátua" no prompt: pele rachada no rosto todo, "casca de ovo", "doença de pele" (05/10).
- Mosaico de lascas (Voronoi) e borda escura serrilhada na pós: "parece um monte de ovo quebrado" (05/10).
- Foto + busto romano juntados em Python: ficou de perfil, deslocado à esquerda e "continua parecendo ovos" (05/10).
- Cacho de mármore em quem é careca ou tem cabelo liso/curto: "não faz sentido nenhum" (30/09 e 05/10).
- Rosto grande cobrindo a boca com a faixa: a boca fica sempre acima da 1ª faixa (y 888).
- Circuito/fio de cobre no rosto: "tecnologia não é a pegada" (30/09).
