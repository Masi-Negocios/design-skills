#!/usr/bin/env node
// estilos.mjs — as referências de estilo das Design Skills e as escolhas de quem usa. Sem dependência (Node 18+).
// Não existe página: a skill escolher-estilo mostra a lista no próprio chat, na hora do pedido.
//
//   node estilos.mjs listar [--area video|arte|pagina] [--completo] [--json]   o catálogo, numerado, para mostrar no chat
//   node estilos.mjs caminhos                                       os dois jeitos de fazer vídeo e se o After está na máquina
//   node estilos.mjs amostra <id> [--sem-abrir]                     abre o vídeo de amostra de um modelo (quando ele tem)
//   node estilos.mjs paletas                                        as paletas que vêm no pacote, com os hex
//   node estilos.mjs salvar --marca "Nome" [--area video --estilo id] [--caminho after|claude]
//                           [--tom "..."] [--padrao "..."] [--cor "#hex"] [--paleta "#a,#b" | --paleta-id id]
//   node estilos.mjs ver [--marca slug]                             o que está salvo
//   node estilos.mjs adicionar --area video --nome "..." --origem "link ou arquivo" [--resumo "..."] [--previa imagem]
//                              [--ficha arquivo.md] [--caminho after|claude]      a referência de quem usa (dela ou achada na internet)
//
// O catálogo que vem no pacote é <plugin>/estilos/estilos.json (não se edita: some na atualização). O que é de quem usa
// fica em ~/.claude/design-skills/: estilos.json (as referências dela), escolhas.json (o que foi escolhido por marca) e o
// bloco "Escolhas de estilo" dentro de marcas/<slug>.md, que é o que as outras skills leem.
import { readFileSync, writeFileSync, existsSync, mkdirSync, copyFileSync, readdirSync } from 'node:fs';
import { join, dirname, resolve, extname } from 'node:path';
import { homedir, platform } from 'node:os';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';

const PLUGIN = dirname(dirname(fileURLToPath(import.meta.url)));
const CASA = process.env.DS_CASA || join(homedir(), '.claude', 'design-skills');
const ler = (p, padrao) => { try { return JSON.parse(readFileSync(p, 'utf8')); } catch { return padrao; } };
const gravar = (p, o) => { mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, JSON.stringify(o, null, 2) + '\n'); };
const config = ler(join(CASA, 'config.json'), {});
const BASE = ler(join(PLUGIN, 'estilos', 'estilos.json'), null);
if (!BASE) { console.error('não achei o catálogo em ' + join(PLUGIN, 'estilos', 'estilos.json')); process.exit(1); }

// ------------------------------------------------------------------------------------------------ argumentos
const [, , comando, ...resto] = process.argv;
const opc = {}, soltos = [];
for (let i = 0; i < resto.length; i++) {
  if (!resto[i].startsWith('--')) { soltos.push(resto[i]); continue; }
  const k = resto[i].slice(2), v = resto[i + 1];
  if (v === undefined || v.startsWith('--')) opc[k] = true; else { opc[k] = v; i++; }
}
const AREAS = BASE.areas.map((a) => a.id);
const nomeArea = (id) => (BASE.areas.find((a) => a.id === id) || {}).nome || id;
function erro(msg) { console.error('estilos: ' + msg); process.exit(2); }
if (opc.area && opc.area !== true && !AREAS.includes(opc.area)) erro(`área desconhecida: ${opc.area} (use ${AREAS.join(', ')})`);

// ------------------------------------------------------------------------------------------------ lugares
const existe = (p) => !!p && existsSync(p);
const OFICINA = existe(config.oficina_video) ? config.oficina_video : join(PLUGIN, 'oficina', 'video');
const CARROSSEL = existe(config.oficina_carrossel) ? config.oficina_carrossel : join(PLUGIN, 'oficina', 'carrossel');
const onde = (s) => (s || '').replaceAll('<plugin>', PLUGIN).replaceAll('<oficina>', OFICINA).replaceAll('<carrossel>', CARROSSEL).replaceAll('<casa>', CASA);
const slug = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const hoje = () => new Date().toISOString().slice(0, 10);
const dataBR = (iso) => iso.split('-').reverse().join('/');

function afterInstalado() {
  const pastas = platform() === 'darwin' ? ['/Applications'] : platform() === 'win32' ? ['C:\\Program Files\\Adobe'] : [];
  for (const p of pastas) {
    try { const a = readdirSync(p).filter((n) => /^Adobe After Effects/i.test(n)).sort(); if (a.length) return a.at(-1); } catch {}
  }
  return null;
}

// ------------------------------------------------------------------------------------------------ o catálogo junto
const MEUS = ler(join(CASA, 'estilos.json'), { estilos: [] });
const ROTULO = { claude: 'só com o Claude', after: 'com o After' };
const rotuloCaminho = (c) => (!c || !c.length ? '' : c.length > 1 ? 'Claude ou After' : c[0] === 'after' ? 'After Effects' : 'só com o Claude');
function todos(area) {
  const lista = [...BASE.estilos, ...MEUS.estilos.map((e) => ({ ...e, tipo: 'sua' }))].filter((e) => !area || e.area === area);
  const ordem = { modelo: 0, referencia: 1, sua: 2 };
  const saida = [];
  for (const a of AREAS) {
    const daArea = lista.filter((e) => e.area === a).sort((x, y) => ordem[x.tipo] - ordem[y.tipo]);
    daArea.forEach((e, i) => saida.push({ ...e, n: i + 1 }));          // o número vale dentro da área
  }
  return saida;
}
const achar = (id) => todos().find((e) => e.id === id);
const arquivoDaAmostra = (e) => (e.tipo === 'sua' ? (e.previa.video || e.previa.imagem) : join(PLUGIN, 'estilos', e.previa.video || e.previa.imagem));
const GRUPO = { modelo: 'modelos prontos (têm molde ou manual no pacote)', referencia: 'referências já estudadas (têm análise; o original é de terceiros e abre pelo link)', sua: 'as suas referências' };

// ------------------------------------------------------------------------------------------------ listar
function listar() {
  const itens = todos(opc.area === true ? null : opc.area);
  if (opc.json) { console.log(JSON.stringify(itens.map((e) => ({ ...e, manual: onde(e.manual), molde: onde(e.molde) })), null, 2)); return; }
  const linhas = [];
  for (const a of AREAS) {
    for (const t of ['modelo', 'referencia', 'sua']) {
      const g = itens.filter((e) => e.area === a && e.tipo === t);
      if (!g.length) continue;
      linhas.push('', `${nomeArea(a).toUpperCase()} · ${GRUPO[t]}`);
      for (const e of g) {
        const c = rotuloCaminho(e.caminho);
        const leva = e.levaA && achar(e.levaA) ? ` → executa pelo modelo "${achar(e.levaA).nome}"` : '';
        linhas.push(`${String(e.n).padStart(2)}. ${e.nome}${c ? `  [${c}]` : ''}${leva}   (${e.id})`);
        linhas.push(`    ${e.resumo}`);
        if (opc.completo) {
          if (e.quando) linhas.push(`    Quando usar: ${e.quando}`);
          if (e.diferenca) linhas.push(`    Atenção: ${e.diferenca}`);
        }
        const lugares = [e.manual && `${e.tipo === 'modelo' ? 'manual' : 'análise'}: ${onde(e.manual)}`, opc.completo && e.molde && `molde: ${onde(e.molde)}`].filter(Boolean);
        if (lugares.length) linhas.push(`    onde está: ${lugares.join(' · ')}`);
        if (e.previa) linhas.push(`    amostra: ${arquivoDaAmostra(e)}`);
        const links = (e.origem || []).filter((o) => o.url || opc.completo);
        for (const o of opc.completo ? links : links.slice(0, 1)) linhas.push(`    ver: ${o.nome}${o.url ? ` — ${o.url}` : ''}${!opc.completo && links.length > 1 ? ` (e mais ${links.length - 1}: listar --completo)` : ''}`);
      }
    }
  }
  console.log(linhas.join('\n').trimStart());
  console.log('\nMostre no chat só as 3 a 5 que servem ao pedido, com o link de cada uma. Não existe página: a escolha é na conversa.');
}

// ------------------------------------------------------------------------------------------------ caminhos
function caminhos() {
  const c = BASE.caminhos, ae = afterInstalado();
  const bloco = (k) => [`${c[k].nome.toUpperCase()}`, `  ${c[k].paraQuem}`, `  O que sai: ${c[k].sai}`, `  Precisa: ${c[k].precisa}`, `  Limite: ${c[k].limite}`];
  console.log([c.resumo, '', ...bloco('after'), '', ...bloco('claude'), '',
    `Nesta máquina: ${ae ? `${ae} encontrado.` : 'não achei o After Effects.'}`,
    `Oficina de vídeo: ${existe(config.oficina_video) ? config.oficina_video : 'ainda não instalada (skill configurar-estudio)'}.`,
    `Caminho salvo: ${config.caminho_video ? c[config.caminho_video]?.nome || config.caminho_video : 'nenhum ainda'}.`].join('\n'));
}

// ------------------------------------------------------------------------------------------------ salvar / ver
const ARQ_ESCOLHAS = join(CASA, 'escolhas.json');
const MARCA_INI = '<!-- escolhas:inicio (bloco gravado pela skill escolher-estilo; para mudar, peça "trocar o estilo") -->';
const MARCA_FIM = '<!-- escolhas:fim -->';

function blocoDaMarca(m) {
  const l = [MARCA_INI, '## Escolhas de estilo', ''];
  if (m.tom) l.push(`- **Tom:** ${m.tom}`);
  if (m.padrao) l.push(`- **Padrão da marca:** ${m.padrao}`);
  if (m.cor) l.push(`- **Cor principal:** ${m.cor}`);
  if (m.paleta?.length) l.push(`- **Paleta:** ${m.paleta.join(' · ')}${m.paleta_origem ? ` (${m.paleta_origem})` : ''}`);
  for (const a of AREAS) {
    const e = m[a]; if (!e) continue;
    const partes = [];
    if (a === 'video' && e.caminho) partes.push(`caminho ${BASE.caminhos[e.caminho]?.nome || e.caminho}`);
    if (e.estilo) partes.push(`estilo "${e.nome}" (\`${e.estilo}\`)`);
    if (e.executa) partes.push(`executa pelo modelo "${e.executaNome}" (\`${e.executa}\`)`);
    if (e.analise) partes.push(`análise \`${e.analise}\``);
    if (e.manual) partes.push(`manual \`${e.manual}\``);
    if (e.molde) partes.push(`molde \`${e.molde}\``);
    if (e.origem) partes.push(`referência ${e.origem}`);
    l.push(`- **${nomeArea(a)}:** ${partes.join(' · ')}`);
  }
  l.push('', `Atualizado em ${dataBR(m.atualizado)}.`, MARCA_FIM);
  return l.join('\n');
}

function gravarFicha(s, m) {
  const pasta = join(CASA, 'marcas'), ficha = join(pasta, `${s}.md`);
  mkdirSync(pasta, { recursive: true });
  let texto;
  if (existsSync(ficha)) texto = readFileSync(ficha, 'utf8');
  else {
    const modelo = [join(pasta, '_modelo.md'), join(PLUGIN, 'skills', 'marca', 'marcas', '_template.md')].find(existsSync);
    texto = modelo ? readFileSync(modelo, 'utf8') : `# ${m.nome}\n`;
    texto = texto.replaceAll('<Marca>', m.nome).replaceAll('<slug>', s).replaceAll('<marca>', m.nome).replace('<data>', dataBR(hoje()));
  }
  const bloco = blocoDaMarca(m), i = texto.indexOf('<!-- escolhas:inicio'), f = texto.indexOf(MARCA_FIM);
  texto = i >= 0 && f > i ? texto.slice(0, i) + bloco + texto.slice(f + MARCA_FIM.length) : texto.replace(/\s*$/, '\n\n') + bloco + '\n';
  writeFileSync(ficha, texto);
  return ficha;
}

function salvar() {
  if (!opc.marca || opc.marca === true) erro('diga a marca: --marca "Nome da marca" (sem marca definida, use o nome da pessoa ou do projeto)');
  const s = slug(opc.marca); if (!s) erro('nome de marca vazio');
  const esc = ler(ARQ_ESCOLHAS, { marcas: {} }); esc.marcas ||= {};
  const m = esc.marcas[s] || { nome: opc.marca };
  if (slug(opc.marca) !== opc.marca) m.nome = opc.marca;                      // veio o nome escrito, não o slug
  const txt = (k) => (typeof opc[k] === 'string' && opc[k].trim() ? opc[k].trim() : null);
  if (txt('tom')) m.tom = txt('tom');
  if (txt('padrao')) m.padrao = txt('padrao');
  const HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;
  if (txt('cor')) { if (!HEX.test(txt('cor'))) erro(`cor fora do formato #rrggbb: ${txt('cor')}`); m.cor = txt('cor'); }
  if (txt('paleta')) {
    const cores = txt('paleta').split(/[\s,;·]+/).filter(Boolean);
    const ruim = cores.find((c) => !HEX.test(c)); if (ruim) erro(`cor fora do formato #rrggbb na paleta: ${ruim}`);
    m.paleta = cores; m.paleta_origem = txt('paleta-origem') || 'enviada por quem usa';
  }
  if (txt('paleta-id')) {
    const p = BASE.paletas.find((x) => x.id === txt('paleta-id')); if (!p) erro(`paleta desconhecida: ${txt('paleta-id')} (use ${BASE.paletas.map((x) => x.id).join(', ')})`);
    m.paleta = p.cores; m.paleta_origem = `${p.nome}: ${p.origem}`;
  }
  const caminho = txt('caminho');
  if (caminho && !['after', 'claude'].includes(caminho)) erro('caminho de vídeo: after ou claude');
  const area = txt('area');
  if (txt('estilo')) {
    const e = achar(txt('estilo')); if (!e) erro(`estilo desconhecido: ${txt('estilo')} (rode "listar")`);
    if (area && area !== e.area) erro(`o estilo ${e.id} é da área ${e.area}, não ${area}`);
    const modelo = e.levaA ? achar(e.levaA) : null;                           // referência executa pelo modelo a que leva
    let via = e.area === 'video' ? caminho || m.video?.caminho || config.caminho_video || null : null;
    const pode = e.area === 'video' ? (modelo?.caminho || e.caminho || []) : [];
    if (via && pode.length && !pode.includes(via)) erro(`"${e.nome}" só sai ${pode.map((x) => ROTULO[x]).join(' ou ')}. Troque o caminho ou escolha outro estilo.`);
    if (!via && pode.length === 1) via = pode[0];
    // caminhos ficam com os marcadores <plugin>/<oficina>/<carrossel>: a pasta do plugin muda a cada versão, e o gancho
    // de início de sessão diz o valor de cada um
    m[e.area] = { estilo: e.id, nome: e.nome, ...(via ? { caminho: via } : {}),
      ...(modelo ? { executa: modelo.id, executaNome: modelo.nome, analise: e.manual } : {}),
      manual: (modelo || e).manual, molde: (modelo || e).molde,
      origem: (e.origem || []).map((o) => o.url).filter(Boolean)[0], desde: hoje() };
    for (const k of Object.keys(m[e.area])) if (m[e.area][k] === undefined) delete m[e.area][k];
  } else if (caminho) {
    m.video = { ...(m.video || {}), caminho };
  }
  if (caminho) { gravar(join(CASA, 'config.json'), { ...ler(join(CASA, 'config.json'), {}), caminho_video: caminho }); }
  m.atualizado = hoje();
  esc.marcas[s] = m; esc.marca_ativa = s;
  gravar(ARQ_ESCOLHAS, esc);
  const ficha = gravarFicha(s, m);
  console.log(`Salvo para "${m.nome}" (${s}):`);
  console.log(blocoDaMarca(m).split('\n').filter((x) => x.startsWith('- ')).join('\n'));
  console.log(`\nOnde ficou: ${ficha} (a ficha que as skills leem) e ${ARQ_ESCOLHAS}`);
}

function ver() {
  const esc = ler(ARQ_ESCOLHAS, { marcas: {} });
  const chaves = opc.marca && opc.marca !== true ? [slug(opc.marca)] : Object.keys(esc.marcas || {});
  if (!chaves.length || !chaves.some((k) => esc.marcas?.[k])) { console.log('Nenhuma escolha salva ainda. A skill escolher-estilo pergunta e grava.'); return; }
  for (const k of chaves) {
    const m = esc.marcas[k]; if (!m) { console.log(`Sem escolha salva para ${k}.`); continue; }
    console.log(`${m.nome} (${k})${esc.marca_ativa === k ? ' · marca da última escolha' : ''}`);
    console.log(blocoDaMarca(m).split('\n').filter((x) => x.startsWith('- ')).join('\n') + '\n');
  }
  if (config.caminho_video) console.log(`Caminho de vídeo desta máquina: ${BASE.caminhos[config.caminho_video]?.nome || config.caminho_video}`);
}

// ------------------------------------------------------------------------------------------------ adicionar a sua
function adicionar() {
  const txt = (k) => (typeof opc[k] === 'string' && opc[k].trim() ? opc[k].trim() : null);
  if (!txt('area') || !AREAS.includes(txt('area'))) erro(`diga a área: --area ${AREAS.join('|')}`);
  if (!txt('nome')) erro('diga o nome: --nome "como você chama essa referência"');
  const id = 'minha-' + slug(txt('nome'));
  const e = { id, area: txt('area'), nome: txt('nome'), resumo: txt('resumo') || 'Referência enviada por você.', desde: hoje() };
  const origem = txt('origem');
  if (origem) e.origem = [/^https?:\/\//.test(origem) ? { nome: 'abrir a referência', url: origem } : { nome: resolve(origem) }];
  if (txt('caminho')) { if (!['after', 'claude'].includes(txt('caminho'))) erro('caminho: after ou claude'); e.caminho = [txt('caminho')]; }
  if (txt('ficha')) e.manual = resolve(txt('ficha'));
  if (txt('previa')) {
    const de = resolve(txt('previa')); if (!existsSync(de)) erro(`não achei a prévia: ${de}`);
    const para = join(CASA, 'previas', id + extname(de).toLowerCase());
    mkdirSync(dirname(para), { recursive: true }); copyFileSync(de, para);
    e.previa = /\.(mp4|webm|mov)$/i.test(para) ? { video: para } : { imagem: para };
  }
  MEUS.estilos = [...MEUS.estilos.filter((x) => x.id !== id), e];
  gravar(join(CASA, 'estilos.json'), MEUS);
  console.log(`Guardada nas suas referências: "${e.nome}" (${id}), área ${nomeArea(e.area)}. Ela passa a aparecer no "listar".\nPara escolher: salvar --marca "..." --estilo ${id}`);
}

// ------------------------------------------------------------------------------------------------ amostra de um modelo
function amostra() {
  const id = soltos[0] || (typeof opc.estilo === 'string' ? opc.estilo : null);
  if (!id) erro('diga o estilo: amostra <id> (os ids aparecem no "listar")');
  const e = achar(id); if (!e) erro(`estilo desconhecido: ${id}`);
  if (!e.previa) { console.log(`"${e.nome}" não tem amostra no pacote.${(e.origem || []).some((o) => o.url) ? ` Para ver o original: ${e.origem.find((o) => o.url).url}` : ''}`); return; }
  const arquivo = arquivoDaAmostra(e);
  console.log(`${e.nome}: ${arquivo}${e.previa.legenda ? `\n${e.previa.legenda}` : ''}`);
  if (opc['sem-abrir']) return;
  const abrir = platform() === 'darwin' ? ['open', [arquivo]] : platform() === 'win32' ? ['cmd', ['/c', 'start', '', arquivo]] : ['xdg-open', [arquivo]];
  try { spawn(abrir[0], abrir[1], { stdio: 'ignore', detached: true }).on('error', () => {}).unref(); } catch {}
}

function paletas() { for (const p of BASE.paletas) console.log(`${p.id}: ${p.nome} (${p.origem}) — ${p.cores.join(' · ')}`); }

const COMANDOS = { listar, caminhos, amostra, paletas, salvar, ver, adicionar };
if (!COMANDOS[comando]) {
  console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(1, 17).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'));
  process.exit(comando ? 2 : 0);
}
COMANDOS[comando]();
