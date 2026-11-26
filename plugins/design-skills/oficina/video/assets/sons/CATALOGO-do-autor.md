# Catálogo de efeitos sonoros

91 sons em `biblioteca/<categoria>/`. Todos em WAV 48 kHz / 24-bit, silêncio inicial aparado, pico normalizado em −6 dBFS (sem limiter). Mono quando a fonte é mono (ou L=R).

**Nota 0–100 (suave + qualidade):** parte de 100 e desconta amostras clipadas (|x| ≥ 0,99), true peak acima de −1 dBTP na origem, energia acima de 6 kHz (aspereza) e centróide alto, compressão com perda (mp3 ≤128 kb/s; recorte de gravação de tela AAC ~120 kb/s = −15), ruído de fundo, crista baixa e cauda cortada. **evitar** = estourado (topo plano de clip, ≥50 amostras clipadas ou true peak > +0,5 dBTP), áspero (≥60% da energia acima de 6 kHz) ou nota < 50.

Medidas completas de cada som (pico, true peak, LUFS integrada/curta/momentânea, crista, centróide, % > 6 kHz, ruído) em `catalogo.json`.

## Top 3 por categoria

| categoria | 1º | 2º | 3º |
|---|---|---|---|
| whoosh (9) | `swoosh-vento-suave` (100) | `swoosh-universfield` (99) | `woosh-bass-3` (99) |
| clique (20) | `clique-tech-v3` (99) | `morse` (99) | `screen-capture` (99) |
| pop (7) | `bottle` (99) | `pop` (99) | `pop-brilhante` (87) |
| notificacao (15) | `blow` (100) | `hero` (100) | `notificacao-minimal-suave` (100) |
| erro (8) | `alerta-aviso-suave` (100) | `erro-suave-v2` (100) | `funk` (100) |
| impacto (3) | `impacto-grave-zumbido` (94) | `pulsos-graves` (94) | — |
| texto (4) | `texto-22-loop` (99) | `texto-sutil-v2` (99) | `texto-23-loop` (98) |
| sino (4) | `glass` (99) | `ping` (99) | `sino-1` (91) |
| riser (1) | `reverb-agudo-esticado` (94) | — | — |
| digital (11) | `beep-processo-minimal` (90) | `essential-ui-dissolve` (74) | `essential-data-load` (73) |
| papel (6) | `empty-trash` (98) | `drag-to-trash` (96) | `drag-to-trash-glade` (83) |
| ambiente (3) | `loop-game-energetico-v2` (92) | — | — |

## Todos os sons

### whoosh (9)

| nota | arquivo | dur. (s) | uso | TP origem | clip | >6k | origem | obs |
|---:|---|---:|---|---:|---:|---:|---|---|
| 100 | `swoosh-vento-suave.wav` | 1.60 | troca de tela | -1.2 | 0 | 0% | pasta · UIMvmt-A_soft_wind_swoosh_s-Elevenlabs.wav |  |
| 99 | `swoosh-universfield.wav` | 1.37 | troca de tela | -3.3 | 0 | 0% | pasta · universfield-swoosh-024-454862.mp3 |  |
| 99 | `woosh-bass-3.wav` | 4.91 | transição com peso | -1.6 | 0 | 0% | pasta · Woosh Bass 3.mp3 |  |
| 94 | `whoosh-abafado-grave.wav` | 4.26 | transição grave | -1.9 | 0 | 0% | pasta · Whoosh Abafado Grave_byEditorPro.mp3 |  |
| 93 | `woosh-bass-4.wav` | 2.07 | transição com peso | -0.1 | 0 | 0% | pasta · Woosh Bass 4.mp3 |  |
| 64 | `whoosh-suave-3s.wav` | 1.68 | transição lenta | +0.0 | 204 | 0% | pasta · WHSH-Soft_3-second_minima-Elevenlabs.wav | **EVITAR**: estourado (204 amostras clipadas, 3 topos planos) |
| 64 | `whoosh-zoom-blur.wav` | 1.00 | zoom/transição | +0.0 | 193 | 0% | pasta · WHSH-Smooth_zoom-blur_tra-Elevenlabs.wav | **EVITAR**: estourado (193 amostras clipadas, 8 topos planos) |
| 36 | `sopro-ar-rapido.wav` | 1.00 | troca de tela rápida | -1.2 | 0 | 89% | pasta · UIMvmt-A_quick_sound,_air_s-Elevenlabs.wav | **EVITAR**: áspero (89% acima de 6 kHz) |
| 33 | `sfx1-whoosh.wav` | 1.18 | troca de tela | +0.8 | 921 | 0% | grav. SFX Part 1 · “WHOOSH” 9.32–10.49s | **EVITAR**: estourado (921 amostras clipadas, 29 topos planos) |

### clique (20)

| nota | arquivo | dur. (s) | uso | TP origem | clip | >6k | origem | obs |
|---:|---|---:|---|---:|---:|---:|---|---|
| 99 | `clique-tech-v3.wav` | 2.00 | clique no botão | -2.8 | 0 | 0% | pasta · UIClick-Style_Clean,_tech-in-Elevenlabs.wav |  |
| 99 | `morse.wav` | 0.48 | clique/tique | -8.5 | 0 | 0% | macOS · Morse.aiff |  |
| 99 | `screen-capture.wav` | 0.58 | print/foto (obturador) | -13.9 | 0 | 2% | macOS · Screen Capture.aif | original do macOS (CoreAudio SystemSounds), usado no lugar da gravação 4 |
| 97 | `clique-duplo.wav` | 0.86 | clique no botão | -1.5 | 0 | 0% | pasta · sound-effect-1865.mp3 |  |
| 95 | `clique-interface-curto.wav` | 0.07 | clique no botão | -4.0 | 0 | 1% | pasta · u_o8xh7gwsrj-app_interface_click_2-476372.mp3 |  |
| 95 | `clique-moderno-suave.wav` | 1.00 | clique no botão | -11.9 | 0 | 0% | pasta · UIClick-Modern_UI_sound,_sof-Elevenlabs.mp3 |  |
| 94 | `selecao-7.wav` | 0.20 | seleção/marcar item | -5.9 | 0 | 11% | pasta · SFX - Seleção #7.wav |  |
| 91 | `tink.wav` | 0.07 | tique leve | -8.8 | 0 | 0% | macOS · Tink.aiff |  |
| 85 | `clique-botao-crisp.wav` | 0.60 | clique no botão | -1.0 | 0 | 0% | pasta · UIClick-Short_crisp_UI_butto-Elevenlabs.wav |  |
| 69 | `clique-tech-v2.wav` | 2.00 | clique no botão | +0.0 | 85 | 0% | pasta · UIClick-Style_Clean,_tech-in-Elevenlabs (2).wav | **EVITAR**: estourado (85 amostras clipadas, 15 topos planos) |
| 66 | `clique-tech-v1.wav` | 2.00 | clique no botão | +0.0 | 151 | 0% | pasta · UIClick-Style_Clean,_tech-in-Elevenlabs (1).wav | **EVITAR**: estourado (151 amostras clipadas, 12 topos planos) |
| 56 | `selecao-14.wav` | 0.15 | seleção/marcar item | -5.0 | 0 | 69% | pasta · SFX - Seleção #14.wav | **EVITAR**: áspero (69% acima de 6 kHz) |
| 54 | `essential-ui-button.wav` | 0.61 | clique no botão | -4.9 | 0 | 53% | grav. Essential SFX · “Ul Button” 1.94–2.56s |  |
| 47 | `clique-puzzle-suave.wav` | 0.58 | encaixe/peça no lugar | -7.0 | 0 | 76% | pasta · UIClick-Smooth_UI_modern_puz-Elevenlabs.wav | **EVITAR**: áspero (76% acima de 6 kHz) |
| 44 | `selecao-5.wav` | 0.18 | seleção/marcar item | -5.3 | 0 | 91% | pasta · SFX - Seleção #5.wav | **EVITAR**: áspero (91% acima de 6 kHz) |
| 40 | `selecao-50.wav` | 0.22 | seleção/marcar item | -5.8 | 0 | 99% | pasta · SFX - Seleção #50.wav | **EVITAR**: áspero (99% acima de 6 kHz) |
| 39 | `catraca-metalica.wav` | 2.88 | roleta/contador girando | -4.0 | 0 | 87% | pasta · MECHRtch-A_large_metallic_rat-Elevenlabs.wav | **EVITAR**: áspero (87% acima de 6 kHz) |
| 11 | `essential-ui-menu.wav` | 0.34 | abrir menu | +1.0 | 2 | 67% | grav. Essential SFX · “Ul Menu” 6.47–6.81s | **EVITAR**: estourado (true peak +1.0 dBTP); áspero (67% acima de 6 kHz) |
| 0 | `sfx9-gears-2.wav` | 1.22 | engrenagem/mecanismo | +3.7 | 11 | 95% | grav. SFX Part 09 · “Gears 2” 1.26–2.48s | **EVITAR**: estourado (true peak +3.7 dBTP); áspero (95% acima de 6 kHz) |
| 0 | `sfx9-ni-soft-ui.wav` | 0.47 | clique leve | +1.1 | 3 | 87% | grav. SFX Part 09 · “NI soft Ui” 2.54–3.00s | **EVITAR**: estourado (true peak +1.1 dBTP); áspero (87% acima de 6 kHz) casamento incerto: 'NI soft Ui': rótulo aparece ~0,1 s depois do ataque; conferido pela folha |

### pop (7)

| nota | arquivo | dur. (s) | uso | TP origem | clip | >6k | origem | obs |
|---:|---|---:|---|---:|---:|---:|---|---|
| 99 | `bottle.wav` | 0.77 | elemento surgindo | -11.2 | 0 | 0% | macOS · Bottle.aiff |  |
| 99 | `pop.wav` | 0.24 | elemento surgindo | -11.1 | 0 | 0% | macOS · Pop.aiff |  |
| 87 | `pop-brilhante.wav` | 1.00 | elemento surgindo | -9.9 | 0 | 32% | pasta · UIBeep-bright_UI_pop”,_“cou-Elevenlabs.wav |  |
| 76 | `piscar.wav` | 1.36 | piscar/destaque rápido | -17.0 | 0 | 35% | pasta · UIMvmt-eyes_blink,_moment_d-Elevenlabs.wav |  |
| 55 | `pop-bolha.wav` | 1.00 | elemento surgindo | +0.0 | 35 | 0% | pasta · UIClick-Cute_bubble_pop_soun-Elevenlabs.wav | **EVITAR**: estourado (35 amostras clipadas, 3 topos planos) |
| 51 | `sfx1-pop.wav` | 0.18 | elemento surgindo | +0.1 | 21 | 0% | grav. SFX Part 1 · “POP” 8.71–8.89s | **EVITAR**: estourado (21 amostras clipadas, 6 topos planos) |
| 50 | `sfx9-ui-pop.wav` | 0.67 | elemento surgindo | +0.1 | 45 | 0% | grav. SFX Part 09 · “Ui pop” 6.57–7.23s | **EVITAR**: estourado (45 amostras clipadas, 2 topos planos) |

### notificacao (15)

| nota | arquivo | dur. (s) | uso | TP origem | clip | >6k | origem | obs |
|---:|---|---:|---|---:|---:|---:|---|---|
| 100 | `blow.wav` | 1.20 | aviso suave | -10.0 | 0 | 0% | macOS · Blow.aiff |  |
| 100 | `hero.wav` | 0.95 | conquista/sucesso | -5.4 | 0 | 0% | macOS · Hero.aiff |  |
| 100 | `notificacao-minimal-suave.wav` | 3.00 | notificação/mensagem chegando | -2.8 | 0 | 0% | pasta · UIAlert-A_soft,_minimal_UI_n-Elevenlabs.wav |  |
| 100 | `submarine.wav` | 1.06 | aviso/sonar | -8.9 | 0 | 0% | macOS · Submarine.aiff |  |
| 100 | `volume-mount.wav` | 0.99 | conectar/ativar | -19.4 | 0 | 1% | macOS · Volume Mount.aif | original do macOS (CoreAudio SystemSounds), usado no lugar da gravação 4 |
| 99 | `frog.wav` | 0.60 | aviso curto | -15.3 | 0 | 1% | macOS · Frog.aiff |  |
| 99 | `purr.wav` | 0.55 | aviso suave | -10.7 | 0 | 0% | macOS · Purr.aiff |  |
| 99 | `sosumi.wav` | 0.95 | aviso | -13.7 | 0 | 0% | macOS · Sosumi.aiff |  |
| 94 | `finalizacao-minimal.wav` | 1.00 | check/sucesso | -6.8 | 0 | 0% | pasta · UIMvmt-Minimalist_finishing-Elevenlabs.wav |  |
| 92 | `notificacao-clean-v1.wav` | 2.00 | notificação/mensagem chegando | -10.8 | 0 | 0% | pasta · UIAlert-Clean_UI_notificatio-Elevenlabs (1).wav |  |
| 85 | `alerta-arpejo-duplo.wav` | 4.00 | alerta/aviso de sistema | -5.6 | 0 | 0% | pasta · UIAlert-Purpose_Generate_a_l-Elevenlabs.mp3 |  |
| 84 | `essential-notification.wav` | 1.27 | notificação/mensagem chegando | -1.5 | 0 | 0% | grav. Essential SFX · “Notification” 0.21–1.48s |  |
| 77 | `sfx9-envoye.wav` | 0.41 | mensagem enviada | -4.5 | 0 | 0% | grav. SFX Part 09 · “envoye” 3.43–3.83s |  |
| 72 | `notificacao-clean-v2.wav` | 2.00 | notificação/mensagem chegando | +0.0 | 13 | 0% | pasta · UIAlert-Clean_UI_notificatio-Elevenlabs.wav | **EVITAR**: estourado (13 amostras clipadas, 2 topos planos) |
| 51 | `volume-mount-glade.wav` | 0.38 | conectar/ativar | +0.1 | 33 | 0% | grav. macOS · “volume_mount_glade.aif” 4.49–4.86s | **EVITAR**: estourado (33 amostras clipadas, 7 topos planos) |

### erro (8)

| nota | arquivo | dur. (s) | uso | TP origem | clip | >6k | origem | obs |
|---:|---|---:|---|---:|---:|---:|---|---|
| 100 | `alerta-aviso-suave.wav` | 2.00 | erro/risco suave | -6.5 | 0 | 0% | pasta · UIAlert-A_gentle_warning_fee-Elevenlabs.wav |  |
| 100 | `erro-suave-v2.wav` | 2.00 | erro/risco suave | -5.2 | 0 | 0% | pasta · UIAlert-Soft_error_UI_sound,-Elevenlabs.wav |  |
| 100 | `funk.wav` | 1.03 | erro/risco | -10.7 | 0 | 0% | macOS · Funk.aiff |  |
| 99 | `basso.wav` | 0.19 | erro/risco | -11.2 | 0 | 0% | macOS · Basso.aiff |  |
| 97 | `erro-suave-v1.wav` | 2.00 | erro/risco suave | -7.1 | 0 | 0% | pasta · UIAlert-Soft_error_UI_sound,-Elevenlabs (1).wav |  |
| 92 | `falha-curta-clean.wav` | 4.00 | erro/risco | -0.4 | 0 | 0% | pasta · UIAlert-Short,_clean_UI_fail-Elevenlabs.wav |  |
| 57 | `essential-system-alert.wav` | 1.23 | alerta de sistema | -0.0 | 37 | 0% | grav. Essential SFX · “System Alert” 9.06–10.29s | **EVITAR**: estourado (37 amostras clipadas, 2 topos planos) |
| 33 | `essential-failure.wav` | 1.04 | erro/risco | +0.1 | 725 | 0% | grav. Essential SFX · “Failure” 7.76–8.79s | **EVITAR**: estourado (725 amostras clipadas, 20 topos planos) |

### impacto (3)

| nota | arquivo | dur. (s) | uso | TP origem | clip | >6k | origem | obs |
|---:|---|---:|---|---:|---:|---:|---|---|
| 94 | `impacto-grave-zumbido.wav` | 2.06 | carimbo/impacto grave | -9.9 | 0 | 0% | pasta · sound-effect-3286.mp3 |  |
| 94 | `pulsos-graves.wav` | 2.06 | batida/pulso de tensão | -5.9 | 0 | 0% | pasta · sound-effect-3079.mp3 |  |
| 71 | `boom-longo-grave.wav` | 2.00 | impacto de revelação/virada | +0.0 | 50 | 0% | pasta · DSGNBoom-a_boom_long_deep_swo-Elevenlabs.wav | **EVITAR**: estourado (50 amostras clipadas, 1 topos planos) |

### texto (4)

| nota | arquivo | dur. (s) | uso | TP origem | clip | >6k | origem | obs |
|---:|---|---:|---|---:|---:|---:|---|---|
| 99 | `texto-22-loop.wav` | 10.19 | entrada de texto (loop longo) | -7.7 | 0 | 0% | pasta · SFX - Texto #22.wav |  |
| 99 | `texto-sutil-v2.wav` | 2.00 | entrada de texto | -13.3 | 0 | 3% | pasta · UIMvmt-Soft,_subtle_UI_text-Elevenlabs.wav |  |
| 98 | `texto-23-loop.wav` | 10.02 | entrada de texto (loop longo) | -9.1 | 0 | 7% | pasta · SFX - Texto #23.wav |  |
| 88 | `texto-sutil-v1.wav` | 2.00 | entrada de texto | -11.8 | 0 | 0% | pasta · UIMvmt-Soft,_subtle_UI_text-Elevenlabs (1).wav |  |

### sino (4)

| nota | arquivo | dur. (s) | uso | TP origem | clip | >6k | origem | obs |
|---:|---|---:|---|---:|---:|---:|---|---|
| 99 | `glass.wav` | 1.21 | check/sucesso | -13.6 | 0 | 3% | macOS · Glass.aiff |  |
| 99 | `ping.wav` | 0.68 | check/sucesso | -10.5 | 0 | 0% | macOS · Ping.aiff |  |
| 91 | `sino-1.wav` | 1.05 | check/sucesso | -0.2 | 0 | 2% | pasta · u_3ay6aijdt2-bell1-445873.mp3 |  |
| 78 | `sfx1-bell.wav` | 0.90 | check/sucesso | -0.3 | 0 | 1% | grav. SFX Part 1 · “BELL” 0.27–1.16s |  |

### riser (1)

| nota | arquivo | dur. (s) | uso | TP origem | clip | >6k | origem | obs |
|---:|---|---:|---|---:|---:|---:|---|---|
| 94 | `reverb-agudo-esticado.wav` | 9.81 | subida antes da revelação | -4.1 | 0 | 0% | pasta · Reverb Agudo Esticado_byEditorPro.mp3 |  |

### digital (11)

| nota | arquivo | dur. (s) | uso | TP origem | clip | >6k | origem | obs |
|---:|---|---:|---|---:|---:|---:|---|---|
| 90 | `beep-processo-minimal.wav` | 2.00 | etapa concluída/processo | -21.1 | 0 | 0% | pasta · UIBeep-A_minimal_UX_process-Elevenlabs.wav |  |
| 74 | `essential-ui-dissolve.wav` | 0.56 | dissolver/sumir elemento | -3.1 | 0 | 23% | grav. Essential SFX · “Ul Dissolve” 3.24–3.81s |  |
| 73 | `essential-data-load.wav` | 0.81 | carregando dados | -0.6 | 0 | 0% | grav. Essential SFX · “Data Load” 4.36–5.17s |  |
| 48 | `sfx9-ni-interface.wav` | 0.89 | interface/processo | +1.6 | 3 | 14% | grav. SFX Part 09 · “NI Interface” 4.20–5.08s | **EVITAR**: estourado (true peak +1.6 dBTP) |
| 46 | `sfx9-ui-6.wav` | 1.09 | interface/processo | +0.5 | 21 | 0% | grav. SFX Part 09 · “Ui 6” 0.17–1.25s | **EVITAR**: estourado (21 amostras clipadas, 5 topos planos) casamento incerto: 'Ui 6': o fim se sobrepõe ao início de 'Gears 2' (corte no ataque seguinte) |
| 34 | `beep-digital-ultra-rapido.wav` | 4.08 | dados/contador digital | -4.7 | 0 | 87% | pasta · UIBeep-Ultra-fast_digital_c-Elevenlabs.wav | **EVITAR**: áspero (87% acima de 6 kHz) |
| 32 | `sfx1-digital.wav` | 0.74 | impacto digital | +1.0 | 874 | 6% | grav. SFX Part 1 · “DIGITAL” 11.23–11.97s | **EVITAR**: estourado (874 amostras clipadas, 93 topos planos) |
| 21 | `sfx1-data.wav` | 2.26 | dados/processamento | -0.3 | 0 | 84% | grav. SFX Part 1 · “DATA” 1.76–4.02s | **EVITAR**: áspero (84% acima de 6 kHz) |
| 17 | `essential-digital-burst.wav` | 0.79 | explosão digital/glitch | +0.8 | 0 | 82% | grav. Essential SFX · “Digital Burst” 5.43–6.21s | **EVITAR**: estourado (true peak +0.8 dBTP); áspero (82% acima de 6 kHz) |
| 7 | `digital-ultra-rapido-cmpt.wav` | 2.28 | processamento/dados rodando | +1.5 | 6 | 85% | pasta · CMPTMisc-Ultra-fast_digital_c-Elevenlabs.wav | **EVITAR**: estourado (true peak +1.5 dBTP); áspero (85% acima de 6 kHz) |
| 0 | `sfx9-phil.wav` | 0.34 | tique agudo | +0.8 | 4 | 100% | grav. SFX Part 09 · “Phil” 5.31–5.64s | **EVITAR**: estourado (true peak +0.8 dBTP); áspero (100% acima de 6 kHz) casamento incerto: 'Phil' é o rótulo que aparece na tela (provável nome do autor, Phil Michalski), não descreve o som |

### papel (6)

| nota | arquivo | dur. (s) | uso | TP origem | clip | >6k | origem | obs |
|---:|---|---:|---|---:|---:|---:|---|---|
| 98 | `empty-trash.wav` | 0.68 | amassar/limpar | -19.4 | 0 | 8% | macOS · empty trash.aif | original do macOS (CoreAudio SystemSounds), usado no lugar da gravação 4 |
| 96 | `drag-to-trash.wav` | 0.43 | jogar fora/descartar | -10.0 | 0 | 13% | macOS · drag to trash.aif | original do macOS (CoreAudio SystemSounds), usado no lugar da gravação 4 |
| 83 | `drag-to-trash-glade.wav` | 0.26 | jogar fora/descartar | -5.1 | 0 | 4% | grav. macOS · “drag_to_trash_glade.aif” 0.92–1.18s | casamento incerto: 'drag_to_trash_glade': o rótulo estava coberto pelos controles do player; atribuído pela ordem do vídeo (vem logo depois do 'drag to trash' original, que bateu 0,97 de correlação com o arquivo do sistema) |
| 83 | `empty-trash-glade.wav` | 0.33 | amassar/limpar | -2.7 | 0 | 4% | grav. macOS · “empty_trash_glade.aif” 2.33–2.66s |  |
| 36 | `sfx1-paper.wav` | 1.40 | folhear/papel | +1.5 | 12 | 34% | grav. SFX Part 1 · “PAPER” 4.45–5.84s | **EVITAR**: estourado (true peak +1.5 dBTP) |
| 8 | `sfx1-paper-tear.wav` | 0.88 | rasgar/descartar | +2.4 | 8 | 68% | grav. SFX Part 1 · “PAPER TEAR” 6.61–7.49s | **EVITAR**: estourado (true peak +2.4 dBTP); áspero (68% acima de 6 kHz) |

### ambiente (3)

| nota | arquivo | dur. (s) | uso | TP origem | clip | >6k | origem | obs |
|---:|---|---:|---|---:|---:|---:|---|---|
| 92 | `loop-game-energetico-v2.wav` | 8.00 | trilha/loop de fundo curto | -1.4 | 0 | 20% | pasta · GAMEVideo-energetic_stylish_sc-Elevenlabs.wav |  |
| 54 | `decolagem-foguete.wav` | 10.28 | decolagem/escala (longo) | +0.0 | 8757 | 0% | pasta · VEHMisc-Space_shuttle_liftof-Elevenlabs.wav | **EVITAR**: estourado (8757 amostras clipadas, 268 topos planos) |
| 50 | `loop-game-energetico-v1.wav` | 8.00 | trilha/loop de fundo curto | +0.7 | 20 | 33% | pasta · GAMEVideo-energetic_stylish_sc-Elevenlabs (1).wav | **EVITAR**: estourado (true peak +0.7 dBTP) |

## Notas de procedência

- Pasta `Ui dseign sound/`: 62 arquivos → 48 únicos (duplicatas `(1)`, `(2)` removidas por hash do áudio decodificado; as variações com áudio diferente viraram `-v1/-v2`). Lista das duplicatas descartadas em `catalogo.json` (`duplicatas_descartadas`).
- Sons do sistema (Basso…Tink) vêm dos `.aiff` originais de `/System/Library/Sounds`, não da gravação.
- Da gravação de sons do macOS só entraram as versões `_glade` (não existem no sistema). `drag to trash`, `empty trash`, `Screen Capture` e `Volume Mount` existem como originais em `/System/Library/Components/CoreAudio.component/.../SystemSounds/` e foram usados de lá (o recorte da gravação bateu 0,97–1,00 de correlação com o original, exceto `Screen Capture`, que no vídeo é outro som).
- Instâncias repetidas nas gravações: sfx1-bell (ScreenRecording_09-18-2026 11-12-15_1.MP4 @ 13.19-14.00s, nota 78) — ficou a de melhor nota.
- Folha de conferência dos recortes: `conferencia-gravacoes.jpg`.

### iPhone (14/10/2026, pedido dele: "o typezinho do iPhone bonitinho")
| nota | arquivo | dur. (s) | uso | origem |
|---|---|---|---|---|
| — | `texto/iphone-tecla.wav` | 0.14 | digitação: letra (centróide ~2,4 kHz) | YouTube FP_TCP73h2I "iPhone Keyboard Typing Sound (Click)", clique isolado em 0,495 s |
| — | `texto/iphone-tecla-espaco.wav` | 0.14 | digitação: espaço (~1,7 kHz) | idem, 1,960 s |
