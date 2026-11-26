---
name: escolher-estilo
description: Na hora em que a pessoa pede um vídeo, uma arte, um carrossel ou uma landing, mostra no próprio chat algumas referências para ela escolher (as que o pacote já estudou e outras buscadas na internet naquele momento), explica os dois jeitos de fazer vídeo (com o After Effects ou só com o Claude), pergunta o tom, o padrão da marca, a cor e a paleta, e guarda a escolha na ficha da marca. Use ANTES de começar qualquer peça nova de uma marca que ainda não tem o bloco "Escolhas de estilo" na ficha, e quando a pessoa disser "me mostra umas referências", "busca referência", "quais estilos tem", "quero ver modelos", "trocar o estilo", "qual a diferença entre fazer no After e pelo Claude", "posso usar a minha referência?".
---

# Escolher o estilo

A pessoa pede alguma coisa e as referências **aparecem na conversa, na hora**. Ela aponta uma, responde quatro
perguntas e o trabalho segue. Não existe página nem etapa separada para isso: é uma mensagem do chat.

As referências vêm de três lugares:

1. **o catálogo do pacote** (`${CLAUDE_PLUGIN_ROOT}/estilos/estilos.json`): os modelos prontos, que têm molde ou manual
   lá dentro, e as referências que o autor já estudou, cada uma com a análise escrita e o link do original;
2. **a internet**, buscada na hora, para o pedido daquela pessoa;
3. **as dela**: o link, o print ou o vídeo que ela mandar.

O script (o `E` dos comandos abaixo):

```bash
E="${CLAUDE_PLUGIN_ROOT}/scripts/estilos.mjs"     # sem a variável: o caminho do plugin está na linha "Design Skills" do início da sessão
node "$E" listar --area video        # o catálogo numerado (video | arte | pagina); --completo traz quando usar, molde e todos os links
node "$E" caminhos                   # os dois jeitos de fazer vídeo e se o After está nesta máquina
node "$E" amostra colagem-papel      # abre o vídeo de amostra de um modelo, quando ele tem
node "$E" paletas                    # as paletas que vêm no pacote, com os hex
node "$E" ver                        # o que já está salvo
```

## Quando entra

- Chegou o pedido de um vídeo, uma arte, um carrossel ou uma landing, e a ficha da marca
  (`~/.claude/design-skills/marcas/<slug>.md`) ainda não tem o bloco **Escolhas de estilo** para aquela área (confira
  com `ver`). Mostre as referências antes de começar.
- A marca já tem estilo salvo para a área: NÃO repita a pergunta. Diga em uma linha qual é e ofereça ver outras
  ("Vou no estilo salvo, colagem de papel. Quer ver outras referências para esta peça?"), e siga.
- A pessoa pediu referência, estilo ou modelo com as próprias palavras, ou pediu para trocar.

Ajuste pequeno em peça já entregue ("só troca essa palavra") não passa por aqui.

## A mensagem, uma só

Tudo cabe numa resposta curta. Nesta ordem:

1. **De quem é**, se não estiver claro (uma ficha só em `marcas/`: é ela). Sem marca, vale o nome da pessoa ou do projeto.
2. **Só em vídeo, e só na primeira vez** (sem `caminho_video` salvo): os dois jeitos, em duas linhas (seção abaixo).
3. **De 3 a 5 referências numeradas**, escolhidas para aquele pedido. Cada uma com: o nome, uma linha do que é, o link
   para ver e, em vídeo, por onde sai (After, só Claude ou os dois). Misture o que o catálogo tem para o pedido com o
   que você achou na internet agora. Não despeje o catálogo inteiro.
4. **A pergunta, com estas palavras: "Qual referência você gostaria de usar?"** E a saída: "ou mande a sua".
5. **As quatro perguntas** (seção abaixo), na mesma mensagem, para ela responder de uma vez.

O formato:

```
Para o vídeo da história da marca, separei estas referências:

1. Colagem de papel, história narrada (modelo do pacote, After Effects)
   História contada por voz num mundo de papel impresso em camadas. Tenho uma amostra de 3 s: quer que eu abra?
2. Vox style: explicativo de revista (já estudada, After Effects)
   Colagem de revista, o narrador apontando com marca-texto e seta à mão.
   https://www.youtube.com/watch?v=qum1ttEUPcE
3. <título do vídeo achado agora>, de <autor> (da internet, ainda não estudada)
   <uma linha do que ele tem que serve ao pedido>
   <link conferido>

Qual referência você gostaria de usar? Se preferir, mande a sua (link, print ou vídeo).
E me diga: qual é o tom? A marca tem um padrão (manual, site, peças)? Que cor você quer? Tem paleta para enviar ou quer escolher uma?
```

Os cinco modelos de vídeo têm amostra (trechos curtos de vídeos do autor). Modelo do pacote que tem amostra: ofereça abrir (`amostra <id>` abre o arquivo no computador dela). O chat não mostra
vídeo; o link e a amostra são o jeito de ela ver.

## Os dois jeitos de fazer vídeo

Rode `caminhos` e diga com as palavras de lá, sem enfeitar e sem esconder o limite:

> Dá para fazer de dois jeitos. **Com o After Effects** o acabamento é melhor: o projeto nasce de um script e fica
> aberto para você mexer. **Só com o Claude** é mais fácil e mais rápido, eu monto e renderizo sozinho, mas o resultado
> sai um pouco diferente: mais gráfico, sem lente e sem os efeitos de plugin.

- O script diz se o After está na máquina. Sem After, o caminho é "só com o Claude": avise e siga. Com After, pergunte.
- Estilo que só existe no After (colagem de papel, motion de produto) com a pessoa no caminho "só com o Claude": diga
  antes qual modelo chega mais perto e o que se perde. Nunca prometa o acabamento do After pelo outro caminho.
- Na dúvida entre os dois, ofereça um teste curto (uns 10 s) antes do vídeo inteiro.

## Buscar referência na internet

O catálogo é o ponto de partida, não o limite. Busque na hora quando ele não cobre bem o pedido (segmento, formato ou
clima que ele não tem), quando a pessoa pedir ("busca umas referências"), e sempre que der para completar a lista com
duas ou três opções mais perto do que ela descreveu.

- **Com o quê:** a ferramenta de busca que a sessão tiver (busca na web do Claude ou um conector de busca).
- **O que procurar:** o tipo de peça, o segmento e as palavras dela, mais a palavra do formato ("motion graphics",
  "reel", "explainer", "landing page", "carousel"). Tente em português e em inglês.
- **Onde costuma estar:** vídeo no YouTube, Vimeo, Instagram e Behance; página no próprio site no ar e nas curadorias
  que o autor já aprovou (`<plugin>/skills/gosto-design/references/fontes.md`, seção "Referência e inspiração"); arte
  no Behance, Pinterest e Dribbble.
- **Só entra link que você abriu e que funciona.** Confira cada um antes de mostrar. Nada de link de memória, de
  título inventado ou de "algo como". Diga de quem é.
- **Marque a origem** na lista: "da internet, ainda não estudada". Ela precisa saber que aquela você ainda não analisou.
- **Sem ferramenta de busca na sessão:** diga isso em uma linha, mostre o que o catálogo tem e peça o link dela.

Referência de terceiros é para estudar a linguagem (ritmo, tipografia, câmera, estrutura), nunca para copiar marca,
personagem, música ou trecho.

## Ela escolheu uma da internet, ou mandou a dela

Estude antes de usar:

- site ou print: skill `dissecar-referencia` (a ficha vai para `~/.claude/design-skills/acervo/<slug>.md`);
- vídeo: skill `assistir-video` (quadros, ritmo, texto, som) e, para o que vai ser seguido de perto, a dissecção efeito
  por efeito que a skill `editar-video` pede.

Depois guarde, para ela aparecer nas próximas listas e poder ser escolhida de novo:

```bash
node "$E" adicionar --area video --nome "Como ela chama" --origem "https://… ou /caminho/do/arquivo" \
  --resumo "uma linha do que o estilo tem" --ficha ~/.claude/design-skills/acervo/<slug>.md
```

O id sai como `minha-<nome>`. Em vídeo, diga `--caminho after` ou `--caminho claude` se a referência só sai por um.

## Sempre perguntar: tom, padrão da marca, cor e paleta

As quatro, sempre, junto com as referências. Se a ficha da marca já responde alguma, não pergunte de novo: mostre o
que está lá e peça só a confirmação.

1. **Qual é o tom?** (como a marca fala: direto, técnico, brincalhão, sóbrio… e uma frase que ela já usa e gosta)
2. **A marca tem um padrão?** (manual, site no ar, peças aprovadas, logo: onde estão os arquivos)
3. **Que cor você quer?** (a cor principal, em hex se ela souber)
4. **Tem alguma paleta para enviar, ou quer escolher uma?** As três saídas:
   - ela manda a paleta (hex, imagem ou o manual);
   - ela escolhe uma das três que vêm no pacote (`node "$E" paletas` mostra o nome e os hex de cada uma);
   - ela aponta o site ou o logo e você MEDE as cores do material (nunca chute hex).

O que ela não souber responder fica em aberto na ficha (seção "Em aberto"), não vira suposição.

## Guardar

```bash
node "$E" salvar --marca "Nome da marca" --area video --estilo colagem-papel --caminho after \
  --tom "direto, caloroso, sem gíria" --padrao "manual em PDF em ~/Marca/manual.pdf e site marca.com.br" \
  --cor "#C2401C" --paleta "#C2401C,#171614,#EFEBE4"          # ou --paleta-id molde-filme
```

O comando grava em dois lugares e mostra o que ficou:

- o bloco **Escolhas de estilo** dentro de `~/.claude/design-skills/marcas/<slug>.md` (a ficha que as skills `marca`,
  `editar-video`, `landing`, `carrossel` e `gosto-design` leem; se a ficha não existe, ele cria a partir do modelo);
- `~/.claude/design-skills/escolhas.json` (o que o gancho de início de sessão lê para lembrar da escolha).

Uma área por vez. Opções que não vieram ficam como estavam. Diga em uma linha o que ficou salvo e que "trocar o estilo"
muda. Depois preencha na ficha o que ela respondeu além do bloco (seções "Como fala" e "Como aparece" do modelo da
skill `marca`), só com o que veio dela ou do material dela.

## Seguir para o trabalho

Abra o manual e, se houver, a análise do estilo escolhido (os caminhos estão no bloco salvo; `<plugin>` e `<oficina>`
valem o que a linha "Design Skills" do início da sessão diz) e passe a bola para a skill do trabalho: `editar-video`,
`carrossel`, `landing`, `site` ou `gosto-design`. O estilo escolhido diz a linguagem; as leis dessas skills continuam
valendo inteiras.

## O que não fazer

- Não transformar isto em cerimônia: é uma mensagem com as referências e as perguntas, e o trabalho começa.
- Não descrever um estilo de memória: os textos do pacote saem do catálogo, e o que vem da internet vem com link conferido.
- Não escolher pela pessoa nem pular as quatro perguntas porque "dá para inferir".
- Não oferecer o caminho do After a quem não tem After, nem esconder o limite do caminho só com o Claude.
- Não gastar crédito de geração para "mostrar como ficaria" sem pedir antes.
- Não editar o catálogo do plugin (some na atualização): referência nova de quem usa entra com `adicionar`.
