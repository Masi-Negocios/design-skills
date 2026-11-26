# Carrossel de história com virada (12 telas)

Nasceu em 05/10/2026 em cinco rodadas com ele (Nobel/Hassabis, xadrez/Kasparov, Google/Pichai, Netflix/Hastings,
deserto/Thrun). Peças: `<carrossel>/pecas/hist-*` (geradas, não editar à mão). Fonte única do texto:
`<carrossel>/motor/roteiros_hist.py`. Montador: `motor/montar_hist.py`.

## 1. A estrutura (a que ele ditou: "tem que ter uma parte de virada")

| tela | o que é | sala |
|---|---|---|
| 1 | capa: pergunta ou fato impossível COM a palavra IA, famoso virando estátua | cor da tela 2 |
| 2–6 | a história, uma ideia por tela, cada tela termina puxando a próxima | o roteiro escolhe |
| 7 | "Mas o que isso ensina pra nós, empresários?" + "Arrasta pro lado…" | escura |
| 8 | A LIÇÃO: o mecanismo da história em linguagem de empresário | escura |
| 9 | NA SUA EMPRESA: o mesmo problema no comercial dele + estátua de corpo inteiro | escura |
| 10 | "E como a gente resolve isso?" + 3 passos (responde em segundos · qualifica no WhatsApp · marca na agenda) | clara |
| 11 | prova: +300 empresas já usam · 10X mais leads qualificados · "Nós do cliente de IA montamos…" + atendente | clara |
| 12 | CTA amarrada à história + "Comente “TESTE”" + estátua sorrindo ao telefone | clara |

Colunas fixas nas emendas 6 e 9 (troca de sala); a história escolhe as suas. Bronca que gerou isso: "acabou o assunto,
ele foi pra OpenAI e, do nada, 'tecnologia na gaveta não vende nada'". **A ponte (7→9) sai do MECANISMO da história**:
o mesmo medo, o mesmo trabalho feito um por um, a mesma regra que não escala.

## 2. Como escolher a história

- Pessoa famosa e reconhecível para a capa (foto frontal na Wikipédia).
- Fatos verificáveis com número e data (pesquisar; anotar em `historias/FONTES.md`).
- Um mecanismo que vira problema de comercial. Os cinco que funcionaram:
  - Nobel: proteína descoberta uma por uma no laboratório ↔ lead atendido um por um.
  - Xadrez: amadores deixaram a máquina na parte que cansa ↔ IA responde e qualifica, vendedor fecha.
  - Google: medo do robô falar besteira ↔ medo do dono com IA no atendimento → CTA "veja se ela fala besteira".
  - Netflix: sugestão no fim do episódio (minuto certo) ↔ responder na primeira mensagem.
  - Deserto: regra escrita à mão pra cada pedra ↔ chatbot de "digite 1".
- Banco de próximas: `historias/ROTEIROS.md` (Google Tradutor 2016, ChatGPT e a caixa de conversa, Dartmouth 1956…).

## 3. Os ganchos (vídeo do Chris Chung) e o que a ban list derruba

Resultado primeiro · jeito melhor → o melhor jeito · não vai funcionar → a menos que · crença comum → contradiz → por
quê: valem. **"Não é A, nem B, é C" é proibido pela ban list** (virou pergunta de aposta: "Um campeão ou 2 amadores com
computador?"). Capa em pergunta funciona ("Como alguém ganhou o Nobel com IA?" foi o exemplo dele); variar entre
pergunta, aposta e número para o feed não ficar igual. O título do Google que ele prefere: "O GOOGLE TINHA / UM
CHATGPT / NA GAVETA" + "POR QUE ELE NÃO LANÇOU".

## 4. Regras de texto na tela

- Título (Anton) conta a história sozinho para quem só passa o olho; apoio até ~25 palavras, ligado por e/mas/porque.
- Capa: até 11 / 12 / 13 letras por faixa (molde 700/800/840 px), senão a letra encolhe e destoa. Faixa de baixo cabe
  ~30 letras.
- Acento do Anton (Í, É) na 2ª linha bate na letra de cima: quebrar para a palavra acentuada ficar na 1ª.
- Legenda do post com pergunta que puxa comentário (ver `historias/COPY-v3.md`).

## 5. Montador (`motor/roteiros_hist.py`)

Cada carrossel é um dict: `id`, `rosto` + `rx/ry/rw` (enquadramento único: -195, -181, 1451), `capa` (3 linhas + pé),
`salas` (tela 2–6), `colunas` (emendas da história), `formas` (anel/disco por sala), `estatuas` (HTML), `historia`
(telas 2–6: `p`, `x` ou `dir`+`xd`, `numero`, `kicker`, `titulo` com `<em>`, `corpo`, `w`, `fs`), `virada`
(`licao_t/c`, `prob_t/c`, `sol_c`, `cta_t`). O fundo da capa sai sozinho da cor da tela 2 (`data-fundo`).

Posições que já morderam: estátua de página com o topo ABAIXO do fim do corpo (~y 960); texto colado em coluna à
direita usa `dir` + `xd 872`; nicho na emenda E come a página vizinha a partir de x 553; texto não cruza emenda.

## 6. Conferência antes de mostrar

Folha 6×2 de cada carrossel + as 5 capas lado a lado + rostos ampliados. Procurar: cabelo do mármore ≠ cabelo real,
rosto partido em linha reta, rachadura em rede (casca de ovo), rosto descentralizado, busto com mão sem braço, texto
em cima de estátua, faixa de capa encolhida. Achou: refaz só aquele.
