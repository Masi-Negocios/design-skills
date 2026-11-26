# Estudo de sound design e música para filme de motion (01/10/2026)

Pedido dele, depois da v4 do `exemplo-motion-2`: "não tá o som que eu quero… tá muito seco… melhorou, mas ainda tá meio
igual"; "som em tudo que se mexe… isso tudo é um sound design puro e verdadeiro"; "eu gosto muito de notas com reverb";
"essa música é uma merda… você não tá acertando as músicas… pode pegar música que tem copyright, é só pra postar no
Instagram"; "pode até gerar uma narração, mas uma narração boa"; "vai aprender a fazer sound design no Premiere".

Este arquivo é o estudo. As regras que saem dele estão em `REGRAS-SOM.md` (21a em diante). O motor está em
`exemplo-motion-2/audio/v5/som5.py` (molde para os próximos filmes).

## 1. O que as referências dele mostram (medido)

OtoCriativo (CENDAP e Open Manager, `referencias/otocriativo/ESTUDO.md`), a régua que ele chamou de "nível acima":

| medida | valor | o que fazer |
|---|---|---|
| loudness do mix | −10,0 e −10,8 LUFS, LRA 2–3 | master quente: −11 LUFS, pico −1 dBTP |
| cama (música + efeitos) contra a voz | −8,5 dB | com narração, a cama fica 8 a 9 dB abaixo da voz |
| música depois que a voz sai | sobe 14 dB | a música abre no fecho (marca) |
| riser | ~0,8 s, pico no clímax visual | riser termina NO corte/golpe |
| whoosh | logo depois da troca de cartão | whoosh com o pico no meio do gesto |
| thump grave | no começo da inundação de cor | grave no início da cor que sobe |
| interface | ding de ~2 kHz quando aparece "consulta agendada"; cliques do cursor | toda peça de interface tem som |
| fecho | riser + golpe no logo + cauda de ~1,5 s | a marca leva golpe + acorde + cauda longa de reverb |
| nível dos efeitos | por dentro da música, sem estourar | efeito audível, mas casado com a cama |

## 2. Princípios (pesquisa + o que ele aprovou)

1. **Tudo que se mexe tem som, com hierarquia.** O movimento principal (corte, palavra-chave, marca) é forte; o
   secundário (peça de interface entrando, barra crescendo, foto aparecendo) é baixo, mas existe.
2. **Camadas com função.** Uma camada é dona do grave (sub, baque), uma do ataque (pop, clique, transiente), uma da
   identidade (a nota, o whoosh, o glitch). Mais que isso é tempero ([Pixflow: layering](https://pixflow.net/blog/?p=92769)).
3. **O whoosh copia o movimento:** velocidade (curto de 0,25–0,5 s para gesto rápido), direção (o pan anda junto),
   distância e o ponto em que para ([Sonilo: whoosh](https://sonilo.com/ai-music/whoosh-sound-effect-guide)).
4. **O golpe cai no quadro exato do corte**, e um swell reverso antes puxa a atenção para ele (stinger reverso,
   [Morphic: stingers](https://morphic.com/resources/sounds/stinger-sound-effects)).
5. **Reverb dá tamanho e cola.** Notas e golpes vão para uma sala longa; whooshes para uma sala curta. Sem reverb o som
   fica "seco" (era a v4).
6. **Notas afinadas no tom da música.** Nota solta fora do tom briga com a faixa; afinada, soa como parte dela.
7. **O que ele aprovou de ouvido continua:** o texto que entra usa só a receita do "implementa pra você" (REGRAS-SOM
   20f); grave com presença atrás de todo gesto de câmera (20a).

## 3. O motor v5 (`exemplo-motion-2/audio/v5/som5.py`)

Um evento por coisa que se mexe, escrito à mão a partir dos tempos do filme (quadro da referência → tempo pela
grade de 120 BPM). Cada evento vira um clipe com ganho, pan (lugar na tela, e anda quando o objeto anda) e envio de
reverb. Tipos e receitas:

| tipo | receita | onde |
|---|---|---|
| texto | whoosh abafado grave + sub + pop grave; baque no fecho (a aprovada) | toda palavra/bloco que entra |
| whoosh | Sonniss curto/médio/grave em rodízio, pan andando, sala curta | câmera correndo, cursor chegando, saltos |
| corte | woosh-bass-3 com o pico no corte + sub | toda troca de cena |
| riser | reverse glass que termina no corte + subida de grave | antes de corte e da marca |
| impacto | Bluezone cinematic percussion + baque | estouro de palavra, drop, marca |
| nota | piano (Keyless Piano), caixinha de música, sino, marimba, afinados no tom, sala longa | palavra-chave, anéis (arpejo), contador (escala subindo), cada foto, reunião agendada |
| interface | pop, snap, plop, hover, tick, flutter (Sonniss UI) | peças de interface, cortes da linha do tempo |
| imagem | grão de glitch subindo + flutter + nota de caixinha | cada foto que nasce dos pontos |
| erro | "Deny Muted" + glitch curto | tentativa apagada |
| marca | corte + baque + impacto + acorde de piano e caixinha com cauda longa | o logo |
| onda | reverse glass + sino agudo com muito reverb | ondas da pílula |

Reverb: convolução com respostas de impulso reais (Voxengo, uso livre): "Nice Drum Room" (curta) e "Large Wide Echo
Hall" (longa), com pré-delay e corte de grave abaixo de 220 Hz no retorno.

## 4. Música

- **Faixa real.** Ele liberou música com copyright para Instagram. Nunca mais gerar trilha nem sintetizar.
- **Escolha por opções montadas no filme.** Quatro faixas de climas diferentes, todas com "notas com reverb": Fred
  again.. "Marea" (piano, house, 123 BPM, Fá menor), Bicep "Glue" (notas de sintetizador com reverb, 129, Sol#
  menor), ODESZA "A Moment Apart" (cinematográfica, 117,5, Dó menor), Fred again.. "Kyle (i found you)" (piano,
  112, Sol# maior). Baixadas em `assets/musicas/` (yt-dlp), medidas em `assets/musicas/analise.json`.
- **O drop cai na virada do filme.** O trecho é escolhido para o drop da faixa (maior salto de energia, medido) cair
  no instante em que a história vira: no Superpoderes, o mergulho na palavra (2,77 s); no Agente longo, a resposta
  "Você não precisa" (7,33 s). Antes do drop a faixa é a subida, levantada 4 dB para não começar fraca.
- **Esticada para 120 BPM** com Rubber Band (pedalboard `time_stretch`, sem mudar a altura), porque os filmes estão
  na grade de 120: o bumbo cai em cima dos cortes.
- **Fim lavado:** o último 1,4 s da música vai para a sala longa enquanto o seco apaga, junto com a cauda da marca.
- Com narração, a música abaixa ~9 dB por baixo da voz e os efeitos ~4 dB.

## 5. Narração

ElevenLabs v3 pelo Magnific (30–58 créditos por fala). Vozes em português do Brasil que encaixam: **Duarte Queiroz**
(masculina, firme, ritmo que cabe nos filmes) e Catarina Cordeiro (feminina, enérgica; mais lenta, 22,8 s no Agente).
A fala é recortada frase por frase (whisper com o tempo de cada palavra) e cada frase entra no instante em que a
palavra aparece na tela; frase que não cabe é acelerada até 12% sem mudar a voz. "cliente de IA" saiu pronunciado como
"Node": ficou fora da narração (a marca fala sozinha). Nível: voz +8,5 a +10 dB sobre a cama (medido).

## 6. Biblioteca nova

- `assets/sons/sonniss/`: 456 efeitos dos pacotes gratuitos Sonniss GDC 2017–2026 (uso livre, sem atribuição),
  baixados do espelho do archive.org e filtrados para motion (whoosh, transição, impacto, interface, notas, sinos,
  riser, glitch). Catálogo medido: `CATALOGO-SONNISS.md` / `catalogo.json` (duração, pico, cauda, brilho, grave,
  se é nota e qual). Refazer: `python catalogar.py`.
- `assets/sons/ir/`: 39 respostas de impulso Voxengo (salas, halls, igrejas, garagem), uso livre.
- `assets/musicas/`: as faixas candidatas e a análise (BPM, tom, drops).

## 7. Premiere

O que o Premiere tem para som e que vamos usar quando ele instalar:

- **Essential Sound:** marca cada clipe como Diálogo, Música, SFX ou Ambiente e dá controles prontos por tipo.
- **Auto Ducking** (no painel de Música): abaixa a música sob a voz e gera as chaves de volume.
- **Remix:** muda o comprimento de uma música para caber no vídeo, recortando nas partes certas da faixa.
- **Efeitos:** Studio Reverb (salas simuladas), Convolution Reverb, Parametric Equalizer (até 30 bandas),
  Multiband Compressor, Dynamics, Hard Limiter, Pitch Shifter, Analog Delay; Loudness Meter para medir LUFS.
  ([Adobe: editar áudio](https://www.adobe.com/products/premiere/edit-audio.html))

Como o projeto chega lá: `audio/v5/sessao_premiere.py` gera um XML do Final Cut 7 que o Premiere importa (Arquivo >
Importar). Cada som vira um clipe na faixa do tipo dele (Narração, Música, Texto, Câmera e cortes, Impactos, Notas
com reverb, Interface e imagem, Reverb). O Premiere preserva volume e pan do XML; os efeitos (Studio Reverb na faixa
de notas, EQ na narração, limitador no master) se aplicam lá.

**Atualização (01/10, Premiere instalado):** o XML importou os arquivos mas não pôs os clipes nas faixas. O caminho que
funcionou é script: o ExtendScript ainda roda na 26.5.2, por um painel-ponte que eu instalei. Montagem, efeitos e
exportação estão em `premiere/LEIA-ME.md` (o que segue abaixo era o plano antes do teste).

Automação: o Premiere 2026 está trocando o ExtendScript (suportado até setembro de 2026) pelo UXP, e o UXP ainda não
insere clipe na linha do tempo ([fórum UXP](https://forums.creativeclouddeveloper.com/t/how-to-add-clips-to-a-sequence-using-premiere-pro-uxp-api/8977)).
Por isso o caminho é o XML; quando ele instalar, testar a importação e, se a versão ainda aceitar ExtendScript,
aplicar os efeitos por script (pymiere ou painel).

## 8. Rodar

```bash
cd editor-video
.venv/bin/python ../exemplo-motion-2/audio/v5/som5.py <1|3> <marea|glue|moment-apart|kyle|nenhuma> [narracao|x] [hastes]
.venv/bin/python ../exemplo-motion-2/audio/v5/medir5.py ../exemplo-motion-2/audio/v5/saida/hastes-<nome>   # cada efeito contra a música
.venv/bin/python ../exemplo-motion-2/audio/v5/sessao_premiere.py <1|3> <musica> [narracao]                  # XML para o Premiere
```
