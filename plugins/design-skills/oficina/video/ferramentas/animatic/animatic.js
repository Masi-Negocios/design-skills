/* ---------------------------------------------------------------
   animatic.js — o storyboard toca com a música.

   Ideia vista no Null Motion (github.com/blixvip/NullMotion, 04/10/2026):
   o filme e o rascunho de cada trecho andando no mesmo relógio, com uma
   agulha correndo pela linha do tempo. O código de lá não tem licença;
   isto aqui é escrito do zero. E o rascunho é o próprio quadro do
   storyboard (regra 44), então não se desenha nada a mais: cada peça do
   quadro entra numa batida da cena, texto por palavra, a câmera empurra
   devagar pelo centro, e a cena corta seca no tempo dela.

   Serve para ele aprovar o RITMO junto com as cenas, antes de produzir.

   Uso, no index.html do storyboard (molde: exemplo-reels-quem-somos/storyboard),
   depois do cenas.js:
     <script src="<oficina>/node_modules/gsap/dist/gsap.min.js"></script>
     <script src="<oficina>/ferramentas/animatic/animatic.js" data-musica="../filme/audio/trilha.m4a"></script>

   Lê do cenas.js: CENAS ({n, nome, a, b, q(t)}), BAT e DUR. Opcional, por cena:
     batidas: [k, k, …]   em que batida da cena (0 = o corte) entra cada peça, na ordem em que q() desenha
     anim(tl, pecas, B)    coreografia própria; B(k) = tempo da batida k na linha da cena (B(0) = o corte)
   Teclas: espaço toca · ←/→ um quadro · ↑/↓ cena anterior/seguinte · n anotações · b pulso da batida
   Render: ?render deixa só o quadro em tamanho real e expõe irPara(t), DURACAO e FPS (bin/animatic.mjs).
   --------------------------------------------------------------- */
(() => {
  const SCRIPT = document.currentScript;
  const MUSICA = SCRIPT.dataset.musica || '';
  const FPS = 30;
  const ANTES = 0.13;                 // a peça do corte já vem entrando (regra: plano não nasce vazio)
  const RENDER = new URLSearchParams(location.search).has('render');
  const NOTAS = '.guia,.seta,.nota,.segura,.grade';
  const INLINE = new Set(['B', 'BR', 'SPAN', 'EM', 'SMALL', 'STRONG', 'I']);

  // espera o cenas.js desenhar os quadros (ele busca a marca antes)
  const quadros = () => document.querySelectorAll('.quadro .tela').length;
  const t0 = performance.now();
  (function esperar() {
    if (typeof gsap === 'undefined') return console.error('[animatic] gsap não carregou');
    // montar num tique depois: com os quadros já prontos no carregamento, chamar direto caía antes dos `const` lá de baixo
    if (quadros() >= CENAS.length || performance.now() - t0 > 6000) setTimeout(montar, 0);
    else setTimeout(esperar, 60);
  })();

  function montar() {
    // tamanho do quadro: o da .tela do storyboard (1080×1920 no molde)
    const sonda = document.createElement('div'); sonda.className = 'tela'; sonda.style.visibility = 'hidden';
    document.body.append(sonda);
    const W0 = sonda.offsetWidth || 1080, H0 = sonda.offsetHeight || 1920; sonda.remove();

    estilo(W0, H0);
    const raiz = document.createElement('section'); raiz.className = 'anm';
    raiz.innerHTML = `
      <div class="anm-mon"><div class="anm-palco"></div><div class="anm-pulso"></div></div>
      <div class="anm-lado">
        <h2>Animatic (o storyboard no tempo da música)</h2>
        <div class="anm-t"></div>
        <h3 class="anm-nome"></h3>
        <p class="anm-texto"></p>
        <button class="anm-tocar" type="button" aria-label="tocar">
          <svg viewBox="0 0 20 20" width="18" height="18"><path class="anm-ic-tocar" d="M6.5 4.2v11.6L16 10z"/><path class="anm-ic-pausa" d="M5.5 4h3v12h-3zM11.5 4h3v12h-3z"/></svg>
          <span>tocar</span></button>
        <p class="anm-chave">espaço toca · ←/→ um quadro · ↑/↓ cena · n anotações · b batida · clique na linha do tempo para ir</p>
      </div>`;
    const linha = document.getElementById('tempo');
    const antesDe = linha && linha.previousElementSibling && linha.previousElementSibling.tagName === 'H2' ? linha.previousElementSibling : linha;
    if (antesDe) antesDe.before(raiz); else (document.querySelector('main') || document.body).prepend(raiz);

    const mon = raiz.querySelector('.anm-mon'), palco = raiz.querySelector('.anm-palco'), pulso = raiz.querySelector('.anm-pulso');
    const master = gsap.timeline({ paused: true });
    const telas = CENAS.map((c) => cena(c, palco, master, W0, H0));
    if (master.duration() < DUR + ANTES) master.to({}, { duration: DUR + ANTES - master.duration() });

    // encaixa o palco no monitor (no render o monitor tem o tamanho real)
    const encaixar = () => { const k = RENDER ? 1 : mon.clientWidth / W0; palco.style.transform = `scale(${k})`; };
    addEventListener('resize', encaixar); encaixar();

    // agulha na linha do tempo + clique para ir
    let agulha = null;
    if (linha) {
      agulha = document.createElement('div'); agulha.className = 'anm-agulha'; linha.append(agulha);
      linha.style.cursor = 'pointer';
      linha.addEventListener('pointerdown', (e) => { const r = linha.getBoundingClientRect(); irPara(((e.clientX - r.left) / r.width) * DUR); });
    }
    const artigos = [...document.querySelectorAll('.cena')];

    // ---------- relógio: a música manda; sem música, o relógio da página ----------
    const audio = new Audio(); let temSom = false;
    if (MUSICA && !RENDER) fetch(MUSICA).then((r) => (r.ok ? r.blob() : Promise.reject(r.status)))
      .then((b) => { audio.src = URL.createObjectURL(b); temSom = true; })      // blob: seek funciona em qualquer servidor
      .catch((e) => console.warn('[animatic] sem música:', MUSICA, e));
    let t = 0, tocando = false, base = 0;
    function tocar(sim) {
      tocando = sim; raiz.classList.toggle('anm-tocando', sim);
      if (sim) { if (t >= DUR - 1 / FPS) irPara(0); if (temSom) { audio.currentTime = t; audio.play(); } base = performance.now() - t * 1000; requestAnimationFrame(passo); }
      else if (temSom) audio.pause();
    }
    function passo() {
      if (!tocando) return;
      const agora = temSom ? audio.currentTime : (performance.now() - base) / 1000;
      if (agora >= DUR) { irPara(DUR); return tocar(false); }
      irPara(agora); requestAnimationFrame(passo);
    }
    let atual = -1, mostrarPulso = false;
    function irPara(s) {
      t = Math.max(0, Math.min(DUR, s));
      if (temSom && !tocando) audio.currentTime = t;
      master.seek(t + ANTES, false);
      const i = CENAS.findIndex((c) => t >= c.a && t < c.b), k = i < 0 ? CENAS.length - 1 : i;
      if (k !== atual) {
        atual = k; const c = CENAS[k];
        raiz.querySelector('.anm-nome').textContent = `${c.n}. ${c.nome}`;
        raiz.querySelector('.anm-texto').innerHTML = c.texto || '';
        artigos.forEach((a, j) => a.classList.toggle('anm-agora', j === k));
      }
      const c = CENAS[k], b = BAT.filter((x) => x <= t).length;
      raiz.querySelector('.anm-t').textContent = `${t.toFixed(2)} s · quadro ${Math.floor(t * FPS + 1e-6) + 1} · cena ${c.n} de ${CENAS.length} · batida ${b}`;
      if (agulha) agulha.style.left = (t / DUR) * 100 + '%';
      const ultima = BAT.filter((x) => x <= t).pop();
      pulso.style.opacity = mostrarPulso && ultima !== undefined ? Math.max(0, 1 - (t - ultima) / 0.15) : 0;
      return t;
    }

    raiz.querySelector('.anm-tocar').addEventListener('click', () => tocar(!tocando));
    addEventListener('keydown', (e) => {
      if (e.target.closest && e.target.closest('input,textarea')) return;
      const q = 1 / FPS;
      if (e.code === 'Space') { e.preventDefault(); tocar(!tocando); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); tocar(false); irPara(t + q * (e.shiftKey ? 10 : 1)); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); tocar(false); irPara(t - q * (e.shiftKey ? 10 : 1)); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); const c = CENAS[Math.min(CENAS.length - 1, atual + 1)]; irPara(c.a); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); const c = CENAS[atual]; irPara(t - c.a > 0.3 ? c.a : CENAS[Math.max(0, atual - 1)].a); }
      else if (e.key === 'n') raiz.classList.toggle('anm-notas');
      else if (e.key === 'b') { mostrarPulso = !mostrarPulso; irPara(t); }
    });

    if (RENDER) document.body.classList.add('anm-render');
    window.irPara = irPara; window.DURACAO = DUR; window.FPS = FPS;
    window.ANIMATIC = { musica: MUSICA ? new URL(MUSICA, location.href).href : '', largura: W0, altura: H0, telas };
    irPara(0);
    document.fonts.ready.then(() => { window.pronto = true; });
  }

  // ---------- uma cena: o quadro do storyboard, redesenhado, com as entradas na linha do tempo ----------
  function cena(c, palco, master, W0, H0) {
    const tela = document.createElement('div'); tela.className = 'tela anm-tela';
    tela.style.cssText = `transform:none;left:0;top:0;width:${W0}px;height:${H0}px;visibility:hidden`;
    palco.append(tela);
    c.q(tela);
    if (typeof extras === 'function') extras(tela);

    // câmera: tudo o que é do mundo vai para dentro dela; área segura e grade ficam presas ao quadro
    const cam = document.createElement('div'); cam.className = 'anm-cam';
    for (const filho of [...tela.children]) if (!filho.matches('.segura,.grade')) cam.append(filho);
    tela.prepend(cam);

    const B = BAT.filter((x) => x > c.a + 0.3 && x < c.b - 0.2).map((x) => x - c.a + ANTES);
    const fundo = (e) => e.matches('.luz') || (!e.textContent.trim() && !e.querySelector('svg,img') && e.offsetWidth >= 0.9 * W0);
    const pecas = [...cam.children].filter((e) => !e.matches(NOTAS) && !fundo(e));
    const luzes = [...cam.children].filter((e) => e.matches('.luz'));
    const span = c.b - c.a + ANTES;
    const tl = gsap.timeline();

    if (typeof c.anim === 'function') c.anim(tl, pecas, (k) => (k === 0 ? 0 : B[k - 1] ?? 0));
    else {
      // peça 0 no corte; as outras, uma por batida; mais peças que batidas, reparte
      const quando = pecas.map((_, i) => {
        if (Array.isArray(c.batidas) && c.batidas[i] !== undefined) return c.batidas[i] === 0 ? 0 : B[c.batidas[i] - 1] ?? 0;
        if (i === 0 || !B.length) return 0;
        return pecas.length - 1 <= B.length ? B[i - 1] : B[Math.floor(((i - 1) * B.length) / (pecas.length - 1))];
      });
      pecas.forEach((p, i) => entrada(tl, p, quando[i]));
      tl.fromTo(cam, { scale: 1 }, { scale: 1.04, duration: span, ease: 'none', transformOrigin: '50% 50%' }, 0);   // nunca para
      if (luzes.length) tl.fromTo(luzes, { scale: 1 }, { scale: 1.05, duration: span, ease: 'sine.inOut' }, 0);
    }
    if (tl.duration() < span) tl.to({}, { duration: span - tl.duration() });
    master.add(tl, c.a);                                   // linha da cena começa ANTES do corte
    const EPS = 1e-4;                                       // a troca cai antes do instante exato do corte
    master.set(tela, { visibility: 'visible' }, c.a + ANTES - EPS);
    if (c !== CENAS[CENAS.length - 1]) master.set(tela, { visibility: 'hidden' }, c.b + ANTES - EPS);
    return tela;
  }

  // peça com fundo ou borda (chip, balão, cartão) entra inteira; só texto solto entra por palavra
  const pintada = (e) => { const cs = getComputedStyle(e); return cs.backgroundImage !== 'none' || parseFloat(cs.borderTopWidth) > 0 || !/^(transparent|rgba\(0, 0, 0, 0\))$/.test(cs.backgroundColor); };
  function entrada(tl, p, t) {
    const soTexto = p.textContent.trim() && !pintada(p) && [...p.querySelectorAll('*')].every((e) => INLINE.has(e.tagName));
    if (soTexto) {
      const ws = palavras(p);
      if (ws.length) return tl.from(ws, { y: '0.35em', opacity: 0, duration: 0.4, ease: 'power3.out', stagger: 0.07 }, t);
    }
    tl.from(p, { y: 40, opacity: 0, scale: 0.96, duration: 0.45, ease: 'power3.out' }, t);
  }

  // texto vira uma caixa por palavra, sem perder <br>, <b> e espaços
  function palavras(e) {
    const out = [];
    (function andar(n) {
      for (const k of [...n.childNodes]) {
        if (k.nodeType === 3) {
          const frag = document.createDocumentFragment();
          for (const s of k.textContent.split(/(\s+)/)) {
            if (!s) continue;
            if (/^\s+$/.test(s)) { frag.append(s); continue; }
            const w = document.createElement('span'); w.style.display = 'inline-block'; w.textContent = s; frag.append(w); out.push(w);
          }
          k.replaceWith(frag);
        } else if (k.nodeType === 1 && k.tagName !== 'BR') andar(k);
      }
    })(e);
    return out;
  }

  function estilo(W0, H0) {
    const css = document.createElement('style');
    const vertical = H0 > W0;
    css.textContent = `
      .anm { display: grid; grid-template-columns: ${vertical ? '360px' : 'minmax(0, 640px)'} 1fr; gap: 36px; align-items: start;
        margin: 0 0 56px; padding-top: 18px; border-top: 1px solid #ffffff1f; }
      .anm-mon { position: relative; width: 100%; aspect-ratio: ${W0} / ${H0}; overflow: hidden; border-radius: 14px;
        box-shadow: 0 0 0 1px #ffffff20; background: #000; }
      .anm-palco { position: absolute; left: 0; top: 0; width: ${W0}px; height: ${H0}px; transform-origin: 0 0; }
      .anm-tela { position: absolute; overflow: hidden; }
      .anm-cam { position: absolute; left: 0; top: 0; width: ${W0}px; height: ${H0}px; }
      .anm .anm-tela :is(.guia, .seta, .nota, .segura) { display: none; }
      .anm.anm-notas .anm-tela :is(.guia, .seta, .nota, .segura) { display: block; }
      .anm-pulso { position: absolute; right: 12px; top: 12px; width: 14px; height: 14px; border-radius: 50%;
        background: var(--dest, #F1936F); opacity: 0; pointer-events: none; }
      .anm-lado h3 { font: 400 40px/1 Anton, sans-serif; text-transform: uppercase; margin: 6px 0 12px; }
      .anm-t { font: 700 12px Mont, system-ui, sans-serif; letter-spacing: .08em; color: var(--dest, #F1936F); text-transform: uppercase;
        font-variant-numeric: tabular-nums; }
      .anm-texto { font: 600 19px/1.35 Mont, system-ui, sans-serif; max-width: 52ch; min-height: 3.2em; }
      .anm-tocar { display: inline-flex; align-items: center; gap: 10px; margin: 22px 0 14px; padding: 12px 20px 12px 16px;
        border: 0; border-radius: 10px; background: var(--papel, #E9E5DC); color: var(--tit, #1B1915);
        font: 700 15px Mont, system-ui, sans-serif; cursor: pointer; }
      .anm-tocar svg { fill: currentColor; }
      .anm-tocar .anm-ic-pausa, .anm.anm-tocando .anm-tocar .anm-ic-tocar { display: none; }
      .anm.anm-tocando .anm-tocar .anm-ic-pausa { display: inline; }
      .anm-chave { font: 600 12px Mont, system-ui, sans-serif; color: #e9e5dc80; max-width: 52ch; }
      .anm-agulha { position: absolute; top: -6px; bottom: -6px; width: 2px; margin-left: -1px; background: var(--papel, #E9E5DC);
        box-shadow: 0 0 0 1px #00000080; pointer-events: none; }
      .cena.anm-agora .quadro { box-shadow: 0 0 0 3px var(--dest, #F1936F); }
      @media (max-width: 760px) { .anm { grid-template-columns: 1fr; } .anm-mon { max-width: 360px; } }
      body.anm-render { margin: 0; background: #000; overflow: hidden; }
      body.anm-render > *:not(main), body.anm-render main > *:not(.anm), body.anm-render .anm-lado { display: none !important; }
      body.anm-render main { max-width: none; padding: 0; margin: 0; }
      body.anm-render .anm { display: block; margin: 0; padding: 0; border: 0; }
      body.anm-render .anm-mon { width: ${W0}px; height: ${H0}px; border-radius: 0; box-shadow: none; }`;
    document.head.append(css);
  }
})();
