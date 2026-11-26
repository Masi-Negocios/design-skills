---
name: landing
description: Como uma landing page é arquitetada — a conversão única, a ordem das seções, a oferta, a objeção, o formulário, o gate de entrega e a UTM. Use SEMPRE que o pedido for uma landing, LP, página de captura, página de material ou e-book, página de venda de curso, página de evento, isca, página de entrega, ou quando for revisar/refazer uma página que existe para converter. Vale para qualquer marca. Não use para site com várias rotas (skill `site`) nem para arte estática (criativo).
---

# Landing

Uma landing é uma página com **uma** ação. Tudo o mais é ornamento.

Esta skill decide **a arquitetura da página**: o que ela promete, em que ordem prova,
onde pede, como entrega. Ela **não** decide como a tela é montada — isso é
`gosto-design`, que continua valendo linha por linha e nada aqui revoga. Também não
decide o que a marca diz sobre si: isso é `marca` (cliente) e `estudio` (projeto novo).

**Ordem de leitura antes da primeira seção:** `gosto-design` → `marca` do cliente →
esta skill → `references/acervo.md` para achar a LP irmã que já passou.

**Direção visual:** se a ficha da marca ainda não tem o bloco "Escolhas de estilo" para landing, a skill
`escolher-estilo` mostra as referências de página já estudadas, pergunta tom, cor e paleta e guarda a escolha. Com o
bloco salvo, use o que está lá sem perguntar de novo.

## Onde está cada coisa

| Preciso de… | Arquivo |
|---|---|
| que tipo de LP é esta, e o que muda em cada | `references/tipos.md` |
| a ordem das seções e a copy de cada uma | `references/anatomia.md` |
| CTA, formulário, gate de entrega, UTM, checkout | `references/conversao.md` |
| as LPs reais já feitas e o que cada uma provou | `references/acervo.md` |

---

## As 12 leis da landing

1. **Uma página, uma conversão.** Antes de escrever a primeira seção, escreva numa
   linha qual é a ação única — agendar, aplicar, comprar, baixar, se inscrever. Toda
   seção que não empurra para ela é candidata a ser cortada. Duas conversões que
   competem é a forma mais comum de matar as duas.

2. **A página não entrega o que a conversão promete.** Se existe arquivo, acesso ou
   consultoria atrás do formulário, cada seção **abre a lacuna** — pergunta sem
   resposta, ficha do que está lá dentro, prova de que o problema existe. Página que
   entrega o sumário, a tabela e as 16 perguntas mata o motivo de converter.
   *A exceção é o modelo em que a página É o material* — aí a conversão tem que ser
   outra coisa (falar com especialista, agendar). Ver `references/tipos.md`.

3. **O CTA está na primeira dobra e volta em todo ato.** Herói, header sticky que
   aparece no scroll, um card no meio, o card de fechamento, barra fixa no mobile. Um
   botão só no fim é uma página que confia demais na paciência de quem lê.

4. **Toda promessa tem número, e todo número tem origem.** Faturamento do setor, nota
   do professor, quantidade de alunos, prazo. Nunca invente condição comercial — "sem
   cartão de crédito", "garantia de 7 dias", "últimas vagas" só entram se ele confirmou.

5. **O destino existe antes do botão.** Confira que o checkout, o formulário ou o link
   existem de verdade. Se não existir, o botão vai para o fallback com aviso na tela —
   nunca para o destino "mais parecido", que vende produto ou preço errado.

6. **Oferta, preço e conteúdo moram num arquivo de dados.** `config.ts`, `data/*.ts`.
   Nunca hardcoded no componente: a mesma campanha costuma viver em três páginas, e o
   risco real não é o layout, é o preço divergir entre elas.

7. **Preço nunca é texto corrido.** Display grande, valor cheio riscado quando houver
   desconto, parcela ao lado, e logo abaixo o que está incluso. Dentro de um card com
   borda e contexto, nunca solto numa faixa (lei 5 da `gosto-design`).

8. **UTM: fixa a campanha, repassa o resto cru.** O link de saída fixa
   `utm_campaign=<campanha>` e copia sem tocar toda a atribuição que chegou na URL da
   landing. Sem isso o lead cai no fluxo padrão e a campanha não existe no CRM. Ver
   `references/conversao.md`.

9. **Objeção respondida é seção, não FAQ no rodapé.** As duas ou três dúvidas que
   travam a compra ("serve para mim?", "quanto tempo leva?", "e se eu não tiver
   experiência?") viram bloco próprio no corpo. O FAQ existe para a terceira ordem.

10. **LP de campanha tem palco próprio.** Ela não é o site institucional com o conteúdo
    trocado: é mais escura, mais centralizada, mais cinematográfica, com menos
    navegação. Página de campanha com cara de página interna do site já foi reprovada.

11. **Clone a LP irmã antes de inventar o scaffolding.** Motor de reveal, tokens,
    componentes de coleção, modal e libs vêm da última que passou pelo crivo. Comece
    por `references/acervo.md` para achar qual.

12. **A dobra é medida, não estimada.** O CTA principal dentro da primeira tela em
    1920×1080, 1440×700, 1366×768, 1280×720 e 390. O herói compacta por `max-height`,
    não por fé.

---

## Antes de dizer "pronto"

Além do checklist da `gosto-design` (que continua obrigatório), esta página só entrega
com:

- [ ] a conversão única escrita em uma linha, e todas as seções apontando para ela
- [ ] CTA visível na primeira dobra nos 5 tamanhos, medido em screenshot
- [ ] o link de saída testado, com a UTM da campanha e a atribuição repassada
- [ ] o gate de entrega (se houver) percorrido inteiro: abrir modal → preencher →
      liberar → receber
- [ ] preço, prazo e claim conferidos contra o que ele confirmou — zero inventado
- [ ] nenhuma condição comercial afirmada sem confirmação
- [ ] o que ficou pendente por falta de destino real, listado por escrito
