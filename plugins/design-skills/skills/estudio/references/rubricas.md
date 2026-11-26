# Rubricas — o que a banca mede, portão a portão

Rubrica existe para o veredito não ser gosto. Cada portão tem critérios binários: ou o
artefato tem aquilo, ou não tem. **Um critério falho reprova o portão** — não existe "quase".

Quem avalia nunca é quem produziu.

---

## Portão 1–2 · Evidência

- [ ] Toda afirmação tem fonte identificável (link, documento, ou "informado pelo cliente")
- [ ] Toda fonte tem data; o que tem mais de 24 meses está marcado como datado
- [ ] Grau de confiança (alta/média/baixa) em cada bloco
- [ ] Concorrentes analisados estão **nomeados**, com o critério de escolha declarado
- [ ] Nenhum número redondo suspeito sem origem ("cerca de 70% das empresas…")
- [ ] O que não foi encontrado está escrito como não encontrado

## Portão 3 · Público

- [ ] ICP descrito por comportamento e situação, não por faixa etária e "gosta de
      tecnologia"
- [ ] A dor está nomeada com as palavras de quem sente
- [ ] O gatilho de compra (o que acontece no dia em que a pessoa decide procurar) está lá
- [ ] Existe amostra de **linguagem real** (frases coletadas, não inventadas)
- [ ] Objeções principais listadas

## Portão 4 · SWOT

- [ ] Cada item aponta para uma linha de evidência do `01`/`02`
- [ ] Nenhum item externo aparece como força/fraqueza (e vice-versa)
- [ ] Nenhum adjetivo sem medida
- [ ] Nenhum item que serviria igual para qualquer concorrente
- [ ] 4 a 7 itens por quadrante
- [ ] Hipóteses marcadas como hipóteses

## Portão 5 · TOWS

- [ ] Os quatro cruzamentos (SO, ST, WO, WT) têm estratégia
- [ ] Cada estratégia é executável: verbo + alvo + mecanismo + prazo + métrica
- [ ] Estratégias priorizadas por impacto × viabilidade, com nota visível
- [ ] As 3 primeiras estão marcadas como o plano
- [ ] Nenhuma estratégia depende de recurso que a marca não tem nem pode obter

## Portão 6–7 · Diferencial

- [ ] As quatro lentes rodaram (order winners, mapa de categoria, ERRC, anti-posicionamento)
- [ ] Frase de posicionamento no formato, sem adjetivo de enfeite
- [ ] A escolha excludente está escrita ("não vamos ___")
- [ ] A prova é verificável
- [ ] Passou nos 6 testes do red team (máximo 1 falha, e a falha está declarada no risco)
- [ ] As duas alternativas descartadas estão registradas com motivo
- [ ] Está escrito o que muda na peça por causa dessa decisão

## Portão 8 · Verbal

- [ ] Tom derivado do posicionamento, não do gosto de quem escreveu
- [ ] Hierarquia de mensagem: uma frase-mãe, três provas, uma chamada
- [ ] Vocabulário bate com o `02-publico.md`
- [ ] Lista do que a marca **não** diz
- [ ] Se a marca já tem regra em `marca/marcas/<slug>.md`, nada aqui a contradiz

## Portão 9 · Visual

- [ ] Cada decisão visual (paleta, tipo, forma) tem uma linha de justificativa ligada ao
      posicionamento
- [ ] Nada foi inventado de cabeça: origem declarada para forma, textura e ícone
- [ ] Contraste e legibilidade conferidos
- [ ] O arquivo de marca foi escrito/atualizado em `<casa>/marcas/<slug>.md`
- [ ] Passa no teste do template da `gosto-design` ("se eu trocar o logo, vira outro site?")

## Portão 10 · Execução

- [ ] Checklist inteiro da `gosto-design` rodado
- [ ] Rodou local, medido nos 4 breakpoints, CTA dentro da dobra
- [ ] Console limpo, typecheck passando, screenshot conferido
- [ ] A peça diz o que o posicionamento decidiu — leitura cruzada com o `05`
- [ ] Nenhum dado, nome ou depoimento inventado apareceu na peça

## Portão 11 · Banca

O parecer final (`09-parecer.md`) tem, obrigatoriamente:

```markdown
# Parecer — <projeto>, rodada <n>

**Veredito:** APROVADO | REPROVADO — volta ao portão <n>

## Coerência da linha
Uma linha por elo: briefing → evidência → SWOT → TOWS → diferencial → verbal → visual →
peça. Onde a linha se rompe (a peça promete algo que a evidência não sustenta), aponte.

## Portões
| portão | resultado | o que falta |

## Os três riscos
O que pode derrubar este projeto na vida real, em ordem de probabilidade.

## O que eu faria diferente
Uma alternativa que a banca defenderia, mesmo aprovando.
```

**A banca é obrigada a tentar reprovar.** Parecer que só elogia é parecer inútil: se
aprovar, precisa dizer o que quase reprovou.
