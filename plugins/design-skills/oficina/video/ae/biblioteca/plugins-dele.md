# Plugins e presets instalados no After dele (aplicar por script com layer.applyPreset(File))

## Brazu (CEP) — rig de câmera e animação por expressão (é o "BRAZU Camera" do projeto da atendente de IA)
Pasta: `/Library/Application Support/Adobe/CEP/extensions/Brazu/assets/`
- **Câmera/movimento:**
  - `brazu_orbit.ffx`, `brazu_look_at.ffx`
  - `brazu_kinetic_threed_spatial.ffx` / `_oned` / `_color`: movimento cinético por expressão, sem keyframe
  - `brazu_jump.ffx`, `brazu_delay.ffx` (atraso em cascata), `brazu_effector.ffx`
  - `smooth.ffx`, `BaI/BaO/BoI/BoO.ffx` (Back/Bounce In/Out)
- **Ciclos e loop** (`novos_ffx/`): `brazuWiggle`, `brazuLoopOut`, `brazuInertial` (inércia/overshoot), `brazuWave`, `brazuEcho`, `brazuTime`.
- **Estilização e objetos** (`novos_ffx/`): `brazuBeat`, `brazuFlicker`, `brazuGlitch`, `brazuNeon`, `brazuTexture`, `brazuTile`, `brCube`, `brCylinderIn/Out`, `brFace`, `brParticles/`, `textBox/`.
- Outros: `brazu_trim_paths.ffx` (trim animado), `3DAssets/`.

## Flex GUI Pro (CEP) — "Flex Ctrl" e "Flex_Bounce" do projeto da atendente de IA
Pasta: `/Library/Application Support/Adobe/CEP/extensions/com.flexguipro.ext/` (presets dentro do painel;
no .aep da atendente de IA aparecem como animadores de texto "Flex_BounceFull_Keys - Main/Overshoot" e "Flex_Bounce Vertical").

## BadEdits (CEP + Essential Presets AE) — o "In Animation / Out Animation / Motion / Overshoot" da atendente de IA
- Templates: `/Users/Shared/Badedits/Packs/Essential Presets AE/Presets/templates/` (535 .ffx).
  - **Básicos:** `Basic Position/Scale/Rotate [Normal|Back|Bounce|Overshoot] [direção]`.
  - **Texto:** `Letters|Words|Lines  Position|Scale|Rotate|Fade`, por letra, palavra ou linha. Uma frase é UM texto.
  - **Mistos:** `Mix PS|PR|PSR|SR` (posição + escala + rotação).
  - `Gradient <cor>` (25 cada).
  - Estilos `.aep` (VHS, Vintage, StopMotion, Sketch).
- Controles por expressão: `/Users/Shared/Badedits/Packs/scripts/` → `Wiggle | Spinner | Overshoot | Fader | Bounce | Blinker Controls.ffx`.

## Regra
Animação não precisa ser só keyframe. Entrada de texto, overshoot, bounce, wiggle, loop, atraso em cascata e órbita vêm
desses presets (controlados por efeito deslizante) e o script só aplica e ajusta os controles.
