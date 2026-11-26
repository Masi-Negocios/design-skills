# Conversão — CTA, formulário, gate, atribuição e destino

A parte da landing que não é visual e é onde ela realmente falha. Uma página linda cujo
botão leva ao lugar errado é pior que uma página feia que converte.

---

## O caminho, desenhado antes do código

Escreva o caminho inteiro numa linha antes de começar:

```
página → CTA → [modal com formulário] → destino → o que a pessoa recebe → onde o lead aparece
```

Se qualquer elo estiver indefinido, **pergunte**. Elo inventado é a origem de todo lead
perdido: a pessoa preenche, nada acontece, e ninguém descobre por semanas.

---

## Âncora de preço nunca encosta no botão (cliente de consultoria do programa de aceleração, 23/10/2026)
"Uma mesa dessas custa R$ 100–150 mil por mês no mercado" com "Quero me candidatar" do lado foi lido como o preço do
programa ("parece que a pessoa vai ter que pagar isso… não faz sentido nenhum"). Âncora de mercado mora num bloco SEM
botão, com "no mercado" visível; duas âncoras da mesma ideia viram um ledger só. Do lado do CTA vai o que acontece ao
clicar ou para quem é (critérios), nunca um valor que não é o preço.

---

## O formulário

O padrão que funciona aqui é **não ter backend na landing**: o formulário é o formulário
que já existe, embutido em `<iframe>` dentro de um modal.

Regras:
- **O modal não abre sozinho.** Abre no clique do CTA. Popup automático na chegada foi
  decisão explícita do cliente em contrário — não faça por conta própria.
- O modal fecha por X, por clique fora e por `Esc`.
- Entrada e saída animadas (nada aparece nem some seco).
- Em mobile o iframe precisa de altura suficiente; formulário cortado dentro de modal é
  o bug mais comum do padrão.

Quando a landing tiver formulário próprio (raro), ele ainda precisa de destino real:
não escreva um `onSubmit` que só dá `console.log`.

---

## O gate de entrega

Quando a página entrega o arquivo/acesso na hora, existe um problema: nada garante que a
pessoa preencheu o formulário dentro do iframe (a página não consegue saber).

O padrão aceito:

1. clique no CTA → abre modal com o formulário
2. o botão **"Já preenchi o formulário"** nasce **desabilitado**
3. um relógio **escondido** (60s) libera o botão — o contador não aparece na tela
4. liberado, o botão vira a entrega ("Acessar agora", "Baixar o material")

Detalhes que já custaram correção:
- **Nunca mostre o contador.** Contador visível vira jogo de esperar.
- Com **vários arquivos**, um botão por arquivo. Disparar N downloads de uma vez faz o
  navegador bloquear a partir do segundo.
- Depois do "já preenchi", esconda o iframe para a lista de entrega ocupar a caixa.

---

## Atribuição (UTM)

**A regra:** o link de saída **fixa a campanha** e **repassa cru** todo o resto da
atribuição que chegou na URL da landing.

```ts
// formUrl.ts / campanha.ts — nunca inline no componente
export function buildUrl(base: string, campanha: string) {
  const atual = new URLSearchParams(window.location.search)
  const p = new URLSearchParams()
  for (const [k, v] of atual) p.set(k, v)   // o que veio, vai
  p.set('utm_campaign', campanha)           // a campanha é sempre nossa
  if (!p.get('utm_source')) p.set('utm_source', 'organico')
  if (!p.get('utm_medium')) p.set('utm_medium', 'site')
  return `${base}?${p.toString()}`
}
```

Por que importa: sem `utm_campaign` o lead cai no fluxo padrão do CRM, não recebe o que
a campanha promete e não aparece no relatório. Já aconteceu de uma LP inteira rodar
mandando lead sem UTM nenhuma.

**Formulário que muda para uma página à parte leva a origem junto.** Na página nova o
`document.referrer` é a própria landing: quem chegou pelo Google vira "o próprio site" no
relatório. Guarde o referrer de fora na primeira página (`sessionStorage`, só se o host for
outro) e mande esse no pedido; confira com `goto(url, { referer })` até o banco. *(Casa
cliente de eventos, 26/10: botão em contraste no lugar da conversa → `/orcamento/`)*

Se o CRM usa **prefixo de campanha** para classificar o lead (`ebook_`, `curso_`,
`formacao_`), o prefixo é obrigatório e não é decorativo — ele é a classificação.

---

## O destino

- **Checkout:** confira o id do produto. Se o checkout daquele item não existe, o botão
  vai para o formulário de aplicação com aviso na tela. Mandar para o checkout "mais
  parecido" vende produto e preço errados.
- **Arquivo:** ou servido pela própria página (`public/`), ou link do repositório de
  arquivos do cliente. Teste o link aberto numa aba anônima.
- **Formulário externo:** teste com a UTM montada, e confirme que a campanha **existe do
  outro lado** (tag, lista, automação). Campanha que não existe no CRM é lead perdido
  silenciosamente.

Antes de mexer em qualquer integração, leia a documentação de campanhas do próprio
formulário/CRM do cliente — a lista de pontos que precisam ser tocados costuma estar lá.

---

## Onde as decisões moram

Um arquivo, sempre:

```
src/config.ts      // URLs, campanha, prazos, flags
src/data/oferta.ts // preço, parcela, incluso, valor cheio
```

Nenhuma URL, preço ou data dentro de componente. Quando a mesma campanha vive em mais de
uma página (LP + site + repo do cliente), **anote no README quais são as cópias** — o
risco real é o preço divergir entre elas.

---

## Pixel e analytics

Só ids confirmados por ele. Id de conta antiga herdado de um clone é pior que nenhum:
polui a conta certa e some do relatório certo. Sem id confirmado, deixe o espaço e
registre a pendência.

---

## Checklist do funil (percorrer inteiro, não olhar o código)

- [ ] cliquei em cada CTA da página e todos abrem o que deveriam
- [ ] o modal fecha por X, fora e `Esc`
- [ ] o formulário aparece inteiro no mobile
- [ ] o gate libera no tempo certo e entrega o arquivo certo
- [ ] a URL de saída carrega a UTM da campanha + a atribuição que chegou
- [ ] a campanha existe do outro lado (tag/lista/automação)
- [ ] o checkout aponta para o produto e o preço corretos
- [ ] com a página aberta sem parâmetro nenhum, o fallback de origem funciona
