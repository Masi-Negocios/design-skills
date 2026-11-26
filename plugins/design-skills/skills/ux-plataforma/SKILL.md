---
name: ux-plataforma
description: UX e jornada do usuário em plataforma, sistema ou app que a pessoa usa para fazer uma tarefa e volta (vagas, marketplace, área logada, painel, CRM, admin, onboarding, formulário longo). Use quando ele pedir para melhorar a UI/UX de uma plataforma existente, "deixar fácil de usar", estudar a jornada do usuário, revisar um fluxo (cadastro, candidatura, publicação, checkout), mandar um repositório de produto para mexer no front, ou mandar posts e referências de leis de UX. Conduz o ciclo roda → mede → jornada → diagnóstico com estudo → sugestões → melhora junto. Para página única de conversão use `landing`; para composição visual use `gosto-design` junto.
---

# UX de plataforma

Ele estudou jornada do usuário e quer que cada mudança venha de estudo, não de gosto. Esta skill guarda o ciclo de
trabalho e as regras que valem de um projeto para o outro. Nasceu numa plataforma de vagas (da escola de programação,
08/10/2026), com o pedido: "primeiro roda, a gente vê; você faz toda sua análise, me traz as sugestões de melhoria,
tudo baseado em estudos; depois a gente vai fazendo as melhorias juntos. Na próxima a gente vai fazer a mesma coisa."

`gosto-design` continua mandando em como a tela é montada (grid, tipo, cor, movimento). Esta skill manda em como a
pessoa atravessa o produto.

## Onde está cada coisa

| Preciso de… | Arquivo |
|---|---|
| a base teórica com fontes: leis de UX, heurísticas, celular, formulários, estados, leitura | `references/estudo.md` |
| mapear a jornada de cada ator, com números | `references/jornada.md` |
| fotografar e medir as rotas em 390 e 1366 | `scripts/medir.cjs` |
| achar caixas lado a lado desencontradas e selects sem seta (trocar as listas de rotas e os logins no topo) | `scripts/varredura.cjs` |

---

## O ciclo (sempre nesta ordem)

1. **Rodar local e mostrar a URL.** Antes de opinar. Se não houver banco, subir um (Postgres embutido via
   `embedded-postgres` numa pasta ao lado, nunca dentro do repositório). Dados de exemplo pelo seed do próprio projeto.
   Login de teste documentado no `CONTINUAR-AQUI.md`. Mandar a URL para ele assim que abrir, e seguir trabalhando.
2. **Medir cada rota** com `scripts/medir.cjs`, como visitante e como cada papel logado, em 390×844 e 1366×768. Print
   por tela rolando (revelação por rolagem deixa a captura de página inteira em branco). Ler os prints em folha.
3. **Percorrer as jornadas** de cada ator por script, até o estado de sucesso, contando toques, teclas e telas
   (`references/jornada.md`). Olhar com atenção o pico e o fim.
4. **Diagnóstico com prova.** Cada achado tem print, número e a lei ou o estudo que explica por que atrapalha. Separar
   bug (quebrado), atrito (funciona mas custa) e acabamento.
5. **Sugestões priorizadas.** P0 conserta o que está quebrado ou trava a tarefa; P1 encurta a jornada; P2 acabamento.
   Decisão de marca (tema claro, troca de fonte, tirar estética da marca) vai como pergunta para ele, com o dado, nunca
   aplicada por conta própria.
6. **Melhorar junto, em rodadas pequenas.** Só front-end quando ele disser isso. Mudança de hierarquia de tela passa
   primeiro por wireframe em cinza; acabamento vai direto. Depois de cada rodada, medir de novo e mostrar antes e
   depois com os mesmos números.

---

## As 22 regras da plataforma

1. **Uma tarefa principal por tela, uma ação primária visível.** O resto tem peso menor. Dois caminhos para o mesmo
   destino na mesma tela é ruído (Hick, Von Restorff).
2. **Conteúdo antes de controle.** Em lista, o primeiro resultado aparece na primeira tela do celular. Busca curta no
   topo; filtros num painel que abre por botão; filtros ativos em chips (divulgação progressiva).
3. **Navegação à vista.** Área logada com até 5 destinos ganha barra fixa embaixo no celular, com ícone e texto.
   Hambúrguer só para o raro (NN/g: navegação escondida corta a descoberta quase pela metade).
4. **Ação principal no alcance do polegar.** Em página de detalhe, o botão principal fica fixo na base da tela no
   celular (Hoober, Fitts). Repetir o botão três vezes na página não substitui isso.
5. **Alvo de toque com 44×44 px** e 8 px entre alvos (WCAG 2.5.5, Apple; 24 px é o mínimo AA).
6. **Campo com fonte de 16 px ou mais**, rótulo fora e acima, teclado e `autocomplete` certos. Abaixo de 16 px o
   iPhone dá zoom na tela ao tocar no campo.
7. **Pedir o mínimo para começar.** Cada campo responde "o que quebra se eu tirar". O resto vem depois, com progresso
   visível (Appcast: candidatura de menos de 5 min converte várias vezes mais; Baymard: complexidade derruba 22%).
8. **Todo estado desenhado:** carregando (esqueleto), vazio, erro (causa e saída, sem perder o que foi digitado),
   parcial e sucesso. O vazio **ensina a começar**: o que é, "quer saber como começar?" com até 3 passos curtos, e
   o botão da próxima ação ("Explorar projetos", "Criar meu primeiro serviço"). Nunca só "você ainda não tem nada"
   (pedido dele, 08/10: "sempre dar uma ação para a pessoa não sair da plataforma").
9. **O fim da tarefa é desenhado** (pico e fim): uma confirmação, o que acontece agora e quando, o próximo passo útil.
10. **Resposta em menos de 400 ms ou sinal de vida** (Doherty; 0,1 / 1 / 10 s de Nielsen). Ação otimista quando der.
11. **O sistema fala a língua da pessoa e é igual em toda tela:** R$ 15.000 com ponto, data dd/mm/aaaa, nada de
    markdown cru, o mesmo nome e o mesmo visual para o mesmo componente, títulos com a mesma caixa e alinhamento.
12. **Leitura vence clima.** Corpo com 16 a 17 px, rótulo pequeno em caixa alta só como enfeite raro, contraste AA.
    Em leitura longa no fundo escuro, letra maior e contraste alto; tema claro é pergunta para ele (NN/g: fundo claro
    rende mais em leitura de detalhe para visão normal).
13. **Agrupar por proximidade e região comum;** quebrar informação longa em blocos com sentido. Não limitar menu a 7
    itens por superstição (Miller é sobre memória; menu é reconhecimento).
14. **Movimento só por interação ou rolagem,** nunca loop infinito de fundo; `prefers-reduced-motion` desliga.
    Decoração nunca cruza linha de texto.
15. **Seguir o que o público já conhece** (Jakob). Vagas: lista com detalhe ao lado no desktop, salvar, alerta,
    candidatura curta usando o perfil. Menu de hover no desktop usa o triângulo de intenção ou abre por clique.
16. **Estrutura antes da pele.** Quando a ordem ou a hierarquia muda, mostrar em cinza antes de pintar.
17. **Tema claro e escuro, a pessoa escolhe** (decisão dele, 08/10). Chave no cabeçalho e no menu do celular; sem
    escolha salva, vale o tema do aparelho; aplicar antes da primeira pintura para não piscar. Brilho de fundo no hover
    só no escuro; no claro, hover é borda na cor da marca, sem brilho e sem sombra ("fica com cara de vibe code").
18. **A estética da marca fica no detalhe.** Pixel, fonte de jogo, grade e quadradinhos ficam no
    rótulo do topo e em um ou dois detalhes. Fundo com grade, pixels flutuando, orbes e retângulos soltos saem.
19. **Cada etapa de formulário cabe numa tela do notebook** (medir em 1512×747 e 1366×768; pedido dele, rodada 6:
    "deixa todos nesse padrão"). Duas colunas no desktop, uma no celular; a largura não muda entre etapas; o stepper
    centraliza com margem automática (nunca `justify-content: center` com rolagem, que corta o primeiro passo);
    "← Voltar" e "Pular agora e completar depois →" como setas no topo, nunca link solto no fim; rodapé com "Etapa N de
    M" e a ação. Quem ainda não tem conta faz o pedido primeiro e a conta depois (etapa 2): Enter na etapa 1 avança, a
    validação roda antes de avançar e voltar mantém o que foi digitado (campos escondidos, não desmontados).
20. **Opção clicável grande acende inteira no hover:** fundo na cor da marca, texto e botão em branco, transição lenta
    (~700 ms) no fundo; o ícone faz um gesto curto uma vez por hover (carimbo, giro, balanço, pulo). Card que clareia
    ou fica branco no hover é bug. Sem sombra suave no tema claro, só borda.
21. **Lista com filtros longos:** grupos que abrem e fecham (o primeiro aberto; grupo com filtro ativo abre sozinho),
    painel fixo na rolagem com "Aplicar" sempre à mão, filtros ativos em chips. Trocar de aba ou de filtro mantém a
    lista na tela, meio transparente enquanto carrega (nada some, pisca ou pula).
22. **Feito à mão, não gerado:** caixas lado a lado começam e terminam na mesma linha (a coluna estica, o conteúdo do
    pé fica preso embaixo); nada `sticky` ao lado de bloco que cabe na tela; colunas internas de um card terminam na
    linha do botão. Referência aprovada se copia fiel pelo código dela, sem enfeite novo (placa atrás de logo, caixa,
    brilho); quando a referência não cobre um caso, a solução vem do mundo real (ex.: versão negativa da marca no
    fundo escuro). Pedido dele, rodada 7: "a intenção é ser algo feito por alguém, não vibe code".

## O que ele aprovou na plataforma de vagas (08/10/2026)

- Botões azuis da área de empresas (cor da marca da área) e os dois caminhos grandes da home (projeto ou equipe).
- Barra fixa embaixo no celular, com gaveta "Mais" para conta, troca de área e tema.
- Rodada 6: perfil e publicar com cada etapa numa tela, opções que acendem em azul, chave de tema estilo iOS,
  filtros de talentos em grupos (detalhes no `DESIGN.md` do repo e no `CONTINUAR-AQUI.md`).
- Logo refeita **a partir do símbolo real** da escola de programação, quando ele liberou ("se você tá liberado"). Sem liberação,
  vale a lei da skill `marca`: nunca redesenhar logo de cliente.
- Título que quebra deixando uma palavra sozinha na linha ("e IA.") é defeito: `white-space: nowrap` no trecho e
  `text-wrap: balance` no título.
- "Faz o que você achar, confio em você": autonomia para executar o diagnóstico inteiro, em rodadas, mostrando o
  antes e o depois medidos.

---

## O teste antes de dizer "pronto"

- [ ] Rodando local, URL mandada, login de teste no `CONTINUAR-AQUI.md`
- [ ] `medir.cjs` rodado antes e depois, com a tabela de números lado a lado
- [ ] Logado com o papel que ELE vai usar (quase sempre admin) no notebook, clicando em cada item do menu real
      (não indo por URL): destino e título anotados; menu vindo do banco pode apontar para rota que não existe e o
      curinga esconder isso (DevCourse, 28/10: "todas as telas são a tela de início"). Recarregar 3 telas: nenhum
      pop-up volta. Papel sem dados (admin sem matrícula) ganha dados locais antes de mostrar
- [ ] Cada jornada percorrida até o sucesso, com toques, teclas e telas
- [ ] Nenhum campo abaixo de 16 px no celular; alvos pequenos só onde há exceção da WCAG
- [ ] Primeiro resultado visível na primeira tela das listas no celular
- [ ] Cada etapa de formulário inteira na tela em 1512×747 e 1366×768, com voltar e pular no topo
- [ ] `varredura.cjs` sem caixa lado a lado desencontrada nem select sem seta, nos dois temas
- [ ] Ação principal fixa embaixo nas páginas de detalhe no celular
- [ ] Os cinco estados de cada tela de dado conferidos
- [ ] Nenhum markdown cru, número sem formato ou data em formato estrangeiro
- [ ] Nenhuma animação infinita; reduced-motion conferido
- [ ] Console limpo, typecheck e build passando
- [ ] Os dois temas conferidos em 390 e 1366, com hover e sem hover (toque)
- [ ] Checklist do `gosto-design` rodado
