// Capa molde da exemplo: monta a página 1 a partir de <div id="capa" data-*> e mantém tudo idêntico entre carrosséis.
// Só mudam: o rosto (data-rosto, data-rx, data-ry, data-rw) e o texto das faixas (data-l1, data-l2, data-l3, data-pe).
// data-l4 (08/10, HubSpot): quatro faixas, tudo sobe 140 px e o rosto tem de ficar com a boca acima de y 748.
// Geometria medida na capa original no 3:4: círculo centro (740.8, 595.5) r 500, horizonte y 676, vertical x 1016.
// O círculo INVADE a página 2 como forma cheia (lente de 160 px com o traço do arco), igual à capa "4 formas";
// o resto do fundo some em ~220 px.
(function () {
  const c = document.getElementById('capa');
  if (!c) return;
  const d = c.dataset;
  // fundo da capa acompanha a cor da 1ª sala do carrossel (05/10): o que se reconhece é o título e o rosto-estátua
  const BASE = {
    clara: `<stop offset="0" stop-color="#e9ddcf"/><stop offset=".26" stop-color="#e2d0be"/><stop offset=".40" stop-color="#d5a079"/>
        <stop offset=".50" stop-color="#c7693b"/><stop offset=".62" stop-color="#ad4a24"/><stop offset=".75" stop-color="#8c371b"/>
        <stop offset="1" stop-color="#6e2914"/>`,
    escura: `<stop offset="0" stop-color="#2A2622"/><stop offset=".30" stop-color="#2f2621"/><stop offset=".44" stop-color="#5a2f1f"/>
        <stop offset=".54" stop-color="#8a3a1e"/><stop offset=".66" stop-color="#5e2717"/><stop offset=".8" stop-color="#2a1a14"/>
        <stop offset="1" stop-color="#1B1915"/>`,
    terracota: `<stop offset="0" stop-color="#B24941"/><stop offset=".30" stop-color="#ab4740"/><stop offset=".44" stop-color="#c25a3a"/>
        <stop offset=".54" stop-color="#cf6a3c"/><stop offset=".66" stop-color="#9e4239"/><stop offset=".8" stop-color="#8a3a33"/>
        <stop offset="1" stop-color="#6e2d28"/>`,
  };
  const BLOCO = { clara: '#efe5d9', escura: '#3a332d', terracota: '#c4605a' };
  // um rosto (padrão) ou dois frente a frente (data-rosto2…); data-flip espelha para o olhar cruzar
  const um = (s, x, y, w, f) => `<img class="capa-rosto" src="${s}" style="left:${x}px;top:${y}px;width:${w}px${f ? ';transform:scaleX(-1)' : ''}">`;
  const rostos = um(d.rosto, d.rx, d.ry, d.rw, d.flip) + (d.rosto2 ? um(d.rosto2, d.rx2, d.ry2, d.rw2, d.flip2) : '');
  const seta = '<svg viewBox="0 0 64 40" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h54M42 6l16 14-16 14"/></svg>';
  c.outerHTML = `
  <svg class="capa-fundo2" viewBox="0 0 1080 1440" style="position:absolute;left:0;top:0;width:1080px;height:1440px">
    <defs>
      <linearGradient id="cf-base" x1="0" x2="1440" y1="0" y2="0" gradientUnits="userSpaceOnUse">
${BASE[d.fundo || "clara"]}
      </linearGradient>
      <linearGradient id="cf-fora" x1="0" x2="1440" y1="0" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset=".45" stop-color="#3a1206" stop-opacity="0"/><stop offset=".8" stop-color="#3a1206" stop-opacity=".42"/>
      </linearGradient>
      <linearGradient id="cf-pe" x1="0" x2="0" y1="0" y2="1440" gradientUnits="userSpaceOnUse">
        <stop offset=".55" stop-color="#2a0e06" stop-opacity="0"/><stop offset="1" stop-color="#2a0e06" stop-opacity=".38"/>
      </linearGradient>
    </defs>
    <rect width="1440" height="1440" fill="url(#cf-base)"/>
    <path fill-rule="evenodd" fill="url(#cf-fora)" d="M0 0H1440V1440H0Z M240.8 595.5a500 500 0 1 0 1000 0a500 500 0 1 0 -1000 0Z"/>
    <rect x="0" y="720" width="150" height="720" fill="${BLOCO[d.fundo || "clara"]}" opacity=".5"/>
    <rect width="1440" height="1440" fill="url(#cf-pe)"/>
  </svg>
  <svg class="capa-lente" viewBox="0 0 1440 1440" style="position:absolute;left:0;top:0;width:1440px;height:1440px;overflow:visible">
    <defs>
      <radialGradient id="cf-lente" cx="900" cy="560" r="560" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#f08a52" stop-opacity=".62"/><stop offset=".7" stop-color="#d9693a" stop-opacity=".40"/>
        <stop offset="1" stop-color="#c55a2e" stop-opacity=".28"/>
      </radialGradient>
      <linearGradient id="cf-lente-mask-g" x1="0" x2="1440" y1="0" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset=".30" stop-color="#fff" stop-opacity=".25"/><stop offset=".52" stop-color="#fff" stop-opacity="1"/>
      </linearGradient>
      <mask id="cf-lente-mask"><rect width="1440" height="1440" fill="url(#cf-lente-mask-g)"/></mask>
      <clipPath id="cf-ate-emenda"><rect width="1080" height="1440"/></clipPath>
    </defs>
    <circle cx="740.8" cy="595.5" r="500" fill="url(#cf-lente)" mask="url(#cf-lente-mask)" clip-path="url(#cf-ate-emenda)"/>
    <circle cx="740.8" cy="595.5" r="500" fill="none" stroke="#e08058" stroke-width="2"/>
    <circle cx="740.8" cy="595.5" r="412" fill="none" stroke="#e08058" stroke-opacity=".45" stroke-width="1.5"/>
    <path d="M1016 0 V676" stroke="#e08058" stroke-width="1.5"/>
    <path d="M990 676 H1440" stroke="#E27C5C" stroke-width="2"/>
    <path d="M100 110 V790" stroke="#cd6e4b" stroke-opacity=".75" stroke-width="1.5"/>
    <circle cx="1016" cy="120" r="5" fill="#f0936c"/><circle cx="100" cy="560" r="5" fill="#e27c5c"/>
  </svg>
  <div style="position:absolute;left:0;top:0;width:1080px;height:1440px;overflow:hidden">
    ${rostos}
    <div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(255,140,70,0) 38%,rgba(255,118,52,.6) 100%);mix-blend-mode:soft-light"></div>
    <div style="position:absolute;inset:0;background:linear-gradient(0deg,rgba(40,14,6,.42) 0,rgba(40,14,6,0) 34%)"></div>
  </div>
  <div class="capa-tex"></div>
  ${d.l4 ? '' : `<div class="faixa" data-cabe="700" style="left:550px;top:888px;transform:translateX(-50%);z-index:4">${d.l1}</div>
  <div class="faixa tinta2" data-cabe="800" style="left:550px;top:1028px;transform:translateX(-50%);z-index:3">${d.l2}</div>
  <div class="faixa" data-cabe="840" style="left:550px;top:1168px;transform:translateX(-50%);z-index:2">${d.l3}</div>`}
  ${d.l4 ? `<div class="faixa" data-cabe="700" style="left:550px;top:748px;transform:translateX(-50%);z-index:5">${d.l1}</div>
  <div class="faixa tinta2" data-cabe="800" style="left:550px;top:888px;transform:translateX(-50%);z-index:4">${d.l2}</div>
  <div class="faixa" data-cabe="840" style="left:550px;top:1028px;transform:translateX(-50%);z-index:6">${d.l3}</div>
  <div class="faixa" data-cabe="840" style="left:550px;top:1168px;transform:translateX(-50%);z-index:2">${d.l4}</div>` : ''}
  <div class="faixa pe" style="left:550px;top:1318px;transform:translateX(-50%);z-index:1">${d.pe}${seta}</div>`;
})();
