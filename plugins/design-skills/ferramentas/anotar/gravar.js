import { readFileSync, mkdirSync, writeFileSync, existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

/**
 * Grava um envio da camada de anotação. É o mesmo código para os dois jeitos
 * de usar (plugin do Vite e servidor avulso), por isso mora aqui.
 *
 * Cada envio vira `<destino>/<data-hora>/` com:
 *   NOTAS.md      o que o Claude lê e aplica
 *   anotacao.json os dados crus (inclusive `aplicado`, quando já foi feito)
 *   rabisco.png   só o desenho, para compor com o screenshot depois
 *
 * E o índice `<destino>/PENDENTES.md` é reescrito a cada envio.
 */
export function gravarAnotacao(dados, destino) {
  const nome = carimbo(dados.quando)
  const dir = join(destino, nome)
  mkdirSync(dir, { recursive: true })

  if (dados.rabisco) {
    // coordenada com casa decimal não serve para o clip do screenshot
    for (const k of ['x', 'y', 'largura', 'altura']) dados.rabisco[k] = Math.round(dados.rabisco[k])
  }
  if (dados.rabisco?.dataUrl) {
    const b64 = dados.rabisco.dataUrl.split(',')[1] ?? ''
    writeFileSync(join(dir, 'rabisco.png'), Buffer.from(b64, 'base64'))
    delete dados.rabisco.dataUrl
  }
  writeFileSync(join(dir, 'anotacao.json'), JSON.stringify(dados, null, 2), 'utf8')
  writeFileSync(join(dir, 'NOTAS.md'), md(dados, nome), 'utf8')
  indexar(destino)
  return { nome, dir }
}

function carimbo(iso) {
  const d = iso ? new Date(iso) : new Date()
  const p = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}`
}

function md(d, nome) {
  const L = [`# Anotações — ${nome}`, '']
  L.push(`- página: \`${d.rota || '/'}\`${d.titulo ? ` — ${d.titulo}` : ''}`)
  L.push(`- endereço: ${d.url}`)
  L.push(`- tela: **${d.viewport.largura}x${d.viewport.altura}**, scroll em y=${d.scroll.y}`)
  if (d.hoverAoLigar?.length) L.push(`- mouse estava sobre: \`${d.hoverAoLigar.at(-1)}\``)
  if (d.rabisco)
    L.push(
      `- desenho: \`rabisco.png\` (área x=${d.rabisco.x} y=${d.rabisco.y}, ${d.rabisco.largura}x${d.rabisco.altura})`,
    )
  L.push('')
  if (d.pinos.length) {
    L.push('## O que mudar', '')
    for (const p of d.pinos) {
      L.push(`- [ ] **${p.n}. ${p.texto}**`)
      L.push(`      - elemento: \`${p.seletor}\``)
      if (p.textoDoElemento) L.push(`      - texto na tela: "${p.textoDoElemento}"`)
      L.push(`      - posição na página: x=${p.x} y=${p.y}`, '')
    }
  }
  if (d.tracos.length) {
    L.push('## Desenho', '')
    L.push(
      `${d.tracos.length} marcação(ões) livre(s) em \`rabisco.png\`. ` +
        `Para ver por cima da página: \`npm run anotar -- anotacoes/${nome}\`.`,
      '',
    )
    for (const t of d.tracos) {
      const a = t.pontos[0]
      const b = t.pontos.at(-1)
      L.push(`- ${t.tipo}: de (${Math.round(a.x)}, ${Math.round(a.y)}) a (${Math.round(b.x)}, ${Math.round(b.y)})`)
    }
    L.push('')
  }
  return L.join('\n')
}

function indexar(destino) {
  const pastas = readdirSync(destino, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .sort()
    .reverse()
  const L = ['# Anotações pendentes', '', 'Da mais nova para a mais velha.', '']
  for (const p of pastas) {
    const arq = join(destino, p, 'anotacao.json')
    if (!existsSync(arq)) continue
    const d = JSON.parse(readFileSync(arq, 'utf8'))
    const resumo = d.pinos?.[0]?.texto?.slice(0, 60) ?? `${d.tracos?.length ?? 0} traço(s)`
    L.push(
      `- [${d.aplicado ? 'x' : ' '}] **${p}** · ${d.viewport.largura}px · ${d.pinos?.length ?? 0} nota(s) — ${resumo}`,
    )
  }
  L.push('')
  writeFileSync(join(destino, 'PENDENTES.md'), L.join('\n'), 'utf8')
}
