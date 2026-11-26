/**
 * Põe o rabisco de volta por cima da página.
 *
 * A camada de anotação não pode fotografar a própria página (o navegador só
 * captura tela com permissão explícita), então ela salva as COORDENADAS de
 * cada traço. Aqui a página é reaberta na mesma largura, os traços são
 * redesenhados nela e o resultado é fotografado.
 *
 *   npm run anotar -- anotacoes/2026-09-02_1546
 *
 * Marcação espalhada pela página vira VÁRIAS imagens, uma por região: uma tira
 * de 10.000px de altura não se lê, e o canvas do navegador nem chega a tanto.
 * Cada arquivo sai como `composto-1.png`, `composto-2.png`…
 */
import { readFileSync, writeFileSync, readdirSync, unlinkSync } from 'node:fs'
import { join, isAbsolute } from 'node:path'
import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'

// esta ferramenta mora fora do projeto (é um link simbólico), então o
// playwright tem de ser resolvido a partir de QUEM chamou, não daqui
const requireDoProjeto = createRequire(pathToFileURL(join(process.cwd(), 'package.json')))
let chromium
try {
  // `require` e não `import()`: o playwright é CommonJS, e o import dinâmico
  // devolve o módulo dentro de `default` sem as exportações nomeadas
  ;({ chromium } = requireDoProjeto('playwright'))
} catch {
  console.error(
    [
      'Este passo precisa do playwright no projeto:',
      '  npm i -D playwright --ignore-scripts',
      '(as notas em NOTAS.md já servem sem ele: isto é só para ver o desenho por cima da página)',
    ].join('\n'),
  )
  process.exit(1)
}

const alvo = process.argv[2]
if (!alvo) {
  console.error('uso: npm run anotar -- <pasta-da-anotacao> [url]')
  process.exit(1)
}
const dir = isAbsolute(alvo) ? alvo : join(process.cwd(), alvo)
const dados = JSON.parse(readFileSync(join(dir, 'anotacao.json'), 'utf8'))
const url = process.argv[3] ?? dados.url

if (!dados.tracos?.length) {
  console.log('Esta anotação não tem desenho, só notas. Leia NOTAS.md.')
  process.exit(0)
}

/* ── as regiões: traços vizinhos entram na mesma imagem ────────────────── */
const MARGEM = 90
const SEPARA = 420 // vão vertical que separa duas regiões
const caixas = dados.tracos.map((t) => ({
  traco: t,
  y0: Math.min(...t.pontos.map((p) => p.y)),
  y1: Math.max(...t.pontos.map((p) => p.y)),
}))
caixas.sort((a, b) => a.y0 - b.y0)

const regioes = []
for (const c of caixas) {
  const ultima = regioes.at(-1)
  if (ultima && c.y0 - ultima.y1 < SEPARA) {
    ultima.y1 = Math.max(ultima.y1, c.y1)
    ultima.tracos.push(c.traco)
  } else {
    regioes.push({ y0: c.y0, y1: c.y1, tracos: [c.traco] })
  }
}

const nav = await chromium.launch()
const ctx = await nav.newContext({
  viewport: { width: dados.viewport.largura, height: dados.viewport.altura },
  deviceScaleFactor: 1,
})
const pag = await ctx.newPage()
await pag.goto(url, { waitUntil: 'networkidle' })

// rolar a página inteira acorda as animações de entrada; sem isso o trecho
// fotografado pode sair vazio, com os blocos ainda em opacity 0
await pag.evaluate(async () => {
  for (let p = 0; p < document.body.scrollHeight; p += 500) {
    window.scrollTo(0, p)
    await new Promise((r) => setTimeout(r, 90))
  }
  window.scrollTo(0, 0)
})
await pag.waitForTimeout(1500)

// desenhar os traços na própria página, em coordenadas de documento
await pag.evaluate((tracos) => {
  document.getElementById('anotar-composicao')?.remove()
  const c = document.createElement('canvas')
  c.id = 'anotar-composicao'
  const larg = document.documentElement.scrollWidth
  const alt = document.documentElement.scrollHeight
  c.width = larg
  c.height = alt
  Object.assign(c.style, {
    position: 'absolute',
    left: '0',
    top: '0',
    width: `${larg}px`,
    height: `${alt}px`,
    zIndex: '2147483000',
    pointerEvents: 'none',
  })
  document.body.appendChild(c)
  const g = c.getContext('2d')
  g.strokeStyle = '#ff2d55'
  g.fillStyle = '#ff2d55'
  g.lineWidth = 3
  g.lineCap = 'round'
  g.lineJoin = 'round'
  for (const t of tracos) {
    const [a, b] = t.pontos
    if (t.tipo === 'caneta') {
      g.beginPath()
      t.pontos.forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)))
      g.stroke()
      continue
    }
    if (!b) continue
    if (t.tipo === 'caixa') {
      g.strokeRect(a.x, a.y, b.x - a.x, b.y - a.y)
      continue
    }
    g.beginPath()
    g.moveTo(a.x, a.y)
    g.lineTo(b.x, b.y)
    g.stroke()
    const ang = Math.atan2(b.y - a.y, b.x - a.x)
    const L = 13
    g.beginPath()
    g.moveTo(b.x, b.y)
    g.lineTo(b.x - L * Math.cos(ang - 0.4), b.y - L * Math.sin(ang - 0.4))
    g.lineTo(b.x - L * Math.cos(ang + 0.4), b.y - L * Math.sin(ang + 0.4))
    g.closePath()
    g.fill()
  }
}, dados.tracos)

// limpar composições anteriores para não confundir com as novas
for (const f of readdirSync(dir)) if (/^composto/.test(f)) unlinkSync(join(dir, f))

const alturaDoc = await pag.evaluate(() => document.documentElement.scrollHeight)
const larguraDoc = await pag.evaluate(() => document.documentElement.scrollWidth)
let n = 0
for (const r of regioes) {
  const y = Math.max(0, Math.round(r.y0 - MARGEM))
  const altura = Math.min(Math.round(r.y1 - r.y0 + MARGEM * 2), alturaDoc - y)
  const saida = join(dir, `composto-${++n}.png`)
  writeFileSync(
    saida,
    await pag.screenshot({
      fullPage: true,
      clip: { x: 0, y, width: larguraDoc, height: altura },
    }),
  )
  console.log(`composto-${n}.png  y=${y}..${y + altura}  (${r.tracos.length} traço(s))`)
}
await nav.close()
console.log(`\n${n} imagem(ns) em ${dir}`)
