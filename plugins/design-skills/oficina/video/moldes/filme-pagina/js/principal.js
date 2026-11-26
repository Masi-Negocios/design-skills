// Liga tudo. Em ?render o relógio é do renderizador (irPara); ao vivo, a trilha (audio/trilha.*) manda no tempo.
// Teclas ao vivo: espaço toca/pausa · setas andam 1 quadro (shift = 1 s) · Home volta · g liga a grade.
import { montar, quadro, T, DUR, sonda, cortes, batida } from './filme.js';
window.sonda = sonda; window.cortes = cortes; window.batida = batida;
const render = new URLSearchParams(location.search).has('render');
window.DURACAO = DUR;
window.pronto = (async () => {
  await Promise.all([document.fonts.load('400 100px Anton'), document.fonts.load('600 40px Montserrat'), document.fonts.load('700 40px Montserrat')]);
  await document.fonts.ready;
  await Promise.all([...document.images].map(i => i.decode().catch(() => {})));
  await montar();
  window.irPara = t => { t = Math.min(DUR, Math.max(0, t)); T.time(t, true); quadro(t); };
  window.irPara(0);
  if (!render) aoVivo();
})();

function aoVivo() {
  const tela = document.getElementById('tela');
  const caber = () => { const e = Math.min(innerWidth / 1920, innerHeight / 1080); tela.style.transform = `translate(${(innerWidth - 1920 * e) / 2}px,${(innerHeight - 1080 * e) / 2}px) scale(${e})`; };
  addEventListener('resize', caber); caber();
  const audio = new Audio('audio/trilha.m4a');
  let tocando = false, t0 = 0, relogio = 0, temAudio = false;
  audio.addEventListener('canplaythrough', () => temAudio = true, { once: true });
  const agora = () => temAudio ? audio.currentTime : (tocando ? relogio + (performance.now() - t0) / 1000 : relogio);
  const laco = () => { let t = agora(); if (t >= DUR) { t = DUR; pausar(); } window.irPara(t); if (tocando) requestAnimationFrame(laco); };
  const tocar = () => { if (agora() >= DUR - .05) ir(0); tocando = true; t0 = performance.now(); if (temAudio) audio.play(); laco(); };
  const pausar = () => { relogio = agora(); tocando = false; audio.pause(); };
  const ir = t => { relogio = Math.min(DUR, Math.max(0, t)); t0 = performance.now(); if (temAudio) audio.currentTime = relogio; window.irPara(relogio); };
  addEventListener('keydown', e => {
    if (e.code === 'Space') { e.preventDefault(); tocando ? pausar() : tocar(); }
    if (e.code === 'ArrowRight') ir(agora() + (e.shiftKey ? 1 : 1 / 30));
    if (e.code === 'ArrowLeft') ir(agora() - (e.shiftKey ? 1 : 1 / 30));
    if (e.code === 'Home') ir(0);
    if (e.key === 'g') document.body.classList.toggle('grade');
  });
  tela.addEventListener('click', () => tocando ? pausar() : tocar()); tela.style.cursor = 'pointer';
  const t = +new URLSearchParams(location.search).get('t'); if (t) ir(t);
}
