// regra-video.mjs — UserPromptSubmit: pedido de vídeo ou de motion recebe o lembrete de usar TUDO o que a oficina tem
// antes da primeira chave. Nasceu de um filme feito com a skill carregada e mesmo assim sem abrir as regras de câmera,
// sem medir e sem revisor. Para desligar: "gancho_video": false em ~/.claude/design-skills/config.json.
import { config, entrada, existe, contexto, escolhas, CAMINHO } from './comum.mjs';

const c = config();
if (c.gancho_video === false) process.exit(0);
const prompt = entrada().prompt || '';
const t = prompt.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const VIDEO = /\b(videos?|motion|after( effects)?|aerender|reels?|filmes?|render(iza\w*)?|anima\w*|camera|transic\w*|storyboard|vinheta|sound design|legenda\w*|premiere|keyframe|chaves? de camera)\b|\.(mp4|mov|webm|m4v|aep)\b|\bimg_\d{3,}/;
if (!VIDEO.test(t)) process.exit(0);

const E = c.oficina_video;
if (!existe(E)) {
  if (c.configurado) process.exit(0);          // configurou e escolheu não instalar a oficina: não insiste
  contexto('UserPromptSubmit', 'Design Skills: este pedido parece ser de vídeo e a oficina de vídeo ainda não está instalada nesta máquina. Se for mesmo para editar ou criar vídeo, rode antes a skill configurar-estudio (opção vídeo). Se não for, ignore.');
  process.exit(0);
}
// o caminho (After ou só Claude) e o estilo que a pessoa escolheu mandam antes de qualquer regra de câmera
const comVideo = escolhas().filter((x) => x.video?.estilo);
const via = c.caminho_video;
const escolha = comVideo.length
  ? `Estilo de vídeo salvo: ${comVideo.map((x) => `${x.nome}: "${x.video.nome}"${x.video.caminho ? ` (${CAMINHO[x.video.caminho]})` : ''}`).join(' | ')}. Ler o manual e a análise do bloco "Escolhas de estilo" da ficha da marca.`
  : 'Nenhum estilo de vídeo salvo: antes do primeiro vídeo desta marca, skill escolher-estilo (explica os dois jeitos, After ou só com o Claude, mostra as referências e guarda a escolha). Ajuste pequeno em vídeo já entregue não precisa.';
const caminho = via === 'claude'
  ? ' CAMINHO DESTA MÁQUINA: só com o Claude. Não rodar script no After; valem o motor de reels e o filme em página (moldes/filme-pagina), e os itens abaixo que citam After, plugins e nulos valem como câmera e acabamento da página. Não prometer acabamento de After.'
  : via === 'after' ? ' CAMINHO DESTA MÁQUINA: com o After Effects.' : '';
const minhas = existe(`${E}/MINHAS-REGRAS.md`) ? `, e ${E}/MINHAS-REGRAS.md (as regras de quem usa valem acima das do pacote)` : '';
const regra = `REGRA DE VÍDEO (Design Skills). Pedido de vídeo, e principalmente de motion, usa TUDO o que a oficina tem, antes da primeira chave e antes de opinar:
0. ${escolha}${caminho}
1. Carregar a skill editar-video e ABRIR com Read, inteiros: ${E}/REGRAS-MOTION.md, ${E}/ae/REGRAS-AE.md, ${E}/ae/ESTUDO-CAMERA-DELE.md, ${E}/REGRAS-SOM.md, ${E}/ae/biblioteca/INDICE.md${minhas}.
2. Referência: dissecar efeito por efeito (REGRAS-MOTION 42b) e medir câmera e ritmo dela com a mesma régua que vai medir o nosso.
3. Câmera: dois nulos intercalados, gráfico de velocidade medido antes de mostrar (vale ÷ picos vizinhos ≥ 0,25), nada parado. Se já existe um plano de câmera do mesmo vídeo ou de um molde, estender e medir direto; o agente motion só para câmera nova e complexa (ele gasta muito).
4. Texto dentro da cena 3D, foco que se sente e varia por cena, desfoque de movimento em tudo, transição pico com pico e cruzada com desfoque (nunca clarão tapando a tela), os efeitos e presets instalados (${E}/ae/biblioteca/plugins-dele.md), gente real (foto ou vídeo) onde a fala cita alguém.
5. Antes de mostrar: parado.py, gráfico de velocidade, tiras de cada corte, lado a lado com a referência, e o agente regulador-video revisando.
6. Na resposta, dizer quais arquivos de regra foram abertos e quais agentes rodaram.`;
contexto('UserPromptSubmit', regra);
