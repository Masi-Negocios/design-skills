---
name: marca
description: Regras de marca por cliente — nomenclatura, paleta, tipografia, logo, tom de voz e padrão de conversão de cada marca com que este usuário trabalha. Use ANTES de escrever qualquer copy, escolher qualquer cor ou colocar qualquer logo numa peça de um cliente específico (landing, site, deck, e-book, apostila, dashboard, e-mail, arte de social). Use também quando for montar as regras de uma marca nova a partir de manual, site ou material existente. Para as leis de design que valem em qualquer cliente, use a skill gosto-design.
---

# Marca

Esta skill guarda o que é **específico de cada cliente**. As leis de composição, animação
e anti-slop valem para todo mundo e moram na skill `gosto-design` — trabalho de cliente
carrega as duas.

## Como usar

1. Identifique de quem é a peça.
2. Leia `~/.claude/design-skills/marcas/<slug>.md` (as fichas são de quem usa e ficam fora do plugin, para não
   sumirem na atualização). **Se o arquivo não existe, pergunte antes de inventar** cor,
   nome ou tom — chutar identidade é o erro mais caro que existe aqui.
3. Componha seguindo `gosto-design`.
4. Antes de entregar, rode os dois checklists: o da marca e o do `gosto-design`.
5. O bloco **Escolhas de estilo** no fim da ficha (referência escolhida por área, caminho de vídeo, tom, cor e
   paleta) é gravado pela skill `escolher-estilo`. Vale como decisão de quem usa: não reescreva à mão. Ficha sem o
   bloco para a área do trabalho: rode `escolher-estilo` antes de compor.

## Marcas cadastradas

Liste `~/.claude/design-skills/marcas/` para ver as que já existem. O pacote não traz ficha de ninguém: só o modelo
em branco (`marcas/_template.md`, nesta skill).

Trabalho sem ficha (faculdade, pessoal, cliente novo): perguntar de quem é e se existe material; se não houver
marca, vale só o resto do sistema.

Marca nova nasce de duas formas: pelo loop completo da skill `estudio` (que grava este
arquivo no portão 9, já com posicionamento e direção visual justificados), ou à mão —
copie `marcas/_template.md` desta skill para `~/.claude/design-skills/marcas/<slug>.md` e preencha com material
**real** (manual, site, arquivos do cliente).

---

## As regras que toda marca precisa ter respondidas

Se alguma destas está em branco no arquivo do cliente, pergunte — não preencha por conta:

1. **Nome exato**, com caixa e acentuação. E o que está morto (nome antigo, sigla
   proibida, grafia errada de pessoa).
2. **Proibições de escrita** — palavra banida, pontuação banida, tom que não se usa.
3. **Paleta**, com token, hex e uso de cada cor. Mais o que é **exclusivo de um produto**
   e não pode vazar para os outros.
4. **Tipografia** por uso (display, corpo, label, número) e as exceções por contexto.
5. **Logo**: onde está o kit oficial, qual recorte serve para interface, qual para capa,
   qual para favicon. Nunca redesenhar, nunca pedir para IA gerar.
6. **Conversão**: o que a peça pede (aplicação, compra, lead, agendamento) e o que nunca
   se exibe (preço, por exemplo).
7. **Prova social**: o que é real e verificável. Nunca inventar nome, número ou depoimento.

## Duas leis que valem para qualquer marca

**Manual novo não revoga regra de produto já dada.** Se o manual da marca traz um acento
que o cliente já disse ser exclusivo de outro produto, o manual perde. Na dúvida, pergunte
— aplicar o manual por cima de uma decisão dele custou uma bronca.

**Ao criar peça derivada de material de outra marca, a paleta da marca-fonte pode ser
ignorada.** O que manda é a campanha.
