// node montar.mjs [cenas] [saida.aep] -> filme.jsx (junta src/*.jsx em ordem e escapa tudo o que nao e ASCII)
// ex.: node montar.mjs 2,3   monta so essas cenas (teste rapido)   ·   depois: ./rodar.sh filme.jsx
import { readFileSync, writeFileSync, readdirSync } from 'fs';
import { fileURLToPath } from 'url';
const DIR = fileURLToPath(new URL('.', import.meta.url));
// as globais que o script le sao SEMPRE declaradas: variavel fica viva no After de uma execucao para a outra
const so = process.argv[2] && process.argv[2] != 'tudo' ? `var SOMENTE = [${process.argv[2]}];\n` : 'var SOMENTE = null;\n';
const saida = `var SAIDA = ${process.argv[3] ? `'${process.argv[3]}'` : 'null'};\n`;
let s = so + saida + readdirSync(DIR + 'src').filter(f => f.endsWith('.jsx')).sort().map(f => readFileSync(DIR + 'src/' + f, 'utf8')).join('\n');
s = s.replace(/[^\x00-\x7F]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
writeFileSync(DIR + 'filme.jsx', s);
console.log('filme.jsx', s.length, 'bytes');
