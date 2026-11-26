---
name: anotacoes
description: Ler e aplicar as marcações que o usuário faz por cima da página com a ferramenta `anotar` (caneta, seta, caixa e pinos com nota, gravados em `anotacoes/` pelo plugin de dev). Use quando ele disser "aplica as anotações", "anotei umas coisas", "marquei na página", "vê as anotações", "arruma o que eu marquei" — ou quando aparecer uma pasta `anotacoes/` com `PENDENTES.md` no projeto. Também para instalar a ferramenta num projeto que ainda não a tem.
---

# Anotações na página

Em vez de mandar print e descrever, ele marca direto na tela: liga com **Alt+A**,
rabisca, e cada pino carrega o **seletor do elemento**, o texto dele, a rota, a
largura da tela e o scroll. É isso que transforma "arruma esse box aqui" em uma
mudança sem adivinhação.

A ferramenta vem com o plugin, em `${CLAUDE_PLUGIN_ROOT}/ferramentas/anotar/` (o `<plugin>` dos comandos abaixo), e é
a mesma em todos os projetos.

---

## Quando ele pedir para aplicar

1. **Leia `anotacoes/PENDENTES.md`** na raiz do projeto (índice, da mais nova para a
   mais velha). O que está com `[ ]` ainda não foi feito.
2. **Leia o `NOTAS.md`** da pasta pendente. Cada item traz:
   - o texto que ele escreveu,
   - `elemento:` o seletor CSS — use-o para achar o componente
     (`grep` pelo id, pelo `data-*` ou pelo texto na tela),
   - `texto na tela:` costuma ser o caminho mais rápido até o arquivo,
   - a largura da tela em que ele estava: **a queixa pode ser só naquele tamanho**.
3. **Se houver desenho**, rode `npm run anotar -- anotacoes/<pasta>` e **abra o
   `composto.png`**: é o rabisco de volta por cima da página, exatamente como ele viu.
   Sem isso você tem as coordenadas, mas não a intenção do traço.
4. Aplique uma por uma. Se alguma nota for ambígua, faça as outras e pergunte só essa.
5. **Feche o ciclo:** marque `- [x]` no `PENDENTES.md` e ponha `"aplicado": true` no
   `anotacao.json` daquela pasta (o índice se regenera a partir desse campo). Diga
   numa linha o que foi feito por item.

Regra: nota que você não conseguiu aplicar continua `[ ]`, e você diz por quê. Nunca
marque como feita para limpar a lista.

---

## Instalar num projeto novo (Vite)

```bash
npm i -D "file:<plugin>/ferramentas/anotar"     # troque <plugin> pelo caminho real
```

```ts
// vite.config.ts
import { anotar } from 'anotar'
export default defineConfig({ plugins: [react(), anotar()] })
```

E no `package.json`, para a composição do desenho:
`"anotar": "node node_modules/anotar/compor.mjs"`.

Ponha `anotacoes/` no `.gitignore`. O plugin é `apply: 'serve'` — nada disso entra no
build, então nunca vai para o ar.

## Projeto que não é Vite (Lovable, site publicado, HTML solto)

```bash
node <plugin>/ferramentas/anotar/servidor.mjs [pasta-destino]
```

Sobe na 5599 e imprime um **favorito** (`javascript:…`) para arrastar uma vez para a
barra do navegador. Clicando nele em qualquer página, a camada aparece e o envio cai
na pasta de destino igual.

---

## O que a ferramenta grava

```
anotacoes/
  PENDENTES.md            índice com checkbox
  2026-09-02_1449/
    NOTAS.md              o que você lê e aplica
    anotacao.json         dados crus (pinos, traços, viewport, scroll, `aplicado`)
    rabisco.png           só o desenho, fundo transparente
    composto.png          o desenho sobre a página (gerado pelo passo 3)
```

Detalhe útil: o `NOTAS.md` registra **sobre o que o mouse estava** na hora de ligar a
camada (`mouse estava sobre:`). É o que permite entender queixa de estado de hover —
"quando passo aqui, pinga" — que print nenhum captura.
