# n8n — https://n8n.io/

**Segmento:** automação / orquestração de agentes de IA · **Estudado em:** 30/08/2026
**Veredito em uma linha:** o diagrama de nós É a explicação do produto — ninguém precisa
ler nada para entender que aquilo liga um gatilho a um agente e o agente a ferramentas.

## Ideia forte
Trocar a lista de features por um **grafo**: gatilho → agente → ramificação. A leitura é
espacial e leva dois segundos. É a forma canônica de dizer "isto se conecta com o que
você já usa" sem escrever uma frase.

## Truque técnico (o que interessa aqui)
- **Fluxo principal** em linhas sólidas com curva suave, da esquerda para a direita, entre
  cards retangulares de canto arredondado.
- **Capacidades penduradas por baixo** do nó central, em linhas **tracejadas**, terminando
  em círculos com o logo real da ferramenta (Anthropic, Postgres, Jira). A distinção
  sólido/tracejado separa "o caminho" de "o que o agente sabe fazer" sem legenda.
- Rótulo minúsculo em cada conexão (`Model`, `Memory`, `Tool`, `true`/`false`).
- Fundo com **grade de pontos** discreta, que faz o conjunto ler como canvas.
- Logos vêm de **arquivo real de cada marca**, nunca redesenhados.

## Roubar
1. **Sólido vs. tracejado** para separar fluxo de capacidade — resolve o diagrama inteiro.
2. **Círculo com logo real** como nó-folha, card retangular como nó-processo: duas formas,
   duas categorias, zero legenda.
3. **Grade de pontos** no fundo da seção do diagrama, e só nela.

## Não copiar
- O grafo do n8n é largo e horizontal: em 390px vira ilegível. No mobile o mesmo conteúdo
  precisa **empilhar em vertical**, com o núcleo no topo e as ramificações descendo.
- Pan/zoom de canvas (React Flow) numa landing rouba o scroll da página. O diagrama deve
  ser desenho controlado, não canvas navegável.
