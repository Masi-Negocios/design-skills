# Jornada do usuário: como mapear numa plataforma

Método da NN/g (Journey Mapping 101) adaptado para o nosso jeito de trabalhar: a jornada é percorrida de verdade no
navegador, com script, e cada atrito tem número e print.

## 1. Listar os atores

Um mapa por ator. Para cada um, responder:

| pergunta | exemplo (plataforma de vagas, contratante) |
|---|---|
| quem é | dono de clínica que viu um anúncio no Instagram |
| de onde chega | anúncio pago, sem saber o que é a escola de programação |
| em que aparelho | celular, com pressa |
| o que quer | receber orçamento para uma landing page |
| o que espera | "que seja rápido e que alguém sério me responda" |
| o que pode dar errado para ele | não entender o que é a plataforma, desistir no formulário, não saber se deu certo |

Atores típicos de plataforma: quem oferece (empresa, contratante), quem procura (candidato, aluno), quem opera (admin).
Quem chega pela primeira vez e quem volta são cenários diferentes do mesmo ator.

## 2. Fases

Fases são as etapas que a pessoa reconhece, não as telas do sistema. Modelo para plataformas de dois lados:

**Quem oferece:** chegar → entender → escolher o caminho → descrever → identificar-se → publicar → esperar →
receber retorno → comparar → fechar.

**Quem procura:** entrar → arrumar o perfil → buscar → avaliar uma oportunidade → candidatar-se → acompanhar →
receber resposta.

## 3. Em cada fase

| camada | o que anotar | como medir |
|---|---|---|
| ação | o que a pessoa faz de fato | script percorre e conta toques, teclas, telas roladas |
| pensamento | a pergunta que ela se faz ("isso é pago?", "quem vai ver meu telefone?") | ler a tela como o ator, em voz alta |
| emoção | sobe ou desce | marcar + / 0 / − por fase |
| atrito | o que custa ou trava | número: escolhas na dobra, campos, % de alvos pequenos, texto < 14 px, erro |
| oportunidade | o que muda | uma frase por atrito, com a lei que sustenta |

Marcar dois pontos em todo mapa: **o pico** (o melhor momento possível da jornada: a primeira proposta, a primeira
resposta) e **o fim** (o que a pessoa vê quando a tarefa acaba). Pela regra de pico e fim, esses dois definem a
lembrança.

## 4. Números da jornada

Para cada jornada, uma linha de números que dá para comparar antes e depois:

| número | o que é |
|---|---|
| telas até o objetivo | quantas alturas de tela a pessoa rola ou troca até terminar |
| toques | quantos toques o script precisou |
| teclas | quantos caracteres a pessoa digita (o mínimo realista) |
| campos obrigatórios | contados no formulário |
| escolhas na primeira dobra | elementos clicáveis visíveis na primeira tela |
| decisões | quantas vezes ela precisa escolher entre caminhos |

## 5. Modelo de mapa

```
ATOR: ...                     CENÁRIO: ...                     APARELHO: ...
EXPECTATIVA: "..."

| fase | ação (medida) | pensamento | emoção | atrito (número + print) | oportunidade (lei) |
|------|---------------|------------|--------|-------------------------|--------------------|
|      |               |            |  + 0 − |                         |                    |

PICO: ...
FIM: ...
NÚMEROS: telas X · toques X · teclas X · campos X · escolhas na dobra X
```

## 6. Percorrer por script

O `scripts/medir.cjs` fotografa e mede cada rota. Para a jornada, escrever um script curto por ator que:

1. abre a porta de entrada real (a home, o link do anúncio, o retorno do login);
2. clica no que a pessoa clicaria, com `tap()` no celular;
3. preenche com dados realistas e conta toques e teclas;
4. fotografa antes de enviar e o estado final;
5. imprime os números da jornada.

Exemplo pronto: `<pasta de trabalho do autor>/vagas/analise/scripts/jornada-publicar.cjs` (contratante publicando um
freela pelo celular: 10 toques, 204 teclas, 4,3 telas de formulário).
