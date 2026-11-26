---
name: estudio
description: Linha de montagem de projeto de marca inteiro, do briefing à peça revisada — pesquisa com fonte, público, SWOT com evidência, SWOT cruzada (TOWS), diferencial testado por um advogado do diabo, verbal, visual, execução e uma banca que aprova ou reprova. Use quando o pedido for uma marca nova, um reposicionamento, uma campanha, um projeto do zero, uma análise SWOT ou de concorrência, ou quando ele perguntar "qual é o nosso diferencial". Não use para tarefa avulsa de layout (isso é gosto-design direto).
---

# Estúdio — o loop de projeto de marca

Uma linha de montagem com **portões**: cada etapa produz um artefato em disco, e ninguém
passa do portão sem o artefato anterior existir e passar na rubrica. No fim, uma **banca**
lê o conjunto e dá veredito. Reprovou, volta para o primeiro portão que falhou — não para
o começo.

O sistema é feito de três coisas:
- **este SOP** (o que vale, em que ordem, com que critério)
- **agentes** deste plugin (quem executa cada portão, em contexto próprio)
- **o dossiê** em disco (a memória: nenhum estado mora em conversa)

Referências: `references/tows.md` (o método analítico) · `references/diferencial.md` (como
achar e testar o que faz a marca ser outra coisa) · `references/rubricas.md` (o que a banca
mede em cada portão) · `references/dossie.md` (os esqueletos dos artefatos).

---

## Começar

1. Pergunte o mínimo: **de quem é a marca, o que ela vende, para quem, e o que o cliente
   acha que é o problema.** Nada além disso — o resto o sistema descobre.
2. Crie `<projeto>/dossie/` e escreva `00-brief.md` com o que ele disse, separando
   **fato** (o que ele afirmou) de **hipótese** (o que você inferiu). Hipótese não
   verificada nunca entra como fato nos portões seguintes.
3. Crie `estado.yaml` (esqueleto em `references/dossie.md`) e rode o portão 1.

---

## Os portões

| # | portão | agente | artefato | passa quando |
|---|---|---|---|---|
| 1 | Evidência | `pesquisador` ×3 em paralelo (categoria · concorrência · demanda) | `01-evidencias.md` | toda afirmação tem fonte e grau de confiança |
| 2 | Auditoria de fontes | `auditor-fontes` | carimbo no `01` | zero afirmação sem lastro; as inventadas foram apagadas |
| 3 | Público | `pesquisador` (mandato de público) | `02-publico.md` | ICP com dor, gatilho de compra e **a linguagem real** de quem compra |
| 4 | SWOT com evidência | `estrategista` | `03-swot.md` | cada item aponta para uma linha do `01`/`02`; nada genérico |
| 5 | SWOT cruzada (TOWS) | `estrategista` | `04-tows.md` | os 4 cruzamentos viraram **estratégias**, não listas |
| 6 | Diferencial | `posicionador` | `05-posicionamento.md` | passa no teste do "troca o logo" (ver abaixo) |
| 7 | Red team | `advogado-do-diabo` | parecer dentro do `05` | o diferencial sobreviveu ao ataque, ou foi trocado |
| 8 | Verbal | `verbal` | `06-verbal.md` | nome/tom/mensagem derivam do `05`, não do gosto de quem escreveu |
| 9 | Visual | `visual` | `07-visual.md` + `marca/marcas/<slug>.md` | direção visual justificada pelo posicionamento; regras de marca gravadas |
| 10 | Execução | `executor` | `08-peca/` | a peça roda, medida, com o checklist da `gosto-design` |
| 11 | Banca | `banca` | `09-parecer.md` | veredito APROVADO, ou lista do que volta e para qual portão |

**O teste do "troca o logo"** (o mais importante do sistema): pegue a frase de
posicionamento e troque o nome da marca pelo do maior concorrente. Se continuar
verdadeira, **não é diferencial** — é higiene de categoria. Volta ao portão 6.

---

## Os três checkpoints com ele

O loop roda sozinho entre os portões, mas **para e mostra** em três momentos. Em cada um,
apresente em no máximo 15 linhas e pergunte se segue:

- **Checkpoint 1 — depois do portão 3.** O que descobrimos do mercado e de quem compra, com
  as fontes. É aqui que ele corrige uma premissa errada de briefing, antes de custar dez
  etapas.
- **Checkpoint 2 — depois do portão 7.** O diferencial, já atacado e sobrevivente, com as
  duas alternativas que foram descartadas e por quê. É a decisão mais cara do projeto.
- **Checkpoint 3 — no portão 11.** A peça rodando local + o parecer da banca.

Fora desses três, não pergunte: decida, registre a decisão no artefato e siga.

---

## As regras do loop

1. **Retomar, não recomeçar.** Reprovou no portão 6, refaz do 6. Os artefatos anteriores
   continuam válidos, salvo se o parecer disser explicitamente que a evidência caiu.
2. **Duas rodadas por portão, no máximo.** Falhou duas vezes, pare e leve a ele com as duas
   tentativas e o motivo da reprovação. Loop que não converge é dinheiro queimado.
3. **Artefato, não conversa.** Agente não conta o que fez em prosa: escreve o arquivo e
   devolve o caminho + um resumo de 5 linhas. Quem vem depois lê o arquivo.
4. **Ninguém julga o próprio trabalho.** Quem escreve o posicionamento não é quem o ataca;
   quem faz a peça não é quem dá o veredito.
5. **Cada agente recebe mandato fechado:** objetivo, formato de saída, onde procurar, onde
   parar. Mandato vago faz dois agentes fazerem a mesma coisa e ninguém fazer o resto.
6. **Custo é real.** Este loop gasta muito mais que uma conversa. Rode inteiro em projeto
   de verdade; para pergunta avulsa, chame o agente do portão direto.

---

## As regras que não se dobram

- **Nada inventado.** Número, fonte, concorrente, depoimento ou dado de mercado sem origem
  verificável não entra — nem como exemplo. Se não achou, escreva "não encontrado" e siga:
  buraco declarado é honesto, buraco preenchido é fraude.
- **Fato e hipótese ficam separados** em todo artefato, sempre nomeados.
- **A marca do cliente manda.** Se existe `<casa>/marcas/<slug>.md`, ele
  vale sobre qualquer conclusão estética deste loop.
- **A execução obedece a `gosto-design`.** O estúdio decide *o que* dizer; as leis de
  composição decidem *como* a tela é montada. Nenhuma etapa daqui revoga aquilo.
- **Português do Brasil** em todo artefato.

---

## Rodar rápido (opcional)

Existe um script de workflow que executa as fases com paralelismo real e vem com o plugin
(`workflows/estudio-marca.js`). São três chamadas, uma por checkpoint:

```
Workflow({ name: 'design-skills:estudio-marca', args: { dossie: '<projeto>/dossie', marca: 'Nome',
           slug: 'slug', fase: 1 } })
```

`fase: 2` depois do checkpoint 1, `fase: 3` depois do checkpoint 2. Se a banca reprovar,
repita a fase 3 com `retomarNoPortao: <n>` — ela retoma dali, não do começo.

**Só rode o workflow se ele pedir**, ou se o projeto for grande o bastante para justificar:
o loop completo custa muito mais que uma conversa. Sem workflow, o sistema funciona igual —
você despacha os agentes na ordem da tabela, um por vez, lendo o artefato de cada um.

Os agentes vêm com o plugin: `pesquisador`, `auditor-fontes`, `estrategista`,
`posicionador`, `advogado-do-diabo`, `verbal`, `visual`, `executor`, `banca`. Cada um pode
ser chamado sozinho, fora do loop, quando o pedido for pontual ("faz uma SWOT disso",
"ataca esse posicionamento").
