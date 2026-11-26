# O dossiê — estrutura, estado e esqueletos

O dossiê é a memória do projeto. Nenhum estado mora em conversa: se não está no arquivo,
não existe. Isso é o que permite retomar do portão 6 três dias depois, ou outro agente
continuar sem ter visto nada do que veio antes.

```
<projeto>/dossie/
  estado.yaml           ← onde o loop está
  00-brief.md
  01-evidencias.md
  02-publico.md
  03-swot.md
  04-tows.md
  05-posicionamento.md
  06-verbal.md
  07-visual.md
  08-peca/              ← o código, o deck, a arte
  09-parecer.md
  fontes.md             ← todas as referências, com data de acesso
```

---

## `estado.yaml`

```yaml
projeto: <slug>
marca: <nome>
iniciado: 2026-08-28
portao_atual: 4
rodada_do_portao: 1        # máximo 2; na 3ª, escalar para o usuário
checkpoints:
  1_evidencia: pendente     # pendente | aprovado | ajustar
  2_diferencial: pendente
  3_peca: pendente
portoes:
  1_evidencia: ok
  2_auditoria: ok
  3_publico: ok
  4_swot: em_andamento
  5_tows: -
  6_diferencial: -
  7_red_team: -
  8_verbal: -
  9_visual: -
  10_execucao: -
  11_banca: -
pendencias:
  - "não achei faturamento dos concorrentes; usar proxy de nº de funcionários"
decisoes:
  - "2026-08-28 · público principal é B2B, não B2C — confirmado no checkpoint 1"
```

Regra: **todo agente atualiza o `estado.yaml` ao terminar** — portão, rodada, pendências e
qualquer decisão que ele tomou sozinho.

---

## Esqueletos

### `00-brief.md`
```markdown
# Briefing — <marca>

## O que ele disse (fato)
## O que eu inferi (hipótese — precisa virar fato ou cair)
## O que a marca vende, para quem, e por quanto
## O problema declarado
## O problema que eu suspeito ser o real
## Restrições (prazo, verba, o que não pode ser tocado)
## O que este projeto precisa entregar para ter valido a pena
```

### `01-evidencias.md`
```markdown
# Evidências

## Categoria
- <afirmação> — <fonte, data> — confiança: alta/média/baixa

## Concorrentes analisados
Critério de escolha: <por que estes>
### <Concorrente 1>
- posicionamento declarado (a frase que ele usa):
- oferta e preço:
- canais e volume:
- o que ele faz bem / o buraco dele:
- fontes:

## Demanda e comportamento
## O que NÃO foi encontrado
```

### `02-publico.md`
```markdown
# Público

## ICP (situação e comportamento, não demografia solta)
## A dor, nas palavras deles
## O gatilho: o que acontece no dia em que a pessoa vai procurar
## Objeções, em ordem de força
## Amostra de linguagem real (frases coletadas + origem)
## Quem NÃO é público
```

### `03-swot.md` / `04-tows.md`
Formato e regras em `tows.md`. O `04` termina com **as 3 estratégias priorizadas** e a
nota de cada uma.

### `05-posicionamento.md`
Formato em `diferencial.md`, incluindo o parecer do red team e as alternativas descartadas.

### `06-verbal.md`
```markdown
# Verbal

## Frase-mãe
## Três provas
## Chamada
## Tom (3 adjetivos + 3 antônimos: como NÃO soar)
## Vocabulário que usamos / que não usamos
## Exemplos: headline, subhead, botão, e-mail curto
```

### `07-visual.md`
```markdown
# Direção visual

## A ideia visual em uma frase (o que só esta marca poderia ser)
## Paleta — cada cor com justificativa ligada ao posicionamento
## Tipografia — display, corpo, número
## Forma, textura e imagem — origem declarada de cada uma
## Referências (com o que roubar de cada, via dissecar-referencia)
## O que fica proibido nesta marca
```

Ao fechar o portão 9, grave as regras duráveis em
`<casa>/marcas/<slug>.md` — a partir dali, toda peça futura da marca lê de
lá, sem precisar do dossiê.

### `fontes.md`
```markdown
| # | fonte | o que sustenta | data de acesso | confiança |
```
