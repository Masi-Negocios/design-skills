/**
 * O mesmo recurso, para página que NÃO é servida por Vite: preview do Lovable,
 * site publicado, HTML solto aberto no navegador.
 *
 *   node <plugin>/ferramentas/anotar/servidor.mjs [pasta-destino]
 *
 * Sobe na porta 5599, serve o cliente e recebe as anotações, gravando na pasta
 * de onde você chamou (ou na que você passar). Para injetar a camada na página,
 * use o favorito que ele imprime ao subir — arraste uma vez para a barra de
 * favoritos e clique em qualquer página.
 */
import { createServer } from 'node:http'
import { readFileSync } from 'node:fs'
import { dirname, join, isAbsolute } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gravarAnotacao } from './gravar.js'

const AQUI = dirname(fileURLToPath(import.meta.url))
const PORTA = Number(process.env.ANOTAR_PORTA ?? 5599)
const arg = process.argv[2] ?? 'anotacoes'
const destino = isAbsolute(arg) ? arg : join(process.cwd(), arg)

const servidor = createServer((req, res) => {
  // a página anotada é de outra origem: sem isto o navegador barra o envio
  res.setHeader('access-control-allow-origin', '*')
  res.setHeader('access-control-allow-headers', 'content-type')
  if (req.method === 'OPTIONS') return res.end()

  if (req.url?.startsWith('/cliente.js')) {
    res.setHeader('content-type', 'application/javascript; charset=utf-8')
    res.setHeader('cache-control', 'no-store')
    return res.end(readFileSync(join(AQUI, 'cliente.js'), 'utf8'))
  }

  if (req.method === 'POST' && req.url?.startsWith('/__anotar')) {
    let corpo = ''
    req.on('data', (p) => (corpo += p))
    req.on('end', () => {
      try {
        const dados = JSON.parse(corpo)
        const { nome } = gravarAnotacao(dados, destino)
        console.log(
          `✎ ${nome} — ${dados.pinos.length} nota(s), ${dados.tracos.length} traço(s) — ${dados.url}`,
        )
        res.setHeader('content-type', 'application/json')
        res.end(JSON.stringify({ ok: true, pasta: nome }))
      } catch (erro) {
        res.statusCode = 500
        res.end(JSON.stringify({ ok: false, erro: String(erro) }))
      }
    })
    return
  }

  res.statusCode = 404
  res.end('anotar')
})

servidor.listen(PORTA, () => {
  const favorito = `javascript:(()=>{const s=document.createElement('script');s.src='http://localhost:${PORTA}/cliente.js?'+Date.now();document.body.appendChild(s)})()`
  console.log(`\n  anotar ouvindo em http://localhost:${PORTA}`)
  console.log(`  gravando em ${destino}\n`)
  console.log('  Favorito (crie um marcador com este endereço e clique nele na página):\n')
  console.log(favorito + '\n')
})
