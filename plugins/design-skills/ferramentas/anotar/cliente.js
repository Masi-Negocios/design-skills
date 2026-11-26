/**
 * ANOTAR — camada de marcação por cima da página, para revisar desenho.
 *
 * Liga com Alt+A (ou pela bolinha no canto). Enquanto está ligada, a página
 * não recebe clique: tudo o que você faz é marcação.
 *
 *   1 caneta · 2 seta · 3 caixa · 4 pino com nota
 *   Ctrl+Z desfaz · Enter salva a nota · Esc sai
 *
 * O que ela salva não é só o desenho: cada pino leva o SELETOR do elemento, o
 * texto dele, a rota, a largura da tela e a posição do scroll. É isso que
 * transforma "arruma esse box aqui" em "arruma o `#painel-recebe` em 1366".
 *
 * Roda só em desenvolvimento — o plugin do Vite só injeta este arquivo no
 * servidor de dev, nunca no build.
 */
;(() => {
  if (window.__anotar) return
  window.__anotar = true

  const COR = '#ff2d55'
  const Z = 2147483000
  // De onde este arquivo veio manda para onde a anotação vai: servido pelo
  // Vite, é a própria origem; injetado pelo favorito numa página qualquer
  // (Lovable, site publicado), é o servidor avulso na 5599.
  const ORIGEM = (() => {
    try {
      return document.currentScript ? new URL(document.currentScript.src).origin : ''
    } catch {
      return ''
    }
  })()
  const ENDPOINT = `${ORIGEM && ORIGEM !== location.origin ? ORIGEM : ''}/__anotar`

  let ligado = false
  let ferramenta = 'caneta'
  const tracos = [] // {tipo, pontos:[{x,y}], cor}
  const pinos = [] // {n, texto, seletor, ...}
  let desenhando = null
  let hoverAoLigar = []

  /* ── casca ──────────────────────────────────────────────────────────── */
  const css = `
  #anotar-palco{position:fixed;inset:0;z-index:${Z};cursor:crosshair}
  #anotar-canvas{position:absolute;inset:0;width:100%;height:100%}
  #anotar-barra{position:fixed;left:14px;bottom:14px;z-index:${Z + 2};display:flex;gap:4px;
    padding:6px;border-radius:12px;background:#14161acc;backdrop-filter:none;
    box-shadow:0 8px 30px rgb(0 0 0/.35);font:500 12px/1 ui-sans-serif,system-ui,sans-serif}
  #anotar-barra button{all:unset;display:grid;place-items:center;width:34px;height:32px;
    border-radius:8px;color:#e8eaed;cursor:pointer;font-size:15px}
  #anotar-barra button[aria-pressed="true"]{background:${COR};color:#fff}
  #anotar-barra button:hover{background:#ffffff22}
  #anotar-barra .sep{width:1px;margin:4px 3px;background:#ffffff22}
  #anotar-barra .rotulo{display:grid;place-items:center;padding:0 8px;color:#9aa0a6;letter-spacing:.04em}
  #anotar-bolinha{position:fixed;left:14px;bottom:14px;z-index:${Z};width:34px;height:34px;
    border-radius:999px;background:#14161acc;color:#fff;display:grid;place-items:center;
    cursor:pointer;font:600 15px/1 ui-sans-serif,system-ui,sans-serif;border:none;
    box-shadow:0 6px 20px rgb(0 0 0/.3);opacity:.35;transition:opacity .2s}
  #anotar-bolinha:hover{opacity:1}
  .anotar-pino{position:absolute;z-index:${Z + 1};width:24px;height:24px;margin:-12px 0 0 -12px;
    border-radius:999px 999px 999px 2px;background:${COR};color:#fff;display:grid;place-items:center;
    font:700 12px/1 ui-sans-serif,system-ui,sans-serif;box-shadow:0 3px 10px rgb(0 0 0/.35);
    pointer-events:auto;cursor:default}
  .anotar-balao{position:absolute;z-index:${Z + 1};max-width:280px;margin:16px 0 0 14px;padding:8px 10px;
    border-radius:10px;background:#14161a;color:#fff;font:400 12.5px/1.45 ui-sans-serif,system-ui,sans-serif;
    box-shadow:0 8px 26px rgb(0 0 0/.35);white-space:pre-wrap}
  #anotar-campo{position:absolute;z-index:${Z + 3};width:280px;padding:9px 11px;border:2px solid ${COR};
    border-radius:10px;background:#14161a;color:#fff;font:400 13px/1.45 ui-sans-serif,system-ui,sans-serif;
    resize:none;outline:none;box-shadow:0 10px 30px rgb(0 0 0/.4)}
  #anotar-aviso{position:fixed;left:50%;bottom:64px;transform:translateX(-50%);z-index:${Z + 4};
    padding:9px 14px;border-radius:10px;background:#14161a;color:#fff;
    font:500 12.5px/1.4 ui-sans-serif,system-ui,sans-serif;box-shadow:0 10px 30px rgb(0 0 0/.4);
    max-width:min(560px,86vw)}
  html.anotar-ativo *{cursor:crosshair !important}
  `

  const estilo = document.createElement('style')
  estilo.textContent = css
  document.head.appendChild(estilo)

  const bolinha = document.createElement('button')
  bolinha.id = 'anotar-bolinha'
  bolinha.textContent = '✎'
  bolinha.title = 'Anotar na página (Alt+A)'
  bolinha.onclick = () => ligar()
  document.body.appendChild(bolinha)

  let palco, canvas, ctx, barra
  const camadaPinos = document.createElement('div')
  camadaPinos.id = 'anotar-pinos'

  /* ── ligar / desligar ───────────────────────────────────────────────── */
  function ligar() {
    if (ligado) return
    // quem estava sob o mouse ANTES de a barra roubar o hover: é o que
    // permite anotar estado de hover ("o painel some quando passo aqui")
    hoverAoLigar = [...document.querySelectorAll(':hover')].map(seletorDe).slice(-3)
    ligado = true
    bolinha.style.display = 'none'
    document.documentElement.classList.add('anotar-ativo')

    palco = document.createElement('div')
    palco.id = 'anotar-palco'
    canvas = document.createElement('canvas')
    canvas.id = 'anotar-canvas'
    palco.appendChild(canvas)
    document.body.appendChild(palco)
    if (!camadaPinos.isConnected) document.body.appendChild(camadaPinos)
    ctx = canvas.getContext('2d')
    medirCanvas()

    barra = document.createElement('div')
    barra.id = 'anotar-barra'
    barra.innerHTML = `
      <button data-f="caneta" title="Caneta (1)">✏️</button>
      <button data-f="seta" title="Seta (2)">↗</button>
      <button data-f="caixa" title="Caixa (3)">▭</button>
      <button data-f="pino" title="Pino com nota (4)">💬</button>
      <span class="sep"></span>
      <button data-a="desfazer" title="Desfazer (Ctrl+Z)">↩</button>
      <button data-a="limpar" title="Limpar tudo">🗑</button>
      <span class="sep"></span>
      <button data-a="salvar" title="Salvar e mandar para o Claude (Ctrl+S)">💾</button>
      <button data-a="sair" title="Sair (Esc)">✕</button>
      <span class="rotulo" id="anotar-conta"></span>`
    document.body.appendChild(barra)
    barra.addEventListener('click', naBarra)

    palco.addEventListener('pointerdown', comecar)
    window.addEventListener('pointermove', mover)
    window.addEventListener('pointerup', terminar)
    window.addEventListener('scroll', redesenhar, { passive: true })
    window.addEventListener('resize', () => {
      medirCanvas()
      redesenhar()
    })
    marcarFerramenta()
    contar()
    avisar('Anotação ligada. 1 caneta · 2 seta · 3 caixa · 4 pino. Ctrl+S salva.', 2600)
  }

  function desligar() {
    if (!ligado) return
    confirmarNota()
    ligado = false
    document.documentElement.classList.remove('anotar-ativo')
    palco?.remove()
    barra?.remove()
    window.removeEventListener('pointermove', mover)
    window.removeEventListener('pointerup', terminar)
    window.removeEventListener('scroll', redesenhar)
    bolinha.style.display = ''
  }

  function medirCanvas() {
    const dpr = window.devicePixelRatio || 1
    canvas.width = Math.round(innerWidth * dpr)
    canvas.height = Math.round(innerHeight * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }

  /* ── desenho ────────────────────────────────────────────────────────── */
  function pagina(e) {
    return { x: e.clientX + scrollX, y: e.clientY + scrollY }
  }

  function comecar(e) {
    if (e.button !== 0) return
    // clicou em outro lugar: a nota aberta vira pino em vez de sumir
    if (!e.target.closest?.('#anotar-campo')) confirmarNota()
    // sem isto o navegador tira o foco do campo de nota assim que o clique
    // termina (o padrão do mousedown é focar o alvo), e a nota nasce morta;
    // de quebra, impede a seleção de texto ao arrastar a caneta
    e.preventDefault()
    if (ferramenta === 'pino') return criarPino(e)
    desenhando = { tipo: ferramenta, pontos: [pagina(e)] }
    palco.setPointerCapture?.(e.pointerId)
  }

  function mover(e) {
    if (!desenhando) return
    const p = pagina(e)
    if (desenhando.tipo === 'caneta') desenhando.pontos.push(p)
    else desenhando.pontos[1] = p
    redesenhar()
  }

  function terminar() {
    if (!desenhando) return
    if (desenhando.pontos.length > 1) tracos.push(desenhando)
    desenhando = null
    contar()
    redesenhar()
  }

  /**
   * Desenha um traço num contexto qualquer, descontando um deslocamento. O
   * deslocamento é o scroll quando o alvo é a tela, e o canto da área marcada
   * quando o alvo é o PNG exportado — daí ele ser argumento, e não `scrollX`
   * lido aqui dentro.
   */
  function riscar(t, g = ctx, ox = scrollX, oy = scrollY) {
    const [a, b] = t.pontos
    g.strokeStyle = COR
    g.fillStyle = COR
    g.lineWidth = 3
    g.lineCap = 'round'
    g.lineJoin = 'round'
    if (t.tipo === 'caneta') {
      g.beginPath()
      t.pontos.forEach((p, i) => {
        const x = p.x - ox
        const y = p.y - oy
        i ? g.lineTo(x, y) : g.moveTo(x, y)
      })
      g.stroke()
      return
    }
    if (!b) return
    const ax = a.x - ox
    const ay = a.y - oy
    const bx = b.x - ox
    const by = b.y - oy
    if (t.tipo === 'caixa') {
      g.strokeRect(ax, ay, bx - ax, by - ay)
      return
    }
    // seta: haste + ponta cheia, do primeiro ponto para o segundo
    g.beginPath()
    g.moveTo(ax, ay)
    g.lineTo(bx, by)
    g.stroke()
    const ang = Math.atan2(by - ay, bx - ax)
    const L = 13
    g.beginPath()
    g.moveTo(bx, by)
    g.lineTo(bx - L * Math.cos(ang - 0.4), by - L * Math.sin(ang - 0.4))
    g.lineTo(bx - L * Math.cos(ang + 0.4), by - L * Math.sin(ang + 0.4))
    g.closePath()
    g.fill()
  }

  function redesenhar() {
    if (!ligado) return
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    tracos.forEach((t) => riscar(t))
    if (desenhando) riscar(desenhando)
  }

  /* ── pinos ──────────────────────────────────────────────────────────── */
  /**
   * Uma nota por vez fica aberta, e ela NUNCA se perde: confirma no Enter, ao
   * clicar em qualquer outro lugar, ao trocar de ferramenta e antes de salvar.
   *
   * A primeira versão só confirmava no Enter — quem escrevia e clicava fora
   * para abrir a próxima perdia tudo em silêncio, e o arquivo chegava com os
   * desenhos e nenhum texto. Texto digitado é trabalho do usuário: some só se
   * ele apertar Esc.
   */
  let aberta = null

  function criarPino(e) {
    confirmarNota()
    const p = pagina(e)
    // o palco cobre tudo: para saber em QUE elemento ele clicou, é preciso
    // sair da frente por um instante
    palco.style.pointerEvents = 'none'
    const alvo = document.elementFromPoint(e.clientX, e.clientY)
    palco.style.pointerEvents = ''

    const campo = document.createElement('textarea')
    campo.id = 'anotar-campo'
    campo.rows = 3
    campo.placeholder = 'O que muda aqui? (Enter confirma; clicar fora também)'
    campo.style.left = `${p.x + 14}px`
    campo.style.top = `${p.y + 14}px`
    camadaPinos.appendChild(campo)
    // focar no quadro seguinte: no mesmo quadro do pointerdown o foco ainda
    // volta para o body quando o clique se completa
    setTimeout(() => campo.focus(), 0)

    aberta = { campo, alvo, p }

    campo.addEventListener('keydown', (ev) => {
      ev.stopPropagation()
      if (ev.key === 'Escape') {
        ev.preventDefault()
        return cancelarNota()
      }
      if (ev.key === 'Enter' && !ev.shiftKey) {
        ev.preventDefault()
        confirmarNota()
      }
      if (ev.key.toLowerCase() === 's' && (ev.ctrlKey || ev.metaKey)) {
        ev.preventDefault()
        confirmarNota()
        salvar()
      }
    })
  }

  /** transforma a nota aberta em pino; sem texto, só fecha */
  function confirmarNota() {
    if (!aberta) return
    const { campo, alvo, p } = aberta
    const texto = campo.value.trim()
    aberta = null
    campo.remove()
    if (!texto) return
    const r = alvo?.getBoundingClientRect()
    pinos.push({
      n: pinos.length + 1,
      texto,
      seletor: seletorDe(alvo),
      tag: alvo?.tagName.toLowerCase() ?? '',
      textoDoElemento: (alvo?.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 120),
      x: Math.round(p.x),
      y: Math.round(p.y),
      caixa: r
        ? {
            x: Math.round(r.x + scrollX),
            y: Math.round(r.y + scrollY),
            w: Math.round(r.width),
            h: Math.round(r.height),
          }
        : null,
    })
    pintarPino(pinos[pinos.length - 1])
    contar()
  }

  function cancelarNota() {
    aberta?.campo.remove()
    aberta = null
  }

  function pintarPino(pino) {
    const bola = document.createElement('div')
    bola.className = 'anotar-pino'
    bola.textContent = pino.n
    bola.style.left = `${pino.x}px`
    bola.style.top = `${pino.y}px`
    const balao = document.createElement('div')
    balao.className = 'anotar-balao'
    balao.textContent = pino.texto
    balao.style.left = `${pino.x}px`
    balao.style.top = `${pino.y}px`
    camadaPinos.append(bola, balao)
    pino.__els = [bola, balao]
  }

  /* ── seletor CSS legível ────────────────────────────────────────────── */
  function seletorDe(el) {
    if (!el || el === document.body || el === document.documentElement) return 'body'
    const partes = []
    let atual = el
    let passos = 0
    while (atual && atual.nodeType === 1 && passos < 5) {
      if (atual.id) {
        partes.unshift(`#${atual.id}`)
        break
      }
      let p = atual.tagName.toLowerCase()
      // atributos de dados dizem mais sobre o código do que classe utilitária
      const dado = [...atual.attributes].find(
        (a) => a.name.startsWith('data-') && !a.name.startsWith('data-gsap'),
      )
      if (dado) p += `[${dado.name}${dado.value ? `="${dado.value}"` : ''}]`
      else {
        const classes = [...atual.classList]
          .filter((c) => !c.startsWith('is-') && c.length < 22)
          .slice(0, 2)
        if (classes.length) p += `.${classes.join('.')}`
      }
      const irmaos = atual.parentElement
        ? [...atual.parentElement.children].filter((c) => c.tagName === atual.tagName)
        : []
      if (irmaos.length > 1) p += `:nth-of-type(${irmaos.indexOf(atual) + 1})`
      partes.unshift(p)
      atual = atual.parentElement
      passos++
    }
    return partes.join(' > ')
  }

  /* ── barra, teclado, salvar ─────────────────────────────────────────── */
  function naBarra(e) {
    const b = e.target.closest('button')
    if (!b) return
    if (b.dataset.f) {
      confirmarNota()
      ferramenta = b.dataset.f
      return marcarFerramenta()
    }
    ({ desfazer, limpar, salvar, sair: desligar })[b.dataset.a]?.()
  }

  function marcarFerramenta() {
    barra?.querySelectorAll('button[data-f]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.f === ferramenta))
    })
  }

  function contar() {
    const el = document.getElementById('anotar-conta')
    if (el) el.textContent = `${pinos.length} nota${pinos.length === 1 ? '' : 's'} · ${tracos.length} traço${tracos.length === 1 ? '' : 's'}`
  }

  function desfazer() {
    if (tracos.length) tracos.pop()
    else if (pinos.length) pinos.pop().__els?.forEach((e) => e.remove())
    contar()
    redesenhar()
  }

  function limpar() {
    tracos.length = 0
    pinos.splice(0).forEach((p) => p.__els?.forEach((e) => e.remove()))
    contar()
    redesenhar()
  }

  window.addEventListener(
    'keydown',
    (e) => {
      if (e.altKey && e.key.toLowerCase() === 'a') {
        e.preventDefault()
        return ligado ? desligar() : ligar()
      }
      if (!ligado) return
      if (e.target.id === 'anotar-campo') return
      if (e.key === 'Escape') return desligar()
      if (e.key === '1') ((ferramenta = 'caneta'), marcarFerramenta())
      if (e.key === '2') ((ferramenta = 'seta'), marcarFerramenta())
      if (e.key === '3') ((ferramenta = 'caixa'), marcarFerramenta())
      if (e.key === '4') ((ferramenta = 'pino'), marcarFerramenta())
      if (e.key.toLowerCase() === 'z' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault()
        desfazer()
      }
      if (e.key.toLowerCase() === 's' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault()
        salvar()
      }
    },
    true,
  )

  function avisar(texto, ms = 3600) {
    document.getElementById('anotar-aviso')?.remove()
    const a = document.createElement('div')
    a.id = 'anotar-aviso'
    a.textContent = texto
    document.body.appendChild(a)
    setTimeout(() => a.remove(), ms)
  }

  /**
   * O PNG sai só da ÁREA marcada, não da página inteira: um documento de
   * 19.000px de altura estoura o limite de canvas do navegador, e o pedaço em
   * volta da marcação é o que interessa para compor com o screenshot depois.
   */
  function rabiscoPNG() {
    if (!tracos.length) return null
    const xs = tracos.flatMap((t) => t.pontos.map((p) => p.x))
    const ys = tracos.flatMap((t) => t.pontos.map((p) => p.y))
    const m = 40
    const x0 = Math.max(0, Math.min(...xs) - m)
    const y0 = Math.max(0, Math.min(...ys) - m)
    const larg = Math.min(8000, Math.max(...xs) - x0 + m)
    const alt = Math.min(8000, Math.max(...ys) - y0 + m)
    const c = document.createElement('canvas')
    c.width = larg
    c.height = alt
    const g = c.getContext('2d')
    tracos.forEach((t) => riscar(t, g, x0, y0))
    return { dataUrl: c.toDataURL('image/png'), x: x0, y: y0, largura: larg, altura: alt }
  }

  async function salvar() {
    confirmarNota() // nota ainda aberta no momento do Ctrl+S entra no arquivo
    if (!tracos.length && !pinos.length) return avisar('Nada marcado ainda.')
    const dados = {
      quando: new Date().toISOString(),
      url: location.href,
      rota: location.pathname + location.hash,
      titulo: document.title,
      viewport: { largura: innerWidth, altura: innerHeight, dpr: devicePixelRatio || 1 },
      scroll: { x: Math.round(scrollX), y: Math.round(scrollY) },
      alturaDocumento: document.documentElement.scrollHeight,
      hoverAoLigar,
      pinos: pinos.map(({ __els, ...p }) => p),
      tracos: tracos.map((t) => ({
        tipo: t.tipo,
        pontos: t.pontos.map((p) => ({ x: Math.round(p.x), y: Math.round(p.y) })),
      })),
      rabisco: rabiscoPNG(),
    }
    try {
      const r = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(dados),
      })
      if (!r.ok) throw new Error(String(r.status))
      const { pasta } = await r.json()
      limpar()
      avisar(`Salvo em ${pasta}. Peça "aplica as anotações" no Claude Code.`, 5200)
    } catch {
      // sem o plugin (página estática, projeto de outra stack): baixa o arquivo
      const blob = new Blob([JSON.stringify(dados, null, 2)], { type: 'application/json' })
      const a = document.createElement('a')
      a.href = URL.createObjectURL(blob)
      a.download = `anotacao-${Date.now()}.json`
      a.click()
      avisar('Sem servidor de anotação: baixei o .json. Arraste para a pasta do projeto.', 5200)
    }
  }
})()
