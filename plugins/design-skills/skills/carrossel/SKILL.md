---
name: carrossel
description: Carrossel de Instagram no sistema panorâmico — carrossel de HISTÓRIA de tecnologia/IA com virada de conversão (12 telas, capa com famoso virando estátua), carrossel de valor (lista, mitos, linha do tempo) e capas/estátuas novas para esses carrosséis. Use quando ele pedir "carrossel", "faz uns carrosséis", "uma caralhada de carrossel", "historinha", "conta a história de X ligando com IA", "capa com o cara virando estátua", "estátua nova", ou mandar ajuste num carrossel já entregue, ou pedir para refazer carrossel de outro time no nosso padrão e montar no Figma editável.
---

# Carrossel

Oficina: `<carrossel>/` (o caminho real está na chave `oficina_carrossel` de `~/.claude/design-skills/config.json`; o
`README.md` de lá tem o sistema panorâmico). Rodar tudo de lá. O motor vem no pacote; a biblioteca de imagens
(capa molde, estátuas, colunas, texturas) e as peças são de cada marca: monte a sua em `<carrossel>/assets/` seguindo
as receitas. Onde o texto fala da marca de exemplo, vale a ficha da SUA marca (skill `marca`). Marca sem o bloco
"Escolhas de estilo" para arte: skill `escolher-estilo` antes do primeiro carrossel (mostra os modelos, pergunta
tom, cor e paleta, e guarda).
Render: `node motor/render.mjs <peca>` · visualizador: `cd saida && python3 -m http.server 5790` →
`http://127.0.0.1:5790/ver.html`.

## 1. Que carrossel é este

| pedido | tipo | ler antes (inteiro) |
|---|---|---|
| história de tecnologia/IA que termina vendendo ("historinha", "conta como X fez Y com IA") | história com virada, 12 telas | `references/historia.md` |
| lista, mitos, passos, linha do tempo ("4 formas", "3 mentiras", "a história da NVIDIA" de 8 telas) | panorâmico de valor | `<carrossel>/README.md` + `pecas/var-*` |
| capa nova (famoso virando estátua) | capa | `references/capa-estatua.md` |
| estátua nova para o miolo | estátuas | `references/estatuas.md` |
| ajuste num carrossel entregue | versão nova | o arquivo do tipo + o histórico em `<carrossel>/historias/ROTEIROS.md` |
| refazer carrossel de outro time no nosso padrão / montar no Figma editável | conteúdo com virada (12) ou fecho próprio | `references/figma.md` + `figma-p13-p14-p7/ESCOPO.md` (exemplo) |

## 2. Leis (valem para qualquer carrossel)

1. **Marca antes de tudo.** Skill `marca` → `marcas/exemplo.md` (seção Carrosséis): paleta, capa molde, CTA "Comente
   “TESTE”", "atendente de IA" (nunca SDR), números aprovados (+300 empresas, **3X** mais leads qualificados desde 06/10, "em segundos"; o montador usa
   `PROVA_2`).
2. **Copy pela ban list.** `<plugin>/skills/gosto-design/references/ban-list-copy.md` + `voz.md`. Ler cada tela em voz
   alta. Antítese, "nem A nem B é C", frase curta solta, pergunta retórica de efeito, travessão: fora.
3. **Fato só com fonte.** Toda data, número e citação conferida na web e anotada em `historias/FONTES.md`. Nada de fonte
   escrita na arte.
4. **Imagem: conferir lado a lado ANTES de mostrar.** Crédito liberado só para imagem (Magnific). Defeito conhecido não
   se entrega com aviso: refaz só o que falhou. (05/10: entreguei careca com cacho "avisando" e levei bronca.)
5. **Medir o renderizado.** Render sem `TEXTO CRUZANDO EMENDA`; folha 6×2 de todas as telas; visualizador sem erro e sem
   imagem quebrada (`ver.html`). Olhar acento do Anton na 2ª linha e texto encostando em estátua.
6. **Entrega.** Copiar `saida/<peca>/01..NN.png` para `<salvos>/AAAA-MM-DD <nome>/<peca>` (versão nova = mesma
   pasta com sufixo `v2`, `v3`…). Registrar retorno em `historias/ROTEIROS.md` e na memória do projeto.
7. **Sem fork.** Produção longa em sequência, sozinho. Pesquisa de várias histórias em paralelo só com agente novo de
   prompt enxuto, e só se ele pedir volume.

## 3. Ordem de trabalho (história)

1. Escolher as histórias pelos critérios de `references/historia.md` §2 e conferir os fatos (FONTES.md).
2. Escrever o roteiro no formato de dados em `motor/roteiros_hist.py` (capa, telas 2–6, virada).
3. Capa: receita de `references/capa-estatua.md` (troca de pessoa na capa aprovada → corrigir cabelo → recorte cheio).
4. Estátuas do miolo: biblioteca primeiro; gerar só o que falta (`references/estatuas.md`).
5. `python3 motor/montar_hist.py <id>` → `node motor/render.mjs <id>` → conferir (lei 5) → ajustar → entregar.

Peça que não é história (conteúdo vindo de outro time, lista, passos) usa o mesmo montador com
`motor/roteiros_figma.py`: bloco final do cliente de IA (7–12) quando a ponte sai do mecanismo, ou `final: 'proprio'` + `n` com
fecho e palavra-chave da própria peça (P14: Comente “PADRÃO”). Elementos de informação em `motor/elementos.css`
(rosca, barras, terminal, grade de 100, print colado, ciclo, nota com ferramentas).
