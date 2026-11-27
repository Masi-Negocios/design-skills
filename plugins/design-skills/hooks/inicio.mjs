// inicio.mjs — SessionStart: diz ao Claude onde fica cada coisa e, nas primeiras sessões, avisa que falta configurar.
import { mkdirSync, readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { PLUGIN, CASA, CONFIG, config, existe, contexto, escolhas, CAMINHO, atualizacao, textoAtualizacao } from './comum.mjs';

const c = config();
const lista = (dir, re) => { try { return readdirSync(dir).filter((n) => re.test(n)); } catch { return []; } };
const nova = await atualizacao();                       // versão nova no GitHub? (uma checagem por dia; quieto se não der)
const comAviso = (texto) => (nova ? `${texto}\n${textoAtualizacao(nova)}` : texto);

if (!c.configurado) {
  // ainda não rodou o configurar-estudio: lembra nas três primeiras sessões e depois fica quieto
  let n = 0;
  const marca = join(CASA, 'primeiro-uso.json');
  try { n = JSON.parse(readFileSync(marca, 'utf8')).vezes || 0; } catch {}
  if (n >= 3) { if (nova) contexto('SessionStart', textoAtualizacao(nova)); process.exit(0); }
  try { mkdirSync(CASA, { recursive: true }); writeFileSync(marca, JSON.stringify({ vezes: n + 1 })); } catch {}
  contexto('SessionStart', comAviso(`Design Skills instalado (plugin em ${PLUGIN}) e ainda sem configurar. Só se o pedido desta sessão for de design, página, marca, carrossel ou vídeo: comece a resposta com duas linhas dizendo que as Design Skills estão instaladas, que "testar as design skills" mostra tudo o que vem no pacote (skill boas-vindas) e que "configurar o estúdio" prepara as pastas e a oficina de vídeo em uns minutos (skill configurar-estudio). Depois siga com o pedido. Em qualquer outro assunto, ignore esta linha.`));
  process.exit(0);
}

// já configurado: mantém o caminho do plugin em dia (muda a cada versão) e informa os lugares
if (c.plugin !== PLUGIN) { try { writeFileSync(CONFIG, JSON.stringify({ ...c, plugin: PLUGIN }, null, 2) + '\n'); } catch {} }
const marcas = lista(join(CASA, 'marcas'), /^[^_].*\.md$/).map((n) => n.replace(/\.md$/, ''));
const leis = lista(join(CASA, 'leis'), /\.md$/);
const salvas = escolhas();
const linhas = [
  `Design Skills: <plugin> = ${PLUGIN} · <casa> = ${CASA}`,
  existe(c.oficina_video) ? `<oficina> (vídeo) = ${c.oficina_video}` : 'oficina de vídeo: não instalada (skill configurar-estudio)',
  existe(c.oficina_carrossel) ? `<carrossel> = ${c.oficina_carrossel}` : null,
  c.entregas ? `<entregas> = ${c.entregas}${c.salvos ? ` · <salvos> = ${c.salvos}` : ''}` : null,
  `marcas com ficha: ${marcas.length ? marcas.join(', ') : 'nenhuma ainda'} · leis próprias: ${leis.length ? leis.join(', ') : 'nenhuma ainda'}`,
  salvas.length
    ? `estilo salvo (bloco "Escolhas de estilo" da ficha; usar sem perguntar de novo, "trocar o estilo" muda): ${salvas.map((x) => x.texto).join(' | ')}`
    : 'estilo ainda não escolhido: antes do primeiro vídeo, arte, carrossel ou landing, skill escolher-estilo (mostra as referências, pergunta tom, padrão da marca, cor e paleta, e guarda)',
  c.caminho_video ? `caminho de vídeo desta máquina: ${CAMINHO[c.caminho_video] || c.caminho_video}` : null,
].filter(Boolean);
contexto('SessionStart', comAviso(linhas.join('\n')));
