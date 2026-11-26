// Design Skills: monta o catálogo a partir de catalogo.js (gerado de catalogo.json), liga os botões de copiar
// e revela as seções na rolagem. Sem dependência e sem laço de fundo.
import { VERSAO, AREAS, SKILLS, AGENTES } from "./catalogo.js";
import { CAMINHOS, AREAS_ESTILO, MODELOS, REFERENCIAS } from "./estilos.js";

const el = (tag, cls, texto) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (texto != null) n.textContent = texto;
  return n;
};

// números que aparecem no texto saem do catálogo: a página não pode mentir sobre o pacote
const totais = { skills: SKILLS.length, agentes: AGENTES.reduce((s, t) => s + t.nomes.length, 0), versao: VERSAO };
for (const n of document.querySelectorAll("[data-n]")) n.textContent = totais[n.dataset.n] ?? n.textContent;

// catálogo: uma régua por área, uma linha por skill, com o pedido de exemplo ao lado
const catalogo = document.getElementById("catalogo");
for (const area of AREAS) {
  const itens = SKILLS.filter((s) => s.area === area);
  if (!itens.length) continue;
  const bloco = el("section", "area revela");
  bloco.append(el("h3", "area-nome", area));
  const lista = el("div", "area-lista");
  for (const s of itens) {
    const linha = el("article", "skill");
    const texto = el("div");
    const titulo = el("h3", null, s.nome);
    if (s.onde) titulo.append(el("span", "skill-onde", s.onde));
    texto.append(titulo, el("p", null, s.paraQue));
    const pedido = el("p", "skill-pedido");
    pedido.append(el("span", null, "Você escreve"), document.createTextNode(s.exemplo));
    linha.append(texto, pedido);
    lista.append(linha);
  }
  bloco.append(lista);
  catalogo.append(bloco);
}

// a equipe: três times, cada um com os agentes pelo nome
const agentes = document.getElementById("agentes");
for (const t of AGENTES) {
  const time = el("div", "time");
  const nome = el("b", null, t.time + " ");
  nome.append(el("span", null, String(t.nomes.length)));
  const para = t.paraQue.charAt(0).toUpperCase() + t.paraQue.slice(1) + ".";
  time.append(nome, el("p", null, para), el("code", null, t.nomes.join(" · ")));
  agentes.append(time);
}

// estilos: os dois jeitos de fazer vídeo, o filme de exemplo e a régua dos modelos, tudo lido do catálogo de estilos
const etiqueta = (via) => el("span", "via-tag via-" + via, via === "after" ? "After Effects" : "Só com o Claude");
document.getElementById("vias-resumo").textContent = CAMINHOS.resumo.replace("Dá para fazer vídeo de dois jeitos. ", "");
const vias = document.getElementById("vias");
for (const via of ["after", "claude"]) {
  const c = CAMINHOS[via], cartao = el("article", "via revela"), dl = el("dl");
  for (const [rotulo, texto] of [["O que sai", c.sai], ["Precisa", c.precisa], ["Limite", c.limite]]) {
    const linha = el("div"); linha.append(el("dt", null, rotulo), el("dd", null, texto)); dl.append(linha);
  }
  cartao.append(el("h4", null, c.nome), el("p", "via-quem", c.paraQuem), dl);
  vias.append(cartao);
}
// as amostras: todo modelo que tem vídeo de prévia vira um cartão; os outros ficam na régua abaixo
const comAmostra = MODELOS.filter((m) => m.previa && m.previa.video);
const amostras = document.getElementById("amostras");
for (const m of comAmostra) {
  const cartao = el("article", "amostra revela"), midia = el("div", "amostra-midia"), v = el("video");
  v.src = m.previa.video; if (m.previa.imagem) v.poster = m.previa.imagem;
  v.controls = true; v.muted = true; v.loop = true; v.playsInline = true; v.preload = "metadata";
  v.setAttribute("aria-label", "Prévia: " + m.nome);
  // amostra que não é 16:9 aparece inteira (a legenda do reels mora na faixa de baixo), nunca cortada
  v.addEventListener("loadedmetadata", () => { if (Math.abs(v.videoWidth / v.videoHeight - 16 / 9) > 0.05) midia.classList.add("em-pe"); });
  midia.append(v);
  const txt = el("div", "amostra-texto"), tags = el("p", "via-tags");
  (m.caminho || []).forEach((c) => tags.append(etiqueta(c)));
  txt.append(tags, el("h4", null, m.nome), el("p", null, m.resumo));
  if (m.previa.legenda) txt.append(el("p", "amostra-nota", m.previa.legenda));
  cartao.append(midia, txt);
  amostras.append(cartao);
}
const modelos = document.getElementById("modelos");
for (const area of AREAS_ESTILO) {
  const itens = MODELOS.filter((m) => m.area === area.id && !comAmostra.includes(m));
  if (!itens.length) continue;
  const bloco = el("section", "area revela");
  bloco.append(el("h4", "area-nome", area.nome));
  const lista = el("div", "area-lista");
  for (const m of itens) {
    const linha = el("article", "modelo"), cab = el("div"), tags = el("p", "via-tags");
    (m.caminho || []).forEach((c) => tags.append(etiqueta(c)));
    cab.append(el("h4", null, m.nome)); if (tags.childNodes.length) cab.append(tags);
    linha.append(cab, el("p", null, m.resumo));
    lista.append(linha);
  }
  bloco.append(lista);
  modelos.append(bloco);
}
const nRefs = Object.values(REFERENCIAS).reduce((s, n) => s + n, 0);
document.getElementById("estilos-mais").textContent =
  `E mais ${nRefs} referências já estudadas: ${REFERENCIAS.video} de vídeo, ${REFERENCIAS.arte} de arte e ${REFERENCIAS.pagina} de página, cada uma com a análise escrita e o link do original. Se nenhuma servir, o Claude busca outras na internet na hora, ou você manda a sua.`;

// copiar: o botão confirma e volta sozinho
for (const b of document.querySelectorAll("[data-copiar]")) {
  b.addEventListener("click", async () => {
    const texto = document.getElementById(b.dataset.copiar).textContent;
    try { await navigator.clipboard.writeText(texto); } catch {
      const r = document.createRange(); r.selectNodeContents(document.getElementById(b.dataset.copiar));
      const s = getSelection(); s.removeAllRanges(); s.addRange(r);
      return;                                   // sem permissão de área de transferência: deixa o texto selecionado
    }
    b.textContent = "Copiado"; b.classList.add("copiado");
    clearTimeout(b._t); b._t = setTimeout(() => { b.textContent = "Copiar"; b.classList.remove("copiado"); }, 1600);
  });
}

// revelar na rolagem (só quando a pessoa aceita movimento); irmãos entram em sequência curta
const alvos = [...document.querySelectorAll(".revela")];
if (document.documentElement.classList.contains("movimento") && "IntersectionObserver" in window) {
  const io = new IntersectionObserver((entradas) => {
    const chegando = entradas.filter((e) => e.isIntersecting);
    chegando.forEach((e, i) => { e.target.style.setProperty("--atraso", `${Math.min(i, 5) * 70}ms`); e.target.classList.add("visto"); io.unobserve(e.target); });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  alvos.forEach((a) => io.observe(a));
} else {
  alvos.forEach((a) => a.classList.add("visto"));
}
