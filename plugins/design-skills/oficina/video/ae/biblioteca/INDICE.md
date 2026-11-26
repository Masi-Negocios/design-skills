# Biblioteca de After Effects — índice

Ler nesta ordem ao receber um pedido de motion:
1. `../REGRAS-AE.md`: as leis dele (câmera e tudo com dois nulos intercalados, centralizar, efeitos reais).
2. `referencias.md`: as referências dissecadas em receita (código de barras mixed media, papel recortado,
   card neon, Dink.ai, pinwheel, reel roxo, reel vertical com HUD).
3. `transicoes-e-morph.md`: match cuts (8 tipos), morph de caminho por script e gambiarras de morph.
4. `gambiarras.md`: truques de montagem (track matte, luz e sombra falsas, vidro, neon, fumaça, gooey,
   partículas, pixelar, HUD, estátua em paralaxe, mármore procedural, pilares) e as expressões para copiar.
4b. `foco-e-textura.md`: os dois tutoriais de 01/10 (foco por Desfoque de lente com degradê radial de mapa;
   texto integrado à textura com Deslocamento turbulento + Mapa de deslocamento + luma matte).
5. `efeitos-1.md`: 120 efeitos (cor, canal, máscara, fosco, utilitário, tempo, ruído, desfoque, controles).
6. `efeitos-2.md`: 266 efeitos (distorcer, perspectiva, estilizar, gerar, simulação, transição, canal 3D,
   texto, imersivo, plugins Deep Glow 2 e Shadow Studio 3, família CC, pseudoefeitos de preset).
7. `efeitos-instalados.txt`: a lista oficial do AE dele (categoria | nome | matchName).
8. `assets.md` e `../assets-livres/` (14 arquivos CC0 com `LICENCAS.md`): estátuas do Met, colunas,
   templos, mármores e HDRI.
9. `../ESTUDO-AE.md`, `ESTUDO-AE-2.md` (câmera e profundidade), `ESTUDO-AE-3.md` (workflow, plugins,
   estátua em paralaxe, marionete, projeto leve).

Armadilhas de script que mais pegam:
- arquivo .jsx só ASCII;
- `in` não pode ser chave de objeto;
- rodar com try/catch gravando o erro num arquivo;
- Adicionar granulação nasce em modo Visualizar;
- pseudoefeitos precisam de `applyPreset` ou de expressão;
- pino de marionete não se cria por script;
- Shadow Studio em plano 3D grande cobre os filhos.

Marcado "(sem fonte conferida)" = testar no AE antes de virar regra.
