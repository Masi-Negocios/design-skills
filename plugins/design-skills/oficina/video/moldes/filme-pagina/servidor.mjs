// Servidor estático do filme (porta 5900, ou PORTA=xxxx). node servidor.mjs → http://127.0.0.1:5900/
// /lib/…     → node_modules da oficina (gsap, three)
// /oficina/… → a própria oficina (fontes em assets/fontes, sons em assets/sons)
// Responde a Range (206): vídeo dirigido por scrub precisa disso.
import { createServer } from 'http';
import { readFile, stat } from 'fs/promises';
import { extname, join, normalize } from 'path';
import { RAIZ, OFICINA, PORTA } from './oficina.mjs';

const LIBS = join(OFICINA, 'node_modules');
const TIPOS = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  '.ttf': 'font/ttf', '.woff2': 'font/woff2', '.json': 'application/json', '.hdr': 'application/octet-stream',
  '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.m4a': 'audio/mp4', '.mp4': 'video/mp4',
};

createServer(async (req, res) => {
  try {
    let caminho = decodeURIComponent(req.url.split('?')[0]);
    if (caminho === '/') caminho = '/index.html';
    const base = caminho.startsWith('/lib/') ? join(LIBS, normalize(caminho.slice(5)))
      : caminho.startsWith('/oficina/') ? join(OFICINA, normalize(caminho.slice(9))) : join(RAIZ, normalize(caminho));
    if (!base.startsWith(RAIZ) && !base.startsWith(OFICINA)) throw new Error('fora');
    const info = await stat(base);
    const dados = await readFile(base);
    const tipo = TIPOS[extname(base)] || 'application/octet-stream';
    const faixa = req.headers.range && /bytes=(\d+)-(\d*)/.exec(req.headers.range);
    if (faixa) {
      const ini = +faixa[1], fim = faixa[2] ? +faixa[2] : info.size - 1;
      res.writeHead(206, { 'Content-Type': tipo, 'Content-Range': `bytes ${ini}-${fim}/${info.size}`, 'Accept-Ranges': 'bytes', 'Content-Length': fim - ini + 1, 'Cache-Control': 'no-store' });
      res.end(dados.subarray(ini, fim + 1));
    } else {
      res.writeHead(200, { 'Content-Type': tipo, 'Accept-Ranges': 'bytes', 'Content-Length': info.size, 'Cache-Control': 'no-store' });
      res.end(dados);
    }
  } catch {
    res.writeHead(404); res.end('não achei');
  }
}).listen(PORTA, '127.0.0.1', () => console.log(`filme em http://127.0.0.1:${PORTA}/  (espaço toca · setas andam quadro a quadro · g = grade)`));
