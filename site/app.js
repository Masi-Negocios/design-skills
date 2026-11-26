// Design Skills: monta o catálogo a partir de catalogo.js (gerado de catalogo.json), liga os botões de copiar
// e revela as seções na rolagem. Sem dependência e sem laço de fundo.
import { VERSAO, AREAS, SKILLS, AGENTES } from "./catalogo.js";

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
