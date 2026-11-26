# Conteúdo — dados, publicação, SEO

## Conteúdo mora em dados

Regra que salva o site no sexto mês: **nenhum texto de produto dentro de componente**.

```
src/data/
  site.ts        // nome, contato, redes, textos do shell
  config.ts      // URLs de conversão, campanhas, flags
  programas.ts   // o array que alimenta a rota dinâmica
  mentores.ts    // pessoas, com foto e credencial
  produtos.ts    // preço, checkout, condições
```

Consequências práticas:
- o cliente pede "muda o preço" e é uma linha, não uma caçada
- a mesma lista alimenta home, página de produto, menu e campanha
- fusão, renomeação ou aposentadoria de produto vira mudança de dado

**Ao fundir ou aposentar item**, decida explicitamente o destino do que era dele (fotos,
depoimentos, rota antiga) e registre. Item removido do array leva junto tudo que
dependia dele — e some do ar sem erro nenhum no console.

**Imagem por convenção de nome** (`/mentores/<slug>.webp`) precisa de fallback quando o
arquivo pode estar em outra pasta; senão a fusão de dois produtos deixa buraco.

---

## Blog e publicação

Três peças: a lista, o artigo e a publicação.

- **Fonte do conteúdo:** markdown em arquivo, ou tabela no banco com editor no admin.
  Arquivo é mais simples e exige deploy; banco permite o cliente publicar sozinho e
  exige os três estados e o refresh dos gatilhos.
- **Slug estável.** Slug é URL: uma vez publicado, não muda. Se mudar, redirecione.
- **Capa obrigatória** — ela é o `og:image` e é o que aparece quando alguém compartilha.
- **Sanitize o markdown** antes de renderizar como HTML.

---

## SEO e head, por rota

Cada rota escreve:

```
title           // específico, com o nome da marca no fim
description     // 140-160 caracteres, o que a página resolve
og:title / og:description / og:image   // imagem real, 1200x630
canonical
```

E o artigo acrescenta `article:published_time`, autor e a capa como `og:image`.

Verificações que pegam o erro antes do cliente:
- nenhum title repetido entre rotas
- `og:image` existe, é absoluta e não é a imagem da campanha passada (herança clássica de
  clone)
- as rotas importantes aparecem no `sitemap.xml`
- `robots.txt` não está bloqueando o que precisa ser indexado

---

## Analytics e pixel

Ids confirmados por ele, no shell, uma vez. Id herdado de clone antigo é pior que
nenhum: os eventos vão para a conta errada e somem do relatório certo. Sem id
confirmado, deixe fora e registre a pendência no README.

---

## O README do site

Um site com muitas rotas precisa de um mapa em texto. Mantenha nele:

- a lista de rotas e quais são **ocultas** (sem entrada no menu)
- quais páginas são **cópias** de uma LP e mudam juntas
- as pendências: ids de analytics, `og:image`, checkout que ainda não existe
- o que o cliente publica sozinho e o que exige deploy
