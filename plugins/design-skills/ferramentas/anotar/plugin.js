import { readFileSync, statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gravarAnotacao } from './gravar.js'

const AQUI = dirname(fileURLToPath(import.meta.url))

/**
 * Plugin de desenvolvimento: injeta a camada de anotação e recebe o que ela
 * manda, gravando na pasta do projeto.
 *
 *   import { anotar } from 'anotar'
 *   plugins: [react(), tailwindcss(), anotar()]
 *
 * Só age em `serve`. No build ele não existe: nada disso vai para o ar.
 */
export function anotar({ pasta = 'anotacoes' } = {}) {
  return {
    name: 'anotar',
    apply: 'serve',

    transformIndexHtml() {
      // a versão vai no endereço: sem isso o navegador guarda o módulo em
      // cache e continua rodando um cliente velho depois de a ferramenta ser
      // corrigida — foi assim que duas rodadas de anotação chegaram sem texto
      const versao = Math.round(statSync(join(AQUI, 'cliente.js')).mtimeMs)
      return [
        {
          tag: 'script',
          attrs: { type: 'module', src: `/@anotar/cliente.js?v=${versao}` },
          injectTo: 'body',
        },
      ]
    },

    configureServer(servidor) {
      const destino = join(servidor.config.root, pasta)

      servidor.middlewares.use('/@anotar/cliente.js', (_req, res) => {
        res.setHeader('content-type', 'application/javascript; charset=utf-8')
        res.setHeader('cache-control', 'no-store')
        res.end(readFileSync(join(AQUI, 'cliente.js'), 'utf8'))
      })

      servidor.middlewares.use('/__anotar', (req, res, proximo) => {
        if (req.method !== 'POST') return proximo()
        let corpo = ''
        req.on('data', (p) => (corpo += p))
        req.on('end', () => {
          try {
            const dados = JSON.parse(corpo)
            const { nome } = gravarAnotacao(dados, destino)
            servidor.config.logger.info(
              `\n  \x1b[35m✎ anotação salva\x1b[0m  ${pasta}/${nome}  ` +
                `(${dados.pinos.length} nota(s), ${dados.tracos.length} traço(s))\n`,
            )
            res.setHeader('content-type', 'application/json')
            res.end(JSON.stringify({ ok: true, pasta: `${pasta}/${nome}` }))
          } catch (erro) {
            res.statusCode = 500
            res.end(JSON.stringify({ ok: false, erro: String(erro) }))
          }
        })
      })
    },
  }
}

export default anotar
