// Acabamento do padrão (copiado do P13 aprovado, 08/10/2026). Trocar __FRAME__, __TEX__ (_textura · papel),
// __CTEX__ (textura da capa) e __GRAO__ pelos ids e mandar no use_figma depois do upload das imagens.
const page = await figma.getNodeByIdAsync('12:102');
await figma.setCurrentPageAsync(page);
const FR = await figma.getNodeByIdAsync('__FRAME__');
const hashPapel = (await figma.getNodeByIdAsync('__TEX__')).fills.find(f => f.type === 'IMAGE').imageHash;
for (const f of FR.findAll(n => n.type === 'FRAME' && n.name.startsWith('faixa')))
  f.fills = [...f.fills.filter(p => p.type === 'SOLID'), { type: 'IMAGE', imageHash: hashPapel, scaleMode: 'TILE', scalingFactor: 0.78, blendMode: 'SOFT_LIGHT' }];
const ctex = await figma.getNodeByIdAsync('__CTEX__');
ctex.fills = ctex.fills.map(p => p.type === 'IMAGE' ? Object.assign({}, p, { scaleMode: 'TILE', scalingFactor: 1.6 }) : p);
const grao = await figma.getNodeByIdAsync('__GRAO__');
grao.fills = grao.fills.map(p => p.type === 'IMAGE' ? Object.assign({}, p, { scaleMode: 'TILE', scalingFactor: 1 }) : p); grao.locked = true;
for (const n of FR.children.filter(n => n.name.startsWith('fundo · '))) n.locked = true;
// seta da faixa de baixo da capa em terracota, igual ao render
const T = { r: 0xAD / 255, g: 0x44 / 255, b: 0x27 / 255 };
for (const s of FR.findAll(n => n.name === 'seta')) for (const v of [s, ...s.findAll(() => true)])
  if ('strokes' in v && v.strokes.length) v.strokes = v.strokes.map(k => Object.assign({}, k, { color: T }));
return { ok: true };
