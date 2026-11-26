# Protocolo — como este conhecimento cresce

O valor desta skill não está no que já está escrito, e sim em ela ficar mais afiada a cada
projeto. Sem este protocolo, vira só mais um documento que envelhece.

---

## Quando uma lei nova nasce

Dispare a escrita quando acontecer QUALQUER um destes:

1. **Bronca visual.** Ele reclamou de algo na tela ("ficou feio", "tá cortado", "parece
   que não foi pensado", "muito pequenininho").
2. **Elogio específico.** Ele destacou algo que funcionou ("isso ficou muito bom", "era
   isso mesmo", "gostei desse efeito").
3. **Correção repetida.** Segunda vez que você conserta a mesma classe de erro, mesmo que
   ele não tenha reclamado alto.
4. **Armadilha técnica que custou tempo.** Bug de layout/animação que levou mais de uma
   tentativa. Se custou 20 minutos hoje, vai custar 20 de novo em três meses.
5. **Referência aprovada.** Ele mandou link/print dizendo "quero algo assim" → vai para o
   acervo pela skill `dissecar-referencia`, não para as leis.

---

## Como escrever uma lei

Lei boa é **acionável e falsificável**:

> ❌ "Prestar atenção ao espaçamento entre seções."
> ✅ "Espaço entre seções: `py-16 md:py-24`; capítulos `py-20 md:py-28`. Nada de vão
> branco gigante. *(bronca de 12/07)*"

- **Número concreto** sempre que possível (rem, px, classe, razão de aspecto).
- **Origem entre parênteses** quando veio de feedback direto — lei com origem não é
  questionada depois.
- **O porquê em uma frase**, se não for óbvio. É o que permite generalizar para o caso que
  não é idêntico.
- **Curta.** Passou de 4 linhas, provavelmente são duas leis.

Onde colocar. A base que vem no plugin não se edita (some na atualização): a lei nova entra no arquivo de mesmo
nome dentro de `~/.claude/design-skills/leis/` (crie se não existir). Na leitura, a lei de quem usa vale sobre a da base.

| tipo | arquivo |
|---|---|
| montagem de tela, grid, vazio, hierarquia, foto, estados | `composicao.md` |
| o que NÃO pode ser feito, rejeição nominal | `anti-slop.md` |
| animação, performance, armadilha de motor | `movimento.md` |
| origem de asset, lib, referência | `fontes.md` |
| como mostrar e validar o trabalho | `entrega.md` |
| regra que só vale para uma marca | `~/.claude/design-skills/marcas/<slug>.md` |
| landing de referência dissecada | `~/.claude/design-skills/acervo/` + linha no `INDICE.md` de lá |

**Teste de escopo:** *esta regra faria sentido num projeto de outro cliente, de outro
segmento?* Se não, ela pertence à skill `marca`.

---

## Consolidação (obrigação, não faxina opcional)

Skill gigante para de ser lida. Quando um arquivo de referência passar de ~250 linhas:

- Duas leis dizendo a mesma coisa em contextos diferentes → uma lei mais geral, com os
  dois exemplos.
- Lei que nunca mais se aplicou e nasceu de caso muito específico → move para a skill da
  marca ou sai.
- Armadilha de uma versão de biblioteca que não usamos mais → sai.

---

## O ritual de fim de tarefa

Ao terminar um trabalho de interface, antes de dizer "pronto", responda três perguntas:

1. **O que ele corrigiu em mim nesta tarefa?** → vira lei.
2. **O que eu descobri que vai me morder de novo?** → vira armadilha.
3. **O que ficou bom e quero repetir?** → vira padrão nomeado.

Se a resposta às três for "nada", ótimo — **não invente lei para cumprir tabela**. Lei
inventada polui e faz as leis reais perderem autoridade.

Esse ritual é disparado automaticamente pelo gancho `revisar.mjs` do plugin ao fim de uma sessão que mexeu em 3+
arquivos de interface (para desligar: `"aprendizado": false` em `~/.claude/design-skills/config.json`).
