# "Vox style" · 8 referências de 05/10/2026

Pedido dele: "é o vox style animation, basicamente é isso que eu procuro", e sobre o Hex Creatives: "esse estilo de
edição é bizarro demais". Vídeos aqui; folhas e falas em `analise/`.

| arquivo | autor | o que é |
|---|---|---|
| `me3sFZCXxlg` 16 s 9:16 | Vane Motion | "How to Animate like MagnatesMedia": Thomas Edison; cena vira foto na mão de um velho (quadro dentro do quadro); "IDIOT" atrás da pessoa |
| `30qXDNYWzzs` 32 s 9:16 | MS Space | Victor Lustig "vendeu" a Torre Eiffel (1925): imagens de cinema geradas, papel com grão, títulos vermelhos dentro da cena, câmera entra no quadro da parede, mural de cortiça com documentos e círculo vermelho desenhado |
| `6ur5We2V_fM` 29 s 9:16 | Denys Zhylin | como a Vox trata matéria de jornal: nunca parada (zoom com desfoque), textura de papel, marca-texto amarelo no que o narrador fala |
| `KtEgj5hMEUk` 21 s 9:16 | Chris Moran | "cutting the curve": ease pesado, segundo objeto como filho do primeiro (mesma velocidade e posição), corte seco no pico da velocidade |
| `qum1ttEUPcE` 14 min | Motion Nerds | "How To Make A Vox Style Video" (Macintosh explained): grade e linhas como moldura, recorte de revista, textura suja, setas com Trim Path + borda áspera, wiggle leve, marca-texto em Color Dodge, corte seco no pico da escala, ruído para amarrar, **Posterize Time 12** |
| `hkuX84lHDa8` 24 min | Bart_VFX | "I recreated Vox Editing Style": **low framerate (comp a 8 qps), no motion blur, textures**; câmera 2 nós 50 mm + nulo "cam control", camadas afastadas em profundidade (miniatura), pico empurrado para a esquerda/direita no gráfico, nulos encadeados (1 pai do 2, 2 pai do 3) por viagem, seta à mão, texto serifado itálico em 3D |
| `mVhEb-4nnhQ` 40 min | Motion Street | "Like Vox": recorte de pessoa com contorno de adesivo, papel amassado, manchete com selo de data vermelho e marca-texto, seta vermelha à mão, retícula, foto de arquivo com rosto borrado, ícones de pessoas |
| `DeGwAnTCJqI` 84 s 16:9 | Hex Creatives | Bernie Madoff: **90 cortes em 84 s (~0,9 s por plano)**; a narração vira texto palavra por palavra dentro da cena (serifa itálica pequena com brilho), ênfase gigante ("65", "2 0 0 8", "TO BE CHOSEN"), mural de fotos em 3D, foto presa com alfinete, nome atrás do recorte, luz vazando e clarão entre planos |

## A receita (o que se repete em todas)

1. **Pouco quadro por segundo, sem motion blur:** Posterize Time 12 (Motion Nerds), comp a 8 (Bart). O Ayman medido dá
   15 (on twos). Movimento em degrau é a assinatura.
2. **Textura em tudo:** papel (liso, amassado, jornal), grade e linhas finas como moldura, ruído/grão amarrando.
3. **Recorte de revista:** pessoa/objeto recortado, às vezes com contorno de adesivo branco ou vermelho, sobre bloco de
   cor ou papel; profundidade de miniatura (camadas afastadas, desfoque).
4. **O narrador aponta:** marca-texto amarelo na palavra que a voz diz, círculo e seta desenhados à mão (traço que se
   revela com borda áspera), etiqueta amarela com o número, selo vermelho de data.
5. **Documento nunca parado:** matéria, print, foto entram em zoom com desfoque e textura de papel.
6. **Texto é cena:** palavra da narração dentro do quadro (serifa itálica pequena) e a palavra-chave gigante, às vezes
   atrás da pessoa.
7. **Câmera:** nulo pai da câmera, curvas "rápido e assenta" e "acelera até o fim", **corte seco no pico da velocidade
   ou da escala** (o segundo plano já nasce com a mesma velocidade). Nulos encadeados, um por viagem.
8. **Ritmo:** Vox explicativo segura 2–4 s por gráfico; o documentário (Hex, Magnates) corta a cada ~1 s.

## Diferença para o meu plano de 05/10 (antes destas refs)

O plano (`videos-historias-ia/01-loja-fechada/PLANO.md`) já tinha a câmera certa (ataque/chegada, troca no pico, corte
no pico da escala), a cadência baixa (15 qps) e a textura. Faltava a camada que é a cara da Vox: o narrador apontando
(marca-texto, círculo, seta, etiqueta), o recorte de revista com contorno sobre papel e grade, o dado em cartão, o
texto da narração morando na cena, e o ritmo de corte mais curto (oito cenas longas viraram ~1,5–2 s por plano).

## Atualização 06/10: o Hex/Madoff tem análise própria

`../hex-madoff/ANALISE.md` (336 quadros vistos a 4 qps + ~300 quadro a quadro; câmera e cortes medidos nos 2.517). Ele **não segue** a receita acima em três
pontos: roda a 30 qps cheios, não tem grão nem papel (preto esmagado em ~4) e corta a cada 0,57 s **na palavra da voz**
(102 de 109 cortes), não na batida. É estilo de documentário de acervo (foto, jornal de TV, dramatização), não de colagem.
