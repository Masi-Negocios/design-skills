# Estudo de motion para os anúncios verticais do cliente de IA

Formato: reels 1080×1920, 30 fps (1 quadro ≈ 33 ms). Paleta: café #21140F, pêssego #F0A47F, creme #FBF8F5, terracota #AB5B44, texto branco. Tipos: Bebas Neue (display) e Montserrat (apoio).
Pesquisa feita em 28/09/2026.

**Como os links foram conferidos.** Cada URL foi aberta por `curl` ou por scraper nesse dia.
- **GitHub, docs e sites de assets:** responderam HTTP 200.
- **Behance:** responde 403 a qualquer robô. Os projetos citados foram tirados da listagem ao vivo das buscas do Behance nesse mesmo dia (firecrawl, status 200), então existem, mas só abrem no navegador.
- **Dribbble:** responde 202, que é o desafio anti-robô, e a página existe.
- **Links marcados com (403-bot):** abrem normalmente no navegador; o servidor só bloqueia robô.

Não citei nenhum projeto de marca (Apple, Stripe, Linear, Framer) sem conseguir apontar a página. Para essas marcas dou onde observar o estilo, sem inventar peça específica.

---

## Parte 1: referências de estilo e o truque técnico de cada um

### 1.1 Ícone 3D "clay" ou neumórfico em disco (relevo, sombra macia, profundidade de campo)

**O que caracteriza**
- Objeto de material fosco, "argila" ou plástico acetinado, com cantos muito arredondados (bevel grande).
- Poucas cores chapadas. Com a paleta do cliente de IA: disco pêssego sobre fundo café, ícone em creme.
- Assenta num disco ou pastilha em baixo-relevo. A sombra de contato é escura e curta, e a sombra projetada é larga e difusa.
- Luz de estúdio suave vinda de cima e à esquerda, com rim light fraca na borda oposta.
- Profundidade de campo rasa: o ícone em foco e os satélites desfocados.
- A animação é curta e "gostosa": entra com overshoot, faz uma rotação de 10–20° em Y e assenta.

**Truques técnicos**
1. **Três camadas de sombra, nunca uma só.**
   - Contato: 2–4 px, opacidade 60–80%, quase preta tingida de café. Não use preto puro.
   - Oclusão: blur de 20–40 px, 30%.
   - Projetada: blur de 80–120 px, 12–18%, deslocada para baixo.
   - Em 3D real isso é AO + sombra de área. Em 2D são três drop shadows empilhados.
2. **Luz.** Área grande (softbox) a 45°, com um HDRI de estúdio de baixo contraste para reflexo (Poly Haven, Parte 2). O material fica com rugosidade alta (roughness 0,55–0,75) e um clearcoat leve (0,1–0,3), que dá o "plástico macio".
3. **Curva de entrada.**
   - Escala de 0 → 108% → 100%, com overshoot em 320–420 ms. Em GSAP é `back.out(1.6)`. No AE, ease-out forte: influência de saída de 80–90% no pico e retorno de 150–200 ms.
   - Rotação Y de −25° a 0°, com atraso de 60–100 ms em relação à escala (overlapping action).
4. **Profundidade de campo.** Foco no ícone e abertura que desfoca os elementos a mais de 30% da distância. Em 2D: Camera Lens Blur de 12–30 px nos satélites. Nunca aplique blur na tela inteira.
5. **Stagger** de 60–90 ms entre ícones de uma grade, com a ordem saindo do centro para as bordas.

**Exemplos (o estilo em peças reais)**
- Behance, *Microsoft Copilot Studio Icon Animation* (Ranger & Fox): https://www.behance.net/gallery/238997861/Microsoft-Copilot-Studio-Icon-Animation
- Behance, *Bringing Google Icons To Life* (Michael Nowak): https://www.behance.net/gallery/193040073/Bringing-Google-Icons-To-Life
- Behance, *Mailchimp: Email is Dead (3D icons, 3D animation)*: https://www.behance.net/gallery/220444973/Mailchimp-Email-is-Dead-3d-icons-3d-animation
- Behance, *BLOBS: 3D icons / 3D animation*: https://www.behance.net/gallery/237741301/BLOBS-3d-icons-3d-animation
- Dribbble, *3D animation AI icon*: https://dribbble.com/shots/26701799-3D-animation-AI-icon-web-animation-3D-video-design-video
- Garimpo contínuo: https://dribbble.com/search/3d-icon-animation e https://www.behance.net/search/projects/3d%20icons%20animation
- Onde observar o registro "SaaS premium" das marcas (páginas de lançamento com vídeo): https://linear.app/changelog , https://www.framer.com/updates/ , https://stripe.com/sessions

### 1.2 Kinetic typography de reels de alto nível

**O que caracteriza**
- Uma ideia por tela, em 1–4 palavras em Bebas grande (180–320 px de altura de caixa em 1080 de largura).
- Corte no ritmo da fala ou da batida.
- Palavra-chave trocando de cor (pêssego) ou de peso (a palavra em Bebas, o resto em Montserrat 600).
- Máscara de linha ("sobe de dentro da linha") em vez de fade.
- Transição de texto para texto por empurrão, com a palavra seguinte entrando enquanto a anterior sai.

**Truques técnicos**
1. **Reveal por máscara de linha.**
   - `yPercent` de 100 → 0 dentro de um container com `overflow:hidden`, em 350–500 ms, com `expo.out` ou `power4.out`. No AE o equivalente é um Range Selector com Offset animado e ease "Ease High".
   - Stagger de 25–40 ms por letra, ou de 60–90 ms por palavra.
   - Armadilha já registrada neste projeto: a máscara "decepa" o display. Dê 8–12% de folga vertical ao container.
2. **Hold.** A palavra precisa ficar parada no mínimo 250–400 ms para ser lida. A regra prática é 3 palavras por segundo de fala.
3. **Motion blur de verdade na saída rápida.** Obturador de 180° (0,5 quadro) na palavra que sai com velocidade maior que 60 px por quadro. No pipeline HTML do editor-video isso já existe (`obturador` no `cenas.json`).
4. **Tracking.** Bebas de display pede tracking −1% a −2%. Anime o tracking de +8% para 0 em 600 ms para dar sensação de "assentar".
5. **Área segura do Reels.** Nada crítico nos ~220 px do topo nem nos ~380 px da base (UI do app). O miolo útil é mais ou menos y 250–1500.

**Exemplos**
- Behance, *Dynamic Vertical Content: Kinetic Typography (2026)*: https://www.behance.net/gallery/253770881/Dynamic-Vertical-Content-Kinetic-Typography-(2026)
- Behance, *Kinetic Type 08* (Brandon Fretwell): https://www.behance.net/gallery/254092029/Kinetic-Type-08
- Behance, *High Retention Motion Edit: SaaS AI Podcast Visuals*: https://www.behance.net/gallery/255594921/High-Retention-Motion-Edit-SaaS-AI-Podcast-Visuals
- Tutorial: School of Motion, *Kinetic Typography in After Effects, Part 3*: https://schoolofmotion.com/blog/kinetic-typography-after-effects-part-3

### 1.3 Transições: whip, match cut, zoom through, mask reveal

| transição | o que é | receita (30 fps) |
|---|---|---|
| **Whip pan** | a câmera "chicoteia" e o borrão esconde o corte | 6–10 quadros no total (200–330 ms). Deslocamento de 1,5–3 larguras de tela com curva ease-in/ease-out simétrica (pico de velocidade no quadro do corte). Directional Blur de 60–150 px no eixo do movimento, só nos 3–4 quadros centrais. O corte fica exatamente no quadro de maior blur. Um swoosh de 250 ms no áudio. |
| **Match cut** | forma, cor ou movimento de uma cena rima com a próxima (disco pêssego → botão pêssego) | Os dois elementos na mesma posição e escala no quadro do corte. Corte no pico de velocidade, e a cena B herda a velocidade e a direção da A. |
| **Zoom through** | a câmera atravessa um elemento (a letra "O", um furo, a tela do celular) e sai na cena seguinte | Escala de 100% → 800–2000% em 400–600 ms com `expo.in`, a cena B entrando de 150% → 100% com `expo.out`. Radial ou zoom blur de 20–40 no meio. O ponto de fuga precisa ser o centro do elemento atravessado (lei registrada: "zoom pelo centro, nunca deslocamento lateral"). |
| **Mask reveal** | uma forma (retângulo, círculo, a própria forma do logo) abre e revela a cena B | Forma crescendo em 350–500 ms com `power3.inOut`. Borda com feather de 0–2 px (dura fica mais premium). Pode vir com uma "cortina" de cor da marca 60–80 ms antes da imagem. Registro: revelar, nunca dar zoom na imagem revelada. |

**Exemplos e tutoriais**
- School of Motion, *Six Essential Motion Design Transitions*: https://schoolofmotion.com/blog/six-essential-motion-design-transitions-tutorial
- School of Motion, *The Power of Match Cuts in Animation*: https://schoolofmotion.com/blog/match-cuts
- PremiumBeat, *Create Seamless Transitions Using the Whip Pan*: https://www.premiumbeat.com/blog/create-seamless-transitons-whip-pan/
- YouTube, *Seamless Whip Pan Transition Tutorial, After Effects 2026*: https://www.youtube.com/watch?v=DfQutCJ3UBc
- Peças de referência: Behance *Claude Motion Design* https://www.behance.net/gallery/254761129/Claude-Motion-Design e *n8n AI SaaS Product Video* https://www.behance.net/gallery/247536937/n8n-AI-SaaS-Product-Video

### 1.4 Gráficos 3D animados (barras e funil)

**O que caracteriza**
- Barras extrudadas com bevel arredondado no mesmo material "clay" de 1.1.
- Câmera em ¾ (15–25° de elevação) que faz um dolly lento durante o crescimento.
- Número contando junto com a barra, em Bebas.
- Funil feito de discos ou anéis empilhados que afinam, com "bolinhas" (leads) caindo por dentro. Isso junta este estilo com a física de 1.5.

**Truques técnicos**
1. **Crescimento de barra.**
   - Escala Y a partir da base (âncora na base!) de 0 → 100% em 600–900 ms com `power3.out`, com stagger de 80–120 ms entre barras.
   - Um overshoot de 2–4% na maior dá peso.
2. **Contador.** O número sobe com a mesma curva da barra e arredonda a cada quadro. Termine a contagem 1–2 quadros depois da barra assentar.
3. **Câmera.** Dolly de 3–6% de aproximação ao longo de toda a cena, com curva linear ou `sine.inOut`. Câmera parada deixa o gráfico com cara de PowerPoint.
4. **Sombra de contato no "chão"** e AO entre barras vizinhas. Sem isso as barras flutuam.
5. **Destaque.** Todas as barras em creme ou café claro e só a barra do cliente de IA em pêssego, que entra por último.

**Exemplos**
- Behance, *MIXED SIGNALS* (Lai Tze Ho, peça 3D com gráficos): https://www.behance.net/gallery/255506593/MIXED-SIGNALS
- Behance, *WISE: 3D Motion design*: https://www.behance.net/gallery/255738005/WISE-3D-Motion-design
- Behance, *3D Fintech Creatives: 3D illustrations and animation*: https://www.behance.net/gallery/238001849/3D-Fintech-Creatives-3D-illustrations-and-animation
- Técnica no AE: ProVideo Coalition, *Charts and graphs in After Effects*: https://www.provideocoalition.com/charts-and-graphs-in-after-effects/
- Garimpo: https://dribbble.com/search/bar-graph-3d e https://www.behance.net/search/projects/animated%20graphs

### 1.5 Física: bolinha caindo, squash & stretch

**O que caracteriza.** O objeto acelera na queda, deforma no impacto (squash) e se alonga na velocidade (stretch). O volume se conserva: se Y cai para 70%, X sobe para ~130%. Cada quique tem mais ou menos 55–65% da altura do anterior e fica mais curto.

**Truques técnicos**
1. **Tempo da queda.**
   - De 1600 px de altura em 30 fps, a queda "real" leva cerca de 12–14 quadros (400–470 ms).
   - Use ease-in na descida (gravidade), e o contato fica em 1 quadro só.
   - A subida é ease-out. O topo do quique é o único ponto com ease suave dos dois lados.
2. **Squash no quadro do contato.** Escala (130%, 70%) com âncora na base, durando 1–2 quadros. O stretch vem 1–2 quadros antes e depois do contato: (85%, 118%) orientado na direção da velocidade.
3. **Decaimento.** 3–4 quiques no total, cada um com ~60% da altura e ~75% da duração do anterior.
4. **A sombra de contato "respira".** A sombra no chão fica menor e mais escura quando a bola chega perto, e maior, mais clara e mais desfocada quando a bola sobe. Anime opacidade de 80% → 25% e escala de 60% → 140% atreladas à altura.
5. **Simulação em vez de keyframe:** física real (Rapier em JS, Newton/Bullet no C4D ou Blender) quando há muitas bolinhas, como no funil. Use passo fixo (1/120 s) para ser determinístico quadro a quadro.

**Exemplos e tutoriais**
- School of Motion, *Squash and Stretch in After Effects*: https://schoolofmotion.com/blog/squash-stretch-after-effects
- YouTube (Jake in Motion), *EASILY add Squash and Stretch*: https://www.youtube.com/watch?v=nFNNwRV0p4w
- Dribbble, *Map pin animation* (Volorf, squash clássico): https://dribbble.com/shots/3563250-Map-pin-animation
- Garimpo: https://dribbble.com/search/squash-and-stretch

### 1.6 Referência rápida de curvas

| uso | GSAP | AE (influência de velocidade) | duração típica |
|---|---|---|---|
| entrar e assentar | `expo.out` / `power4.out` | saída 0% / entrada 85–95% | 350–600 ms |
| overshoot (ícone, botão) | `back.out(1.4–1.8)` | keyframe extra a 105–110% | 320–450 ms |
| sair rápido | `power3.in` | saída 70–80% / entrada 0% | 200–300 ms |
| câmera lenta contínua | `sine.inOut` ou linear | 33/33 | cena inteira |
| whip e zoom through | `expo.inOut` | 90/90 | 200–600 ms |

Visualizar e comparar curvas: https://easings.net · https://cubic-bezier.com · https://gsap.com/docs/v3/Eases/

### 1.7 O que dá para fazer em HTML/Three.js renderizado quadro a quadro, e o que exige After Effects ou C4D

O `editor-video` já renderiza página → PNG com alfa quadro a quadro (Playwright + GSAP) e monta no ffmpeg. Por isso o custo marginal de fazer em HTML é baixo.

**Dá bem em HTML/Three.js, quadro a quadro:**
- **Toda a kinetic typography** (1.2), máscaras, stagger, tracking, motion blur por obturador (já implementado), mask reveal e match cut 2D.
- **Ícone clay em 3D real com Three.js.**
  - `MeshPhysicalMaterial` (roughness ~0,6, clearcoat ~0,2) com HDRI do Poly Haven como `environment`.
  - Sombra de contato com a técnica do exemplo oficial https://threejs.org/examples/webgl_shadow_contact.html ou `ContactShadows` do drei: https://drei.docs.pmnd.rs/staging/contact-shadows
  - Profundidade de campo com BokehPass (https://threejs.org/examples/webgl_postprocessing_dof2.html) ou com a lib postprocessing (https://github.com/pmndrs/postprocessing).
  - Soft shadows: https://sbcode.net/threejs/soft-shadows/
- **Barras e funil 3D:** geometria simples (`RoundedBoxGeometry`, `CylinderGeometry`) e câmera animada por GSAP.
- **Física determinística** com Rapier (https://rapier.rs, React: https://github.com/pmndrs/react-three-rapier), avançando o mundo com passo fixo por quadro renderizado.
- **Lottie** (lottie-web, https://github.com/airbnb/lottie-web) posicionado por `goToAndStop(frame, true)` a cada quadro.

**Condição para funcionar:** o relógio tem que ser seu. Nada de `requestAnimationFrame` nem `Date.now()` no render. Faça `gsap.ticker.lagSmoothing(0)` e uma timeline pausada em `tl.seek(t)`, `renderer.render()` por quadro, e captura do canvas (`preserveDrawingBuffer: true`). Alternativas prontas: CCapture.js (https://github.com/spite/ccapture.js), Remotion (https://www.remotion.dev; gratuito para pessoa física e empresa com até 3 funcionários, acima disso licença paga) e Theatre.js (https://www.theatrejs.com) como editor de keyframes para Three.js.

**Exige, ou fica muito melhor em, After Effects, C4D ou Blender:**
- **Render de qualidade de estúdio:** path tracing com GI, AO real, sombras de área físicas, subsurface no "clay", cáusticas em vidro. Three.js faz rasterização. Com HDRI e AO fica bom, mas o "clay de Behance" normalmente sai de Redshift, Octane ou Cycles (C4D: https://maxon.net/en/cinema-4d · Blender, gratuito: https://www.blender.org).
- **Simulações pesadas:** tecido, fluido, soft body, milhares de corpos com colisão fina.
- **Trabalho sobre footage:** rastreio de câmera (3D Camera Tracker), rotoscopia (Roto Brush), chave, estabilização, time remap com fluxo óptico e aplicação de grão de filme. Parte disso o pipeline atual já resolve fora do AE, mas o AE é mais direto.
- **Efeitos de plugin do AE:** Directional/CC Radial Blur calibrados, Glow, Displacement, Echo, Motion Tile.
- **Texto 3D extrudado** com bevel e luz, se não quiser modelar em Three.js (`TextGeometry` com bevel resolve casos simples). No AE são os renderers 3D da comp (Parte 3e).

Regra prática: **tipografia, UI, gráfico 2D e ícone 3D "limpo" em HTML/Three.js; 3D de estúdio em Blender/C4D; composição sobre vídeo e efeitos no AE ou no ffmpeg.**

---

## Parte 2: assets gratuitos ou licenciáveis

| fonte | o que tem | licença | uso comercial em anúncio? | atribuição |
|---|---|---|---|---|
| **3dicons** · https://3dicons.co | 1.400+ renders de 200+ ícones 3D (várias cores e ângulos) + arquivo Figma | CC0 | **sim** | não |
| **IconScout 3D** · https://iconscout.com/3d-illustrations (403-bot) · licença: https://iconscout.com/licenses (403-bot) | ícones e ilustrações 3D em PNG e glTF, grátis e premium | IconScout License: free e premium sem atribuição obrigatória; proíbe revender ou republicar o arquivo | **sim** | não obrigatória |
| **Spline Community** · https://community.spline.design | cenas 3D remixáveis (ícones, objetos, cenas clay) | **CC BY 4.0**, segundo a doc oficial: https://docs.spline.design/doc/community-platform/docSaqY7mlFz (fontes de terceiros dizem CC0; vale a doc) | **sim** | **sim**: creditar o autor |
| **Poly Haven** · https://polyhaven.com/hdris · https://polyhaven.com/license | HDRIs, texturas PBR, modelos | CC0 | **sim** | não |
| **ambientCG** · https://ambientcg.com | texturas PBR, HDRIs | CC0 | **sim** | não |
| **Sketchfab** · https://sketchfab.com/features/free-3d-models · https://sketchfab.com/licenses | modelos 3D; os gratuitos vêm em CC0, CC BY, BY-SA, BY-ND, BY-NC | depende do modelo. Filtre por "Downloadable" + licença. A loja tem Standard (comercial) e Editorial (proíbe uso promocional) | CC0 e CC BY: **sim** · BY-NC e Editorial: **não** | CC BY: **sim** |
| **Poly Pizza** · https://poly.pizza | modelos low-poly | a maioria CC0, alguns CC BY (ver cada um) | **sim** | conforme o modelo |
| **Quaternius** · https://quaternius.com | packs de modelos low-poly | CC0 | **sim** | não |
| **LottieFiles (free)** · https://lottiefiles.com/free-animations (403-bot) · FAQ: https://help.lottiefiles.com/hc/en-us/articles/45243303062681-Commercial-Use-Attribution | animações Lottie/JSON | Lottie Simple License: pode modificar e usar comercialmente; proíbe montar serviço concorrente | **sim** | não obrigatória |
| **Kenney** · https://kenney.nl/assets/interface-sounds · https://kenney.nl/assets/ui-audio | ~100 sons de interface (clique, toggle, confirmação) | CC0 | **sim** | não |
| **Mixkit SFX** · https://mixkit.co/free-sound-effects/ · https://mixkit.co/license/ | efeitos (whoosh, swoosh, pop, UI) | Mixkit Sound Effects Free License: comercial, inclusive anúncio, sem atribuição. **Atenção:** itens marcados como "Restricted" têm outra regra | **sim** (se "Free") | não |
| **Pixabay Sound Effects** · https://pixabay.com/sound-effects/ (403-bot) | 130 mil+ efeitos | Pixabay Content License: comercial sem atribuição. Não vale para conteúdo com marca registrada nem para revender o arquivo solto | **sim** | não |
| **Freesound** · https://freesound.org/help/faq/ | efeitos gravados | por som: CC0 (livre), CC BY (comercial com crédito), CC BY-NC e Sampling+ (**proíbem** comercial) | só CC0 e CC BY | CC BY: **sim** |

**Observações para o cliente de IA**
- Ícone 3D pronto quase nunca sai na paleta café/pêssego. Prefira recolorir no 3D (Spline, Blender) ou usar o render como forma de referência. Pela regra do workspace ("nada inventado de cabeça"), forma e textura vêm dessas fontes, com licença anotada.
- **Guarde o link e a licença de cada asset usado** num `LICENCAS.md` do projeto. Os CC BY exigem o crédito em algum lugar (descrição do anúncio ou página).
- As fontes Bebas Neue e Montserrat são Google Fonts (OFL), com uso comercial livre. **Não estão instaladas no sistema do Mac** (`~/Library/Fonts` e `/Library/Fonts` não têm nenhuma das duas). O AE só enxerga fonte instalada no sistema ou ativada pelo Adobe Fonts.

---

## Parte 3: controlar o After Effects 2026 pelo terminal ou por uma IA, no Mac

O que foi conferido na máquina:
- `/Applications/Adobe After Effects 2026/Adobe After Effects 2026.app`
- `aerender` versão **26.5x89**, na mesma pasta
- A instalação está em **português**, o que muda nome de menu e de template.
- O dicionário AppleScript do app (`Contents/Resources/ae.sdef`) expõe exatamente dois comandos:
  - `DoScriptFile <arquivo> [override bool]` → texto
  - `DoScript <texto> [override bool]` → texto

### (a) ExtendScript .jsx via `osascript`

**Rodar um arquivo:**
```bash
osascript -e 'with timeout of 3600 seconds' \
  -e 'tell application "Adobe After Effects 2026" to DoScriptFile (POSIX file "<oficina>/ae/cria-comp.jsx")' \
  -e 'end timeout'
```

**Rodar texto.** O servidor MCP kumoproductions usa esta forma, que evita a conversão de caminho:
```bash
osascript -e 'tell application "Adobe After Effects 2026" to DoScript "$.evalFile(\"/caminho/script.jsx\")"'
```

- O **valor da última expressão** do .jsx volta como texto no stdout do `osascript`. É assim que se devolve JSON para a IA: termine o script com a string JSON.
- O `with timeout` importa: o timeout padrão do AppleScript é 2 min, e o `DoScript` bloqueia até o script acabar.
- O `osascript` sai com erro **-1743 ("Not authorized to send Apple events")** quando falta a permissão de Automação. Isso ajuda a diagnosticar.
- O AE roda um script por vez. Um diálogo modal aberto no AE trava a chamada.
- Doc oficial dos exemplos AppleScript: https://ae-scripting.docsforadobe.dev/introduction/overview/

**Duas permissões para ligar (cliques)**
1. **No AE:** *After Effects › Configurações › Script e expressões ›* marcar **"Permitir que scripts gravem arquivos e acessem a rede"**. Em inglês: *Settings › Scripting & Expressions › Allow Scripts to Write Files and Access Network*. Sem isso o script não grava o JSON nem o render. Doc Adobe: https://helpx.adobe.com/after-effects/using/scripts.html (403-bot).
2. **No macOS:** na primeira chamada aparece o aviso "*Terminal* quer controlar *Adobe After Effects 2026*" → **OK**. Se foi negado, ou para conferir: *Ajustes do Sistema › Privacidade e Segurança › Automação ›* ligar **Adobe After Effects 2026** sob o app que dispara o comando (Terminal, iTerm, Ghostty, VS Code ou o app do Claude). Cada app hospedeiro pede a sua permissão.

### (b) `aerender`

```bash
AE="/Applications/Adobe After Effects 2026/aerender"
"$AE" -project "/…/exemplo-reel.aep" -comp "REEL 1080x1920" \
      -RStemplate "Best Settings" \
      -OMtemplate "H.264 - Match Render Settings - 15 Mbps" \
      -output "/…/saida/reel.mp4" -v ERRORS_AND_PROGRESS
```

Flags confirmadas no `-help` local:
- `-project`, `-comp`, `-rqindex`
- `-RStemplate`, `-OMtemplate`, `-renderSettings`, `-outputSettings`
- `-output`, `-s`, `-e`, `-i`
- `-mem_usage`, `-mfr`, `-reuse`, `-log`, `-v`, `-close`, `-sound`
- `-continueOnMissingFootage`, `-teamproject`

Cuidados:
- `-reuse` usa o AE já aberto. Sem ele, o `aerender` abre uma instância nova e fecha no fim.
- **Os nomes de template são localizados.** Numa instalação em português o template H.264 pode ter outro nome. Liste os nomes reais por script, com `app.project.renderQueue.item(1).outputModule(1).templates`, ou renderize em ProRes/PNG e converta no ffmpeg, que é o que o `editor-video` já faz. O preset H.264 no Render Queue existe desde o AE 2023 (5, 15 e 40 Mbps).
- Doc: https://helpx.adobe.com/after-effects/using/automated-rendering-network-rendering.html (403-bot).

### (c) Servidores MCP para After Effects no GitHub

Estrelas e último push lidos da API do GitHub em 28/09/2026. Todos têm licença MIT.

| repo | estrelas · último push | como fala com o AE | funciona no Mac? | destaque |
|---|---|---|---|---|
| **kumoproductions/mcp-aftereffects** · https://github.com/kumoproductions/mcp-aftereffects | 71 · 28/09/2026 | **sem painel**: `osascript` → `DoScript`, o mesmo mecanismo do item (a) | **sim** (AE 2024–2026, Node 24+) | `claude mcp add aftereffects -- npx -y @kumoproductions/mcp-aftereffects`. Tem **`ae_project_export_json` / `ae_project_import_json`** (projeto inteiro com camadas, keyframes com ease, efeitos, shapes, markers), render de quadro para PNG e ExtendScript arbitrário opcional. É o mais alinhado ao pedido. |
| **Engine-Room-Games/after-effects-mcp** · https://github.com/Engine-Room-Games/after-effects-mcp | 23 · 15/09/2026 | painel instalado pela própria ferramenta | **sim**, build macOS assinada e notarizada; **exige AE 2026** | 76 ferramentas + `run_jsx`. Instalação de um clique (`.mcpb`) no Claude Desktop ou `/plugin install after-effects@engine-room` no Claude Code. |
| **Dakkshin/after-effects-mcp** · https://github.com/Dakkshin/after-effects-mcp | 671 · 01/04/2026 | painel ScriptUI (`Janela › mcp-bridge-auto.jsx`) que consulta uma pasta de comandos | sim | O mais popular e origem de vários forks, mas parado desde abril. |
| **a-y-ibrahim/after-effects-mcp** · https://github.com/a-y-ibrahim/after-effects-mcp | 19 · 19/09/2026 | fork do Dakkshin (mesmo painel) | sim | 57 ferramentas. **`see-frame`, `contact-sheet`, `match-reference`** (a IA "vê" o quadro), câmeras, máscaras, render em segundo plano, `execute-script`. |
| **VolksRat71/after-effects-mcp-vision** · https://github.com/VolksRat71/after-effects-mcp-vision | 5 · 25/09/2026 | instalador .dmg, sem painel | sim (AE 2022+) | 16 ferramentas que constroem na sessão e depois olham o resultado. |
| **ishu86/after-effects-mcp** · https://github.com/ishu86/after-effects-mcp | 34 · 28/07/2026 | extensão CEP (`./scripts/install-cep.sh`) | sim | 70+ ferramentas (efeitos, expressões). |
| **JUNKDOGE-JOE/after-effects-mcp** · https://github.com/JUNKDOGE-JOE/after-effects-mcp | 75 · 23/09/2026 | ZXP CEP + plug-in nativo; o painel serve MCP em `http://127.0.0.1:11488/mcp` | sim (no Mac precisa de `opencode` no PATH para parte das funções) | Mais complexo de instalar. |
| **Arman-Luthra/aftr** · https://github.com/Arman-Luthra/aftr | 22 · 13/07/2026 | painel CEP + WebSocket + servidor MCP | sim (AE 2024–2026, Node 18+, ffmpeg) | Pipeline "renderiza, revisa, corrige" e simulador que testa JSX sem o AE. |

**Recomendação:** começar pelo **kumoproductions**, que não instala nada dentro do AE, usa as mesmas duas permissões do item (a), exporta o projeto para JSON e está ativo. Como segunda opção, se a IA precisar "ver" o quadro com frequência, o **a-y-ibrahim** ou o **Engine-Room-Games**.

### (d) Extensões CEP e UXP

- **CEP** (painel HTML + Node dentro do AE, que chama ExtendScript) continua sendo a via de painel no AE 2026.
  - Recursos oficiais: https://github.com/Adobe-CEP/CEP-Resources
  - Boilerplate moderno (Vite/React): https://github.com/hyperbrew/bolt-cep
  - Painel não assinado exige ligar o *PlayerDebugMode* do CEP (os instaladores dos MCPs acima fazem isso).
- **UXP no After Effects** ainda não tem painel público estável. O Premiere já migrou para UXP em 2026. Para o AE, a Adobe começou a publicar a documentação da API em https://github.com/AdobeDocs/uxp-after-effects. Uma nota de status de terceiros (abril/2026) diz que os painéis UXP do AE ainda não saíram: https://github.com/pushREC/after-effects-sdk-kb/blob/main/scripting/UXP-STATUS-NOTE.md
- Na prática, para automação por IA hoje, **ExtendScript via `osascript` já basta** e dispensa painel.

### (e) Exportar a estrutura de um .aep para JSON, e criar coisas por script

**API de referência** (docsforadobe, espelho comunitário da doc oficial):
- Projeto e comp: https://ae-scripting.docsforadobe.dev/item/compitem/
- Camadas: https://ae-scripting.docsforadobe.dev/layer/layercollection/
- Keyframes, interpolação e ease: https://ae-scripting.docsforadobe.dev/property/property/ e https://ae-scripting.docsforadobe.dev/other/keyframeease/
- Texto: https://ae-scripting.docsforadobe.dev/text/textdocument/
- Expressões: https://ae-expressions.docsforadobe.dev/

**Métodos que importam para "ler a animação":**
- `prop.numKeys`, `prop.keyTime(k)`, `prop.keyValue(k)`
- `prop.keyInInterpolationType(k)` / `keyOutInterpolationType(k)`, que devolvem LINEAR, BEZIER ou HOLD
- `prop.keyInTemporalEase(k)` / `keyOutTemporalEase(k)` → array de `KeyframeEase {speed, influence}`, um por dimensão. É a curva do Graph Editor em forma de número.
- `keyInSpatialTangent` / `keyOutSpatialTangent` (caminho de movimento)
- `prop.expression`, `prop.expressionEnabled`
- Câmera: `layer instanceof CameraLayer`, `layer.property("ADBE Camera Options Group")` (zoom, foco, abertura, blur), `transform.pointOfInterest`, `position`, `orientation`, `xRotation`…

**Para escrever:**
- `setValueAtTime`, `setInterpolationTypeAtKey`, `setTemporalEaseAtKey(k, [new KeyframeEase(0, 85)], …)`

**Exportador mínimo (ES3, sem dependências).** O ExtendScript não tem `JSON` nativo, por isso o serializador vai junto. O exportador do kumoproductions (`jsx/export.jsx`) é uma versão completa disto.

```js
// exporta-aep.jsx: percorre a comp ativa e devolve JSON (e grava em disco)
(function () {
  function esc(s){return String(s).replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\n/g,"\\n").replace(/\r/g,"\\r");}
  function ser(v){
    if (v===null||v===undefined) return "null";
    if (typeof v==="number"||typeof v==="boolean") return String(v);
    if (typeof v==="string") return '"'+esc(v)+'"';
    if (v instanceof Array){var a=[];for(var i=0;i<v.length;i++)a.push(ser(v[i]));return "["+a.join(",")+"]";}
    if (v instanceof KeyframeEase) return '{"speed":'+v.speed+',"influence":'+v.influence+'}';
    if (v instanceof TextDocument) return '{"text":'+ser(v.text)+',"font":'+ser(v.font)+',"fontSize":'+v.fontSize+'}';
    var o=[];try{for(var k in v){if(v.hasOwnProperty(k))o.push('"'+esc(k)+'":'+ser(v[k]));}}catch(e){return '"'+esc(v.toString())+'"';}return "{"+o.join(",")+"}";
  }
  function interp(t){return t===KeyframeInterpolationType.HOLD?"hold":t===KeyframeInterpolationType.LINEAR?"linear":"bezier";}
  function walk(group){                       // recursivo: só propriedades animadas ou com expressão
    var out=[];
    for (var i=1;i<=group.numProperties;i++){
      var p=group.property(i);
      if (p.propertyType===PropertyType.PROPERTY){
        if (!p.isTimeVarying) continue;
        var keys=[];
        for (var k=1;k<=p.numKeys;k++){
          var key={t:p.keyTime(k), v:p.keyValue(k), inI:interp(p.keyInInterpolationType(k)), outI:interp(p.keyOutInterpolationType(k))};
          try{ key.inEase=p.keyInTemporalEase(k); key.outEase=p.keyOutTemporalEase(k);}catch(e){}
          keys.push(key);
        }
        out.push({name:p.name, match:p.matchName, expr:(p.expressionEnabled?p.expression:null), keys:keys});
      } else {
        var kids=walk(p); if (kids.length) out.push({name:p.name, match:p.matchName, props:kids});
      }
    }
    return out;
  }
  var comp=app.project.activeItem;
  if (!(comp instanceof CompItem)) return '{"erro":"abra uma comp"}';
  var doc={name:comp.name,w:comp.width,h:comp.height,fps:comp.frameRate,dur:comp.duration,renderer:comp.renderer,layers:[]};
  for (var i=1;i<=comp.numLayers;i++){
    var L=comp.layer(i);
    doc.layers.push({i:i,name:L.name,type:(L instanceof CameraLayer?"camera":L instanceof LightLayer?"light":L instanceof TextLayer?"text":L instanceof ShapeLayer?"shape":"av"),
      inPoint:L.inPoint,outPoint:L.outPoint,threeD:(L.threeDLayer===true),parent:(L.parent?L.parent.index:null),props:walk(L)});
  }
  var json=ser(doc);
  var f=new File(Folder.desktop.fsName+"/"+comp.name+".json"); f.encoding="UTF-8"; f.open("w"); f.write(json); f.close(); // exige a preferência de gravar arquivos
  return json;   // volta no stdout do osascript
})();
```

**Criar texto 3D por script.**
- `layer.threeDLayer = true` põe o texto em 3D; `layer.threeDPerChar = true` põe cada letra em 3D, para animar letra por letra em Z.
- Para extrusão com bevel, mude o renderer da comp. Leia `comp.renderers` para ver os nomes disponíveis e atribua `comp.renderer`. O match name interno do Cinema 4D renderer é `ADBE Ernst`, mas confira na lista em vez de fixar no código.
- Depois ajuste `layer.property("ADBE Extrsn Options Group").property("ADBE Extrsn Depth")` e `("ADBE Bevel Depth")`, match names confirmados na doc de match names de camada 3D.
- Câmera: `comp.layers.addCamera("CAM", [540, 960])`.

### Passo a passo mínimo do usuário

1. Abrir o After Effects 2026 com um projeto qualquer (pode ser vazio) e fechar diálogos de boas-vindas.
2. *After Effects › Configurações › Script e expressões ›* marcar **"Permitir que scripts gravem arquivos e acessem a rede"**.
3. Instalar **Bebas Neue** e **Montserrat** no sistema: baixar do Google Fonts, dar dois cliques e "Instalar", ou ativar pelo Adobe Fonts. Depois reiniciar o AE.
4. No Terminal (ou no app onde a IA roda), rodar o `osascript` do exemplo abaixo. Quando o macOS perguntar "*Terminal* quer controlar *Adobe After Effects 2026*", clicar **OK**. Se foi negado antes: *Ajustes do Sistema › Privacidade e Segurança › Automação ›* ligar o AE sob o Terminal.
5. Opcional (MCP): `claude mcp add aftereffects -- npx -y @kumoproductions/mcp-aftereffects` e reiniciar o Claude Code. Usa as mesmas permissões dos passos 2 e 4.

### Exemplo: comp 1080×1920 com texto animado

Salve como `<oficina>/ae/cria-comp.jsx`:

```js
// cria-comp.jsx: comp de reel exemplo com título em Bebas subindo com overshoot e stagger
(function () {
  app.beginUndoGroup("exemplo: cria comp");
  var proj = app.project || app.newProject();

  function hex(h){ return [parseInt(h.substr(1,2),16)/255, parseInt(h.substr(3,2),16)/255, parseInt(h.substr(5,2),16)/255]; }
  var CAFE = hex("#21140F"), PESSEGO = hex("#F0A47F");

  // 1080x1920, pixel quadrado, 6 s, 30 fps
  var comp = proj.items.addComp("REEL exemplo 1080x1920", 1080, 1920, 1, 6, 30);
  comp.bgColor = CAFE;
  comp.motionBlur = true;
  comp.shutterAngle = 180;

  // fundo café sólido (o bgColor não sai no render com alfa)
  comp.layers.addSolid(CAFE, "fundo", 1080, 1920, 1, 6).moveToEnd();

  // texto
  var t = comp.layers.addText("IA QUE VENDE");
  var src = t.property("ADBE Text Properties").property("ADBE Text Document");
  var doc = src.value;
  doc.font = "BebasNeue-Regular";          // nome PostScript; se não estiver instalada o AE substitui
  doc.fontSize = 220;
  doc.fillColor = [1, 1, 1];               // texto branco
  doc.applyStroke = false;
  doc.justification = ParagraphJustification.CENTER_JUSTIFY;
  doc.tracking = -10;
  src.setValue(doc);

  // uma palavra em pêssego como destaque: faz uma cópia só com "VENDE"
  var t2 = t.duplicate();
  var d2 = t2.property("ADBE Text Properties").property("ADBE Text Document").value;
  d2.text = "VENDE"; d2.fillColor = PESSEGO;
  t2.property("ADBE Text Properties").property("ADBE Text Document").setValue(d2);
  var d1 = src.value; d1.text = "IA QUE"; src.setValue(d1);

  function anima(layer, y, atraso) {
    var pos = layer.property("ADBE Transform Group").property("ADBE Position");
    var sca = layer.property("ADBE Transform Group").property("ADBE Scale");
    var opa = layer.property("ADBE Transform Group").property("ADBE Opacity");
    var t0 = 0.3 + atraso;
    // sobe 180 px em 0,45 s com ease-out forte (≈ expo.out)
    pos.setValueAtTime(t0,        [540, y + 180]);
    pos.setValueAtTime(t0 + 0.45, [540, y]);
    pos.setTemporalEaseAtKey(1, [new KeyframeEase(0, 33)], [new KeyframeEase(0, 20)]);
    pos.setTemporalEaseAtKey(2, [new KeyframeEase(0, 90)], [new KeyframeEase(0, 33)]);
    // overshoot de escala: 92 → 104 → 100
    sca.setValueAtTime(t0,        [92, 92]);
    sca.setValueAtTime(t0 + 0.30, [104, 104]);
    sca.setValueAtTime(t0 + 0.50, [100, 100]);
    for (var k = 1; k <= 3; k++) sca.setTemporalEaseAtKey(k, [new KeyframeEase(0, 70),new KeyframeEase(0, 70),new KeyframeEase(0, 70)]);
    opa.setValueAtTime(t0, 0);
    opa.setValueAtTime(t0 + 0.12, 100);
    layer.motionBlur = true;
    // Para o "sobe de dentro da linha" de verdade: um retângulo parado (shape layer) acima do texto,
    // usado como track matte alfa (layer.setTrackMatte(retangulo, TrackMatteType.ALPHA), AE 2023+).
    // Máscara na própria camada de texto não serve: anda junto com o texto.
  }
  anima(t, 900, 0);
  anima(t2, 1120, 0.09);                    // stagger de 90 ms

  comp.openInViewer();
  app.endUndoGroup();
  return "ok: " + comp.name;                // volta no stdout do osascript
})();
```

Rodar:
```bash
osascript -e 'with timeout of 600 seconds' \
  -e 'tell application "Adobe After Effects 2026" to DoScriptFile (POSIX file "<oficina>/ae/cria-comp.jsx")' \
  -e 'end timeout'
```

Depois, para exportar essa comp: salvar o projeto (`app.project.save(new File("/…/exemplo-reel.aep"))` ou Cmd+S) e usar o `aerender` do item (b).

Este script não foi executado nesta pesquisa (a ordem era não instalar nada nem mexer no AE). As chamadas usadas estão todas na doc da API citada acima. Rode primeiro num projeto vazio.
