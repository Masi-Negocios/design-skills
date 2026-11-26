# anotar

Marcar direto na página em vez de mandar print.

**Alt+A** liga a camada. `1` caneta · `2` seta · `3` caixa · `4` pino com nota.
`Ctrl+Z` desfaz, `Ctrl+S` salva, `Esc` sai.

O que o print não dá e isto dá: cada pino guarda o **seletor do elemento**, o texto
dele, a rota, a largura da tela e o scroll. Depois é só pedir *"aplica as anotações"*
no Claude Code.

---

## Ligar num projeto Vite

```bash
npm i -D "file:<plugin>/ferramentas/anotar"
```

```ts
// vite.config.ts
import { anotar } from 'anotar'

export default defineConfig({
  plugins: [react(), tailwindcss(), anotar()],
})
```

No `package.json`, o atalho da composição do desenho:

```json
"scripts": { "anotar": "node node_modules/anotar/compor.mjs" }
```

E `anotacoes/` no `.gitignore`.

O plugin é `apply: 'serve'`: existe só no servidor de desenvolvimento. **Nada disso
entra no build.**

## Ligar numa página que não é Vite

Preview do Lovable, site publicado, HTML solto:

```bash
node <plugin>/ferramentas/anotar/servidor.mjs [pasta-destino]
```

Ele sobe na 5599 e imprime um endereço `javascript:…`. Crie um favorito com esse
endereço (uma vez só) e clique nele em qualquer página para ligar a camada.

---

## O que fica gravado

```
anotacoes/
  PENDENTES.md            índice, o que ainda não foi aplicado
  2026-09-02_1449/
    NOTAS.md              o que o Claude lê
    anotacao.json         dados crus
    rabisco.png           só o desenho
    composto.png          o desenho por cima da página (npm run anotar -- <pasta>)
```

## Arquivos

| arquivo | o que é |
|---|---|
| `cliente.js` | a camada em si: canvas, ferramentas, pinos, seletor CSS |
| `plugin.js` | plugin do Vite (injeta o cliente, recebe o envio) |
| `servidor.mjs` | mesma coisa para páginas fora do Vite, com favorito |
| `gravar.js` | grava a pasta e reescreve o índice — usado pelos dois |
| `compor.mjs` | refotografa a página e põe o rabisco por cima |
| `plugin.d.ts` | tipos, para o `tsc` do projeto não reclamar |

## Detalhes que já custaram conserto

- **Texto digitado só se perde se o usuário mandar.** A primeira versão só virava pino
  no `Enter`: quem escrevia e clicava fora para abrir a próxima nota perdia tudo em
  silêncio, e o arquivo chegava com os desenhos e nenhum texto (aconteceu no primeiro
  uso real, 02/09). Agora a nota se confirma no Enter, ao clicar em qualquer lugar, ao
  trocar de ferramenta, ao sair e no `Ctrl+S`. Só o `Esc` descarta.
- **O campo da nota precisa focar no quadro seguinte.** No mesmo quadro do
  `pointerdown` o navegador devolve o foco ao body e a nota nasce vazia — daí o
  `preventDefault()` no início do traço e o `setTimeout(…, 0)` no `focus()`.
- **O PNG sai só da área marcada.** Um documento de 19.000px estoura o limite de
  canvas do navegador; o recorte guarda o próprio offset para a composição encaixar.
- **O `compor.mjs` resolve o playwright a partir de quem chamou.** A ferramenta é um
  link simbólico para fora do projeto: `import 'playwright'` daqui não acha nada.
- **A página não pode se fotografar sozinha** sem pedir permissão de captura de tela.
  Por isso o desenho é salvo puro e a composição acontece depois, no Playwright.
