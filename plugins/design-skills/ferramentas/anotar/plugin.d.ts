/**
 * Tipos escritos à mão, sem `any` e sem depender do pacote `vite` — esta
 * ferramenta mora fora da árvore de qualquer projeto, então não conseguiria
 * resolver os tipos do Vite a partir daqui. O formato abaixo é estrutural: o
 * Vite aceita o objeto porque `name`, `apply`, `transformIndexHtml` e
 * `configureServer` batem com o que ele espera de um plugin.
 */
export interface OpcoesAnotar {
  /** pasta do projeto onde as anotações são gravadas (padrão: `anotacoes`) */
  pasta?: string
}

export interface TagInjetada {
  tag: string
  attrs: Record<string, string>
  injectTo: 'body'
}

export interface ServidorMinimo {
  config: { root: string; logger: { info(mensagem: string): void } }
  middlewares: {
    use(rota: string, manipulador: (req: never, res: never, proximo: () => void) => void): void
  }
}

export interface PluginAnotar {
  name: string
  apply: 'serve'
  transformIndexHtml(): TagInjetada[]
  configureServer(servidor: ServidorMinimo): void
}

export declare function anotar(opcoes?: OpcoesAnotar): PluginAnotar
export default anotar
