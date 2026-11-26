// filme.js — O FILME. Este é um exemplo de 11 s (120 BPM, 22 batidas) que mostra os três movimentos que ele aprovou:
// câmera que anda por um mundo só, corte pico com pico (chicote) e câmera que ENTRA no elemento.
// Para fazer o seu: troque a trilha (bpm e fase medidos no áudio), os planos do index.html e as funções cenaN daqui.
import gsap from 'gsap';
import { filme } from './camera.js';

// dur em s; bpm/fase medidos nos ataques do bumbo da trilha (aqui não há trilha: grade redonda de 120 BPM)
const F = filme({ dur: 11, bpm: 120, fase: 0 });
export const { DUR, T, quadro, sonda, cortes } = F;
const { B, K, cena, camera } = F;
export const batida = B;

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
// texto → letras (para subir uma a uma)
const letras = el => { el.innerHTML = [...el.textContent].map(ch => ch === ' ' ? ' ' : `<i>${ch}</i>`).join(''); return $$('i', el); };
const centro = el => ({ x: el.offsetLeft + el.offsetWidth / 2, y: el.offsetTop + el.offsetHeight / 2 });

export async function montar() {
  $$('.cena').forEach(c => c.style.display = 'block');          // tudo visível para medir tamanhos
  cena1(); cena2(); cena3();
}

// ---------- 1 · um mundo. / uma câmera. / nunca parada. ----------
// Os três chips moram no MESMO mundo; a câmera vai de um ao outro com o pico de cada gesto em cima da batida.
function cena1() {
  const c = cena('#c1', 0, K(6));
  const k1 = $('#k1'), k2 = $('#k2'), k3 = $('#k3'), p1 = centro(k1), p2 = centro(k2), p3 = centro(k3);
  camera(c, { ...p1, s: 1.9 })
    .entra({ s: 1 / 1.12 }, 0, .9, 3)                      // abre já recuando: o primeiro quadro não é parado
    .vai({ ...p2, s: 1.7 }, B(2), .75)
    .vai({ ...p3, s: 1.7 }, B(3), .7)
    .vai({ x: 960, y: 540, s: 1 }, B(4.5), .8)             // recua: os três juntos
    .sai({ x: 2400 }, K(6) - .3, K(6), 3);                 // chicote: acelera e corta NO PICO, já em cima do escuro
  T.fromTo(letras($('span', k1)), { y: 260 }, { y: 0, duration: .34, ease: 'expo.out', stagger: .022 }, .05)
    .fromTo(k2, { scale: .7, opacity: 0 }, { scale: 1, opacity: 1, duration: .28, ease: 'back.out(1.7)' }, B(2) - .05)
    .fromTo(letras($('span', k2)), { y: 260 }, { y: 0, duration: .34, ease: 'expo.out', stagger: .018 }, B(2) - .02)
    .fromTo(k3, { scale: .7, opacity: 0 }, { scale: 1, opacity: 1, duration: .28, ease: 'back.out(1.7)' }, B(3) - .05)
    .fromTo(letras($('span', k3)), { y: 260 }, { y: 0, duration: .34, ease: 'expo.out', stagger: .018 }, B(3) - .02);
}

// ---------- 2 · o pico / cai na / batida • ----------
// Texto por palavra, bloco ancorado pela base: a linha nova nasce sempre no mesmo ponto e as antigas sobem ANTES.
// O ponto final é um círculo da cor do plano seguinte: a câmera centra nele e mergulha (o elemento não cresce).
function cena2() {
  const c = cena('#c2', K(6), K(13));
  const fendas = $$('#pilha .fenda'), linhas = $$('#pilha .linha'), ALT = 250, quando = [B(7), B(8), B(9)];
  const ponto = $('#ponto');
  // o ponto fica colado no fim da última linha, na linha de base dela
  ponto.style.left = 260 + linhas[2].offsetWidth + 36 + 'px'; ponto.style.top = 600 + ALT - 180 - 26 + 'px';
  const pp = centro(ponto);
  camera(c, { x: 960, y: 540, s: 1 })
    .entra({ x: 2100 }, K(6), .36, 4)                      // nasce no pico do chicote: mesmo sentido, mesma velocidade
    .vai({ x: 990, y: 470, s: 1.06 }, B(8), .6)            // segue para a direita: o mesmo sentido do chicote
    .vai({ x: 1020, y: 430, s: 1.12 }, B(9), .6)
    .vai({ ...pp, s: 2.2 }, B(11), .75)                    // centra no ponto, em linha reta
    .sai({ s: 7 }, K(13) - .32, K(13), 3);                 // entra no ponto: acelera e corta no pico
  linhas.forEach((l, i) => {
    T.fromTo(l, { yPercent: 130 }, { yPercent: 0, duration: .4, ease: 'expo.out' }, quando[i] - .04);
    // as linhas que já estão na tela sobem um pouco antes de a nova nascer
    for (let j = 0; j < i; j++) T.to(fendas[j], { y: -(i - j) * ALT, duration: .3, ease: 'power3.out' }, quando[i] - .16);
  });
  T.fromTo(ponto, { scale: 0 }, { scale: 1, duration: .3, ease: 'back.out(2.2)' }, B(9) + .28);
  // o que anda por tween também entra no gráfico de velocidade
  c.obj = () => ({ pilha: fendas.reduce((a, f) => a + gsap.getProperty(f, 'y'), 0) });
}

// ---------- 3 · a câmera entra / no elemento. ----------
// Nasce pequeno e crescendo (continua o mergulho), assenta, e do recuo até o fim tudo recua: sem fim morto.
function cena3() {
  const c = cena('#c3', K(13), DUR);
  camera(c, { x: 960, y: 470, s: 1 })
    .entra({ s: 5 }, K(13), .42, 4)                        // começa no pico: mesma direção (crescendo) do plano que saiu
    .vai({ x: 960, y: 500, s: 1.1 }, B(15), .6)
    .vai({ x: 960, y: 560, s: .92 }, B(17.5), .8)          // recua (gesto novo e forte) e revela a assinatura
    .fim(DUR);                                             // a continuação lenta segue até o último quadro
  // a entrada do conteúdo começa ~0,13 s ANTES do corte: a câmera não chega no pico em cima de um plano vazio
  T.fromTo('#t3a', { yPercent: 130 }, { yPercent: 0, duration: .42, ease: 'expo.out' }, K(13) - .13)
    .fromTo('#t3b', { yPercent: 130 }, { yPercent: 0, duration: .42, ease: 'expo.out' }, B(15) - .04)
    .fromTo('#assina', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .5, ease: 'power3.out' }, B(17.5) + .1);
}
