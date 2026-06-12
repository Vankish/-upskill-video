# Higgsfield — Hoja de transiciones (Upskill Promo V2)

> Objetivo: sustituir las **13 transiciones `fade()` de 1 frame** del vídeo por transiciones
> generadas con Higgsfield (técnica **start-frame → end-frame**), **manteniendo la identidad
> visual exacta** del vídeo. Las escenas NO se tocan: solo se mejora el "pegamento".

## Cómo se usa cada transición en Higgsfield
1. Exportar de Remotion los **2 fotogramas de borde** (ver tabla).
2. En Higgsfield: subir el frame **OUT** como *start frame* y el frame **IN** como *end frame*
   (image-to-video con interpolación).
3. Pegar el prompt de la transición + el **bloque de estilo** (al final, idéntico para todas).
4. Generar ~1 s, descargar, y se encaja en el timeline cubriendo el frame de corte.

---

## 🎨 BLOQUE DE ESTILO (pegar al final de TODOS los prompts)

```
Style: clean modern SaaS product aesthetic, bright airy WHITE background, soft blurred
blue–indigo gradient blobs, primary blue #0073FF, blue-to-purple brand gradient
(#2563EB → #7C3AED), accents green #22C55E. Elegant, premium, rounded, soft glows.
Smooth and refined motion, ~1 second, 60fps feel.
NO dark backgrounds, NO fire/explosions, NO glitch, NO action-trailer drama,
NO text artifacts. Keep it subtle, light and brand-consistent.
```

---

## 📋 Las 13 transiciones

> `OUT` = último frame de la escena que sale · `IN` = primer frame asentado de la que entra.
> Frame de corte = donde arranca la escena siguiente.

| # | Sale → Entra | Corte | Frame OUT | Frame IN |
|---|---|---|---|---|
| T1 | 01 Logo Intro → 02 Months to Fill | 59 | 57 | 74 |
| T2 | 02 Months to Fill → 03 Competition | 148 | 146 | 163 |
| T3 | 03 Competition → 04 AI Search Agent | 237 | 235 | 252 |
| T4 | 04 Search Agent → 05 Multi-Source | 446 | 444 | 461 |
| T5 | 05 Multi-Source → 06 Agent Reasoning | 595 | 593 | 610 |
| T6 | 06 Agent Reasoning → 07 Candidates Flood | 774 | 772 | 789 |
| T7 | 07 Candidates Flood → 08 Candidate Profile | 953 | 951 | 968 |
| T8 | 08 Candidate Profile → 09 My Agents | 1192 | 1190 | 1207 |
| T9 | 09 My Agents → 10 My Jobs | 1341 | 1339 | 1356 |
| T10 | 10 My Jobs → 11 The Result? | 1520 | 1518 | 1535 |
| T11 | 11 The Result? → 12 Top Matches | 1594 | 1592 | 1609 |
| T12 | 12 Top Matches → 13 Matched in 48h | 1778 | 1776 | 1793 |
| T13 | 13 Matched in 48h → 14 Logo Outro | 1927 | 1925 | 1942 |

---

### T1 · Logo Intro → Months to Fill
**Concepto:** apertura suave. La luz del logo florece y un barrido de luz azul de marca
cruza la pantalla revelando la escena siguiente.
**Prompt:** `Soft elegant light-bloom dissolve. A gentle blue light sweep glides across the
bright white frame, the logo's glow blooms and softly transitions to reveal the next screen.`

### T2 · Months to Fill → Competition
**Concepto:** dos pantallas de "problema". Deslizamiento horizontal limpio con leve
desenfoque de movimiento azul.
**Prompt:** `Smooth horizontal glide transition with subtle blue motion blur, one clean
panel slides aside to reveal the next, premium and effortless.`

### T3 · Competition → AI Search Agent  ⭐ (pivote problema → producto)
**Concepto:** giro esperanzador. Un barrido de luz azul y un panel de cristal (glass-morph)
se eleva revelando la UI del buscador. Un poco más "wow", pero elegante.
**Prompt:** `Uplifting glass-morphism transition: a frosted glass panel rises with a soft
blue light sweep, refracting gently, revealing a clean product search interface underneath.`

### T4 · Search Agent → Multi-Source
**Concepto:** la búsqueda "se dispara" hacia muchas fuentes. Partículas/puntos azules de
marca se dispersan suavemente hacia fuera.
**Prompt:** `Gentle particle dispersion: soft glowing blue dots radiate outward from the
center across the white frame, scattering smoothly to reveal multiple sources.`

### T5 · Multi-Source → Agent Reasoning
**Concepto:** los datos convergen y se enfocan en una tarjeta. Partículas que se agrupan
hacia dentro + pull de foco.
**Prompt:** `Converging soft dust transition: scattered blue particles gather inward and
a gentle focus-pull settles into a single clean card, calm and precise.`

### T6 · Agent Reasoning → Candidates Flood
**Concepto:** el razonamiento se resuelve en una cascada de candidatos. Cascada descendente
suave con leve desenfoque.
**Prompt:** `Soft downward cascade transition with gentle motion blur, content flows down
smoothly like a refined waterfall of cards, airy and clean.`

### T7 · Candidates Flood → Candidate Profile
**Concepto:** zoom de cámara a un único candidato. Dolly-in limpio hacia una tarjeta.
**Prompt:** `Smooth cinematic dolly-in zoom that pushes gently into a single profile card,
elegant depth, soft focus, premium product feel.`

### T8 · Candidate Profile → My Agents
**Concepto:** se retira la cámara al panel general. Dolly-out / zoom-out revelando el
dashboard completo.
**Prompt:** `Elegant zoom-out reveal: the camera pulls back smoothly from one card to
unveil a full clean dashboard, soft and refined.`

### T9 · My Agents → My Jobs
**Concepto:** dos vistas de panel. Deslizamiento lateral nítido tipo cambio de pestaña,
con cristal suave.
**Prompt:** `Crisp lateral tab-slide transition with a soft glass sheen, one dashboard
view slides cleanly into the next, snappy yet smooth.`

### T10 · My Jobs → The Result?
**Concepto:** crear expectación. Desenfoque suave que florece y vuelve a enfocar hacia la
pregunta.
**Prompt:** `Gentle blur-bloom transition: the frame softly defocuses into a bright glow
then resolves into clear focus, building a calm anticipation.`

### T11 · The Result? → Top Matches
**Concepto:** revelación. La luz se abre mostrando los matches.
**Prompt:** `Soft light-bloom reveal: a bright airy glow opens up from the center and
gracefully unveils the matches, rewarding and clean.`

### T12 · Top Matches → Matched in 48h
**Concepto:** asentar en una afirmación. Empuje suave con glow de luz.
**Prompt:** `Soft elegant push transition with a subtle light glow, settling calmly into a
clear closing statement, premium and confident.`

### T13 · Matched in 48h → Logo Outro
**Concepto:** resolver hacia la marca. Glow azul que se agrupa y converge formando el logo.
**Prompt:** `Brand resolve transition: a soft blue glow gathers and converges toward the
center, coalescing elegantly into the logo reveal, clean and conclusive.`

---

## Notas
- Duración objetivo por transición: **~0,5–1 s** (se recorta el centro más limpio del clip).
- Si una transición sale demasiado "fuerte", bajar a un movimiento más sutil (el estilo manda).
- Empezamos SOLO por transiciones. Si gustan → fase 2: elevar escenas concretas (intro/outro).
- Frames OUT/IN son orientativos (margen de ~2 frames antes / ~15 después del corte para
  evitar el fotograma de fundido y coger la escena ya asentada).
