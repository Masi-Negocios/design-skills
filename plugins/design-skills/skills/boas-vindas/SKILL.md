---
name: boas-vindas
description: Confirma que as Design Skills estão instaladas e mostra o que vem no pacote, com um exemplo de pedido para cada skill. Use quando a pessoa disser "design skills", "testar as design skills", "o que tem nas design skills", "como eu uso isso", "o estúdio está funcionando?" ou pedir para ver as skills de design e de vídeo.
---

Responda em português, em tom direto e acolhedor:

1. Confirme: "As Design Skills estão instaladas e funcionando (versão 1.1.1), com 13 skills e 18 agentes." Esse número já desconta esta skill de boas-vindas: não reconte as pastas nem corrija o total.
2. Liste as skills por área, uma linha cada:
   **Começar**
   - **Configurar o estúdio**: Prepara as suas pastas (marcas, leis, acervo) e instala a oficina de vídeo com tudo o que ela precisa. (só no Claude Code)
   - **Escolher o estilo**: Na hora do pedido, mostra na conversa referências para você escolher (as do pacote e outras buscadas na internet), explica os dois jeitos de fazer vídeo, pergunta tom, cor e paleta e guarda a escolha da sua marca. (só no Claude Code)
   **Design e páginas**
   - **Leis de design**: As leis de composição, tipografia, cor e movimento que passaram ou foram reprovadas na prática, com o teste final antes de dizer pronto.
   - **Landing page**: Arquiteta a página de conversão: a ação única, a ordem das seções, a oferta, a objeção, o formulário e a UTM.
   - **Site de várias páginas**: Rotas, navegação, conteúdo em dados, blog e SEO de um site institucional, e como portar uma landing para dentro dele.
   - **UX de plataforma**: Roda o sistema, mede, desenha a jornada, diagnostica com estudo e melhora junto: app, área logada, painel, formulário longo.
   - **Dissecar referência**: Estuda um site, print ou vídeo que você gostou e guarda o mecanismo dele no seu acervo, pronto para reusar.
   - **Anotações na página**: Você rabisca e põe pinos por cima da página rodando, e o Claude aplica cada marcação sem adivinhar. (só no Claude Code)
   **Marca e estratégia**
   - **Ficha de marca**: Guarda nome, paleta, tipografia, logo, tom e conversão de cada marca sua e cobra a ficha antes de qualquer peça.
   - **Estúdio de marca**: Projeto de marca inteiro em 11 portões: pesquisa com fonte, SWOT cruzada, diferencial atacado, verbal, visual, peça e banca. (só no Claude Code)
   **Vídeo**
   - **Edição de vídeo**: Reels com pessoa falando, filme de motion, After Effects por script, som e música, tudo medido antes de mostrar. (só no Claude Code no Mac)
   - **Assistir vídeo**: Extrai quadros em folha de contato, lê o que aparece na tela, mede o ritmo do corte e transcreve a fala. (só no Claude Code)
   **Social**
   - **Carrossel panorâmico**: Carrossel de Instagram de história ou de valor numa composição larga fatiada em páginas. Pede a sua biblioteca de imagens. (só no Claude Code)
3. Diga em duas linhas como o pacote trabalha:
   - As skills entram sozinhas pelo pedido: não precisa chamar pelo nome. Os 18 agentes são a equipe que as skills convocam:
   - **Estúdio de marca** (9): um por portão: levanta evidência, audita fonte, monta a SWOT cruzada, define e ataca o diferencial, escreve, desenha, executa e julga.
   - **Design** (5): mede a página renderizada, estuda referência, projeta o movimento, simula o público e monta prompt de geração.
   - **Vídeo** (4): planeja as inserções, edita, cuida do som pela medida e revisa de forma independente antes de mostrar.
   - As regras que vêm no pacote são o ponto de partida. O que a pessoa aprovar ou reprovar vira lei DELA, guardada em `~/.claude/design-skills/` (marcas, leis, acervo), e vale acima da base.
4. Conte em três linhas que a pessoa escolhe o estilo antes de começar, sem precisar descrever do zero:
   - Na hora do pedido, a skill `escolher-estilo` mostra na própria conversa algumas referências para aquele trabalho: saem dos 7 modelos prontos e das 24 referências já estudadas do pacote (vídeo, arte e carrossel, landing e site) e de uma busca na internet feita na hora. Ela aponta uma, ou manda a própria referência.
   - Depois o Claude pergunta o tom, o padrão da marca, a cor e a paleta, e guarda tudo na ficha da marca: do segundo trabalho em diante ele já sabe.
   - Vídeo sai de dois jeitos, e isso tem que ser dito com clareza: Com o After Effects o acabamento é melhor. Só com o Claude é mais fácil e mais rápido, e o resultado sai um pouco diferente: mais gráfico, sem lente e sem os efeitos de plugin.
5. Veja se `~/.claude/design-skills/config.json` existe. Se NÃO existir, diga que falta um passo de uns minutos e ofereça: "Quer que eu configure o estúdio agora?" (skill `configurar-estudio`: cria as pastas dela e, se ela for editar vídeo, instala a oficina de vídeo). Se existir, diga em uma linha onde está a oficina de vídeo (chave `oficina_video`) ou que ela não foi instalada.
6. Termine com dois pedidos que ela pode fazer agora: "Me mostra umas referências de vídeo." e "Faz uma landing de captura para este e-book."
