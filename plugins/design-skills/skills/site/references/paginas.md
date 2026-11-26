# As páginas do site — anatomia por tipo

A `landing` cuida da página de conversão. Aqui estão as outras.

---

## Home

Não é um resumo do site inteiro: é **uma distribuidora**. Ela responde "o que é isto" em
uma tela e manda a pessoa para o lugar certo.

Estrutura que funciona:
1. herói com a promessa institucional e um CTA principal
2. o que a empresa faz, em blocos que **linkam** para as rotas de produto
3. prova (números reais, instituições, prova social)
4. a linha do produto — cards para cada programa, com o essencial e o link
5. conteúdo recente (últimos artigos), quando há blog
6. fechamento com o CTA de conversão

**Erro comum:** a home vira uma landing longa e as páginas de produto ficam vazias. Se a
home explica tudo, ninguém clica.

---

## Página de produto / programa

Uma rota dinâmica alimentada por dados. Campos que costumam existir e devem morar no
array, nunca no componente:

```
slug · nome · promessa · para quem · duração · formato · grade · mentores ·
diferenciais · investimento · turma · FAQ · flags (listaEspera, emBreve, oculto)
```

**Flags valem mais que páginas alternativas.** Um programa sem turma aberta não ganha
página nova: ganha `listaEspera: true`, e o template esconde preço e turma, troca o CTA e
acrescenta a pergunta certa no FAQ. Anunciar turma quando não há turma é contradição
visível.

Ordem das seções: herói · para quem é · a jornada/grade · quem ensina · prova ·
investimento · FAQ · CTA final.

---

## Institucional (quem somos, o professor, a instituição)

A página que ninguém acha que importa e que decide a venda cara. Vive de **fato
verificável**: fundação, números, credenciais, reconhecimento, rosto de quem responde.

Sem número real, não invente: conte a história com o que existe.

---

## Blog — lista

Grid de artigos com capa, categoria, título e data. Precisa de:
- busca ou filtro por categoria quando passar de ~20 artigos
- paginação ou carga incremental
- os três estados (carregando, vazio, erro)
- e, se houver animação de entrada, **refresh dos gatilhos quando os dados chegam** —
  senão as fileiras abaixo da dobra ficam presas invisíveis (armadilha documentada em
  `gosto-design/references/movimento.md`)

## Blog — artigo

Coluna de leitura estreita (60–75 caracteres), tipografia com corpo ≥ 18px, sumário
quando for longo, e o CTA do site no fim — o artigo é topo de funil, não beco sem saída.

Metadados próprios por artigo: `title`, `description`, `og:image` (a capa),
tipo `article`, data de publicação. Ver `conteudo.md`.

---

## Admin de conteúdo

Quando o cliente publica sozinho, a área de admin é parte do produto:
- lista com busca, rascunho vs. publicado
- editor com preview do que vai sair
- upload de capa com o recorte certo para `og:image`
- publicar/despublicar sem deploy

Regra: **o admin não é lugar de improviso de segurança.** Autenticação real, ou uma porta
que só existe em ambiente controlado — e isso conversado com ele, nunca decidido sozinho.

---

## 404

Existe, tem a cara do site, diz o que aconteceu e oferece as três rotas mais prováveis.
