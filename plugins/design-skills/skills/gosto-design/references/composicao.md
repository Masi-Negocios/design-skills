# Composição — como uma tela é montada

Lei com origem entre parênteses já custou caro. Não questione, aplique.

---

## 1. Grid e medida

**Como cumprir o grid cheio quando o número de colunas varia:** `auto-fit` não deixa
controlar o resto, então a grade nasce com **6 subcolunas** e cada item ocupa `span 2`
(3 por linha), `span 3` na faixa média e `span 6` no estreito. O componente informa
`data-resto3={n % 3}` e `data-resto2={n % 2}`, e o CSS estica só a última fileira
(`[data-resto3='1'] > :last-child { span 6 }`, `[data-resto3='2'] > :nth-last-child(-n+2)
{ span 3 }`). Uma órbita de 5 itens caía 3+2 com buraco no canto. *(20/09)*

**Grid cheio.** Nenhuma linha órfã. Antes de entregar, conte itens × colunas em TODO
grid da página. Resto 1 → o último item vira full-width. Resto 2 → os dois viram
`col-span-2`. Buraco no canto inferior direito é a assinatura de página não pensada.
*("parece que o site não foi bem pensado, não foi bem formatado")*

**Aspecto fixo, nunca altura fixa.** Card de foto em grid fluido nunca leva `h-52`/`h-64`
— em 1920 o card vira 2.4:1 e degola a foto. Use `aspect-[3/2]`. Foto **vertical** (2:3)
não entra em card largo. *("tudo cortado, pelo amor de DEUS")*

**`min-h` + flex** em seção de conteúdo variável. Divisórias entre blocos irmãos ficam
niveladas: se um card tem uma linha a mais, os irmãos acompanham por `min-h`, não por chute.

**Ao alargar, escalar.** Aumentou a largura do container? Escale tipografia, espaçamento
e imagem junto. Container largo com conteúdo do tamanho antigo = deserto no meio.

**Proximidade.** O que é do mesmo assunto fica junto; o que não é, claramente separado.
Distância aleatória comunica descuido.

**`min-width: 0` no item flex não basta se os FILHOS também forem flex.** Eles nascem
com `min-width: auto` e travam o encolhimento do pai no min-content deles — o excedente
sai todo por UM lado e quebra a simetria. Medido: numa abertura `[NOME] [img] [SOBRENOME]`,
a partir de 973px de imagem os dois lados travaram em 440px e o centro foi de 720 para
1176 numa tela de 1440 — a imagem crescia deslizando para fora em vez de abrir do eixo.
Cura: o que precisa transbordar sai do fluxo (`position: absolute`, colado à borda
interna). *(25/08 — o print não denuncia, só o `getBoundingClientRect` quadro a quadro)*

---

## 2. O vazio e o ritmo

**Vazio com régua.** Bloco de título lateral nunca fica só com um h2 pequeno:

```
label de contexto (mono, uppercase, tracking largo)
h2 display
parágrafo de apoio
+ UM elemento vivo: CTA, contador interativo, stat gigante, controle
```

Funcionaram: FAQ com "Tira-dúvidas" + CTA de consultor; checklist com contador N/total
gigante reagindo aos cliques.

**Espaço entre seções:** `py-16 md:py-24`; seções-capítulo `py-20 md:py-28`. Nada de vão
branco gigante. Imagem recortada que fecha uma seção APOIA na borda de baixo dela.

**Cabeçalho de seção é editorial, não centralizado.** Label + h2 + parágrafo empilhados
e centralizados jogam o título para o meio da tela e abrem deserto. O formato aprovado é
**duas colunas**: etiqueta e título à esquerda, apoio à direita na mesma linha de base,
fio de 1px fechando embaixo (`grid md:grid-cols-[1.35fr_1fr]` + `border-b pb-8`). Junto:
largura útil ~1400px (não `max-w-6xl`) e `py-16 md:py-24` (não `py-32`). É o que ele
chama de "mais perto das bordas, bonitinho". *(08/08 — "muito espaço vazio", "o título
está lá no meio da tela", "está com cara de vibe code")*

---

## 3. Tipografia e hierarquia

**Tamanho é FLUIDO, nunca fixo por breakpoint.** `text-base md:text-lg` para de crescer
em 1440px e a página vira cartão de visita no meio do monitor.

| nível | clamp |
|---|---|
| hero | `clamp(2.6rem, 5.2vw, 5.9rem)` |
| h2 seção | `clamp(2.15rem, 4.4vw, 4.75rem)` |
| h3 / card | `clamp(1.35rem, 1.9vw, 2.1rem)` |
| corpo | `clamp(1.06rem, 1.15vw, 1.5rem)` |
| apoio dentro de card | `clamp(0.98rem, 0.95vw, 1.2rem)` |
| label | `clamp(0.8rem, 0.78vw, 1rem)` |
| número display | `clamp(2rem, 2.9vw, 3.5rem)` |

**`1.06rem` NÃO é 17px: é 16,96.** O piso do corpo se escreve `1.08rem` no mínimo do
`clamp`, senão a tela média (1280–1366, onde o `vw` ainda não ganhou do mínimo) entrega o
corpo abaixo da régua e nada denuncia. Conferir com `getComputedStyle(body).fontSize`
renderizado, não pela conta de cabeça. *(20/09)*

**Piso de 17px no corpo, não 14px.** h2 de 2.4rem como título de seção é pequeno demais
para ele — suba. Summary de FAQ ≥1.2rem com `py-6`; resposta ≥1rem. Label mono em painel
escuro: ≥0.8rem e opacidade ≥60% (0.72rem a 40% já foi reclamado). *(08/08 — "está muito
pequena, muito difícil de ler", "não dá pra ver porra nenhuma")*

**Palavra-peso em gradiente.** Todo h2 de seção tem UMA palavra — a de peso semântico —
em gradiente da paleta. Nunca a frase inteira, nunca dois trechos no mesmo título.

**Número display quer grotesk limpa.** Nem mono de verdade (ele odeia zero cortado:
"números com esse negócio esquisito"), nem serif de display (Fraunces e cia competem com
o dado). A serif pode ficar no título, se ficar. *(09/08)*

**Letra que se funde com a vizinha vira símbolo, não palavra.** Ligadura em que duas letras
dividem um traço (o clássico pedido "os dois F compartilham o braço") deixa de ser lida como
duas letras — o olho junta e vê um glifo. Isso não se conserta com ajuste fino: testei três
construções (a segunda letra descendo, os braços escalonados, a palavra inteira caindo) e nas
três a leitura quebrou. Duas saídas, e as duas servem: promover a forma fundida a **símbolo**
(símbolo não precisa ser lido, precisa ser reconhecido) e pôr o wordmark legível ao lado; ou
compartilhar **só um traço**, mantendo separados os que carregam a identidade da letra — no
caso do FF, os braços de topo separados e uma barra única no meio. **Se a ligadura escalona
as letras, a barra precisa ATRAVESSAR a haste da segunda e continuar do outro lado** — barra
que chega e para deixa a segunda letra sem o traço que a define, e ela vira uma haste com um
risco no meio ("parece só uma linha com um traço no meio", 30/08). Armadilha vizinha, medida
no mesmo dia: **duas barras horizontais atravessando duas hastes verticais desenham um "A"** —
um "projeto de TCC" virou "OAGRID" e nada no código denuncia. *(estudo de wordmark, 29/08 — só
aparece renderizado, e em zoom: na página inteira o erro passa batido)*

**Herói responde à ALTURA.** Com o texto no tamanho de monitor grande, o CTA cai fora da
dobra em qualquer notebook. Compacte em degraus por `max-height` (860 / 740 / 680px):
título menor, margens menores e, no degrau mais apertado, o parágrafo de resumo some. O
que nunca sai da dobra é preço + botão. Meça renderizado
(`getBoundingClientRect().bottom <= innerHeight`), não confie na classe.

**O teto do `clamp` segue a cerca, não a tela.** Com o container travado (ex. 1360px), o
`vw` continua crescendo até o teto e a coluna não: em 1920 o hero de 6,2rem quebrou em 4
linhas e a régua de 3 colunas apertou. Teto = o que cabe na coluna na largura máxima da
cerca; conferir a captura em 1920. *(15/09)*

---

## 4. Conteúdo como forma

**Toda lista vira metáfora espacial.** Cinco bullets numa caixa = fracasso. Vire
colunata, timeline, ledger, barras comparativas, degraus, mapa, órbita, cards em leque,
tabela de placar. A forma é lida antes do texto. Vale dobrado em deck.

**Procure na biblioteca ANTES de desenhar a metáfora.** Forma nova é o último recurso.
Varra os componentes já aprovados dos projetos irmãos (coverflow, dossiê de cases,
ledger, painel de barras) — eles já passaram pelo crivo dele e trazem o conteúdo real
junto. Diagrama inventado volta como "esse negócio com vários pontos ficou ruim", mesmo
tecnicamente bonito, porque compete com um padrão que já funcionava. *(16/08 — um
diagrama de rotas em SVG substituído por um componente de cases que já existia)*

**Números são prova.** Stat dentro de parágrafo é desperdício: display gigante com
count-up disparado no scroll, logo/fonte da prova ao lado. O valor FINAL sempre no
markup (fallback de reduced-motion).

**Barra de FAIXA (min–max) tem duas partes, e o valor mora fora dela.** Trecho fraco do
zero até o piso (contexto de escala) + trecho forte do piso ao teto (o dado). Sem a base
fraca, o item de entrada vira um pontinho de 4% e a lista parece quebrada. O número vai
em coluna própria alinhada à direita, **nunca dentro da barra** — texto sobre o
preenchimento fica ilegível justo nas linhas curtas. *(19/08 — a 1ª versão punha o valor
dentro da barra e foi refeita)*

**"Vs. período anterior" compara a MESMA quantidade de dias decorridos.** "Este mês" no
dia 3 contra o mês passado inteiro deu "−94%" em posts e pintou tudo de vermelho: era
3 contra 31, não desempenho. O período anterior é a janela dos dias já decorridos
deslocada para trás (3 dias de setembro × os 3 últimos de agosto), e a série do gráfico
para em hoje; só meta e projeção seguem até o fim. *(03/09, painel do cliente de consultoria)*

**Em painel de dados, gráfico não é enfeite — é o conteúdo.** Ele pede "bastante
gráfico": todo número com série, composição ou comparação ganha forma (barra, donut,
área, sparkline, heatmap-calendário). Texto puro só para o que não tem dimensão. A régua
é **visual e simplificada** — menos ornamento tipográfico, mais dado desenhado. *(09/08)*

**Coleção grande é navegável, nunca listona.** Carrossel/coverflow com carta central em
destaque e laterais em perspectiva, setas + clique. Print dentro da carta sempre INTEIRO
(`object-contain`) — tem que dar pra ler. Se é amostra de um universo maior, a legenda
diz isso. Nunca grid + carrossel do mesmo conjunto: escolha um.

**Tirar item da coleção não é apagar linha — é rebalancear o bloco.** Coleção fatiada em
blocos fixos (dois carrosséis "4 e 4", grid de 3 colunas) fica anã ao perder 1–3 itens:
carrossel com 2 cards e setas que não levam a nada, última fileira com card órfão.
Mínimo de 3 por bloco; abaixo disso, promova item do bloco seguinte ou funda os dois.
Vale também para listas de "destaques" que apontam por NOME — quebram em silêncio.
Depois de qualquer remoção, procure o nome no projeto inteiro. *(11/08 — 7 pessoas
saíram do site e dos decks de uma vez)*

**Prova social é real ou não existe.** Nunca inventar nome, depoimento ou case. Sem
material real, o espaço fica vazio ou vira outra coisa.

---

## 5. Imagem e foto

- **Nunca borda quadrada dura.** Recorte transparente ou máscara de fade. Foto em card
  quadrado emoldurado: rejeitado.
- **`<img>` filho direto de flex-col ESTICA.** `align-items: stretch` é o padrão e a
  imagem com altura fixa (`h-10`) vira borrão na largura toda — foi assim que uma logo
  virou faixa. Sempre `w-auto self-start`, ou envolva num `<div>`.
- **Rosto no centro.** `object-cover object-top` é o mínimo; foto vertical com rosto alto
  precisa de `objectPosition` calibrada individualmente. Confira cada foto renderizada.
- **Foto real vence silhueta genérica.** Skyline de outra cidade numa história local é
  erro grosseiro. Use o acervo real, tratado (duotone, relight) se precisar.
- **Recorte apoiado.** Cutout que fecha seção sangra a borda para FORA (bottom negativo
  + `overflow-hidden`): a linha de contato vira o próprio objeto.
- **O raio do gradiente é menor que a caixa, sempre.** Luz radial atrás de um elemento só
  some de verdade se o stop transparente cair ANTES da borda do contêiner.
  `radial-gradient(50% 50% at 50% 78%, cor, transparent 70%)` numa caixa justa ainda tem
  cor na base e desenha uma linha reta. Régua: raio ≤42% com `transparent` em ≤64%, numa
  caixa que extrapola o elemento em ≥15% de cada lado.
- **"Quadrado atrás do recorte": três causas independentes, nesta ordem.** O sintoma é
  sempre o mesmo — retângulo mais claro em volta do sujeito sobre fundo escuro — e cada
  causa pede conserto diferente. Teste uma de cada vez, medindo:
  1. **`filter: drop-shadow` no retrato.** O navegador recorta a região do filtro no
     bounding box. Recorte ocupando quase toda a caixa + blur largo = borda reta nos
     quatro lados. **Causa mais comum e menos óbvia.** Diagnóstico em 10s:
     `img.style.filter='none'` no console. Conserto: tirar a sombra; volume vem da luz da
     própria foto ou de um radial atrás com raio menor que a caixa.
  2. **Resíduo no canal alfa do arquivo.** Cutout vindo de fundo branco traz névoa
     semitransparente: invisível no claro, retângulo no escuro. Diagnóstico: bbox dos
     pixels com `8 < alfa < 245`. Conserto: manter só a maior componente conectada de
     pixels sólidos (alfa ≥150), dilatada ~3px, e zerar o resto.
  3. **Halo pintado pelo gerador de imagem.** Relight com IA inventa glow do fill light
     que não é da cor do chroma e passa pela chave como corpo. Diagnóstico: amostrar
     RGB+alfa nas bordas laterais. Conserto em `anti-slop.md`, seção de relight.
  *(16-17/08: as três apareceram na mesma foto, uma revelando a seguinte)*

---

## 6. Estados e interação

- **Hover no bloco inteiro.** Card clicável reage com o BLOCO mudando de cor e as letras
  invertendo — nunca só uma bordinha ou o título mudando de tom.
- **Botão nativo centraliza.** `<button>` centraliza na vertical: botão-card com altura
  fixa leva `flex flex-col items-start`, senão o texto "dá uma descidinha" ao refluir.
- **Checkbox desenhado à mão precisa gritar que é quadrado.** Em 20px, `rounded-md` com
  borda de 1px lê como radio: use `rounded-[5px] border-2`. A forma é o único sinal de
  "posso marcar vários / é uma confirmação"; num termo de aceite, confundir com radio é o
  que faz a pessoa não clicar. Confira no screenshot — o arredondamento só denuncia
  renderizado.
- **Imagem lazy em coluna de grid/flex** nunca com `w-auto`: largura fixa reserva o
  espaço, senão a foto empurra o texto ao carregar.
- **Painéis irmãos com `justify-center`** desalinham quando um tem conteúdo a mais: use
  topo fixo (`justify-start` + padding-top).
- **Escura seguida de escura:** a primeira seção nunca termina com luz radial, senão
  marca uma linha ou arco visível na emenda.
- **Painel novo perto de carrossel abre POR BAIXO.** Carrossel que ordena peças por
  profundidade escreve `z-index` INLINE por script (num caso, até 100) — um `z-index: 40`
  no CSS perde sem aviso. Menu, fila ou tooltip vizinho precisa abrir contexto de
  empilhamento próprio acima daquele teto. Confira o valor real no script. *(25/08)*
- **Escondido não é ausente.** Elemento com `display: none` (o `.so-pc` no celular) ainda
  casa em `.a + .b`, e a regra do irmão vale onde ele nem aparece. Elemento com `opacity: 0`
  ainda ocupa a coluna `auto` do grid e corta o texto ao lado. Ação que só surge no hover
  ("Alterar") vai em `position: absolute` por cima. *(aplicação do programa de aceleração, 19/11)*
- **Embed de terceiro (Calendly) traz um fio claro na borda**, e deslocar o iframe não tira.
  Tampar com um `::before` por cima: `inset 0 0 0 1px` (o contorno) + `inset 0 0 0 5px` na cor
  do cartão, `pointer-events: none`. *(aplicação do programa de aceleração, 19/11)*

---

## 7. Tela que depende de dado remoto: três estados e uma saída

Grade de opções vinda do servidor (horários, vagas, estoque) nunca é só "lista pronta":

1. **Buscando** — texto curto ao lado do rótulo ("Vendo os horários livres..."), não
   spinner no meio da tela. Enquanto busca, tudo desabilitado: opção clicável não
   confirmada é promessa que pode quebrar.
2. **Vazio** — dizer o que fazer em seguida ("Nenhum horário livre neste dia. Tente
   outro."), no mesmo lugar do estado anterior, para a tela não pular.
3. **Perdeu a corrida** — entre carregar e clicar, a opção pode ter sido tomada. O erro
   volta como aviso âmbar embaixo do resumo, **recarrega a lista sozinho** e devolve a
   escolha. Nunca avançar para a tela de sucesso sem o servidor confirmar.

E sempre uma **saída de escape** discreta ("Prefiro que entrem em contato comigo"), em
link sublinhado abaixo do card. Tela sem saída é abandono, não conversão. *(13/08)*

---

## 8. Logo de interface não é a logo do manual

Lockup de marca quase sempre tem uma linha a mais que a assinatura principal: o descritor
(a tagline, o "by Fulano"). Ela é desenhada para capa e papel timbrado, e some em altura
de navbar.

- **Regra do descritor:** abaixo de ~48px de altura de lockup, o descritor vira borrão.
  Não encolhe: **sai**. Recorte uma variante sem ele para navbar, rodapé e topbar.
- Entregue todo kit em **três recortes**: interface (sem descritor), lockup completo,
  símbolo isolado. Mais o favicon como símbolo sobre fundo próprio — símbolo solto some
  na aba clara ou na escura, nunca nas duas.
- **Normalize o arquivo recebido:** arte de agência vem com margem em branco embutida,
  que vira espaçamento fantasma impossível de ajustar por CSS. Corte até o conteúdo
  encostar na borda do viewBox e espace no layout. *(17/08)*
- **O nome da marca dentro do texto é o LOGO**, inline, na altura da letra (≈0,78em, pousado na
  linha de base), trocado na função que já renderiza a copy, não na mão frase por frase. A copy não
  muda; o leitor de tela ouve o nome pelo aria-label. *(15/09, "quando se referir ao cliente de IA, colocar a logo")*
- **Prova de trajetória vai em logo, não em texto:** "onde os sócios trabalharam" é fileira de
  logos oficiais (Wikimedia Commons / simple-icons), em grafite para ler como uma coisa só. Empresa
  sem arquivo oficial entra como o nome no mesmo chip, nunca como logo redesenhado. *(15/09)*

---

## 9. Padrões nomeados (repetir)

**Duas zonas (app mobile).** Tela-vitrine: header aceso (gradiente ancorado no topo,
saudação + número-herói + ações rápidas) e uma "sheet" de conteúdo subindo por cima com
`border-radius: 28px 28px 0 0`, `margin-top: -28px` e hairline `1px rgba(255,255,255,.06)`
— sem sombra no dark, a diferença de tom faz a costura. Em ≥860px as zonas se dissolvem
no layout largo. *(19/08)*

**Logo de marca em avatar.** Glifo NUNCA pintado com a cor oficial direto sobre o fundo do
app (logo escuro some no dark): glifo branco dentro de círculo com a cor oficial de fundo;
se a cor for clara (luminância `0.299r+0.587g+0.114b > 170`), o glifo vira escuro. Sem
marca → ícone da categoria sobre pastel a 14% da cor da categoria; nunca arco-íris. *(19/08)*

**Régua do maior (lista de valores).** Lista com preço/valor nunca fica só label + número:
cada item ganha barra fina (5px) proporcional ao MAIOR item (ele é a régua, 100%); itens
"sem preço" saem da régua em caixa tracejada; o total vira barra empilhada com a
composição (largura = proporção da soma, gap 3px, opacidade alternada). O peso de cada
bloco se VÊ antes de ler qualquer número. *(19/08, aprovada e replicada site→decks)*

**Fallback de imagem é PLACA DA MARCA, e só em miniatura.** Em conteúdo de CMS a capa vai
faltar — placeholder cinza ou foto de banco entregam amadorismo. O substituto é uma placa
institucional: cor sólida da marca + UMA luz radial ancorada na borda + logo pequena e
categoria em label mono. Duas condições: (a) a ancoragem varia por hash do slug entre 2–3
posições, senão três cards vizinhos viram três retângulos idênticos; (b) serve no card do
índice (aspect 3/2), **nunca no topo do artigo** — em 16/7 vira meia tela de mancha sem
função. Sem imagem real, a página do artigo começa no texto. *(25/08)*

**Lacuna declarada (briefing com `[?]`).** Informação que o cliente ainda não passou nunca
vira texto plausível nem "Lorem": vira um bloco de **contorno tracejado bege** com o NOME
do que falta ("modelo de cobrança", "citação com resultado numérico"), marcado com
`data-falta` para varrer a página inteira depois. Placeholder tem que parecer placeholder —
assim ele vira checklist na tela em vez de virar mentira publicada. **Dois tons, porque são
duas pendências diferentes:** bege = ninguém passou a informação; azul = a informação existe
mas precisa de FONTE antes de ir ao ar (número de pesquisa, faixa de preço de mercado). Sem
essa separação, um dado com fonte pendente vira lacuna esquecida e sobe para o ar sem
lastro. *(30/08 e 01/09, os dois briefings do cliente de consultoria)*

**Do nó-pai sai um TRONCO antes da bifurcação.** Num mapa mental (pai à esquerda,
filhos empilhados à direita), as curvas que nascem todas na borda do pai se empilham
e desenham um colchete vertical colado nos filhos: lê como chave de texto, não como
ramificação. Um traço horizontal curto até ~45% do corredor, e é DELE que os ramos
abrem. E o corredor precisa existir: com dx menor que ~80px e dy de 200px, qualquer
bezier sai quase vertical — o controle é `max(dx*0.5, min(dx*1.1, dy*0.34))`, mas o
conserto de verdade é dar largura ao corredor (nó-pai alinhado à borda da coluna, não
centralizado). O ramo em foco termina num **nó de chegada** desenhado (círculo de 5px)
no painel de detalhe: fio que encosta na borda e para parece cortado. *(02/09, o mapa
mental das entregas do cliente de consultoria)*

**Grafo vira lista vertical no celular.** Diagrama de nós (núcleo + ramificações) não
encolhe: ele troca de eixo. Duas configurações de posição para o mesmo conteúdo — horizontal
no desktop, **vertical no mobile**, com as ramificações penduradas em ziguezague pelas
laterais e o **corredor central livre** para a linha de fluxo descer sem passar por trás de
nó nenhum. Nós em HTML (texto selecionável), conexões em SVG por trás, e nunca canvas
navegável: pan/zoom numa landing rouba o scroll da página. *(30/08)*

**Forma-assinatura extraída da logo.** Quando a página está saindo parecida demais com a
referência, a saída não é inventar um enfeite: é achar no ASSET REAL da marca a única
forma que não é um retângulo — um canto chanfrado, um corte, um ângulo — e aplicá-la em
2 ou 3 elementos-âncora (a demo do produto, o núcleo do diagrama, o painel de recursos).
Em tudo, vira maneirismo. Cuidado técnico: `clip-path` corta `box-shadow`, então a sombra
desses elementos passa a vir de `filter: drop-shadow`. *(30/08, o chanfro do bloco da logo
do cliente de consultoria, depois da bronca "você meio que só copiou a outra landing")*

**...e quando ELE decide que a forma é o sistema, a técnica muda.** Se o cliente disser
"todo box tem esse formato" (a exceção acima, e é decisão dele, não sua), pare de recortar
com `clip-path`: com o chanfro em todo cartão, a borda de 1px sumindo na diagonal fica
visível como defeito. Use `corner-shape: bevel round round round` + `border-top-left-radius`
(Chrome 139+, ago/2025), que faz **a borda e a sombra acompanharem o corte**, com o
`clip-path` só no `@supports not` como fallback. O bico escala com o objeto (14px em botão,
22px em cartão, 30–40px em painel grande) — bico único num botão de 52px come o texto. E
círculo de verdade (avatar, ponto, selo redondo) fica FORA da regra: círculo com bico não é
a marca, é acidente. Não anime `--chanfro` nem `border-radius`: o motor de cantos não
interpola. *(01/09, print do logo do cliente de consultoria: "todos os boxs que tiverem tem que ter esse
mesmo formato da parte de cima")*

**Tire as proporções do SVG, não do olho.** Abra o path do símbolo e meça: no do cliente de consultoria a
caixa é 130x130, o raio dos cantos normais é 20 (**15% do lado**) e o corte avança 35 nos
dois eixos (**27% do lado**) — razão chanfro/raio ≈ 1,8, que se replica nos três tamanhos
de box. E saiba o limite da técnica antes de prometer: no símbolo as duas pontas do corte
são arredondadas, e **isso o CSS não faz** — `bevel` só dá bico agudo e `superellipse()`
entre 1 e 2 não suaviza a ponta, arredonda o canto inteiro e o corte some (medido em
Chrome 151). A ponta redonda **se faz com `clip-path: shape()`** — arcos nas duas junções da diagonal,
coordenadas em `calc()` sobre variáveis, então escala com o elemento — deixando o
`corner-shape: bevel` por baixo para a borda de 1px seguir o corte, e trocando `box-shadow`
por `filter: drop-shadow` (recorte come sombra de caixa; filtro é aplicado depois do
recorte e acompanha a forma). Duas armadilhas que custaram duas rodadas de bronca:
**(a) todos os arcos do contorno têm que ter o MESMO sentido (`cw`)** — com o sentido
invertido nas junções o arco morde para dentro e vira um ondulado ("aquele arco esquisito")
que não existe em símbolo nenhum; **(b) o corte encolhe com o objeto** — 17px de corte num
botão de 46px de altura come a caixa inteira e vira bandeirola, enquanto a curva da junção
fica em ~1/4 do corte. *(01/09, "não é um arco em W, o logo é apenas um arredondamento nas
bordas da forma")*

**Frase de destaque começa em linha própria.** Título de duas frases ("Você não tem
problema de geração de leads. **Tem problema de resposta.**") nunca deixa a segunda emendar
no fim da linha da primeira: o destaque começa colado no ponto final, some no meio do
bloco e a virada perde a força. Cada frase em seu `<span class="block">`, com a segunda
levando a cor. O mesmo vale para faixa de CTA e subtítulo com duas orações. *(30/08,
bronca com print: "fica meio frio visualmente, é uma frase de destaque")*

**`max-w` em `ch` mede pela fonte DO ELEMENTO, não pela do título dentro dele.** Medida de
linha em `ch` no `<header>` (fonte de corpo, "0" de ~8px) vira ~200px, e o H2 de 3rem que
mora lá dentro quebra em cinco linhas. A largura de medida vai SEMPRE no elemento que tem a
fonte grande: `<h2 class="t-h2 max-w-[15ch]">`, e o parágrafo de apoio leva a sua própria
(`max-w-[48ch]`). Regra prática: título 13–20ch, apoio 46–62ch. *(01/09, quebrou os 12 H2
da landing do programa do cliente de consultoria de uma vez)*

## Tema duplo (dia e noite) — o padrão

**Token semântico declarado duas vezes, e nenhum componente sabendo em que tema está.**
As variáveis `--c-*` nascem em `:root` (dia) e são redeclaradas em `[data-tema='noite']`;
o `@theme` do Tailwind aponta para elas. Resultado: zero classe `dark:` espalhada e zero
cor literal dentro de componente — se um componente precisa de uma cor que não existe como
token, **o token é que nasce**. Três consequências que não são óbvias e quebram sozinhas:

- **Script inline no `<head>`, antes de tudo**, pinta o tema na primeira pintura. Sem ele
  a página nasce clara e pisca para escura no primeiro quadro do app — o flash que nenhum
  screenshot pega.
- **O motor de animação guarda a cor RESOLVIDA** (GSAP não interpola `var()`). Trocar de
  pele obriga a esvaziar esse cache, senão o diagrama continua desenhando com o verde do
  tema anterior.
- **Sombra é token.** A sombra clara do dia não existe no escuro; quem anima sombra lê a
  variável na hora, não uma string fixa.

E o preto de uma marca colorida **tem o matiz dela**: `#06100B` (verde-preto) em vez de
`#06090B` (azulado) — com o preto de outra família a marca boia no fundo. *(02/09, site da
cliente de consultoria)*

**Tinta ESCURA no botão da cor da marca.** Branco sobre o verde de marca típico dá ~2,5:1 e
o rótulo some; para o branco funcionar, o verde teria de escurecer tanto que deixaria de
ser a cor da marca. Tinta escura sobre o MESMO verde dá ~7:1. Vale para qualquer marca de
matiz claro (verde, ciano, lima, amarelo). E o teste de contraste tem que medir **as duas
pontas do gradiente**: passar na ponta escura e reprovar na clara é o caso comum. *(02/09,
53 trechos abaixo de AA na primeira medição do site do cliente de consultoria)*

**Classe montada por template (`text-${status}`) não existe para o Tailwind v4.** O
scanner só enxerga o que está escrito literal no arquivo; `text-bom`, `text-ruim` e
afins montados em runtime saem sem CSS e o semáforo inteiro fica na cor do texto, sem
aviso nenhum. Todo painel com status precisa de `@source inline('{text,bg}-{bom,alerta,ruim,neutro}')`
no CSS. Varredura: `grep -rn '\${' src/ | grep -E 'text-|bg-'`. *(03/09, painel do cliente de consultoria)*

**Gráfico responsivo ou tabela larga dentro de grid/flex precisa de `min-w-0` no FILHO.**
`ResponsiveContainer` e `<table>` nascem com min-content largo; sem `min-w-0` no item
da grade a coluna trava, a página ganha scroll horizontal em 390 e nada quebra no
console. Vale para o `<div>` sem classe que só embrulha a tabela. *(03/09, medido nas
abas Social e Site do painel do cliente de consultoria)*

**`bg-[var(--x)]/92` no Tailwind NÃO GERA COR NENHUMA.** O modificador de opacidade não se
aplica a uma variável CSS — a declaração morre e o elemento fica transparente. Um selo
sobre foto ficou sem fundo, ilegível a 2,87:1, e nada no console avisa. Fundo sobre imagem
= cor sólida do token, ou um token próprio já com a opacidade embutida. Varredura:
`grep -rn "\]/[0-9]" src/`. *(02/09)*

**Dois estados por gesto (pixel ↔ foto).** Quando a referência faz "contorno vira foto"
no hover, a versão da casa é: a mesma imagem em **1 bit com dither** (Floyd-Steinberg a
1/5 da escala, PNG de poucos kB) como `mask-image` pintada com um token, e a foto real por
cima. Quem revela é o GESTO, e cada seção usa um: **lente** na forma da marca seguindo o
cursor (herói; em touch, desce com o scroll), **cartão sob o mouse** (o cartão inteiro
muda de cor e a foto entra), **scroll** (`clip-path: inset` scrubado de cima para baixo).
Duas camadas e um tween — mesmo custo do `opacity` do Tenex, sem desenhar contorno por
objeto. Texto que atravessa a estátua vai em `mix-blend-mode: difference`. *(03/09, site
do cliente de consultoria no padrão tenex.co)*

**Empresa citada entra com a LOGO, não com o nome escrito.** Faixa de credenciais com dez
nomes em Space Grotesk ficou "bonita" e ele pediu as logos na primeira revisão. A logo
vem de fonte real (simple-icons com versão fixada, SVG oficial do site da empresa ou do
Wikimedia Commons, recorte do print do cliente convertido para branco sobre transparente),
monocromática e na mesma altura óptica, e o arquivo de cada uma fica documentado no
componente. Nome em texto só quando não existe arquivo. *(03/09, site do cliente de consultoria)*

**Texto sobre imagem da MESMA cor é invisível, e ele vê na hora.** Manchete branca
atravessando a estátua em pixel branco ("se é a mesma cor do texto não dá pra ver porra
nenhuma"). `mix-blend-mode: difference` não salva: inverte o texto onde cruza o branco e
a palavra vira um mosaico. Duas saídas, usar as duas: (1) o sujeito atrás do texto fica um
TOM abaixo (o pixel em `tinta-2`, o mármore real branco, e a diferença passa a ser
significado); (2) o texto não atravessa o sujeito — herói assimétrico, texto de um lado e
imagem do outro, e a imagem só sangra por trás onde não há letra. Vale para qualquer
foto clara sob título claro. *(03/09, herói do site do cliente de consultoria)*

**Título empilhado é um BLOCO: a linha fina nunca é mais larga que a pesada.** Em título
de 3 linhas com hierarquia pesado / fino / pesado, as linhas 2 e 3 são redimensionadas
para caber na largura da linha 1 (`font-size × largura_alvo / largura_medida`, depois da
fonte carregar) — nunca cada uma no próprio tamanho "natural". Linha do meio saindo mais
larga quebra a hierarquia e lê como erro. *(03/09, o "QUANTO / VOCÊ GASTA / POR MÊS?" do
vídeo: "o texto do meio está maior que os outros, isso não pode acontecer")*

**No celular, imagem solta vai para um box; e o gesto do mouse vira cursor fantasma.**
A estátua do herói abrindo a página "largada" no topo, sem o efeito, foi reprovada
("as que estão dentro do box ficam legais, as outras ficam largadas"). No celular: texto
primeiro, a imagem depois, dentro do mesmo cartão chanfrado dos outros blocos; e o efeito
que dependia do mouse roda sozinho uma vez a cada entrada na tela (um S de ~3s, e para),
nunca em loop. *(03/09, site do cliente de consultoria)*

**Rótulo de coluna vive numa LINHA própria do grid, não dentro da coluna.** Três colunas de
alturas diferentes com `items-center` deixam os rótulos ("Hoje / A operação / O resultado")
em três alturas distintas, e o olho lê como desalinhado. Grid de duas linhas
(`grid-rows-[auto_1fr]`): rótulos na primeira, caixas centradas na segunda, cada par
rótulo+caixa num wrapper `display: contents` com `col-start-N` explícito nos dois. As
setas entre colunas ficam só na segunda linha. No celular o grid some e a ordem do DOM
vira coluna sozinha. *(04/09, fluxo hoje→operação→resultado do site do cliente de consultoria)*


**Trecho em cor com `nowrap` manda no `max-w` do título.** Se o destaque colorido do H2 não
pode quebrar, o limite de largura do título tem de ser maior que ele, senão o trecho sai
cortado pela borda ("proposta personaliz"). Regra prática: `max-w` em ch ≥ tamanho do trecho
em caracteres + 2, e conferir em 390 também. *(04/09, proposta do site do cliente de consultoria)*

**Formulário em chat embutido: abre na pergunta, ao lado do conteúdo, nunca num caixote
vazio.** Painel de conversa solto embaixo de cartões, com tela de abertura só com botão e o
título da seção repetido no primeiro balão, foi reprovado ("feinho, cortado, muito grande,
esquisito"). O que passou: título na largura toda, coluna do conteúdo + botão à esquerda e
a conversa à direita na mesma altura, já na primeira pergunta; opções de resposta no fluxo
logo abaixo da pergunta; histórico ancorado no pé (espaçador `flex-1` no topo); chanfro
pequeno (o grande corta o avatar). *(04/09)*

## Palco de deck: unidade de LAYOUT e unidade de TEXTO (padrão)

**Tela cheia 16:9 escala tudo por uma unidade só, menos o texto.** Num deck conduzido, o
que faz a lâmina sobreviver de 1280 a 1920 é `--u: min(1vw, 1.7778vh)` (1% da largura do
palco 16:9 inscrito): todo tamanho, espaço e peça nasce dele e a lâmina escala junta, sem
abrir deserto. **Mas o texto não pode seguir o palco até o fim:** em 1366x768 o `--u` cai
para 13,6px e o corpo sai com 15,8px, abaixo do piso de leitura. A régua é DOIS tokens,
`--u` para layout e `--t: max(--u, 15px)` para texto; a partir do piso, quem cede é o
espaçamento, em degraus de media query por **altura** (`max-height: 830px` e `760px`), que
é a dimensão que falta no notebook. Painel denso (um mock de conversa com seis balões)
redefine `--u` só para si (`0.82`) e o conteúdo inteiro encolhe junto, em vez de trinta
ajustes soltos. *(16/09, deck do cliente de IA: 12 das 21 lâminas transbordavam em 1366 antes disso)*

## Abertura: a marca se FORMA (padrão, vale para todo projeto)

Pedido dele em 16/09, com referência: *"um outline, a logo se forma"*. O padrão, que
agora é o de casa:

1. o **contorno** do logo oficial é percorrido por um traço que se desenha, letra a letra
   (`DrawSVG` no path do arquivo, `fill: none` + `stroke`), ~1,05s com `stagger` de 0,16;
2. quando a última letra fecha, a **tinta entra por dentro** (opacity 0→1, 0,5s) e o
   contorno se apaga: a marca se forma, não aparece;
3. a régua embaixo mostra o carregamento **real** (`document.fonts.ready` + as imagens da
   primeira dobra), não um tempo inventado;
4. a cortina sobe (`yPercent: -100`, `power3.inOut`) e **só então** a primeira seção toca a
   coreografia dela: sem esse trinco a entrada acontece atrás da cortina e o leitor recebe
   a página já montada.

Três travas obrigatórias: **piso** de ~1,4s (com tudo em cache a marca ainda precisa se
formar), **teto** de 4s (rede ruim não vira tela preta) e saída imediata em
`prefers-reduced-motion`. Implementação em `exemplo-deck/src/deck/Abertura.tsx`: o que muda de
projeto para projeto é o SVG importado e os tokens de cor.

## O que é fundo no palco não pode ser fundo no celular

**Figura decorativa atrás do texto só funciona onde sobra largura.** A estátua que no 16:9
ocupa a metade direita, no celular fica ATRÁS da coluna única e come a copy (a capa do deck
do cliente de IA ficou ilegível em 390). A casca resolve de uma vez: a camada de fundo nasce dentro
de um `hidden lg:block`, e quem quer a figura no celular passa uma prop `figura`, que entra
no FLUXO, depois do conteúdo, inteira e centrada. Nenhuma lâmina precisa lembrar da regra.

E duas medidas que só aparecem no estreito, pela mesma causa (a unidade de palco encolhe
junto com a tela):
- **largura de leitura escrita em `--u`** (`max-w-[calc(var(--u)*26)]`) vira uma coluna de
  190px, e o texto sai em oito linhas de três palavras: no celular a coluna é a tela
  (`.palco [class*="max-w-[calc(var(--u)"] { max-width: 100% }`);
- **bolinha, ícone e avatar medidos em `--u`** somem (um marcador de 0,38u dá 2,8px): piso
  em px com `max()` — 6px para ponto, 34px para avatar, 58px para retrato de pessoa. Fio
  fino é a exceção: piso nenhum, senão a linha vira barra. *(16/09)*

## Troca de paleta

**Trocar os VALORES dos tokens exige reconferir todo par fundo/texto de botão.** Na
paleta do cliente de IA, `--c-tinta` virou o mesmo Light de `--c-botao-tinta` e o `.btn-claro` ficou
texto branco sobre fundo branco por dois dias sem ninguém ver: no print lia como "bloco
branco". Depois de uma troca de paleta, rodar contraste em cada variante de botão
(`btn-verde`, `btn-linha`, `btn-claro`) e no `::selection`, medido renderizado. *(07/09)*

## Tailwind 4: a cascata engole ajuste de tela em silêncio

Duas armadilhas da mesma origem, as duas medidas no mesmo dia:

**Classe própria fora de `@layer` vence toda utilitária.** `.t-dado { font-size: … }`
escrita solta no CSS ganha de `text-[calc(var(--u)*2.1)]` no JSX — sem erro, sem aviso: o
ajuste de tamanho daquela lâmina simplesmente não acontece (um número de 90px quebrando em
duas linhas por cima do gráfico). Classe de tipografia própria mora em
`@layer components`, e aí a utilitária vence, que é o que se espera dela.

**`@theme` resolve o valor no `:root`.** Redefinir só `--c-tinta` dentro de `.cena-escura`
não muda cor nenhuma: as utilitárias leem `--color-tinta`, que foi declarada lá em cima com
o valor claro **já resolvido**. Pele escura redeclara as DUAS famílias (`--c-*` e
`--color-*`) ou o logo sai café sobre café. *(16/09)*

**Grid do desktop que vira `flex-direction: column` no celular herda o `align-items`.**
`align-items: end` (título apoiado na base da linha) no eixo cruzado de uma coluna empurra
tudo para a DIREITA: o h1 das páginas internas saiu recuado. A troca para coluna leva
`align-items: stretch` junto, na mesma regra. *(03/10, cliente de eventos)*

## Título não deixa o destaque sozinho na última linha

"Contrate talentos de tecnologia / e / IA." com o "IA." isolado foi apontado como erro. O trecho de destaque vai com `white-space: nowrap` e o título com `text-wrap: balance`; nada de `<br>` fixo que quebra diferente em cada largura. Conferir renderizado em 390, 1280 e 1920 *(08/10, plataforma de vagas)*.

**Valor com unidade não se parte.** Em texto corrido, "R$ 5.000", "12x", "4 meses" e "100 h" levam espaço que não quebra (` ` no dado), senão o "R$" fica sozinho no fim da linha em 390. Visto em "em até 12x de R$ / 5.000" no cartão de preço *(13/11, deck do programa de aceleração)*.

## Tema novo: procurar componente preso no tema antigo

Design system com classes `.dark`/`.light` redeclara TODOS os tokens dentro do componente: ao ligar o tema claro, o cartão com `className="... dark"` continua escuro no meio da página clara. Antes de entregar um tema, `grep` por `" dark"`/`" light"` nos `className` e trocar por uma classe de destaque (`is-featured`) *(08/10, plataforma de vagas, login)*.

## Bloco que acende (padrão nomeado, 08/10, plataforma de vagas)

Card de passo ou de opção no hover: o bloco INTEIRO vira a cor da marca em tom mais FUNDO (texto branco precisa de
4,5:1; o azul claro da marca com branco dá 2,5:1, então `oklch(0.55 0.17 256)`), texto branco, e o quadradinho do
ícone na cor do FUNDO DO SITE (branco no claro, grafite no escuro): preto no claro "não faz sentido". Nada de brilho radial no meio do card. Transição de 700 ms em
ease-in-out de seno (`cubic-bezier(.37,0,.63,1)`) nos dois sentidos: ease-out rápido (240 ou 460 ms) arranca de uma
vez e "tá muito pesada". Só com mouse.

## Faixa de logos = padrão do cliente de IA (08/10, plataforma de vagas)

Logos pousados no fundo, sem cartão: silhueta (`brightness(0)`, 72%; no escuro `invert(1)`). No hover a COR aparece
devagar (600 ms, ease-in-out) com zoom de 8% (no escuro, sobre placa clara); tirar a cor foi reprovado ("você tirou
o efeitinho que eu pedi"). Abaixo, botão "Ver todas as N empresas" que abre um painel com todas. Poucas marcas fortes (12 a 16) e
"e outras N empresas". Arquivo com fundo branco ou ícone quadrado se trata antes (chave de cor + marca branca
recolorida na cor do quadrado); o que vira quadrado ou bolinha em silhueta fica de fora até ter o logo em linha.

## Herói abre centralizado e convida a descer (08/10, plataforma de vagas)

Na tela de abertura o herói ocupa a altura da tela menos o cabeçalho (`min-height: calc(100svh - header)`) e o
conteúdo fica no meio: nada cortado embaixo, nada da próxima dobra aparecendo. Se o que vem embaixo importa (logos
de clientes), a base do herói leva um botão com seta para baixo dizendo o que tem lá ("Veja algumas das empresas
que já contrataram nossos alunos ↓"). Conferir na tela DELE: 1512 × 747 no notebook.

## Herói em um quadrado só (08/10, plataforma de vagas)

Herói de duas colunas (texto à esquerda, cartão à direita): as duas ocupam a MESMA altura. O rótulo do topo começa
na linha do topo do cartão e o último bloco da esquerda (caixinhas de prova, botão, progresso) termina na base dele;
`align-items: stretch` + coluna em flex com o último bloco em `margin-top: auto`. "Imagine um quadrado imaginário
ali, tudo tem que ficar dentro." E o herói inteiro cabe na tela ao abrir (1366 × 768): se a esquerda passa, ela é
que encolhe (lista vira etiquetas em linha, título com teto menor).

## Raios: quatro valores e cantos concêntricos (08/10, plataforma de vagas)

"Diferentes níveis de borda arredondada... existe um cálculo?" Existe: **raio de dentro = raio de fora − recuo**.
Escala fechada: controle 10 (botão, campo, ícone, avatar), item 16 (linha, opção, caixinha), cartão 24, etiqueta 8.
Caixa dentro de cartão fica a 8 px da borda (24 = 16 + 8); avatar a 10 px da borda de uma linha de 16 leva 6; o
quadradinho de iniciais dentro do botão da conta (recuo 4) leva 10 − 4. Irmãos no mesmo cartão têm o mesmo raio (o
botão "Ver todas" com 4 px embaixo de linhas de 14 foi o que ele viu). Em DS de raio pequeno (pixel, 2 a 6 px),
mapear os tokens para a escala em vez de misturar os dois mundos.

## Mistura de cor com a marca: `oklab`, nunca `oklch`

`color-mix(in oklch, azul 11%, creme)` percorre as matizes do meio e o topo do herói saiu verde ("tá verde, pô",
08/10). Entre matizes distantes (creme 95 e azul 254) misturar em `oklab` ou `srgb`. Papel creme do DS com marca
azul também puxa para o verde: área azul pede neutros frios.

## Acento claro em tema claro

**Cor clara de acento (dourado, amarelo, bege) NÃO escreve sobre fundo claro, e nenhum
ajuste conserta isso.** O `#c9a96b` do cliente de IA dá 1,4:1 sobre o bege da própria marca.
Escurecer o acento até ele passar é a saída óbvia e a errada: a 4,6:1 ele já virou marrom
e ele reprovou na hora ("o dourado tá muito escuro"). As três saídas que funcionam, nesta
ordem: (1) a seção que precisa do acento escrevendo vira ESCURA — sobre o petróleo o mesmo
dourado dá 5,6:1 e acende; (2) o acento vira SUPERFÍCIE (botão, pastilha, ícone
preenchido, aba ativa) e o texto em cima dele é a tinta escura; (3) a palavra-peso fica na
tinta e o acento entra como SUBLINHADO (`background-image` linear de 0.14em em `88%`).
*(09/09, duas broncas na mesma tarde)*

## Objeto recortado tem que sobreviver ao fundo

**Antes de recortar um objeto para pousar sobre uma cor, compare a cor DE DENTRO dele com
a do fundo.** A estátua de mármore com veios navy foi recortada com precisão e mesmo assim
o peito se desmanchou sobre o azul: os veios tinham o tom exato do fundo, e o olho leu
buraco onde o recorte estava certo. Não é problema de máscara, é de leitura — e nenhum
`drop-shadow` resolve, porque o vazamento é interno.
Quando isso acontecer: pare de recortar e **pouse o objeto numa PLACA** — a imagem inteira,
com o fundo dela puxado para uma superfície da paleta, dentro de um bloco com raio, sombra
e uma junta marcada no pé. É mais fiel a colagem de referência do que o recorte, e é
imune. `object-cover` + `object-position` fazem o enquadramento. *(09/09)*

**E confira o ALFA da borda antes de pousar a figura no escuro.** Recorte gerado sobre
fundo claro costuma não zerar o alfa na borda: ele desce devagar por dezenas de pixels (a
sombra suave do fundo virou alfa parcial). Sobre o claro ninguém vê; sobre o café vira um
brilho em volta da figura e blocos retangulares onde a sombra era mais densa. Conserto em
duas passadas: cortar o alfa com rampa CURTA (abaixo de ~150 some, acima de ~225 é sólido,
com 0,5px de desfoque para devolver o anti-aliasing) e escurecer ~12% a faixa de borda que
sobrou. Script em `exemplo-deck/_tratamento/desfranjar.py`. *(16/09)*

## Faixa de matéria (padrão)

Página que "está muito simples" raramente precisa de mais elemento: precisa **trocar de
matéria**. Duas superfícies com textura própria (mármore claro e água escura, no caso
cliente de IA) alternando por seção, com uma junta desenhada na fronteira (a greca dourada de 14px,
SVG em `data:`), resolvem de uma vez o ritmo, o contraste do acento e a cara de gerado.
Regras da junta: ela vive **entre** duas seções, nunca solta dentro de uma; e a inversão de
tema é feita por uma classe que REDEFINE os tokens no escopo (`.escuro { --color-tinta:
…; }`), nunca trocando classe por classe nos componentes. *(09/09)*


## Figura de gente nunca sai da proporção do arquivo

**Quem posiciona uma figura dá UMA dimensão a ela, nunca duas.** A caixa de uma estátua,
de um retrato ou de qualquer corpo já carrega a proporção do arquivo (`aspect-ratio`, ou a
própria imagem); se o CSS de layout mandar `width: 100%` **e** `height: 100%` na mesma
caixa, a proporção é ignorada em silêncio e a figura deforma — e deforma sem erro nenhum
no console, sem aviso, sem quebrar nada. Numa faixa cheia de texto a deformação passou por
duas sessões antes de ele ver: *"você esticou o Leonardo que nem um doente"* (30% fora,
1,288 do arquivo virando 0,87 na tela).
Na prática: coluna larga → `height: 100%; width: auto`. Coluna estreita → `width: 100%;
height: auto`. E `object-fit: contain` não salva nada quando o esticado é um canvas ou um
`div`, porque ali ele não existe. *(16/09)*

## Título de cartaz: tracking apertado cola glifo, caixa alta com acento pede entrelinha

Duas medidas que vieram de bronca dele no mesmo dia (*"um pedacinho da letra por cima da
outra"*):

- **Tracking negativo forte em peso alto encosta as letras.** Em Montserrat 800 a
  `-0.045em`, o "t" tocava o "n" em *frequentes*. `-0.025em` resolve e mantém o aperto de
  título; no herói, `-0.035em`.
- **Caixa alta com acento não aceita entrelinha menor que 1.** Ao trocar o herói para uma
  grotesca de cartaz (Anton), `line-height: 0.92` fazia o "Ó" de PRÓXIMA bater na linha de
  cima — a fonte tem ascendente curto e o acento ocupa o vão. `1.06` dá ar ao acento sem
  soltar o bloco. E o corpo precisa SUBIR na troca: a condensada ocupa bem menos largura por
  letra que a grotesk 800 (clamp foi de 5,3rem para 7,4rem no topo). *(16/09)*
- **Linha de título passando por trás da outra foi reprovada** (*"principalmente o texto do
  vença a próxima década"*, 18/09): o acento do É subia e cortava o VENÇA ao meio. Duas
  linhas de corpos diferentes viram BLOCO: mesma largura (fração da de cima medida
  renderizada) e folga medida pela TINTA na coluna onde um diacrítico cai sobre o outro. Ali
  o Ç (cedilha para baixo) ficava exatamente em cima do É: em Anton, folga de 0,4em. *(18/09)*

## Recorte por matte: quatro decisões, todas medíveis

Tirar o fundo chapado de um take ou de uma geração (para a figura entrar na frente de anel e
gradiente) erra de quatro jeitos, e cada um tem uma medida que o denuncia:

1. **Só o fundo ligado à borda do quadro pode ficar transparente.** Sem isso a tela preta de
   um visor e as sombras entre cachos viram buraco. Se a matte vem de reconstrução em escala
   reduzida, **dilatar a máscara** ao voltar ao tamanho cheio — senão pixels de fundo na
   borda ficam opacos e desenham um fio da cor do fundo em volta da figura (medido:
   luminância 78 onde o recorte original tem 190).
2. **A rampa do alfa vai até o CONTRASTE REAL** figura×fundo (230 num café escuro, 70 num
   creme), não até um limiar curto — com rampa curta o pixel meio-fundo vira opaco e sobra
   franja.
3. **Mas a rampa vale só no fundo e numa faixa estreita de borda.** Solta, ela come as
   sombras do mármore (alfa médio de 0,849 no miolo = figura translúcida) e triplica o peso
   do arquivo.
4. **A sombra que a figura projeta no fundo é fundo.** Com o limiar baixo demais ela vira
   figura parcial e aparece como mancha cinza lavada sobre o claro (0,52% dos pixels; caiu
   para 0,007% com o limiar medido).

5. **Resto de fundo NEUTRO com alfa cheio não sai por alfa.** Nas musas a fumaça cinza entre as cabeças tinha alfa
   255: o corte por alfa (`desfranjar.py`) baixou a borda de 128 mil para 32 mil px e a fumaça ficou. Separa pela
   COR: mármore creme tem `R−B` 46–49, fumaça 2–8; apagar só a região neutra (`R−B` < 18) ligada ao fundo
   transparente, para a sombra entre dobras ficar. Script: `<carrossel>/motor/tirar_fumaca.py`. *(30/09)*

Conferência que separa defeito de impressão: compor sobre magenta (acusa buraco), medir
`bbox` da silhueta por quadro (separa movimento de personagem de movimento de câmera) e
comparar o perfil de luminância da borda com o do recorte original. *(16/09)*

## Figura em vídeo se CENTRALIZA por medida, não por enquadramento fixo

Bronca dele (16/09): *"os vídeos não estão centralizados; tem que ficar centralizado por mais que o
boneco se mexa"*. Take gerado não fica parado: no VR o **centróide da massa opaca andou 111 px em x e
107 px em y** ao longo de 5 s — o braço sobe, a figura "nada" dentro do quadro e a composição da página
se desfaz.

O conserto é uma passada de estabilização depois do recorte: centróide do alfa por quadro, suavizado
numa janela de ~9 quadros (sem a suavização a figura treme), e o quadro inteiro transladado para pôr
esse centro no meio de uma lona com ~10% de folga. Caiu para 36 px de variação.

Na mesma passada resolve-se o **pisca**: alfa oscilando um quadro só (a tela preta de um visor abrindo
e fechando, *"fica piscando branco"*) morre com **mediana temporal em janela de 3 quadros** — oscilação
de um quadro some, movimento real (que dura vários) fica.

Em máquina apertada isso tem de ser STREAMING: carregar os 120 quadros de uma vez são ~1 GB e o sistema
mata o processo. Uma passada só para os centróides (lendo apenas o canal alfa) e outra com janela de
três quadros. *(16/09)*

## Sombra de figura recortada: a forma da sombra é a forma da figura

*"Ficou melhor só essa sombra que você colocou; entendi a ideia, mas não ficou bem feita."* Elipse
borrada embaixo do objeto é o atalho que se reconhece de longe — ela não descreve nada.

O que funciona com o mesmo custo: **a própria imagem, espelhada no chão**, achatada (`scaleY(-0.24)`),
`filter: brightness(0) blur(6px)`, opacidade ~0.38, com `mask-image` matando-a em ~60% da altura, mais
um contato curto e escuro logo onde o objeto encosta. A caixa precisa de `overflow: hidden`, senão a
sombra escorre por cima do texto de baixo. *(16/09)*

## Título de composição mede a COLUNA, não a tela

**Título quebrado em duas linhas por causa do tamanho do monitor é defeito, não responsividade.** Quando o
corpo vem em `vw`, a letra cresce com a TELA enquanto a coluna que a contém fica presa ao `max-width` do
container — em monitor grande (ou com zoom do navegador) a linha estoura e quebra onde ninguém escolheu.
A medida certa é a do container: `container-type: inline-size` no bloco e `font-size: min(<n>cqw, <teto>)`.
Num título de arte (linhas de corpos diferentes, uma decisão de composição), acrescente `white-space: nowrap`:
aquelas linhas são desenho, não texto corrido, e não podem ser reflowadas.
Vale a mesma regra para o vão lateral: margem que nasce de `max-width` vira deserto em tela grande — a regra
tem que ser uma só (`padding-inline: clamp(...)`), com a largura do container subindo em degraus.
*(16/09, "isso é para todos os projetos")*

## A luz das imagens é uma cor só na página inteira

Ele reprovou a escola de programação com estátuas em roxo numa dobra, ciano na outra e verde no hero: *"uma
falta de coerência visual, umas têm iluminação roxa, outras verde"*. Toda imagem com luz
colorida (estátua, retrato, render) usa a MESMA matiz, e a referência é a peça-assinatura (o
hero). Conferir medindo, não no olho: matiz mediana dos pixels com saturação > 0,3. Consertar
sem gerar de novo: girar só a matiz, pesando pela saturação (smoothstep 0,06→0,24), para o
neutro (mármore, pele, preto) não se mover. Script pronto: `escola-lp/dossie/luz/regradar.py`.
*(22/09)*

## Foto de estúdio em fundo preto nunca mostra o retângulo (22/09/2026)
*"Não quero fundo preto."* Estátua ou objeto fotografado sobre preto, colocado numa página
escura, vira uma chapa com borda. Sem recorte e sem custo: `mix-blend-mode: screen` na
imagem (ou no vídeo). O preto vira transparente, o mármore fica, e a luz colorida SOMA sobre
a página. Se a imagem está dentro de uma caixa de efeito (canvas por cima), o blend vai na
caixa e a imagem interna volta a `normal`. Vale para vídeo (astronauta da escola de programação).

## Curva de velocidade medida do exemplo dele, não escolhida (22/09/2026)
Ele gravou um vídeo do movimento que queria. Extraí os quadros, rastreei o objeto e li o
progresso por quadro: 0,9 s, metade do tempo para sair do lugar (20%), o meio do caminho
cruzado em um quadro, a outra metade assentando. A ease entrou como polilinha
(`CustomEase.create('voo', 'M0,0 L…')`) com as amostras, e o GSAP devolveu 0,5→0,30 e
0,6→0,72, igual ao vídeo. Quando ele manda referência de movimento, a curva se mede.

## Peso misturado no título de anúncio, nunca tudo em bold *(bronca de 22/09, criativos do cliente de IA)*

Frase de contexto em Regular (400), só a palavra que carrega a ideia em Black (900). A
solução ganha marca-texto (fundo da cor de ação, letra preta, `box-decoration-break:clone`)
numa linha só dela, porque o marca-texto partido no meio da linha fica bagunçado. A dor vai
numa cor de alerta, em outra linha. Título inteiro em ExtraBold não tem hierarquia e a peça
para de ser lida. **Padrão que ficou bom:** seta de caneta (SVG, traço 7 px) saindo da
palavra "isso" até o objeto da foto (o 42:00 do relógio): o texto aponta pra imagem.

## Fora de foco não é preto (22/09/2026)
Bronca dele, três vezes seguidas, sobre "borda preta". A causa nunca foi blend: era
escurecimento fabricado em CSS. Dois casos medidos na mesma página:
- `filter:brightness(.18)` numa cópia desfocada não tira a foto de foco — transforma o
  cartão num RETÂNGULO PRETO de quina reta. Uma lente borra a borda junto com o miolo:
  `brightness(~.5)` + `mask-image` radial dissolvendo a quina, e quem escurece a ponta é
  a vinheta da cena, não a foto.
- Retícula/meio-tom feita com `radial-gradient(circle, transparent 0 1px, #000 1.45px)`
  em célula de 4px cobre **78%** do elemento de preto: vira chapa. Meio-tom é PONTO
  escuro sobre a imagem (`#000 0 .9px, transparent 1.3px` ≈ 23% de cobertura).
- Calibre por medição: numa cena escura, o elemento fora de foco fica em luminância
  ~65-75 e o em foco ~110. Preto é <25 — se mediu isso, é chapa, não profundidade.

## Camadas, não cortes (23/09/2026)
Bronca dele, com estas palavras: "você tem que trabalhar como se fossem camadas. Não precisa
uma coisa acabar pra outra começar." Quatro mecanismos que produzem o corte:
1. **Dobra menor que a tela.** `min-height:740px` numa tela de 759 fazia a figura ser cortada
   19px acima da borda — dentro do campo de visão. Dobra com figura sangrando usa `100svh`.
2. **Margem negativa não desloca nada.** Ela só encolhe o espaço ocupado; quem move a figura
   para o corte sair do quadro é `transform:translateY()`.
3. **Canvas de efeito desenha em `cover`.** Se a caixa tiver outra proporção que a foto, a
   figura muda de tamanho (e corta) quando o efeito acende. Dê à caixa o `aspect-ratio` exato
   do arquivo: aí `cover` e `contain` são a mesma coisa.
4. **Faixa de vidro fosco (`backdrop-filter`) é um retângulo.** Sem máscara nas quatro pontas
   ela desenha duas arestas retas contra a cena.

## Botão com rótulo vindo do dado quebra linha (28/09/2026)
Classe de botão com `white-space: nowrap` + texto montado do banco ("Prospectar: seguro vencido
sem renovar (40)") numa coluna lateral estoura a largura: o cartão passou da margem e abriu
rolagem horizontal de 41px em 390 e 8px em 1280 (pego pelo `medir.mjs`, não no olho). Todo botão
cujo rótulo vem de dado leva `whitespace-normal text-center leading-snug`; rótulo fixo pode ficar em nowrap.

**Toda peça nasce sobre uma grade, e posição é coordenada da grade, nunca "no olho".** Antes da primeira camada:
margem, colunas + calha, linha de base de 8, eixo central, terços e área segura do formato (Reels 9:16: 72 de margem,
6×136 + calha 24, topo 240 e base 400 livres). Texto que deve ocupar N colunas tem o corpo MEDIDO para caber
(`measureText`). Elemento solto "mais ou menos no meio" é o erro. *(ensinado por ele, Photoshop, 29/09)*

## Textura de papel mora no fundo, não por cima da figura (30/09/2026)
Papel fotografado em `soft-light`/`multiply` por cima do panorama INTEIRO sujou estátua, coluna e texto: o linho virou
cimento e o mármore ganhou pinta preta. A textura entra dentro de cada fundo (sala, disco, arco) e por cima de tudo só
o grão fino (`overlay` ~.16). Letra com tinta impressa se faz recortando a textura NA letra (`background-clip: text`,
declarado DEPOIS do shorthand `background`, que o zera e deixa um quadrado sólido no lugar do número). E com clip a
tinta só existe dentro da caixa da linha: `line-height` .8 em Anton decepou o topo dos números ("os números cortados em
cima"); entrelinha ≥ 1.1 e compensar o y. **Escala e peso** (bronca de 30/09, "textura grande demais, pesada"): foto de
papel na escala NATIVA ou menor (0,8x), nunca ampliada (a 2,1x o dente virou cimento), cada fundo pegando um pedaço
diferente da foto; `soft-light` ≤ .42 no claro e .30 no escuro, fibras em `multiply` ≤ .16.
**Página de ficar (formulário, chat, painel):** fundo liso + grão ≤ .1, sem telha de papel. Papel por cima + grão .5 no
chat da pesquisa do projeto de TCC = "muito forte, tá pesado, não dá vontade de ficar na página" (19/10, 2ª bronca de peso).

## Continuar uma imagem através de uma emenda: estender os pixels da borda, nunca degradê (30/09/2026)
Degradê "da cor da capa" na página seguinte deixou degrau de até 72% de luminância, porque a borda de uma foto muda
de tom a cada altura. O que casa: pegar a coluna de pixels da borda (12 px), suavizar só na vertical e estendê-la
para o outro lado; geometria que sai do quadro (arco, linha) se MEDE nos pixels (círculo por mínimos quadrados, erro
0,2 px) e continua com o mesmo traço. Degrau caiu para 2–14%. Script: `<carrossel>/motor/continuar_capa.py`. Mas
a continuação é LEVE: cor cheia só colada na emenda, afinando para ~0,78 perto do arco, e o que fica fora do círculo
some em ~150 px. Com 240 px e cor cheia até o arco ele achou a passagem "pesada" (30/09).

## Carrossel panorâmico (padrão, aprovado em 30/09/2026: "ficou do caralho")
Uma composição de N × 1080 por 1440, fatiada. O que cruza a emenda é sempre centrado nela e tem papel fixo: **coluna
do teto ao chão = troca de sala** (claro ↔ escuro, a troca some atrás do fuste); **arco ou disco = dupla** (as duas
páginas falam da mesma coisa); **linha do horizonte que vem da capa** = fio que marca as estações; coluna tombada no
chão = travessa baixa. Cada figura entra INTEIRA, apoiada no pé da página (busto pela base, banco pelo chão). Texto
nunca cruza. Ajustes dele no mesmo dia (estudo 2 → 3):
- **Uma estátua só por dupla, NO MEIO**, centrada na emenda e cortada por ela ("fica cortada também, mostrando essa
  continuidade"): o ponto que vai na emenda é MEDIDO na imagem (cabeça do busto a 50%, notebook das musas a 52%).
  A segunda estátua da dupla e a coluna tombada saíram ("ficou um pouco de coisa demais").
- **Texto encosta na pilastra:** coluna à esquerda → número, título, corpo e nota alinhados à esquerda; coluna à
  direita → tudo alinhado à DIREITA, borda direita a ~70 px do fuste (o comando dentro da nota segue à esquerda). O nó
  do fio vai para o lado da pilastra.
- **Estátua de página sozinha fica ATRÁS da pilastra** (a coluna cobre um ombro), maior e puxada para o lado dela;
  cuidar para o objeto (celular) não sumir atrás do fuste.
Sistema e scripts em `<carrossel>/` (README).

## Figura no chão da página: sangra, nunca termina na borda (30/09/2026)
*"Se estiver deitada na mesa, ela vai pra baixo do chão e você não vê o fim dela. A do cara sentado com os pés à
mostra fica meio que voando."* Estátua apoiada no pé da página é escalada para a base/pés passarem 90–120 px ABAIXO
da borda (`bottom: -110px`); com o pé terminando exatamente na borda ela parece flutuar. Vale para todas da mesma
peça, juntas. Rosto de capa idem: passa do chão e da borda lateral, nunca mostra o corte reto do arquivo.

## Textura contínua: telha sem emenda e UMA sala por cor (30/09–01/10/2026, ensinado por ele)
Sala mais larga que a foto deixou canto liso ("a textura acaba do nada") e salas com pedaços diferentes da foto
deixaram "uma dobra cortada" na emenda. O jeito dele: **espelhar a imagem para ela terminar onde começa** — a foto do
papel + a cópia espelhada lado a lado viram uma faixa que repete em x sem emenda. Uma textura ÚNICA para o
panorama inteiro, posicionada pela coordenada do panorama (`calc((sala-1) * -1080px)`), dentro de cada sala.
Correção de 01/10: o eixo do espelho APARECE (simetria vira dobra). O que emendou sem marca foi deslocar a foto meia
largura e mesclar por cima (correção de variância na mistura): salto na junção 6,9 contra 8,0 entre colunas vizinhas.
E a outra dobra era a LUZ da sala: duas salas da mesma cor lado a lado reiniciam o degradê (claro em cima à esquerda,
escuro embaixo à direita) e marcam a divisa (salto 11,3 contra 1,5). Mesma cor = uma sala só; medir o salto de tom em
toda emenda depois do render.


## Foto horizontal de marca como herói no celular: retrato composto, nunca `cover` da horizontal (04/10/2026, projeto de TCC)
O cartaz 16:9 em `object-fit: cover` num 390×844 corta o logo nas laterais ("GRI"). Feito: versão retrato da mesma foto,
logo a ~92% da largura, sobre o papel da própria foto em telha (mesma média de cor, emenda invisível), servida por
`<picture media="(max-width: 759px)">`. A proporção tem de ser MAIS estreita que o celular mais alto (≈0,43: 1080×2400);
com 1080×1700 o `cover` ainda cortava os lados. Assim o corte cai só em cima e embaixo, onde é papel.

## Filme 16:9 que vai para o Instagram: texto grande e espalhado, fora do rosto (06/10/2026, Musk × OpenAI)
No feed, o 16:9 fica com ~390 px de largura, então frase de 74–92 px num bloco só não se lê. Texto de 104–160 px,
uma camada por palavra, espaçadas NA MESMA LINHA DE BASE e com o MESMO espaço entre elas (ocupando ~1580 px, no
máximo 2,4× o tamanho de vão). Uma acima e outra abaixo é reprovado, assim como alinhar pelo centro da caixa: o "o"
sobe em relação a "controle". Âncora na linha de base (y=0 da camada de texto). Nunca em cima de rosto nem de placa
branca: desce para o terço de baixo (y≈860) ou vai para o lado. *(06–07/10: "separado, mas na mesma linha… nenhuma
fique mais para o alto")*

## Item de lista é a mesma peça; o destaque muda só a cor (07/10/2026, bronca: "dois quadrados e do nada um redondo, achei meio paia")
Botões empilhados de uma lista têm o mesmo formato, a mesma altura, a mesma largura (a do maior texto) e a mesma fonte. O item que importa acende (cor, brilho, bounce) sem virar outro componente nem crescer de tamanho fixo.

## Bloco de cor atrás do trecho do título tem respiro próprio (07/10/2026, clube de IA)
Fundo de `mark` inline cobre a área da fonte inteira e sobe por cima da linha de cima ("a linha verde passando por cima,
grudado, sem espaçamento"). Bloco é caixa: `display: inline-block; line-height: 1; padding: .15em .1em .05em;
margin: .07em 0 .06em` (sem margem lateral negativa: o bloco começa alinhado à coluna). Acento de caixa alta tem que
caber dentro dele: se não couber, compactar o acento da fonte (componente a ~66%, fontTools), nunca cortar.

## Plataforma: o clique leva direto, o rótulo cabe, o vazio não fala (09/10/2026, Início do cliente de IA)
- **Clique que leva a um lugar vai direto.** Painel intermediário cuja ação é só "Abrir X" é passo morto: a bolinha do
  Tell abre o Tell. Painel só quando há algo a decidir ali (área desligada explica como ativar). *("isso é para tudo que vai abrir algo")*
- **Rótulo de item de menu cabe no item, medido.** `scrollWidth` do rótulo ≤ largura interna do item; se não cabe, palavra
  menor ("Configurações" 90 px em 64 → "Ajustes"), nunca letra menor só naquele item. *("tá cortando o texto, deixa Ajustes")*
- **Status vazio não se escreve.** Embaixo de cada nó/cartão só aparece o que pede ação; "Sem pendências nas fontes…"
  repetido em todo nó é ruído, e o mesmo vale para contagem decorativa ("5 especialistas"). *("se não tem pendência, deixa nada escrito")*
- **Chat do palco centra no foco do palco, não na janela.** Quando um painel lateral empurra o mapa, o compositor segue o
  centro e a largura medidos do mapa (ResizeObserver), e o painel lateral tem X. *("chat centralizado com a bola de Vendas, em tudo")*
- **Configuração é página, não janela flutuante.** *("abrir uma aba literal de config em vez desse blob")*

## Rolagem lateral que precisa estar sempre à vista: desenhar a barra (09/10/2026, funil do CRM)
Barra nativa some no Mac e no Firefox até rolar, e fica no pé do conteúdo, fora da tela. Quadro largo (kanban) leva
trilho + marcador próprios em `position: sticky; bottom: 0`, marcador arrastável, clique no trilho pula, e arrastar pelo
vazio do quadro anda para o lado (pular `[draggable]`, botão, link). O quadro cabe no que sobra até o pé da tela (≥ 420 px)
ou ganha `100vh − barra − pé` para caber inteiro ao rolar. Armadilha: `scrollbar-width`/`scrollbar-color` em `*` desligam
o `::-webkit-scrollbar` no Chrome. *("a barrinha tem que estar sempre visível e dar para arrastar para o lado")*

## Alinhamento que ele mede no olho (09/10/2026, LP do cliente de eventos)
- **Divisória é fio contínuo com o ornamento POUSADO no meio**, nunca o ornamento cortando a linha (vão ou degradê dos
  lados). Vai até quase o fim da frase de cima: medir a linha mais longa do título (Range.getClientRects juntados por linha)
  e dar ~92% dela ao fio. Fileira de itens (números, formatos) leva UM fio por cima da fileira inteira, com o mesmo
  ornamento no meio. *(09/10: "a linha não pode ter esse corte no meio"; 10/10, quando tirei o ornamento: "faltou aquele
  detalhezinho que elas têm no meio")* Corrigir a peça que ele apontou, não apagar o detalhe da marca junto.
- **Colunas lado a lado começam e terminam juntas.** Mídia ao lado do texto: o topo dela no topo da maiúscula do título e o
  fim da legenda na linha do botão. As duas colunas esticam (`align-items: stretch`) e distribuem por dentro (`space-between`). *("o 2006 tem que ficar na mesma linha do pedir orçamento")*
- **Textos de apoio de uma fileira começam na mesma altura.** Título que quebra em duas linhas não empurra o seu texto:
  `grid-template-rows: subgrid` (cada item ocupa 2 linhas da grade), título com `align-self: start`.
- **Livro-razão: o nome fica no meio da altura da linha** quando a descrição ao lado quebra (`align-items: center`).
- **Foto ao lado de cartão/lista tem a altura dele.** A foto não pode ditar a altura: `position: absolute; inset: 0` dentro
  de uma caixa que estica. Formulário de pedido cabe inteiro numa tela de notebook (3 colunas de campo, mensagem de 2 linhas).
- **Herói com um botão só.** Sobre o herói o cabeçalho mostra só a assinatura, no centro; o botão do cabeçalho entra depois
  do herói (assinatura corre para a esquerda). Dois "Pedir orçamento" na mesma tela confundem.

## Bloco importante cabe inteiro numa tela, em qualquer monitor (10/10/2026, LP do cliente de eventos)
"Se estiver vendo a parte do recomendado, tudo do recomendado tem que estar aparecendo ali... o que oferecemos, a mesma
coisa." Prova, oferta e formulário: do título ao último botão, inteiros na tela COM o cabeçalho, medidos em viewport real
de navegador (1920×960, 1536×750, 1440×790, 1366×660; em 1280×610 pelo menos com o cabeçalho recolhido). Carrossel e
galerias não precisam. Como: respiros verticais em `clamp(…, Nvh, …)`, vídeo e fotos limitados pela altura (`100svh`),
coluna de texto mais larga para cada descrição caber em até duas linhas, e a âncora do botão leva o bloco ao MEIO da tela
(`data-alvo`). Botão nunca encolhe dentro de cartão (`flex-shrink: 0`): quem cede é o texto; folga texto↔borda ≥ 22 px.

## Linha de ledger: número no corpo do título, linha alinhada pela base (13/10/2026, LP evento de implementação do cliente de IA)
"O 1 tá para cima, o texto tá para baixo, e o outro texto tá no outro bloco." Número display (4rem) ao lado de título
de 1,5rem e descrição na coluna 7 com `pt` próprio = três alturas na mesma linha. Número com o MESMO corpo do título
(peso 800, cor da marca), a linha em `items-baseline`: número, título e descrição começam na mesma linha de base.

## Gráfico que conta história: duas cores, nome na ponta, números FORA (13/10/2026, LP evento de implementação do cliente de IA)
Duas rodadas no mesmo dia. 1ª: rótulo em toda ponta + cota com setas + marco + eixos = "confuso", "tivesse descrição
do que é a linha laranja". 2ª: legenda no topo + números DENTRO do vazio do gráfico = "ficou MAIS confuso". O que
passou: só DUAS cores (a curva de quem implementa e a tracejada cinza; o caminho "sua empresa" entra na MESMA cor da
curva), o nome escrito na ponta de cada linha (sem legenda), a distância como uma frase no vão (sem seta de cota), o
marco do dia embaixo do eixo, e os números da prova numa linha ACIMA do cartão. No celular os nomes descem para
baixo do gráfico. Título de duas frases: uma frase por linha.


## Foto num box: inteira, e o objeto que entra por uma borda encosta nela (14/10/2026, celular do evento de implementação)
"A mão segurando o chip tá muito cortada em cima", "os braços não estão encostando na borda do box", "o celular não
tá encostando na linhazinha". Object-cover num box de proporção diferente corta a cena e solta o braço da borda. Recorte
o ARQUIVO rente à borda por onde o objeto entra (topo, laterais ou base) e mostre a imagem na proporção dela
(`h-auto w-full`), dentro do box com borda fina. Vale no computador e no celular.

## Texto de motion é BLOCO ENCAIXADO, não palavras soltas (16/10/2026, bronca no piloto do cliente de IA × referência)
"Os textos estão longe um do outro… olha como as palavras do outro são encaixadas… o artigo e o nome da marca entre as hastes da letra vizinha e
do l". A palavra pequena mora no VÃO da grande: depois de uma haste (d, l, t) ou em cima das letras sem haste, com a base
a ~0,05 em acima da altura do x da grande. Mede-se pela letra (largura do trecho "d", "desenvo", "sist" na mesma fonte e
entreletra). As pílulas ficam coladas e se sobrepõem um pouco. Entrelinha de bloco ≈ 1,05–1,15 da pequena. Molde:
`exemplo-funil-servico/ae/src/02-pecas.jsx` (metrica, largura, palavraBase). Traço desenhado (seta, sublinhado) é UM trecho
cúbico simétrico: passar por 4 pontos ondula e lê "torto".
- **As linhas do bloco têm a largura da peça-herói, e a frase falada cabe numa linha** (21/10, storyboard do MBA de IA: "Se
  você procura em cima do quadrado do MBA, encaixado… o que é realmente necessário, por que não deixa tudo na mesma
  linha… você quebra muito as linhas"). A linha pequena cola no topo do bloco/quadrado e a de baixo no pé, as duas com o
  corpo CALCULADO para dar a largura dele (medir a 100 e escalar: `cabeLinha` em `works-mba-motion/ae/src/06-pecas-mba.jsx`).
  Quebra só onde a ideia troca ("=" da equação, troca de frase); frase longa encolhe o corpo, não ganha `<br>`.

## Formulário que perde o foco e logo depois recebe um clique (16/10/2026, CRM da marca de moda)
Achado pela jornada por script, não por screenshot. Três armadilhas que voltam:
- **Nada aparece no `blur`.** Uma linha que só surge quando o campo perde o foco ("Margem: 60%") empurra o botão no
  meio do clique, e o clique cai no vazio. A linha fica sempre no lugar, com "—" ou uma dica, enquanto falta dado.
- **Atualizar com o estado da vez, nunca com o objeto capturado.** O `blur` grava e o `onClick` seguinte grava por cima
  com a versão velha (o preço digitado sumia). `setX(prev => ({ ...prev, … }))`, ou ler da loja na hora.
- **Dinheiro em pt-BR:** "1.900" é milhar, não 1,9. Ponto seguido de grupos de 3 dígitos e sem vírgula = milhar.

## Gráfico de barras em SVG não escala pela largura (16/10/2026)
Com `viewBox` e largura 100%, o gráfico cresce em altura junto com a tela (na de 2200 px ficou com 600 px de altura) e o
texto deforma se você tentar `preserveAspectRatio="none"`. Solução: barras num SVG com altura fixa em px e
`preserveAspectRatio="none"` (linhas com `vector-effect: non-scaling-stroke`), e os rótulos dos meses em HTML, numa
grade embaixo.

## Gráfico em SVG com dica: a faixa invisível recebe o ponteiro, o resto é `pointer-events: none` (19/10/2026, painel do cliente de eventos)
Barra, ponto e número desenhados POR CIMA da faixa de hover roubam o evento (o hover falha justo em cima da barra).
Tudo que não é a faixa vai com `pointer-events: none`; a faixa usa `onPointerEnter` + `onPointerDown` (o `onTouchStart`
não segurava a dica no celular), e o `pointerleave` do SVG só limpa quando `pointerType === 'mouse'` (no toque a dica fica).
## WebKit ignora `aspect-ratio` em item esticado do grid (21/10/2026, LP do MBA de IA)
Cena com filhos absolutos em `align-self: stretch` + `aspect-ratio: 1.3`: 300 px no Chrome, 0 no Safari, e as anotações
empilharam umas sobre as outras. Caixa de cena leva altura explícita (`height: 77vw`) ou `align-self: start`. O Chrome não
denuncia: medir no WebKit.
## Topo transparente sobre herói mais alto que a tela (21/10/2026, LP do MBA de IA)
O fundo do topo acendia junto com o botão, no fim do herói; no celular o herói passa da tela e o texto corria por baixo do
logo transparente. Fundo acende com `scrollY > 12`; só o BOTÃO espera o herói sair.
## Título de seção: teto 3,5rem e destaque de UMA ou duas palavras (21/10/2026, LP do MBA de IA)
"Algumas partes estão muito grandes e meio confusas, principalmente os títulos." Título de seção a `clamp(2.1rem, 4vw,
4.3rem)` com o bloco lima cobrindo a frase inteira ("problemas que você já conhece.") quebrava em blocos por linha e lia
como ruído. Passou com `clamp(1.95rem, 3.2vw, 3.5rem)` e o destaque só na palavra-peso ("[problemas] que você já conhece").
## Texto ao lado de palco fixo tem peso de título, não de rodapé (21/10/2026, LP do MBA de IA)
"Essas partes meio sem destaque": parágrafos de scrollytelling em corpo cinza ao lado do diagrama sumiam. Passo em fonte
display 560, `clamp(1.3rem, 1.75vw, 1.85rem)`, cor tinta, 30 ch; o ativo em 100% e os outros em ~32%; o número do passo
numa caixinha que acende na cor da marca. O palco fixo é um contêiner da ALTURA da tela (`height: calc(100svh - topo)`,
flex centralizado) com o palco limitado por ela: com `top` calculado na mão ele passava da base em 1512×747.
## Pele que inverte por seção (padrão, elogio de 21/10/2026: "as ideias tão quase todas boas, principalmente quando inverte a cor")
Uma cor de fundo só para a página, trocada devagar (0,85 s, easy ease) quando a seção do meio da tela pede outra pele
(papel → grafite → lima), via variáveis no `<html>` animadas pelo GSAP. Nenhuma seção pinta retângulo. O que fica preso a
uma seção (palco sticky) se apaga por scrub ANTES da troca, senão o pé dele sobra por cima da cor nova.
Implementação: `works-mba-lp/src/lib/motor.ts` (`MODOS`, `aplicarModo`).
## Frase de impacto: cada frase numa linha, o tamanho sai da linha mais longa (21/10/2026, equação da LP do MBA de IA)
"Produzir mais em menos tempo: o TEMPO tá quebrado… deixaria tudo na mesma linha." Equação/manifesto em display não
quebra no meio da frase: cada frase é uma linha `nowrap` e o JS mede a mais longa (`scrollWidth` a 100px) e acha o
`font-size` que enche a largura (`Rotina.tsx`, ResizeObserver). No celular a quebra é escolhida no dado (`q: true`),
nunca a do navegador. Bloco atrás de palavra com Ç/Ã: padding .1em em cima e .17em embaixo, senão a cedilha sai cortada.
## Decoração do herói atravessa a dobra (21/10/2026, "dá pra ver a dobra… continuar tudo ligado")
Fio/feixe que nasce no herói não termina na borda dele: o SVG vai 0,8 tela abaixo, corre pelo começo da seção seguinte
(fora do texto, pela margem) e se dissolve com máscara; e some junto com a troca de pele (`html:not([data-modo=…])`).
## Dúvidas: a pessoa escolhe qual quer ver (21/10/2026, "as dúvidas gigantescas… deixa a pessoa selecionar")
FAQ com todas as respostas abertas vira paredão. Desktop: perguntas numeradas numa coluna, a escolhida acende (número em
lima, sinal + gira para ×) e a resposta aparece num painel escuro fixo ao lado; celular: a resposta abre embaixo da
pergunta tocada, uma por vez (altura animada). A lei "nada some ao clicar" é de PLATAFORMA, não de FAQ de landing.
## Checagem que fecha com o próximo passo (padrão pedido em 21/10/2026, LP do MBA de IA)
Lista "faz sentido para você?" não termina no contador: marcou todas, o resultado aparece sozinho; marcou uma ou mais,
"Ver meu resultado". O veredito sobe de tom com o que marcou ("faz sentido" → "muito" → "todo o sentido") e o cartão
leva à conversão. Desmarcou tudo, o cartão sai (animado).
## Logo grande se reconstrói pela geometria, não por traçado ponto a ponto (21/10/2026, "tudo recortado")
Polígono do approxPolyDP serrilha a gota e a diagonal quando o símbolo é herói. Potrace melhora mas ondula a reta. O que
passou: medir no pixel e redesenhar a MESMA geometria (retas + cantos de raio medido; círculo por mínimos quadrados +
tangentes até a ponta), conferindo IoU ≥ 0,99 e lado a lado com o raster (`works-mba-lp/_tratamento/geometria.py`).

## Painel com gradiente e borda translúcida: `background-origin: border-box` (22/10/2026, cliente de consultoria)
Fundo em `linear-gradient` + borda de 1px transparente/translúcida: com a origem padrão (padding-box) o gradiente
repete por baixo da borda e aparece um fio de 1px da OUTRA ponta do gradiente na direita e embaixo (preto numa seção
#070707→#424242). Todo painel com gradiente e borda leva `background-origin: border-box`.

## Barra fixa embaixo no celular: o que flutua sobe, a gaveta para acima dela (28/10/2026, DevCourse)
Ao criar a barra de navegação de baixo, todo botão flutuante do canto (balão de WhatsApp, FAB, o botão do React
Query Devtools que só existe em dev) intercepta o toque no último item: sobe para `bottom ≥ 5.25rem` abaixo de `lg`
ou some abaixo de `lg`. A gaveta do menu termina em `bottom: calc(4rem + env(safe-area-inset-bottom))`, senão cobre a
barra. Conferir com `tap()` do Playwright em cada item: ele acusa quem está interceptando o toque.

## Uma cor de marca só — inclusive a escala do Tailwind (29/10/2026, DevCourse)
"O verde tá diferente em várias partes." A causa era `emerald-*`/`green-*` do Tailwind (matiz 142–160) ao lado
do verde da marca (130). Remapear as escalas `green` e `emerald` no `tailwind.config` para uma escala derivada
da cor da marca (500 = a cor) e trocar degradê "verde→outro verde" por sólido. Cor de marca clara (L > 50%)
no tema claro fica lavada no creme ("tá muito claro o verde"): só no claro, o `--primary` fecha (L 36%).

## Trilha de cards ligados por linha (29/10/2026, trilha do DevCourse)
Feito = uma cor só, o que falta = tracejado neutro; sem bolinhas nem ponto andando. A curva sai e chega DENTRO
dos dois cards (cards alternados que se cruzam no meio: 45% → 55% da coluna, `vector-effect: non-scaling-stroke`).
Card sólido (translúcido deixa a linha aparecer por dentro) e sem subir no hover (solta da ligação).

## Catálogo de cursos: um tamanho de card, em linha (29/10/2026, DevCourse)
"Achei muito grande o bagulho de curso na tela inteira… diminuir e deixar uma linhazinha, um do lado do outro." Item
de catálogo não vira faixa da largura da tela (16:5 empilhada) só porque tem imagem de topo: a imagem larga é do topo
da página do curso. Cada seção é uma linha de cards do mesmo tamanho (~280 px, capa 16:9, categoria, título,
progresso), rolando de lado e travando num card, com setas no título quando transborda.

## A dobra do herói se mede dos dois lados (04/11/2026, projeto de TCC)
"Dá para ver a dobra" entre o cartaz do herói e o "seis amigos": a foto era 2,5 níveis mais clara que o fundo da página
só do lado direito (26 contra 23,5, média por faixa de 6 px). Antes de culpar o conteúdo, medir o tom acima e abaixo
da borda. Correção que passou: o papel da própria página entra por cima nos últimos ~26% do herói, na MESMA trama
(o herói começa no topo do documento, então o tile casa) e a borda some; a palavra do herói termina antes e fica
inteira. Não é o fade de figura do anti-slop: nada da imagem principal é escondido.

## Apresentação-site: marca e régua de navegação moram DENTRO da lâmina, nunca fixas (06/11/2026, decks do programa de aceleração)
Logo `position: fixed` no canto e barra `sticky` encavalaram nos títulos toda vez que a lâmina era mais alta que a tela
(1366×768). Passou: cabeçalho absoluto em cada lâmina (marca + régua do deck) com `padding-top` que o comporta; fixo,
só o contador pequeno no canto de baixo. A continuidade entre lâminas vem do movimento (a marca da régua desliza do
item anterior para o atual quando a lâmina chega), não de um elemento preso na tela.

## Foto com `aspect-ratio` dentro de cartão em coluna flex: o `img` é absoluto (06/11/2026)
Moldura `aspect-ratio: 2.4` com `img { height: 100% }` num cartão `flex-direction: column`: a altura natural da imagem
venceu (`min-height: auto` do item flex) e, no mesmo grid, o retrato saiu alto e a paisagem baixa. Moldura
`position: relative` + `img { position: absolute; inset: 0; object-fit: cover }`.

## LP clonada para outro público: os `data-*` do `<html>` da irmã não mudam (11/11/2026, programa de aceleração /eua)
O CSS da LP do programa de aceleração é escopado em `data-pagina="programa-acesso"`: troquei para `"programa-eua"` e sumiram o bloco azul do destaque
do título e o respiro da dobra (o selo subiu até o logo). Clone mantém `data-pagina`/`data-versao`/`data-variante` da
irmã; o público novo ganha atributo próprio (`data-publico="eua"`). E texto mais longo que o da irmã num slot medido
(selo, título) quebra a dobra: conferir a dobra lado a lado com a irmã em 1366×768 antes de seguir.

## Capa de conteúdo (curso, módulo, aula): o símbolo É o assunto, e a peça é centralizada (12/11/2026, área de membros do cliente de consultoria)
Quatro rodadas reprovadas: ícone solto num vazio cinza, depois o mesmo objeto (cartão) em todas as capas com o texto
encostado na esquerda ("esse cartão é muito esquisito… é uma capa para você querer ver um conteúdo… o símbolo tem que
ser específico para relembrar o que é aquele conteúdo… não precisa estar na esquerda"). Capa de conteúdo segue o esquema
das capas de curso (Behance "capa de módulo"; melhor ref = Atlas Academy): **título no alto e centralizado, objeto
grande e diferente por assunto no meio (~60% da largura) com luz dramática e reflexo, marca embaixo**. Nenhum símbolo
repete entre capas que aparecem na mesma página. Pesquisar referência de capa de curso antes da primeira rodada.

## Cabeçalho vazio de tabela em grid (16/11/2026, CRM de cliente)
Célula de cabeçalho com `sr-only` direto no filho do grid sai do fluxo e empurra todas as colunas uma casa para a
esquerda. A célula fica visível e vazia; o texto para leitor de tela vai num `<span className="sr-only">` dentro dela.

## Apresentação de ideias: explicar ANTES do número, e um caminho que liga tudo (18/11/2026, planejamento do cliente de consultoria)
Bronca na v1: "muito mal explicado… não é só colocar, tem que explicar literalmente o que vai ser… os valores têm que estar
antes de mostrar os dados". Deck de planejamento/ideias: cada ideia ganha primeiro a lâmina que diz o que é, quem faz e
como funciona; a de números vem depois e abre com a premissa e de onde vem a base (ex.: "a mesma verba nas três, média das
duas edições"). A estrutura é um CAMINHO de paradas mostrado na capa e aceso no topo de toda lâmina. Fonte de cada número
numa linha só embaixo da grade, nunca repetida dentro de cada cartão (cartão com fonte em toda linha ficou ilegível).
Toda premissa da conta é um CAMPO editável na lâmina, com o padrão da fonte embaixo e o aviso "editado" quando mudam
("tudo precisa ser personalizado ali na hora", rodada 3); um botão "voltar ao padrão das fontes" desfaz.

**Foco levado ao título ao trocar de etapa** (`tabindex=-1` + `focus()`, para leitor de tela): o Chrome pinta o
`:focus-visible` nele como se fosse campo. Zerar com seletor tão específico quanto a regra de foco do projeto
(`.raiz .titulo:focus, .raiz .titulo:focus-visible { outline: none }`); uma regra `.titulo:focus` solta perde. *(19/11, Gestão do cliente de consultoria)*

## Ferramenta que o time opera NÃO é LP (19/11/2026, diagnóstico do cliente de consultoria na call)
"não é um formulário… é um diagnóstico que o closer vai usar na call… isso não é uma LP, que tem que ter CTA". Tela que
o vendedor/closer opera na frente do cliente: sem abertura de venda (headline + foto do fundador), sem card de "próximo
passo" com botão, sem barra fixa de CTA, sem bloco de evento no fim. O que a empresa já sabe vem PRIMEIRO e preenchido da
base que existe (empresa → busca no formulário → faturamento), nunca pedido no fim; dado que não dá para presumir (quem
está na call) fica como sugestão clicável. O resultado traz a FALA pronta para quem opera (ex.: "você colocou X, mas o
maior gargalo hoje é Y") e fecha no próximo passo combinado (lá: a escada de indicação), não num CTA.

**Resultado de diagnóstico: só a nota e o nível em palavras.** Coluna "vs. sua média" (o pilar contra a média da própria
pessoa) e anel de média no radar confundem: "não tem média, é só sua nota… tem que explicar melhor". Cada linha mostra a
nota e o nível da escala ("3 · Parcial"), e uma frase diz o que é 0 e o que é 100. *(19/11)*

**Radar no celular com o NOME curto do eixo**, nunca o número (01–05): "vi no mobile… feio". Cada eixo ganha um `curto`
(Pessoas, Gestão, Marketing). E coluna de grid no celular é `minmax(0, 1fr)`, nunca `1fr`: um chip com `nowrap` dentro
de `1fr` estica o cartão para fora da tela. *(19/11)*
