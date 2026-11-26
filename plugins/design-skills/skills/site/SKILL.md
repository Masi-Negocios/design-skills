---
name: site
description: Como um site de várias páginas é arquitetado — rotas, navegação, shell global, conteúdo em dados, blog, SEO e as cópias que precisam mudar juntas. Use quando o pedido for site institucional, site da empresa, várias páginas, nova rota/página dentro de um site, navbar ou menu, blog, página de produto/programa, área de admin de conteúdo, ou quando for portar uma landing para dentro de um site. Vale para qualquer marca. Para página única de conversão, use a skill `landing`.
---

# Site

Um site não é uma pilha de landings. É um **mapa**: alguém chega por qualquer porta e
precisa entender onde está, o que existe e como sair para o próximo lugar.

Esta skill decide **a arquitetura do produto web**: quais rotas existem, o que é global,
onde o conteúdo mora, como se navega e como se publica. Não decide como a tela é montada
(`gosto-design`), nem o que a marca diz (`marca`, `estudio`), nem a arquitetura de uma
página de conversão (`landing`).

## Onde está cada coisa

| Preciso de… | Arquivo |
|---|---|
| rotas, shell global, navegação, transição, popups | `references/arquitetura.md` |
| a anatomia de cada tipo de página do site | `references/paginas.md` |
| conteúdo em dados, blog, admin, SEO e head | `references/conteudo.md` |

---

## As 10 leis do site

1. **Uma rota por intenção, e nenhuma rota órfã.** Toda página tem entrada pela
   navegação — ou é deliberadamente oculta (campanha, link direto), e isso fica escrito
   no README. Página que existe e ninguém alcança é trabalho morto.

2. **O conteúdo mora em dados, não em JSX.** Programas, produtos, mentores, depoimentos,
   FAQ: array tipado em `src/data/`. As páginas são templates que consomem. Quando o
   cliente muda um preço, ele muda em um lugar.

3. **O que é global mora no shell.** Navbar, rodapé, modal de conversão, popup, barra de
   progresso, transição de rota. Página nenhuma reimplementa nada disso — se duas
   páginas precisam, sobe para o shell.

4. **Cada rota escreve o próprio head.** `title`, `description`, `og:image`, canônica.
   Site inteiro com o mesmo title é site que não existe na busca e fica feio quando
   alguém compartilha.

5. **Transição de rota é uma coisa só.** Um mecanismo (cortina, fade, wipe), aplicado no
   shell, e a página remonta com `key` na rota — senão o estado de "já animou" fica
   velho e a entrada roda por cima de texto já visível.

6. **Popup tem regra escrita.** Delay, frequência (1× por dia via `localStorage`), em
   quais rotas aparece, e **nunca dois na mesma tela**. Um site com três popups
   possíveis precisa de um árbitro, não de três `setTimeout`.

7. **O institucional é o palco claro; a campanha traz o próprio palco.** Quando uma LP
   escura é portada para dentro do site, o fundo escuro vai num **envelope da página**,
   nunca no `body` — o resto do site continua claro.

8. **Cópia declarada.** Quando a mesma campanha vive na LP e dentro do site, as duas
   existem e mudam juntas. Anote no README quais são, e prefira uma fonte de dados
   compartilhada quando der.

9. **Página que busca dado tem três estados e um refresh.** Carregando, vazio e erro
   (lei da `gosto-design`) — e, se houver animação de entrada, um `refresh` dos gatilhos
   quando os dados chegam, senão as seções abaixo da dobra ficam presas invisíveis.

10. **Navegação diferente por tamanho.** Mega menu no desktop não vira mega menu no
    celular: vira lista, gaveta ou acordeão. Testar o menu em 390 é obrigatório.

---

## Antes de dizer "pronto"

- [ ] toda rota acessível a partir da navegação (ou listada como oculta no README)
- [ ] navbar e rodapé conferidos em 390 · 1280 · 1366 · 1920
- [ ] `title` e `description` distintos por rota; `og:image` real
- [ ] 404 existe e leva de volta
- [ ] link interno sem recarregar a página; link externo com destino testado
- [ ] transição de rota sem flash de conteúdo já visível
- [ ] popup respeitando a própria regra, sem colidir com outro
- [ ] o checklist da `gosto-design`, em cada página nova
