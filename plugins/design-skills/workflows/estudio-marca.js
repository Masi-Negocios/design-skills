export const meta = {
  name: 'estudio-marca',
  description: 'Loop de projeto de marca: evidencia -> SWOT/TOWS -> diferencial atacado -> verbal/visual -> peca -> banca',
  whenToUse: 'Projeto de marca inteiro com pesquisa ampla. Rode uma fase por vez (args.fase 1, 2 ou 3): cada fase termina num checkpoint com o usuario.',
  phases: [
    { title: 'Evidencia', detail: 'pesquisa em 3 eixos + publico, tudo auditado' },
    { title: 'Estrategia', detail: 'SWOT com evidencia, TOWS cruzada, diferencial e red team' },
    { title: 'Execucao', detail: 'verbal, visual, peca e banca' },
  ],
}

// args: { dossie: 'caminho/para/dossie', marca: 'Nome', slug: 'slug', fase: 1|2|3, retomarNoPortao?: 6 }
const D = args?.dossie || 'dossie'
const MARCA = args?.marca || '(marca sem nome no args)'
const SLUG = args?.slug || 'marca'
const FASE = args?.fase || 1
const MAX_RODADAS = 2

const VEREDITO = {
  type: 'object',
  required: ['aprovado', 'resumo'],
  properties: {
    aprovado: { type: 'boolean' },
    portaoDeRetorno: { type: ['integer', 'null'], description: 'primeiro portao que falhou, se reprovado' },
    falhas: { type: 'array', items: { type: 'string' } },
    resumo: { type: 'string', description: 'ate 8 linhas' },
  },
}

const FOCO = args?.foco ? `\n\nFOCO PEDIDO PELO CLIENTE (prioridade sobre o generico): ${args.foco}` : ''

const base = `Projeto: ${MARCA} (slug ${SLUG}). Dossie em ${D}/.
Leia ${D}/00-brief.md e ${D}/estado.yaml antes de comecar. Atualize estado.yaml ao terminar.
Escreva em portugues do Brasil. Nada sem fonte: buraco declarado e honesto, buraco preenchido de cabeca e fraude.${FOCO}`

// ---------------------------------------------------------------- FASE 1
async function fase1() {
  phase('Evidencia')
  log(`Levantando evidencia de ${MARCA} em 3 eixos, em paralelo`)

  const eixos = [
    { k: 'categoria', m: 'a CATEGORIA: tamanho, dinamica, como as pessoas compram, o que mudou nos ultimos 24 meses, regulacao e sazonalidade quando houver' },
    { k: 'concorrencia', m: 'a CONCORRENCIA: escolha 3 a 5 concorrentes reais, nomeados, declare o criterio de escolha, e para cada um levante a frase que ele usa, a oferta, o preco quando publico, os canais e onde ele e forte ou fraco' },
    { k: 'demanda', m: 'a DEMANDA: o que as pessoas procuram, com que palavras, o que reclamam da categoria, onde a decisao trava' },
  ]

  await parallel(eixos.map(e => () =>
    agent(`${base}

Seu eixo e ${e.m}.
Escreva sua secao em ${D}/01-evidencias.md sem apagar o trabalho dos outros eixos (releia o arquivo antes de escrever).`,
      { agentType: 'pesquisador', label: `pesquisa:${e.k}`, phase: 'Evidencia' })))

  log('Auditando as fontes do 01 (o que nao tem lastro sai)')
  await agent(`${base}

Audite ${D}/01-evidencias.md afirmacao por afirmacao contra as fontes originais. Edite o arquivo:
confirme, reescreva o que foi esticado, apague o que nao tem lastro (registrando em "## Removido na auditoria") e marque o que e datado.`,
    { agentType: 'auditor-fontes', label: 'auditoria:evidencias', phase: 'Evidencia' })

  log('Levantando publico')
  await agent(`${base}

Seu eixo e o PUBLICO. Escreva ${D}/02-publico.md: ICP por situacao e comportamento, a dor nas palavras deles,
o gatilho de compra, as objecoes em ordem de forca, amostra de linguagem real com origem, e quem NAO e publico.`,
    { agentType: 'pesquisador', label: 'pesquisa:publico', phase: 'Evidencia' })

  const auditoria2 = await agent(`${base}

Audite ${D}/02-publico.md do mesmo jeito. Frase de publico "coletada" que voce nao consegue rastrear ate uma origem real deve sair.`,
    { agentType: 'auditor-fontes', label: 'auditoria:publico', phase: 'Evidencia' })

  return {
    checkpoint: 1,
    proximo: 'Mostre ao usuario o que foi descoberto e as fontes, e pergunte se alguma premissa do briefing mudou. Depois rode a fase 2.',
    auditoria2,
  }
}

// ---------------------------------------------------------------- FASE 2
async function fase2() {
  phase('Estrategia')
  log('SWOT com evidencia e cruzamento TOWS')

  await agent(`${base}

Carregue a skill estudio e siga references/tows.md.
Escreva ${D}/03-swot.md (cada item com ponteiro para a evidencia que o sustenta) e ${D}/04-tows.md
(os quatro cruzamentos virando estrategias executaveis, priorizadas por impacto x viabilidade, com as 3 primeiras marcadas como o plano).
Termine nomeando os candidatos a diferencial que sobreviveram ao corte "um concorrente medido poderia dizer isso amanha?".`,
    { agentType: 'estrategista', label: 'swot+tows', phase: 'Estrategia' })

  let rodada = 0
  let veredito = null

  while (rodada < MAX_RODADAS) {
    rodada++
    const nota = rodada === 1 ? '' : `\n\nEsta e a rodada ${rodada}. O red team reprovou a versao anterior por: ${(veredito?.falhas || []).join(' | ')}. Corrija a causa, nao a redacao.`

    await agent(`${base}

Carregue a skill estudio e siga references/diferencial.md. Rode as quatro lentes (order winners, mapa de categoria, ERRC, anti-posicionamento)
e escreva ${D}/05-posicionamento.md: a frase, a escolha excludente, a prova verificavel, o que muda na peca,
as duas alternativas descartadas com motivo, e o risco.${nota}`,
      { agentType: 'posicionador', label: `posicionamento:r${rodada}`, phase: 'Estrategia' })

    veredito = await agent(`${base}

Ataque o posicionamento em ${D}/05-posicionamento.md com os seis testes de references/diferencial.md.
Verifique nos sites dos concorrentes se algum ja diz a mesma coisa. Escreva sua secao "## Parecer do red team" dentro do arquivo.
Duas falhas ou mais = reprovado. Proponha obrigatoriamente a melhor alternativa que voce conseguir formular.`,
      { agentType: 'advogado-do-diabo', label: `red-team:r${rodada}`, phase: 'Estrategia', schema: VEREDITO })

    log(`Red team rodada ${rodada}: ${veredito?.aprovado ? 'sobreviveu' : 'derrubou'}`)
    if (veredito?.aprovado) break
  }

  return {
    checkpoint: 2,
    aprovado: !!veredito?.aprovado,
    veredito,
    proximo: veredito?.aprovado
      ? 'Leve o diferencial e as alternativas descartadas ao usuario. Com o ok dele, rode a fase 3.'
      : `O posicionamento nao sobreviveu em ${MAX_RODADAS} rodadas. NAO rode a fase 3: leve as duas tentativas e os motivos ao usuario e decidam juntos.`,
  }
}

// ---------------------------------------------------------------- FASE 3
async function fase3() {
  phase('Execucao')

  const portao = args?.retomarNoPortao || 8

  if (portao <= 8) {
    log('Identidade verbal')
    await agent(`${base}

Escreva ${D}/06-verbal.md a partir de ${D}/05-posicionamento.md e ${D}/02-publico.md:
frase-mae, tres provas, chamada que diz o resultado para a pessoa, tom com tres adjetivos e tres antonimos,
vocabulario que usamos e que nao usamos, e exemplos aplicados (headline, subhead, botao, e-mail curto).`,
      { agentType: 'verbal', label: 'verbal', phase: 'Execucao' })
  }

  if (portao <= 9) {
    log('Direcao visual e gravacao das regras de marca')
    await agent(`${base}

Carregue gosto-design. Escreva ${D}/07-visual.md com a ideia visual em uma frase, paleta justificada, tipografia,
forma/textura/imagem com origem declarada, referencias e proibicoes.
Depois grave as regras duraveis em ~/.claude/design-skills/marcas/${SLUG}.md, no formato do _template.md daquela skill.`,
      { agentType: 'visual', label: 'visual', phase: 'Execucao' })
  }

  log('Construindo a peca')
  await agent(`${base}

Construa a peca em ${D}/08-peca/ seguindo gosto-design, a skill marca (marcas/${SLUG}.md) e o dossie.
Nenhum dado, nome ou depoimento fora do dossie. Suba o dev server, meça renderizado em 390/1280/1366x768/1920,
confira o CTA dentro da dobra, console limpo e typecheck, e rode o checklist inteiro da gosto-design item a item.`,
    { agentType: 'executor', label: 'peca', phase: 'Execucao' })

  const parecer = await agent(`${base}

Voce e a banca. Aplique todas as rubricas de references/rubricas.md, teste a linha de sustentacao elo por elo,
confira 5 afirmacoes da peca contra as fontes originais e rode o teste do "troca o logo" na peca pronta.
Escreva ${D}/09-parecer.md. Se reprovar, nomeie o PRIMEIRO portao que falhou.`,
    { agentType: 'banca', label: 'banca', phase: 'Execucao', schema: VEREDITO })

  return {
    checkpoint: 3,
    parecer,
    proximo: parecer?.aprovado
      ? 'Mostre a peca rodando local e o parecer ao usuario.'
      : `Banca reprovou. Rode a fase 3 de novo com args.retomarNoPortao = ${parecer?.portaoDeRetorno ?? 8}. Se este portao ja falhou duas vezes, pare e leve ao usuario.`,
  }
}

// ---------------------------------------------------------------- despacho
if (FASE === 1) return await fase1()
if (FASE === 2) return await fase2()
if (FASE === 3) return await fase3()
return { erro: `fase invalida: ${FASE}. Use 1, 2 ou 3.` }
