---
name: dissecar-referencia
description: Estuda landing pages e interfaces de referência e arquiva o aprendizado no acervo permanente. Use quando o usuário mandar link, print ou vídeo de um site dizendo "olha que legal", "quero algo assim", "gostei desse"; quando pedir para pesquisar referências de um segmento ("procura landings de fintech", "vê como fazem página de curso"); ou antes de começar uma landing em território desconhecido. Também para entender por que uma página funciona ou não funciona.
---

# Dissecar referência

O objetivo não é copiar layout: é extrair o **mecanismo** — por que aquela página prende,
convence ou impressiona — em forma reutilizável, guardada para sempre.

É o motor de aprendizado do gosto. Trabalha em par com `gosto-design` (as leis): o acervo
é a matéria-prima de onde leis novas nascem.

**Antes de propor qualquer mudança, separe o que ele está apontando:** composição
(como a tela é montada), mecânica (o que aquilo FAZ) ou cor. Quase nunca é cor — e paleta
aprovada só cai quando ele manda derrubar.

---

## Como acessar

1. **WebFetch** na URL — estrutura, copy, ordem das seções, hierarquia.
2. **Playwright** (skill `playwright-skill`) para o visual real: screenshot em
   390/1280/1920 e capturas em pontos do scroll. Site pesado de animação só se entende
   assim.
3. **Print/vídeo que ele mandou** — para vídeo, skill `assistir-video`.
4. **WebSearch** quando o pedido for "procura referências de X": busque
   "best <segmento> landing page 2026", awwwards/godly/land-book/lapa.ninja, e escolha 3
   genuinamente diferentes entre si — não três variações do mesmo template.

Site que bloqueia fetch: não insista. Um bom screenshot vale mais que o HTML.

---

## A ficha (7 perguntas)

Não descreva a página inteira. Responda o que gera conhecimento transferível:

1. **Qual é a ideia forte?** A UMA decisão que sustenta a página. Se não dá para nomear em
   uma frase, a página não tem uma — e isso também é achado ("competente, sem tese").
2. **Como o hero resolve o primeiro segundo?** O que aparece, o que se move, quanto tempo
   até entender o que é aquilo.
3. **Qual a espinha do scroll?** A sequência de seções e onde muda o ritmo: onde acelera,
   onde respira, onde vira a chave para a venda.
4. **Qual o truque técnico?** Pin, scrub, sequência de imagens, WebGL, sticky, view
   transition, canvas, SVG animado. Anote o suficiente para reproduzir — e uma estimativa
   honesta de custo e risco de performance.
5. **Como trata tipografia e cor?** Escala, contraste, quantas famílias, onde está o
   acento e por quê.
6. **O que dá para roubar HOJE?** Dois ou três movimentos concretos. Esta é a parte mais
   importante da ficha.
7. **O que NÃO copiar.** Quase toda referência premiada tem algo que quebraria nossas
   restrições (rodar em máquina fraca, sobreviver a screen-share, converter e não só
   impressionar). Nomeie.

---

## Onde arquivar

Referência que a pessoa quer usar como ESTILO (não só estudar) entra também nas referências dela, para aparecer nas
próximas listas e ser lembrada: `node "${CLAUDE_PLUGIN_ROOT}/scripts/estilos.mjs" adicionar --area pagina|arte|video --nome "…" --origem "link"
--ficha <a ficha abaixo> --previa <uma captura>` (skill `escolher-estilo`, passo 4).

Ficha nova em `~/.claude/design-skills/acervo/<slug>.md` (crie a pasta se não existir), e uma linha no
`acervo/INDICE.md`:

```
- [nome](slug.md) — segmento · o que essa página resolve bem, em uma frase
```

Template:

```markdown
# <Nome> — <url>

**Segmento:** … · **Estudado em:** <data>
**Veredito em uma linha:** …

## Ideia forte
## Hero
## Espinha do scroll
## Truque técnico
## Tipografia e cor
## Roubar
## Não copiar
```

---

## Depois de dissecar

1. **Conte para ele** o que achou, curto, com o "roubar" destacado. Ele mandou a
   referência porque quer discutir, não arquivar em silêncio.
2. **Se a referência confirmou ou contradisse uma lei** de `gosto-design`, diga isso e
   proponha a atualização. Referência que contradiz uma lei é o evento mais valioso daqui:
   ou a lei estava estreita demais, ou a referência não serve para o nosso caso. Decidir
   junto, não sozinho.
