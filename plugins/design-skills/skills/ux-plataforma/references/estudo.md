# Estudo de UX para plataformas

Base teórica da skill `ux-plataforma`. Montado em 08/10/2026 para uma plataforma de vagas (da escola de programação), a pedido
dele: "um estudo bem parrudo sobre UX, jornada do usuário, para montar algo fácil de usar, agradável e que não seja
pesado". Cada regra tem fonte no fim do arquivo. Onde a fonte é fraca ou secundária, está escrito.

Plataforma aqui quer dizer produto que a pessoa usa para fazer uma tarefa e volta para fazer de novo: sistema de
vagas, painel, área logada, CRM, app. Landing tem uma conversão só e vive na skill `landing`.

---

## 1. O que se mede numa plataforma

Uma plataforma é boa quando a pessoa termina a tarefa dela com pouco esforço e volta. A ISO 9241-11 define
usabilidade como o quanto um produto deixa uma pessoa atingir um objetivo com eficácia, eficiência e satisfação num
contexto de uso. Traduzindo para o que dá para medir no navegador:

| medida | como medir aqui |
|---|---|
| a tarefa termina? | percorrer a jornada por script até o estado de sucesso |
| quanto custa | toques, teclas digitadas, telas roladas, campos obrigatórios, decisões na primeira dobra |
| onde trava | erro de validação, estado vazio sem saída, botão fora do alcance, texto que não se lê |
| como termina | o que aparece no fim da tarefa e qual o próximo passo oferecido |

A pergunta de toda análise é "o que esta pessoa veio fazer e quanto isso custou para ela", tela por tela.

---

## 2. Jornada do usuário

Método completo em `jornada.md`. O essencial, pela Nielsen Norman Group (NN/g):

- Um mapa por ator. Contratante e candidato são mapas diferentes, mesmo que usem a mesma tela.
- Cada mapa tem: ator, cenário com expectativa, fases, e em cada fase as ações, os pensamentos e a emoção, e no
  fim as oportunidades.
- O mapa nasce de observação (aqui: a jornada percorrida de verdade no navegador), nunca de suposição.

Duas leis mandam no desenho da jornada:

- **Pico e fim (Peak-End Rule, Kahneman):** a pessoa julga a experiência pelo momento mais intenso e pelo fim, quase
  sem fazer média do resto. O fim de cada tarefa (publicou, candidatou, enviou proposta) precisa ser desenhado de
  propósito. O post da startuxdesign dá dois exemplos: a Uber mostra o tempo de chegada assim que o pedido é feito, e
  apps de caloria mandam lembrete no fim do dia.
- **Gradiente de objetivo (Goal-Gradient, Kivetz et al. 2006):** quanto mais perto do fim, mais a pessoa acelera.
  Mostrar progresso real ("faltam 2 de 5") ajuda a terminar. Barra que começa já andada também funciona, desde que
  seja honesta.

---

## 3. As leis, agrupadas pelo que governam

Definições do Laws of UX (Jon Yablonski). A coluna "na plataforma" é a aplicação; "erro comum" é o que a gente
encontra em produto real.

### 3.1 Decidir

| lei | o que diz | na plataforma | erro comum |
|---|---|---|---|
| **Hick** | o tempo de decisão cresce com o número e a complexidade das escolhas | uma ação primária por tela; caminhos secundários com peso visual menor | herói com 2 botões + card com mais 4 caminhos para o mesmo destino |
| **Excesso de escolha** | muita opção sobrecarrega | filtros escondidos atrás de "Filtrar" até a pessoa pedir | formulário de filtros inteiro antes do primeiro resultado |
| **Tesler** | toda tarefa tem uma complexidade que não some, só muda de lugar | o sistema absorve a complexidade (preenche, sugere, importa) em vez de passar para a pessoa | pedir orçamento mínimo e máximo em dois campos quando uma faixa pronta resolve |
| **Navalha de Occam** | entre soluções iguais, a de menos suposições | tirar elemento até a tela parar de funcionar, e voltar um | badge, selo e ícone em tudo |
| **Pareto** | ~80% do efeito vem de ~20% das causas | desenhar primeiro as 2 ou 3 tarefas que quase todo mundo faz | dar o mesmo peso para a tarefa rara |
| **Divulgação progressiva** (NN/g) | mostrar o essencial e deixar o avançado para depois | "Mais filtros", "Ver detalhes", passos | todas as opções avançadas na tela inicial |

### 3.2 Lembrar

| lei | o que diz | na plataforma | erro comum |
|---|---|---|---|
| **Miller** (com a correção) | Miller (1956) falou em 7±2 itens; Cowan (2001) mostrou que o limite real fica perto de 4 blocos quando não dá para agrupar | agrupar informação em blocos com sentido (chunking): salário, local e modelo juntos; telefone em grupos | limitar menu a 7 itens "por causa de Miller". A NN/g lembra que menu é reconhecimento, não memória: o que importa é agrupar bem |
| **Reconhecer em vez de lembrar** (heurística 6 de Nielsen) | mostrar as opções em vez de exigir que a pessoa se lembre | chips com o que está filtrado, histórico, "continuar de onde parou" | campo livre onde uma lista resolveria |
| **Zeigarnik** | tarefa interrompida é mais lembrada que tarefa terminada | perfil incompleto mostrado como "faltam 2 passos", com volta direta ao ponto | aviso genérico "complete seu perfil" em todas as páginas, sem dizer o que falta |
| **Posição serial** | primeiro e último itens de uma série são os mais lembrados | ação mais usada na primeira ou na última posição da barra | item importante no meio de uma lista longa |

### 3.3 Agir e tocar

| lei | o que diz | na plataforma | erro comum |
|---|---|---|---|
| **Fitts** | o tempo para acertar um alvo depende da distância e do tamanho dele | botão principal grande e perto do polegar; ação destrutiva longe da principal | botão principal pequeno no topo da tela do celular |
| **Tamanho de alvo** | WCAG 2.2: 24×24 px é o mínimo (AA, 2.5.8); 44×44 px é o recomendado (AAA, 2.5.5) e é o número da Apple; Material pede 48dp e 8dp entre alvos | 44×44 px para tudo que se toca no celular, inclusive ícone (o ícone pode ser menor, a área de toque não) | link de texto de 18px de altura como única saída |
| **Limiar de Doherty** | produtividade sobe quando o sistema responde em menos de 400 ms | resposta otimista (marca salvo na hora e confirma depois), esqueleto no lugar do conteúdo | tela parada sem sinal enquanto a API responde |
| **Tempos de resposta** (Nielsen, 1993, revisto em 2010) | 0,1 s parece instantâneo; 1 s mantém o fluxo de pensamento; 10 s é o limite da atenção | até 1 s: nada; de 1 a 10 s: esqueleto ou indicador; acima de 10 s: progresso com estimativa | spinner solto para tudo |
| **Triângulo de intenção** (menu aim, Ben Kamens sobre o menu da Amazon, 2013) | ao ir na diagonal de um item até o submenu, o cursor passa por outros itens; o menu não deve trocar enquanto o cursor estiver dentro do triângulo entre ele e as bordas do submenu | todo menu que abre por hover no desktop usa o triângulo, ou abre por clique | submenu que fecha quando a pessoa passa pelo item de baixo (é o reel da oversightstudio) |

### 3.4 Perceber

| lei | o que diz | na plataforma | erro comum |
|---|---|---|---|
| **Proximidade** | o que está perto parece do mesmo grupo | rótulo colado no campo dele; espaço maior entre grupos do que dentro do grupo | espaçamento igual em tudo |
| **Região comum** | o que divide uma área com borda forma um grupo | card agrupa uma vaga; seção com fundo agrupa filtros | card dentro de card dentro de card |
| **Similaridade** | o que parece igual é lido como igual | a ação primária tem sempre a mesma cor e forma em todo o produto (post da startuxdesign: mesma cor para todo CTA) | link, botão e tag com a mesma aparência |
| **Conexão uniforme** | o que está ligado visualmente parece relacionado | linha ligando os passos de um fluxo | passos soltos sem ordem visível |
| **Prägnanz** | a pessoa lê a forma mais simples possível | layout que se entende de longe | composição que só se entende de perto |
| **Von Restorff** | o diferente é o lembrado | um elemento destacado por tela (a ação principal) | cinco selos coloridos antes do título da vaga: nenhum se destaca |
| **Atenção seletiva** | a pessoa só vê o que tem a ver com o objetivo dela | o que importa entra no caminho do olho, não numa faixa que parece anúncio | aviso importante em formato de banner (cegueira de banner) |

### 3.5 Sentir e voltar

| lei | o que diz | na plataforma |
|---|---|---|
| **Estética-usabilidade** | o que é bonito parece mais fácil de usar | beleza compra tolerância, mas também esconde problema em teste com usuário. Medir, não confiar na impressão |
| **Pico e fim** | ver seção 2 | fim de tarefa desenhado; pico positivo (a primeira proposta recebida, a primeira resposta da empresa) |
| **Fluxo** | imersão total quando desafio e habilidade se encontram | tirar interrupção do meio da tarefa (modal, banner, pop-up) |
| **Parkinson** | a tarefa se estende até ocupar o tempo disponível | autocompletar, valores sugeridos, importar do LinkedIn |

### 3.6 Expectativa

| lei | o que diz | na plataforma |
|---|---|---|
| **Jakob** | as pessoas passam a maior parte do tempo em outros sites e esperam que o seu funcione igual | plataforma de vagas segue o que LinkedIn e Indeed ensinaram: lista com detalhe ao lado no desktop, salvar, alerta, candidatura curta |
| **Modelo mental** | a pessoa usa o que acha que sabe sobre o sistema | nome das coisas igual ao que a pessoa fala ("candidatura", não "aplicação") |
| **Paradoxo do usuário ativo** | ninguém lê manual, já sai usando | ajuda dentro da tela, no momento certo; nada de tutorial na entrada |
| **Postel** | aceitar com tolerância, devolver com rigor | aceitar telefone com ou sem máscara, salário com ou sem ponto; devolver sempre formatado |

---

## 4. As 10 heurísticas de Nielsen aplicadas a plataforma

| # | heurística | o que conferir |
|---|---|---|
| 1 | visibilidade do estado do sistema | a pessoa sabe se salvou, se enviou, se está carregando, em que passo está |
| 2 | o sistema fala a língua da pessoa | termos do público, datas e moeda no formato brasileiro, nada de markdown cru na tela |
| 3 | controle e liberdade | desfazer, voltar sem perder o que digitou, cancelar candidatura |
| 4 | consistência e padrões | o mesmo componente com o mesmo nome e o mesmo visual em toda tela; títulos com a mesma caixa e o mesmo alinhamento |
| 5 | prevenção de erro | campo certo para cada dado (data, moeda, telefone), limite visível, confirmação só no que é destrutivo |
| 6 | reconhecer em vez de lembrar | filtros ativos em chips, histórico, sugestões |
| 7 | flexibilidade e eficiência | atalho para quem volta (alerta salvo, candidatura com um toque usando o perfil) |
| 8 | estética e minimalismo | cada elemento compete com os outros por atenção; o que não ajuda a tarefa sai |
| 9 | ajudar a reconhecer e corrigir erros | mensagem com a causa e a saída, no campo, em linguagem comum |
| 10 | ajuda e documentação | dica curta onde a dúvida aparece |

---

## 5. Celular primeiro

### 5.1 Como as pessoas seguram o celular
Steven Hoober observou 1.333 pessoas usando celular na rua, em aeroporto e em transporte (2013): 49% com uma mão só,
36% segurando com uma e tocando com a outra, 15% com as duas. A pegada muda o tempo todo. A consequência prática é
que o meio e a parte de baixo da tela são os lugares mais fáceis de alcançar com o polegar, e o canto de cima é o mais
difícil. (Os números são de 2012/2013, com celulares menores; o livro dele de 2022, "Touch Design for Mobile
Interfaces", atualiza o estudo.)

### 5.2 O que isso vira em regra
- **Navegação à vista.** A NN/g testou navegação escondida (hambúrguer) contra visível com 179 participantes em 6 sites:
  com a navegação escondida a descoberta cai quase pela metade, as tarefas demoram mais e parecem mais difíceis, e
  quem usa o menu usa mais tarde. No celular o efeito é menor que no desktop, mas existe. Para área logada com até 5
  destinos, barra fixa embaixo com ícone e texto. Hambúrguer fica para o que é raro.
- **Ação principal embaixo.** Em página de detalhe (vaga, freela, perfil), o botão principal fica fixo na base da tela
  no celular, sempre ao alcance. Repetir o mesmo botão três vezes ao longo da página não substitui isso.
- **Alvo de 44×44 px**, com pelo menos 8 px entre alvos.
- **Campo com fonte de 16 px ou mais.** O Safari do iPhone dá zoom na página quando um campo com fonte menor que
  16 px recebe foco, e a pessoa precisa tirar o zoom na mão depois.
- **Teclado certo.** `type="email"`, `type="tel"`, `inputmode="numeric"` para valores, `autocomplete` em nome, e-mail,
  telefone e organização.
- **Conteúdo antes de controle.** Em lista (vagas, talentos, freelas), o primeiro resultado aparece na primeira tela.
  Busca curta no topo; o resto dos filtros abre num painel de baixo para cima e os filtros ativos viram chips.
- **Nada depende de hover.** No celular não existe mouse. O que aparece no hover precisa existir de outro jeito.
  Coisa flutuando vira box. (Regra dele, de 27/09: "box é muito melhor que essas coisas flutuarem".)
- **Menu sobre a página com fundo sólido.** Vidro translúcido com texto atrás deixa os dois ilegíveis.

---

## 6. Formulários

Formulário é onde plataforma perde gente. Os números de recrutamento são diretos:

- A Appcast acompanhou cerca de 500 mil candidatos (2016): candidatura de até 5 minutos converte até 365% mais, e
  quando o formulário passa de 50 perguntas a taxa de término cai quase pela metade em relação a 25 ou menos. No
  relatório de 2025 (citado pela Swipejobs), candidatura de menos de 5 minutos converte 12,5% e a de 15 minutos
  converte 3,6%. Fonte secundária: tratar como ordem de grandeza.
- A CareerBuilder diz que 60% das pessoas largam a candidatura no meio por causa do tamanho ou da complexidade.
- No e-commerce, a Baymard mede 11,3 campos em média no checkout e 22% das pessoas já abandonaram uma compra por causa
  da complexidade dele.

Regras que saem disso:

1. **Pedir o mínimo para começar.** Cada campo precisa responder "o que quebra se eu tirar". O resto vem depois,
   quando a pessoa já ganhou algo (perfil progressivo).
2. **Rótulo fora do campo, em cima.** A NN/g mostra que o placeholder no lugar do rótulo some quando a pessoa digita,
   impede a conferência, parece campo já preenchido e costuma falhar em contraste. Placeholder só para exemplo de
   formato.
3. **Uma coluna.** Num estudo da CXL, o formulário em uma coluna foi preenchido 15,4 s mais rápido que o de várias
   colunas. Exceção: dois campos que são uma coisa só (cidade e estado).
4. **Validação no campo, na hora certa** (Baymard): não acusar erro antes de a pessoa terminar de digitar, tirar o erro
   assim que corrigir, confirmar o que está certo. 31% dos sites não fazem validação nenhuma no campo.
5. **Explicar o porquê do dado sensível.** A Baymard mede que até 14% abandonam quando o telefone é obrigatório sem
   explicação. "Seu WhatsApp só vai para quem você escolher" resolve.
6. **Formato brasileiro e campo do tipo certo.** Moeda com máscara, data em dd/mm/aaaa, faixa de valores pronta em vez
   de mínimo e máximo soltos.
7. **Passos com progresso honesto** quando o formulário é longo (gradiente de objetivo), com salvar e continuar
   depois (Zeigarnik a favor).
8. **Conta criada no mesmo passo e só no fim**, depois que a pessoa já investiu na tarefa, e com o mínimo de campos.

---

## 7. Estados

Toda tela de dado tem cinco estados, e cada um precisa de desenho próprio:

| estado | o que precisa ter | fonte |
|---|---|---|
| **carregando** | até 1 s nada; até 10 s esqueleto com a forma do conteúdo; mais que isso, progresso | Nielsen, tempos de resposta |
| **vazio** | para que serve esta área, por que está vazia, o que fazer agora, com um botão; sem filtros e barra de ferramentas numa página vazia; título dizendo o que fazer, não o que falta | NN/g, Salesforce Lightning, PatternFly |
| **erro** | a causa em linguagem comum, a saída, e nada do que a pessoa digitou perdido | heurística 9; Baymard |
| **parcial** | o que já existe e o que falta, com o próximo passo | Zeigarnik |
| **sucesso** | confirmação clara (uma, não duas), o que acontece agora e quando, e o próximo passo útil | Pico e fim |

---

## 8. Leitura e visual

- **Fundo claro ou escuro.** A NN/g revisou a pesquisa acadêmica: para quem tem visão normal, texto escuro em fundo
  claro dá melhor desempenho em leitura de detalhe e revisão, em jovens e idosos, e a vantagem cresce quando a letra é
  menor. Não houve diferença de cansaço visual medido. O modo escuro pode ajudar pessoas com baixa visão (catarata).
  Aplicação: áreas de leitura longa (descrição de vaga, perfil, formulário) pedem atenção redobrada em fundo escuro:
  letra maior, contraste alto, ou tema claro opcional. É decisão de marca; levar para ele com o dado.
- **Tamanho de letra.** Corpo com piso de 16 px, de preferência 17 px (lei dele no `gosto-design`). Rótulo pequeno em
  caixa alta, espaçado e monoespaçado é decoração: usar pouco e nunca para informação que a pessoa precisa ler.
- **Contraste.** WCAG 2.2 AA: 4,5:1 para texto normal, 3:1 para texto grande e para bordas de componente.
- **Consistência visual.** Uma escala tipográfica, uma regra de caixa nos títulos (frase, não Título Em Cada Palavra),
  um alinhamento por tipo de página, uma família de ícones, um formato para número, moeda e data.
- **Movimento.** Movimento explica mudança (algo entrou, algo saiu, algo foi salvo). Disparado por interação ou
  rolagem, nunca em loop infinito de fundo (lei dele; trava máquina fraca). `prefers-reduced-motion` desliga tudo.
- **Decoração não encosta em texto.** Elemento decorativo que cruza uma linha de leitura atrapalha a leitura.

---

## 9. Processo: estrutura antes da pele

O post da bee_ui.ux mostra o mesmo site em duas camadas: blocos cinza (wireframe) e a versão final. A hierarquia, a
ordem e o tamanho de cada bloco são decididos no cinza; cor, foto e tipografia vêm depois. Na prática para plataforma:

1. Quando uma tela muda de hierarquia (o que vem primeiro, o que some, o que vira botão fixo), desenhar primeiro em
   cinza e mostrar para ele.
2. Quando a mudança é de acabamento (tamanho de letra, alvo de toque, formatação), aplicar direto e medir.

---

## 10. As referências que ele mandou (08/10/2026)

| post | o que ensina | onde entra |
|---|---|---|
| startuxdesign, "UX laws every designer should know, parte 6" (instagram.com/p/DeCGOVNEwKR) | pico e fim (Uber mostra a hora de chegada na hora), Miller (Netflix e Etsy com ~6 categorias por linha), Hick (Spotify com poucas abas), Fitts (botão de escrever do Gmail e aplauso do Medium grandes e perto), similaridade (mesma cor para todo CTA) | seções 2, 3.1, 3.3, 3.4 |
| oversightstudio, "o triângulo invisível em todo menu" (instagram.com/p/DeHWUs4K-u_) | ao ir na diagonal para o submenu, o cursor cruza o item de baixo e o menu troca; a solução é um triângulo do cursor até as bordas do submenu, dentro do qual o menu não troca | seção 3.3 (menu aim) |
| bee_ui.ux, wireframe para o site da hamburgueria (instagram.com/p/Dd_kzmljR6K) | o layout nasce em blocos cinza e só depois ganha pele | seção 9 |

Arquivos baixados em `<pasta de trabalho do autor>/vagas/analise/referencias/`.

---

## Fontes

- Laws of UX, Jon Yablonski: https://lawsofux.com/
- NN/g, Journey Mapping 101: https://www.nngroup.com/articles/journey-mapping-101/
- NN/g, 10 Usability Heuristics: https://www.nngroup.com/articles/ten-usability-heuristics/
- NN/g, Hamburger menus / hidden navigation (179 participantes, 6 sites): https://www.nngroup.com/articles/find-navigation-mobile-even-hamburger/ e https://www.nngroup.com/articles/hidden-navigation-methodology/
- NN/g, Dark mode vs. light mode: https://www.nngroup.com/articles/dark-mode/
- NN/g, Chunking: https://www.nngroup.com/articles/chunking/
- NN/g, Placeholders in form fields: https://www.nngroup.com/articles/form-design-placeholders/
- NN/g, Response times, 3 limits: https://www.nngroup.com/articles/response-times-3-important-limits/
- NN/g, Empty states in complex applications: https://www.nngroup.com/articles/empty-state-interface-design/
- NN/g, Progressive disclosure: https://www.nngroup.com/articles/progressive-disclosure/
- Cowan (2001), The magical number 4 in short-term memory; debate atual em Journal of Cognition (2024): https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11259112/
- Steven Hoober, How do users really hold mobile devices? (UXmatters, 2013): https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php
- W3C, WCAG 2.2, 2.5.8 Target Size (Minimum) e 2.5.5 Target Size (Enhanced): https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html
- Google, Android touch target size (48dp): https://support.google.com/accessibility/android/answer/7101858
- Ben Kamens, Breaking down Amazon's mega dropdown (2013): https://bjk5.com/post/44698559168/breaking-down-amazons-mega-dropdown e plugin https://github.com/kamens/jQuery-menu-aim
- Baymard, inline form validation: https://baymard.com/blog/inline-form-validation
- Baymard, checkout form fields: https://baymard.com/blog/checkout-form-fields
- SHRM sobre o estudo da Appcast (2016): https://www.shrm.org/topics-tools/news/technology/study-job-seekers-abandon-online-job-applications
- Swipejobs citando o benchmark Appcast 2025: https://www.swipejobs.com/blog/why-good-candidates-quit-your-application-form
- CSS-Tricks, 16px or larger text prevents iOS form zoom: https://css-tricks.com/16px-or-larger-text-prevents-ios-form-zoom/
- Salesforce Lightning, empty state: https://www.lightningdesignsystem.com/guidelines/empty-state/
- PatternFly, empty state: https://www.patternfly.org/components/empty-state/design-guidelines
