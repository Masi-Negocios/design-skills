# Design Skills

Um estúdio de design e de vídeo para o Claude Code: 13 skills, 18 agentes e uma oficina de edição que mede tudo antes
de mostrar. Landing page, site, marca, UX de plataforma, carrossel, reels com pessoa falando e filme de motion.

Não são "boas práticas" genéricas. Cada regra nasceu de uma peça aprovada ou reprovada de verdade, com a frase de quem
reprovou e a data. Você instala com esse ponto de partida, e o que VOCÊ aprovar ou reprovar vira lei sua, que vale
acima da base.

## Instalar no Claude Code

```
claude plugin marketplace add Masi-Negocios/design-skills
claude plugin install design-skills@design-skills
```

Abra o Claude Code e escreva **testar as design skills**. Ele confirma a instalação, mostra tudo o que vem no pacote e
oferece configurar o estúdio (uns minutos, uma vez).

## Instalar no app do Claude

1. **Customize › Plugins › Add › Add marketplace › Add from a repository**.
2. Cole `Masi-Negocios/design-skills` e clique em **Add** no **Design Skills**.

No app funcionam as skills de conhecimento (leis de design, landing, site, marca, estúdio, UX). Edição de vídeo,
carrossel, anotações na página e os ganchos precisam do Claude Code no computador.

## O que vem

| área | skill | para quê |
|---|---|---|
| Começar | `configurar-estudio` | prepara as suas pastas e instala a oficina de vídeo |
| | `escolher-estilo` | na hora do pedido, mostra referências na conversa (do pacote e da internet), pergunta tom, cor e paleta, e guarda a escolha da marca |
| Design e páginas | `gosto-design` | as leis de composição, tipografia, cor e movimento, com o teste final antes de dizer pronto |
| | `landing` | a página de conversão: ação única, ordem das seções, oferta, formulário, UTM |
| | `site` | site de várias páginas: rotas, navegação, conteúdo em dados, blog, SEO |
| | `ux-plataforma` | app, área logada, painel: roda, mede, desenha a jornada, melhora junto |
| | `dissecar-referencia` | estuda o site, print ou vídeo que você gostou e guarda o mecanismo |
| | `anotacoes` | você rabisca por cima da página rodando e o Claude aplica cada marcação |
| Marca e estratégia | `marca` | a ficha de cada marca sua: nome, paleta, tipo, logo, tom, conversão |
| | `estudio` | projeto de marca em 11 portões, da pesquisa com fonte à banca que aprova ou reprova |
| Vídeo | `editar-video` | reels com pessoa falando, filme de motion, After por script, som e música |
| | `assistir-video` | folha de quadros, texto na tela, ritmo do corte e transcrição de um vídeo |
| Social | `carrossel` | carrossel panorâmico de Instagram (história ou valor) |

As skills entram sozinhas pelo pedido. Os **18 agentes** são a equipe que elas convocam: os nove do estúdio de marca
(pesquisador, auditor de fontes, estrategista, posicionador, advogado do diabo, verbal, visual, executor, banca), os de
design (corregedor, dissecador, motion, público sintético, engenheiro de prompt) e os de vídeo (planejador, executor,
sonoplasta, regulador).

## Escolher o estilo antes de começar

Você não precisa descrever o que quer do zero. Quando você pede um vídeo, uma arte ou uma landing, o Claude mostra na
própria conversa algumas referências para aquele trabalho, e você aponta uma. Não há página nem etapa à parte. Elas
vêm de três lugares:

- **7 modelos prontos**, com molde ou manual dentro do pacote: reels com pessoa falando, filme de motion tipográfico,
  o mesmo filme no After, colagem de papel, motion de produto e dois carrosséis;
- **24 referências já estudadas** de vídeo, arte e página, cada uma com a análise escrita e o link do original (o
  vídeo ou o site é de terceiros e não vem no pacote);
- **a internet**: o Claude busca na hora outras referências para o seu pedido e só mostra link que abriu;
- **a sua**: mande o link, o print ou o vídeo de que você gosta, e ele estuda e guarda.

Depois ele pergunta o tom, o padrão da marca, a cor e a paleta, e grava tudo na ficha da marca. Do segundo trabalho
em diante ele já sabe, e "trocar o estilo" muda.

### Vídeo sai de dois jeitos

| | com o After Effects | só com o Claude |
|---|---|---|
| para quem | já usa o After ou quer o melhor acabamento | não tem o After ou quer o caminho mais fácil |
| o que sai | o projeto `.aep` nasce de um script e fica aberto para você mexer: câmera 3D, foco de lente, colagem em camadas, os seus plugins | o Claude monta e renderiza sozinho: reels com legenda, texto, box e som; filme de motion tipográfico com desfoque de movimento de verdade |
| limite | leva mais tempo e depende do After aberto | o resultado sai um pouco diferente: mais gráfico, sem lente e sem os efeitos de plugin |

O catálogo é `plugins/design-skills/estilos/estilos.json`. Os cinco modelos de vídeo têm amostra (trechos curtos de
vídeos do autor, sem a marca do cliente), que o Claude abre no seu computador se você pedir. O filme tipográfico aparece
nos dois jeitos, em página e no After, para comparar.
As referências de terceiros aparecem só como nome, análise e link.

## Como o pacote aprende com você

O plugin traz a base. O que é seu fica fora dele, em `~/.claude/design-skills/`, e sobrevive a toda atualização:

```
~/.claude/design-skills/
  marcas/<slug>.md    a ficha de cada marca sua
  leis/*.md           o que você aprovou ou reprovou (vale acima da base)
  acervo/             as referências que você mandou dissecar
  escolhas.json       o estilo, o tom e a paleta que você escolheu para cada marca
  estilos.json        as referências que você mandou ou escolheu da internet
  config.json         onde ficam as oficinas, as pastas de entrega e o caminho de vídeo (After ou só Claude)
```

Ao fim de uma sessão que mexeu em interface, o Claude faz uma passada rápida: o que você corrigiu vira lei, o que
custou tempo vira armadilha, o que ficou bom vira padrão. Se não houve nada novo, ele não inventa.

## A oficina de vídeo

`configurar-estudio` copia para uma pasta sua (padrão `~/oficina-video`) o motor de reels, os moldes de filme, as
regras e as ferramentas de medição, e instala as dependências. Depois é pedir:

- "edita esse vídeo: ~/Downloads/IMG_1234.MOV, música ~/Downloads/faixa.mp3"
- "faz um filme de motion de 20 s com essa copy, sem After"
- "monta esse filme no After" · "copia esse vídeo" (com a referência) · "o som tá baixo"

Precisa de: Mac com Apple Silicon, `ffmpeg`, `node`, Python 3.10+ e as ferramentas de linha de comando do Xcode. After
Effects só para o caminho com After. Detalhes em [`docs/VIDEO.md`](docs/VIDEO.md).

**O que não vem, e por quê:** sons e músicas (a biblioteca do autor junta pacotes de terceiros e faixas comerciais; o
motor sintetiza os efeitos e, no Mac, um comando monta uma biblioteca inicial com os sons do sistema), plugins pagos do
After, contas de geração de imagem e voz, e os projetos e o material de cliente do autor.

## Ganchos

O plugin liga quatro comportamentos automáticos. Os três últimos desligam em `~/.claude/design-skills/config.json`.

| quando | o que faz | desligar |
|---|---|---|
| início da sessão | informa ao Claude onde ficam as suas pastas e oficinas e qual estilo está salvo | |
| pedido de vídeo | lembra do caminho e do estilo escolhidos, de abrir as regras inteiras, medir a câmera e chamar o revisor antes de mostrar | `"gancho_video": false` |
| fim de sessão com interface | registra o que você aprovou ou reprovou | `"aprendizado": false` |
| início da sessão, uma vez por dia | olha no GitHub se saiu versão nova e, se saiu, o Claude avisa e pergunta se você quer atualizar | `"avisar_atualizacao": false` |

A checagem de versão só lê um arquivo público deste repositório. Não envia nada seu, espera no máximo 2 segundos e, sem
internet, fica quieta.

## Complementos de terceiros

Não vêm no pacote e melhoram o trabalho: as skills oficiais do GSAP (`greensock/gsap-skills`), o `playwright-skill`
(`lackeyjb/playwright-skill`), `yt-dlp`, o plugin oficial do Figma e o conector de geração de imagem que você usar.
A lista comentada está em [`docs/COMPLEMENTOS.md`](docs/COMPLEMENTOS.md).

## A página

`site/` é a página de apresentação e instalação (HTML, CSS e JS puros, sem build). O catálogo dela sai do mesmo
`catalogo.json` que gera a skill de boas-vindas, e a seção de estilos sai de `plugins/design-skills/estilos/estilos.json`. Para abrir: `cd site && python3 -m http.server 5810`.

## Publicar versão nova

1. Edite `catalogo.json` se entrou ou saiu skill ou agente, e `plugins/design-skills/estilos/estilos.json` se entrou ou
   saiu estilo (prévia nova vai em `estilos/previas/`, abaixo de 1 MB).
2. Suba a `version` em `plugins/design-skills/.claude-plugin/plugin.json`. Sem mudar a versão, quem já instalou não
   recebe a mudança.
3. `python3 scripts/gerar.py` (regenera a skill de boas-vindas, o catálogo e os estilos do site, e acusa se algum dos
   dois catálogos mente).
4. `claude plugin validate .`

## Como a atualização chega

O plugin fica copiado no seu computador: o Claude não busca as skills no GitHub a cada uso. Versão nova chega de três jeitos:

- **Sozinha**, quando o auto-update do marketplace está ligado. Para quem adicionou pelo app do Claude ele já vem ligado.
  Para quem adicionou pelo terminal vem desligado: no Claude Code, `/plugin` › **Marketplaces** › `design-skills` › ligar o
  auto-update. Com ele ligado, o Claude Code atualiza ao abrir a sessão.
- **Pelo aviso**: uma vez por dia o plugin confere se saiu versão nova. Se saiu, o Claude avisa no começo da conversa e
  pergunta se você quer atualizar.
- **Na mão**: `claude plugin update design-skills@design-skills`.

Depois de atualizar, rode `/reload-plugins` (ou abra o Claude Code de novo) e, se a oficina de vídeo já estava instalada,
peça "configurar o estúdio" de novo para atualizar a oficina. O que é seu, em `~/.claude/design-skills/`, não muda.

## Sobre os nomes

Clientes e pessoas citados nas regras foram trocados por rótulos ("cliente de IA", "o apresentador"). Caminhos como
`exemplo-…/` citam projetos do autor que não acompanham o pacote: ficam como origem da regra.

## Licença

Ver [`LICENSE`](LICENSE). Componentes de terceiros e as licenças deles em [`AVISOS-DE-TERCEIROS.md`](AVISOS-DE-TERCEIROS.md).
