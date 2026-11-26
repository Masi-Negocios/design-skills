# Anatomia — as seções, na ordem, e a copy de cada uma

A landing é uma sequência de atos, e cada ato responde a uma pergunta de quem lê. Se
uma seção não responde a nenhuma, ela sai.

| ato | a pergunta de quem lê | seções |
|---|---|---|
| 1. abertura | isto é sobre mim? | herói |
| 2. contexto | por que agora? | faixa de termos, números de mercado |
| 3. substância | o que exatamente eu ganho? | tópicos, grade, conteúdo |
| 4. confiança | por que acreditar? | host, prova social, instituições |
| 5. corte | isto serve para mim? | para quem é / para quem não é |
| 6. pedido | o que eu faço agora? | oferta, fechamento |
| 7. resto | e se…? | FAQ, rodapé |

Nem toda LP tem os sete. A de evento tem quatro. A de entrega tem três.

---

## Herói

**A seção que decide tudo.** Quatro camadas obrigatórias, a mesma fórmula do vazio com
régua da `gosto-design`:

1. **Eyebrow** — pílula curta que dá contexto ("Material gratuito", "Turma 2026",
   "3 noites online"). Uma linha, sem ponto final.
2. **H1** — a promessa, com **uma palavra-peso** destacada em accent. Nunca o nome do
   produto sozinho: o nome não é promessa.
3. **Subhead** — o fato que sustenta o H1, com número e origem. É aqui que a página
   ganha ou perde a credibilidade.
4. **Elemento vivo** — CTA primário + secundário, e o objeto da página (capa do
   material, retrato do host recortado, selo, player, painel de dados).

Regras medidas:
- CTA primário dentro da dobra nos cinco tamanhos. O herói compacta por `max-height`
  (860 / 740 / 680), nunca por corte de conteúdo.
- Retrato de pessoa: recortado com alpha, luz ancorada, rosto centralizado no frame.
  Radial atrás do retrato com stop transparente bem antes da borda, senão desenha um
  retângulo visível em volta.
- Título letra-a-letra é bonito e tem armadilha conhecida: o espaço entre palavras vai
  **fora** do wrapper `inline-block`, senão as palavras grudam.

**Copy do H1 — as fórmulas que funcionaram:**
- consequência: *"Se você não sabe responder estas perguntas, o banco não vai te contratar"*
- transformação com objeto: *"Monte a **carteira** certa para cada investidor"*
- categoria + público: *"**Offshore** para o mercado financeiro"*

**O que reprova:** adjetivo no lugar de fato ("o melhor curso", "conteúdo incrível"),
promessa sem sujeito ("transforme sua carreira"), nome do produto como headline.

---

## Faixa de termos (marquee)

Serve para dar o **tamanho do território** em três segundos: nomes de bancos,
jurisdições, siglas, cargos. É contexto, não decoração.

Anda por `scrub` do scroll, nunca em loop infinito (trava máquina fraca — lei 10 da
`gosto-design`).

---

## Números de mercado

Três, no máximo. Display gigante com count-up no scroll e a **fonte ao lado, em letra
pequena**. Número sem fonte é chute, e chute na primeira dobra contamina a página toda.

Se não achou o dado, use dois. Buraco declarado é melhor que número inventado.

---

## Substância — o corpo da página

É a seção que mais varia por tipo (ver `tipos.md`), e a que mais erra por virar lista.
**Toda lista vira metáfora espacial** (lei 3 da `gosto-design`): ledger, colunata,
timeline, degraus, árvore, painel de partidas, escada.

Formas que já passaram:
- **ledger** de três colunas (nº / o que você enxerga / onde isso aparece) — conteúdo técnico
- **árvore** com fio ligando raiz e trilhas — produto com pré-requisito
- **accordion** com tag colorida — perguntas e respostas
- **cards numerados** com hover deslocando no eixo X — habilidades, etapas
- **tabela comparativa** — quando o dado é realmente tabular
- **painel de partidas / rotas** — datas, lugares, deslocamento

Na LP de captura (tipo 1) esta seção mostra **a lacuna**: a pergunta sem a resposta.

---

## Demonstração do produto

Quando a página vende uma ferramenta que outra empresa vai operar, a demo mostra **o
produto rodando dentro da operação do cliente, atendendo o cliente final dele** — nunca a
marca conversando com quem visita a página. São coisas opostas: uma prova que a
ferramenta funciona, a outra é a empresa se apresentando de novo, e quem lê já sabe quem
ela é.

O sinal de que errou: no mockup, quem fala é a sua marca e quem pergunta é o visitante.

Se o produto é personalizável, **um seletor de segmento** troca a demo inteira (nome do
negócio, roteiro, contexto). É a forma mais barata de provar "serve para o seu caso" e é
o que separa a página de uma demo de produto único. Segmentos genéricos, nenhum nome de
empresa, preço ou condição inventados. *(30/08, bronca: "a gente não está vendendo pra
gente, o agente é pros clientes")*

---

## Confiança

Por ordem de força:

1. **Prova real de terceiro** — print de conversa, avaliação com nota e volume, nome e
   cargo de quem já fez. Prints reais vencem rosto gerado, sempre.
2. **O host** — foto, nome, cargo completo, e um número que só ele tem (alunos, nota,
   onde treinou). Aparece no herói e volta numa citação grande no meio.
3. **Instituições** — logos oficiais, em vetor real. Nunca logo redesenhada ou texto
   renderizado imitando uma marca.

Sem prova real disponível, corte a seção. Depoimento inventado é o pior item possível
numa página que pede dinheiro ou dado.

---

## Corte — para quem é

Uma lista curta de perfis, na linguagem de quem compra. É a seção que **exclui**, e por
isso qualifica: página que serve para todo mundo não serve para ninguém.

Quando fizer sentido, o par "para quem NÃO é" vale mais que dez benefícios.

---

## Oferta / fechamento

O CTA mora **dentro de um card** com borda, fundo e contexto: preço, prazo, o que está
incluso, o que acontece ao clicar. Nunca um botão solto numa faixa vazia.

Elementos, quando existirem: valor cheio riscado · valor final em display · parcela ·
lista do incluso · prazo real da oferta · selo de garantia (só se confirmado).

O fechamento repete o card da oferta. A pessoa que rolou até o fim não deve ter que
subir para comprar.

**No mobile**, barra de compra fixa no rodapé da tela, que some no herói e no rodapé.
Alvos de toque de 52px.

---

## FAQ e rodapé

FAQ é terceira ordem: as objeções de primeira ordem já viraram seção. Quatro a seis
perguntas, respostas de duas linhas.

Rodapé: logo, uma linha de tagline, links legais. Nada de menu grande — landing não tem
navegação.

---

## Regras de copy que valem em toda a página

1. **Frase curta.** Se a linha tem vírgula demais, ela é duas.
2. **Número em vez de adjetivo.** "R$ 1,1 trilhão por ano" mata "mercado gigantesco".
3. **Segunda pessoa.** A página fala com uma pessoa, não sobre um público.
4. **Contraste binário funciona** em citação: *"quem domina vira referência; quem não
   domina, vira descartável"*. Use uma vez, não cinco.
5. **Verbo no CTA diz o que acontece:** "Ver o material", "Agendar consultoria",
   "Garantir minha vaga". "Saiba mais" e "Clique aqui" são desperdício de clique.
6. **Zero claim não confirmado.** Preço, prazo, garantia, quantidade de vagas, política
   de reembolso: só o que ele confirmou.
7. **Briefing recebido não se reescreve.** Quando o cliente entrega a copy pronta, ela
   entra literal — sem encurtar, sem corrigir, sem "ficou melhor assim". Transcreva num
   arquivo de dados único, com aviso no topo, e mexa em texto só ali. O que você acha que
   melhora, você **propõe**; não aplica. *(30/08)*
8. **Marcação de peso do cliente é intenção, não instrução de cor.** Briefing costuma
   marcar a headline INTEIRA em negrito — pintar tudo com a cor da marca deixa o título
   ilegível e contraria "uma palavra em cor por título". Renderize o texto limpo e ponha a
   cor só na palavra-peso, deixando qual é ela num campo de dado. Nenhuma palavra muda: é
   decisão de cor, não de copy. *(30/08)*
9. **A marca manda na voz.** Proibições de nomenclatura, pontuação e tom vêm da skill
   `marca` do cliente e vencem qualquer coisa daqui.
10. **A página termina numa oferta só.** O FAQ vem ANTES do card de oferta; o fechamento da
    copy vira o título desse card. Seção de fecho com outro CTA depois do FAQ foi reprovada:
    "depois do FAQ não faz sentido, tem outro CTA embaixo". *(13/10, evento de implementação do cliente de IA)*
