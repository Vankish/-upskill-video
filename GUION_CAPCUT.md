# Guion de reconstrucción en CapCut — Vídeo "UpskillV2"

> Documento para reconstruir el vídeo de Remotion dentro de CapCut, plano a plano.
> El código fuente real está en: `src/Composition2.tsx` (composición `MyComposition2`, registrada como `UpskillV2` en `src/Root.tsx`).

---

## 0. Ficha técnica (configúralo así en CapCut)

| Parámetro | Valor |
|---|---|
| Resolución | **1920 × 1080** (16:9 horizontal) |
| FPS | **30** |
| Duración total | **2107 frames ≈ 70,2 segundos** |
| Tipografía | **Inter** (system-ui / sans-serif como respaldo). Pesos usados: 400, 500, 600, 700, 800, 900 |
| Fondo base | Blanco (#FFFFFF) con manchas (“blobs”) de color difuminadas + rejilla de puntos azules muy tenue |

### Paleta de color (úsala en todos los textos/formas)
- **Azul principal (BLUE):** `#0073FF`
- **Azul oscuro / texto (DARK):** `#1A1A2E`
- **Gris texto secundario (GRAY):** `#64748B`
- **Verde (GREEN):** `#22C55E`
- **Morado de acento (gradientes):** `#7C3AED` / `#2563EB`

### Fondo recurrente — “BlobBg” (aparece en casi todas las escenas)
Fondo blanco con 4 círculos enormes y muy desenfocados (blur ~60–70px) en las esquinas:
- Arriba-izq: azul claro `rgba(96,165,250,0.38)`
- Arriba-der: azul `rgba(0,115,255,0.28)`
- Abajo-izq: índigo `rgba(99,102,241,0.32)`
- Abajo-der: azul claro `rgba(147,197,253,0.28)`

### Fondo recurrente — “DotMap”
Rejilla de puntitos azules (`#0073FF`) al 13% de opacidad sobre todo el lienzo (textura sutil). Aparece en las escenas 4, 5, 6, 11, 13 y 14.

---

## 1. ARCHIVOS / ASSETS — esto es lo más importante para CapCut

⚠️ **El vídeo está dibujado casi entero por código (texto y formas CSS), NO con imágenes.** Solo hay **un archivo de imagen real** y las caras de los candidatos vienen de una web externa. Esto significa que en CapCut casi todo hay que **recrearlo con cajas de texto y formas**, no “seleccionando un asset”.

### ✅ Único archivo de imagen de `public/` que usa el vídeo
| Archivo | Dónde está | Se usa en |
|---|---|---|
| `Logo upskill.png` | `public/Logo upskill.png` | **Escena 1** (intro) y **Escena 14** (outro). En NINGUNA otra escena. |

### ⛔ Archivos de `public/` que NO debes usar (¡importante!)
Aunque subas toda la carpeta `public/` a CapCut, **ignora todos estos archivos**: NO aparecen en el vídeo final. Son de dos tipos:

1. **Capturas del producto real Upskill** (tienen barra lateral, están en español, con datos reales tipo "David Díaz", "Cosmobrok", "Neus Velasco"). Se usaron solo como referencia al diseñar. Incluye: `ui_my_agents.png`, `ui_jobs.png`, `ui_find_talent.png`, `ui_talent_agent.png`, `ui_job_pipeline.png`, `candidatos.png`, `perfil.png`, `Agentes.png`, `Agente buscador.png`, `Pipeline.png`.
2. **Renders de versiones ANTIGUAS** de la animación, con textos distintos a los actuales: `v2_s1_logo.png`, `v2_s2_vacant.png` ("Months to Fill"), `v2_s3_competition.png` ("Losing to the competition"), `v2_s8_profile.png`, `v2_s11_result.png`, `v2_jobs.png`, `v2_jobsgrid.png`, `v2_profile_full.png`, `v2_profile2.png`, `v2_savings.png`, `v2_savings2.png`.
3. **Material de trabajo/descartes:** todos los `ref_*.jpg/png/mp4`, `check_*.png`, `en_*.png`, y las versiones extra de música (`bg_music*.mp3`, `Music Base*.mp3`, `Music base*.mp3`, `Musica base*.mp3`, `Momentum_Shift_...222638.mp3` SIN el "(1)", `ref_*.mp3/mp4`). No se usan.

> **Regla simple:** de toda la carpeta `public/`, el vídeo final solo toca **4 archivos**: el logo + las 3 pistas de audio listadas abajo. El resto, ignóralo.

### Caras de candidatos (avatares)
- **NO son archivos del proyecto.** Se generan en tiempo real desde la web `https://i.pravatar.cc/<tamaño>?img=<número>` (servicio de fotos de placeholder).
- Cada candidato usa un número fijo (`img=1`, `img=2`, …). Si quieres las mismas caras en CapCut, ábrelas en el navegador (p. ej. `https://i.pravatar.cc/120?img=1`), guárdalas como imagen y súbelas. O usa cualquier foto de stock de personas.
- Aparecen en: **Escena 7** (lista), **Escena 8** (cuadrícula + perfil), **Escena 12** (cuadrícula de matches) y **Escena 13** (avatares de fondo).

### Audio (3 pistas globales que suenan a lo largo de TODO el vídeo)
| Archivo | Volumen | Qué es |
|---|---|---|
| `Momentum_Shift_2026-06-02T222638 (1).mp3` | 12% | Música de fondo |
| `sfx_mix.mp3` | 100% | Mezcla de efectos de sonido |
| `ElevenLabs_2026-06-03T17_18_03_Zoe...m2.mp3` | 90% | **Voz en off** (locución) |

Todos están en la carpeta `public/`. Súbelos a CapCut y colócalos como 3 pistas de audio que empiezan en el segundo 0 y duran los 70 s. **Si reordenas escenas, la voz dejará de cuadrar** — móntala al final cuando el orden visual esté fijado.

---

## 2. GUION ESCENA POR ESCENA

> Los tiempos son aproximados (transiciones de 1 frame entre escenas). Todas las transiciones entre escenas son un **fundido (fade) muy rápido**.

---

### ESCENA 1 — “Logo Intro”  ·  `0,00s → 2,00s`  (60 frames)
- **Fondo:** blanco limpio (sin blobs).
- **Imagen:** `Logo upskill.png` centrado, altura 120px.
- **Animación:** el logo aparece haciendo zoom de 70%→100% con un pequeño rebote, mientras fade-in. Desde el centro salen **3 anillos azules** que se expanden y se desvanecen (efecto “onda”).

---

### ESCENA 2 — “Unqualified Candidates.”  ·  `2,0s → 5,0s`  (90 frames)
- **Fondo:** BlobBg (blanco + manchas de color).
- **Texto (centrado, enorme):** dos palabras en negro `#1A1A2E`, peso 800, tamaño ~120px:
  > **Unqualified Candidates.**
- **Animación:** las dos palabras entran una tras otra subiendo desde abajo con fade.
- **Imágenes:** ninguna.

---

### ESCENA 3 — “Hours Lost to Screening.”  ·  `4,9s → 7,9s`  (90 frames)
- **Fondo:** BlobBg.
- **Texto (centrado, ~108px, negro, peso 800):**
  > **Hours Lost to Screening.**
- **Animación:** las 4 palabras entran escalonadas subiendo con fade.
- **Imágenes:** ninguna.

---

### ESCENA 4 — “AI Search Agent” (tarjeta de búsqueda + cursor escribiendo)  ·  `7,9s → 14,9s`  (210 frames)
- **Fondo:** BlobBg + DotMap.
- **Elemento principal:** una **tarjeta blanca grande** (redondeada, sombra azulada) centrada. Dentro:
  - Título (negro, 66px, peso 800): **AI Talent Agent**
  - Subtítulo (gris, 24px): *Describe who you're looking for — your agent does the rest.*
  - Un **campo de búsqueda** con borde azul y, debajo, un **botón** con gradiente azul→morado.
- **Animación (clave):**
  1. Un **cursor de ratón azul** entra desde la derecha y hace clic en el campo.
  2. La cabecera (título+subtítulo) se desvanece y colapsa; la tarjeta hace zoom hacia el campo.
  3. Se **teclea** dentro del campo, letra a letra, el texto: **“Senior Backend Engineer, London, TypeScript & Payments”** (con cursor parpadeante `|`).
  4. El cursor va al botón, hace clic, y el botón cambia de **“Start Search”** a **“Searching...”** (puntos animados).
- **Imágenes:** ninguna (cursor y todo es vectorial).

---

### ESCENA 5 — “Multi-Source Sweep” (barrido de 8 fuentes)  ·  `14,9s → 19,9s`  (150 frames)
- **Fondo:** BlobBg + DotMap.
- **Centro:** un **círculo blanco** con un **contador numérico** que sube de 0 hasta ~3.600, con la etiqueta debajo: **PROFILES FOUND**.
- **Encima del círculo:** una píldora azul: *Senior Backend Engineer · London · TypeScript*
- **Alrededor (en círculo):** **8 píldoras de fuentes**, cada una con un puntito de color, conectadas al centro por **líneas con partículas que viajan** hacia el centro. Los nombres (con su color):
  1. **Web Search** (`#60A5FA`)
  2. **LinkedIn** (`#0A66C2`)
  3. **Apollo** (`#FF6B6B`)
  4. **GitHub** (`#A78BFA`)
  5. **Hunter.io** (`#F59E0B`)
  6. **Crunchbase** (`#06B6D4`)
  7. **AngelList** (`#F472B6`)
  8. **Stack Overflow** (`#F97316`)
- **Salida:** al final se difumina todo y hay un **destello blanco** (transición a la siguiente).
- **Imágenes:** ninguna.

---

### ESCENA 6 — “Agent Reasoning” (chat del agente)  ·  `19,8s → 25,8s`  (180 frames)
- **Fondo:** BlobBg + DotMap.
- **Elemento:** una **ventana de chat** blanca y ancha. Cabecera con avatar de gradiente azul-morado (letra **U**), nombre **Upskill Agent** y estado verde *“Online · processing your request”*.
- **Mensajes (aparecen uno a uno, con indicador de “escribiendo” entre ellos):**
  1. *(usuario, burbuja azul a la derecha)* **Senior Backend Engineers · London · TypeScript & Payments**
  2. Scanning 8 sources simultaneously...
  3. 3,000+ profiles collected · Analysing quality...
  4. Low match rate — expanding scope (+89 profiles)
  5. Pattern: Payments API → Adding Stripe & Monzo alumni (+56)
  6. Ranking & scoring all candidates...
  7. *(resaltado)* **✅ 312 qualified candidates ready.**
- **Imágenes:** ninguna.

---

### ESCENA 7 — “Candidates Flood” (lista que hace scroll)  ·  `25,8s → 31,8s`  (180 frames)
- **Fondo:** BlobBg.
- **Cabecera:** etiqueta azul *SEARCH RESULTS*, título **Senior Backend Engineer · London · TypeScript**, y un contador a la derecha que sube hasta **312 candidates found** + barra de progreso azul→morada.
- **Lista:** **50 tarjetas de candidato** que hacen **auto-scroll rápido hacia abajo**. Cada tarjeta tiene: **foto (avatar pravatar)**, nombre, puesto · empresa, ubicación 📍, y un **círculo con la puntuación** (verde ≥90, azul ≥80, gris si menos). La primera lleva etiqueta **“Top Match”**.
- **Primeros candidatos** (nombre · empresa · score · nº de avatar `img`):
  1. Alex Chen · Stripe · 97 · img1  **(Top Match, borde azul)**
  2. James Morrison · Monzo · 94 · img2
  3. Priya Sharma · Revolut · 93 · img3
  4. Luca Bianchi · Wise · 91 · img4
  5. Sophie Williams · Checkout.com · 90 · img5
  6. Kai Nakamura · GoCardless · 89 · img6
  *(…hasta 50; los scores bajan de 97 a 44. La lista completa está en el código, array `FLOOD_CANDIDATES`.)*
- **Salida:** difuminado + destello blanco al final.
- **Imágenes:** 50 avatares `https://i.pravatar.cc/56?img=1..50`.

---

### ESCENA 8 — “Candidate Profile” (cuadrícula → perfil de Alex Chen)  ·  `31,8s → 39,8s`  (240 frames)
- **Fondo:** BlobBg.
- **Parte 1 (primer ~2,5s):** una **cuadrícula 3×2 de 6 tarjetas** de candidato (foto grande, nombre, puesto, empresa·ubicación, % de match). Un **cursor** entra y hace **clic en la primera (Alex Chen)**. Los 6:
  - Alex Chen · Senior Backend Engineer · Stripe · London · **97% (Top Match, resaltado)** · img1
  - James Morrison · Lead Backend Developer · Monzo · 94% · img2
  - Priya Sharma · Sr. Software Engineer · Revolut · 93% · img3
  - Luca Bianchi · Backend Engineer · Wise · 91% · img4
  - Sophie Williams · Platform Engineer · Checkout.com · 90% · img5
  - Kai Nakamura · Sr. Backend Engineer · GoCardless · 89% · img6
- **Parte 2 (resto):** la cuadrícula se desvanece y aparece una **ficha de perfil grande** que hace **auto-scroll vertical**. Contenido (de arriba abajo):
  - **Cabecera:** foto (img1), nombre **Alex Chen**, badge verde **Matched 5/5**, *Staff Backend Engineer · Stripe*, y datos: London, UK · 8 years exp. · Fintech · Payments · alex.chen@gmail.com.
  - **Bio:** párrafo describiéndolo como Staff Backend Engineer en Stripe Londres, 8+ años, etc.
  - **Criteria Evaluation:** 5 bloques con check verde ✓, cada uno con título + texto + 2 “evidencias” (enlaces 🔗 a linkedin/github/stripe). Títulos:
    1. Located in London, UK
    2. TypeScript & Node.js expertise — 6+ years
    3. Payments & fintech background
    4. Staff-level leadership & technical mentorship
    5. Distributed systems & high-scale engineering
  - **Tech Stack:** píldoras azules: TypeScript, Node.js, Go, Kafka, PostgreSQL, Redis, gRPC, Docker, Kubernetes, AWS, Payment APIs, GraphQL.
  - **Career Timeline:** Stripe (Staff Backend Engineer, Jan 2020–Present) / Monzo (Senior, Mar 2018–Dec 2019) / GoCardless (Backend, Jun 2016–Feb 2018).
- **Imágenes:** avatares pravatar img1–6 (cuadrícula) + img1 (perfil).

---

### ESCENA 9 — “My Agents” (panel de agentes)  ·  `39,7s → 44,7s`  (150 frames)
- **Fondo:** BlobBg.
- **Cabecera:** título grande **My Agents**, una caja de búsqueda *🔍 Search by name or linked job...*, pestañas **Active/Archived**, y botón azul **🤖 New Agent**.
- **Línea de stats:** “X agents · Y running · Z found · W analyzed” (los números **found** y **analyzed** suben animados).
- **Filas de agentes** (tarjetas blancas, una por agente): nombre, job enlazado 🔗, “Last added”, barra de progreso, columnas **Found** (azul) y **Analyzed** (verde), estado **Running** (con punto azul) o **✓ Done**, botones **+ Link to Job** / **↓ Export**, y un **toggle On/Off** que se anima a “On”.
  *(Los datos concretos de cada agente están en el array `AGENTS_DATA` del código.)*
- **Imágenes:** ninguna.

---

### ESCENA 10 — “My Jobs” (panel de empleos)  ·  `44,7s → 50,7s`  (180 frames)
- **Fondo:** BlobBg.
- **Cabecera:** título **My Jobs**, búsqueda *🔍 Search by title or company...*, botones de vista (⊞ / ☰) y botón azul **Post a Job +**.
- **Filas de empleo** (6 tarjetas): título, empresa, “Created [fecha]”, y 4 columnas de stats: **Matched** (azul), **Interested**, **Screening**, **Qualified** (verde). La última lleva badge **CLOSED**. Botón **View Dashboard**.
  - Senior Backend Engineer · Stripe · 20 May 2026 · 312 / 87 / 23 / 8
  - Staff React Developer · Vercel · 18 May 2026 · 87 / 34 / — / —
  - ML Engineer · Citadel · 15 May 2026 · 241 / 102 / 41 / 12
  - DevOps Engineer · Monzo · 10 May 2026 · 156 / 67 / — / —
  - Head of Product · Revolut · 5 May 2026 · 94 / 28 / — / —
  - iOS Developer · GoCardless · 28 Apr 2026 · 43 / 19 / 7 / — **(CLOSED)**
- **Imágenes:** ninguna.

---

### ESCENA 11 — “The Result?” (texto)  ·  `50,7s → 53,2s`  (75 frames)
- **Fondo:** BlobBg + DotMap + un **glow radial azul** que late detrás del texto.
- **Texto (centrado, ~118px, negro, peso 900):**
  > **The result?**
- **Animación:** entra con zoom+rebote; se dibuja una **línea/subrayado** y aparece un subtexto debajo.
- **Imágenes:** ninguna.

---

### ESCENA 12 — “Top Matches” (cuadrícula de matches)  ·  `53,1s → 59,3s`  (185 frames)
- **Fondo:** BlobBg + DotMap.
- **Cabecera:** etiqueta azul *MATCHED CANDIDATES*, título grande **[312] qualified · all match your criteria** (el número sube animado), y badge verde **● Agent complete**.
- **Cuadrícula 3 columnas × 7 filas = 21 tarjetas** de candidato (foto, nombre, puesto·empresa, **% de match** en azul, badge verde **✓ MATCH**). Las tarjetas aparecen columna a columna.
- **Refuerzo:** una **línea de escáner azul** barre la cuadrícula de arriba abajo y luego todas las tarjetas “laten” en azul a la vez.
- **Salida:** difuminado + glow + destello blanco.
- **Imágenes:** 21 avatares pravatar (array `MATCH_PROFILES` en el código).

---

### ESCENA 13 — “Not just candidates / The right ones”  ·  `59,3s → 64,3s`  (150 frames)
- **Fondo:** BlobBg + DotMap + glow radial.
- **Avatares de fondo:** **16 fotos de personas** repartidas por los bordes (izquierda y derecha). Primero aparecen todas; luego, al llegar la 2ª línea de texto, **4 se quedan resaltadas** (borde azul + badge ✓, ligeramente latiendo) y **las otras 12 se atenúan al 15% y en escala de grises**.
- **Texto central (en dos líneas):**
  - Línea 1 (gris, 72px, peso 800): **Not just candidates.**
  - Línea 2 (azul `#0073FF`, 110px, peso 900): **The right ones.** + subrayado animado azul→morado.
- **Píldoras de stats (aparecen al final, en fila):**
  - **3,000+ profiles scanned** (azul)
  - **8 sources cross-checked** (morado)
  - **312 perfect matches** (verde)
- **Imágenes:** 16 avatares pravatar (`img` 1,3,5,7 = resaltados; el resto atenuados).

---

### ESCENA 14 — “Logo Outro” (cierre / CTA)  ·  `64,2s → 70,2s`  (180 frames)
- **Fondo:** blanco + BlobBg + DotMap + anillos azules que pulsan desde el centro.
- **Imagen:** `Logo upskill.png` centrado (altura 110px) con un **glow azul** que respira.
- **Titular (negro, 78px, peso 900):** **Start hiring smarter.**
- **Fila de 3 tarjetas de stat:**
  - **200M+** — *Profiles indexed* (azul)
  - **48h** — *Time to first match* (morado)
  - **−70%** — *Cost reduction* (verde)
- **CTA:** botón gradiente azul→morado **“Try Upskill for free →”** + separador + texto **upskill.com**.
- **Imágenes:** `Logo upskill.png`.

---

## 3. Resumen de tiempos (cheat sheet para la línea de tiempo de CapCut)

| # | Escena | Inicio | Fin | Dur | Imagen de `public/` a usar |
|---|---|---|---|---|---|
| 1 | Logo Intro | 0,00s | 2,00s | 2,0s | **`Logo upskill.png`** |
| 2 | Unqualified Candidates. | 2,0s | 5,0s | 3,0s | Ninguna (solo texto) |
| 3 | Hours Lost to Screening. | 4,9s | 7,9s | 3,0s | Ninguna (solo texto) |
| 4 | AI Search Agent (teclear) | 7,9s | 14,9s | 7,0s | Ninguna (recrear tarjeta) |
| 5 | Multi-Source Sweep | 14,9s | 19,9s | 5,0s | Ninguna (recrear gráfico) |
| 6 | Agent Reasoning (chat) | 19,8s | 25,8s | 6,0s | Ninguna (recrear chat) |
| 7 | Candidates Flood (lista) | 25,8s | 31,8s | 6,0s | Caras: `pravatar.cc` (no es archivo) |
| 8 | Candidate Profile | 31,8s | 39,8s | 8,0s | Caras: `pravatar.cc` (no es archivo) |
| 9 | My Agents | 39,7s | 44,7s | 5,0s | Ninguna (recrear panel) |
| 10 | My Jobs | 44,7s | 50,7s | 6,0s | Ninguna (recrear panel) |
| 11 | The Result? | 50,7s | 53,2s | 2,5s | Ninguna (solo texto) |
| 12 | Top Matches | 53,1s | 59,3s | 6,2s | Caras: `pravatar.cc` (no es archivo) |
| 13 | The right ones | 59,3s | 64,3s | 5,0s | Caras: `pravatar.cc` (no es archivo) |
| 14 | Logo Outro / CTA | 64,2s | 70,2s | 6,0s | **`Logo upskill.png`** |

Transición entre todas las escenas: **fundido rápido (fade)**.

---

## 4. Nota honesta sobre la viabilidad en CapCut

- Lo único “seleccionable” como asset son: **`Logo upskill.png`** y las **3 pistas de audio**. Todo lo demás (textos, tarjetas, gráficos, contadores, cursores, líneas) está **dibujado por código** y en CapCut hay que **recrearlo a mano** con cajas de texto y formas.
- Las **caras** salen de `pravatar.cc` (no son archivos); descárgalas si las quieres idénticas.
- Una alternativa más fiel y rápida: **renderizar cada escena a un MP4** desde Remotion e importarlas como clips. Si quieres esa opción, se puede preparar.


---

## 5. CÓDIGO FUENTE COMPLETO

El código que genera el vídeo. La composición registrada es `UpskillV2` (en `Root.tsx`), que renderiza `MyComposition2` (en `Composition2.tsx`).

### src/Root.tsx

```tsx
import "./index.css";
import { Composition } from "remotion";
import { MyComposition2 } from "./Composition2";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="UpskillV2"
        component={MyComposition2}
        durationInFrames={2107}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};

```

### src/Composition2.tsx

```tsx
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  Easing,
  Sequence,
} from "remotion";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";

// ── SFX helper ────────────────────────────────────────────────────────────────
const SFX = ({
  file,
  from,
  vol = 0.4,
  dur = 30,
}: {
  file: string;
  from: number;
  vol?: number;
  dur?: number;
}) => (
  <Sequence from={from} durationInFrames={dur}>
    <Audio src={staticFile(`sfx/${file}`)} volume={vol} />
  </Sequence>
);

const BLUE = "#0073FF";
const DARK = "#1A1A2E";
const GRAY = "#64748b";
const GREEN = "#22C55E";

// ── Blob background ───────────────────────────────────────────────────────────
const BlobBg = () => (
  <AbsoluteFill style={{ background: "#fff" }}>
    <div
      style={{
        position: "absolute",
        top: -180,
        left: -180,
        width: 560,
        height: 560,
        borderRadius: "50%",
        background:
          "radial-gradient(circle, rgba(96,165,250,0.38) 0%, transparent 70%)",
        filter: "blur(60px)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: -140,
        right: -140,
        width: 520,
        height: 520,
        borderRadius: "50%",
        background:
          "radial-gradient(circle, rgba(0,115,255,0.28) 0%, transparent 70%)",
        filter: "blur(65px)",
      }}
    />
    <div
      style={{
        position: "absolute",
        bottom: -180,
        left: -100,
        width: 580,
        height: 580,
        borderRadius: "50%",
        background:
          "radial-gradient(circle, rgba(99,102,241,0.32) 0%, transparent 70%)",
        filter: "blur(70px)",
      }}
    />
    <div
      style={{
        position: "absolute",
        bottom: -150,
        right: -150,
        width: 500,
        height: 500,
        borderRadius: "50%",
        background:
          "radial-gradient(circle, rgba(147,197,253,0.28) 0%, transparent 70%)",
        filter: "blur(60px)",
      }}
    />
  </AbsoluteFill>
);

// ── Animation helpers ─────────────────────────────────────────────────────────
const fi = (f: number, delay = 0, dur = 14) =>
  interpolate(f, [delay, delay + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

const sp = (f: number, from: number, delay = 0, dur = 22) =>
  interpolate(f, [delay, delay + dur], [from, 0], {
    easing: Easing.out(Easing.back(1.7)),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

const floatY = (f: number, offset = 0, amp = 12) =>
  Math.sin((f + offset) / 28) * amp;

const wordStyle = (f: number, idx: number, start: number, gap = 9) => {
  const d = start + idx * gap;
  return {
    opacity: fi(f, d, 10),
    display: "inline-block" as const,
    transform: `translateY(${sp(f, 18, d, 14)}px)`,
    marginRight: "0.28em",
  };
};

// ── SCENE 1: Logo fade+scale-in with glow rings ───────────────────────────────
const LogoIntroScene = () => {
  const f = useCurrentFrame();
  const scale = interpolate(f, [0, 32], [0.7, 1], {
    easing: Easing.out(Easing.back(1.8)),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const op = fi(f, 0, 18);

  const ring = (start: number, dur: number, maxR: number, color: string) => {
    const r = interpolate(f, [start, start + dur], [0, maxR], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const rOp = interpolate(f, [start, start + dur], [0.55, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return (
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: r * 2,
          height: r * 2,
          borderRadius: "50%",
          border: `2.5px solid ${color}`,
          opacity: rOp,
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
        }}
      />
    );
  };

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {ring(5, 38, 240, BLUE)}
      {ring(14, 38, 320, "rgba(0,115,255,0.45)")}
      {ring(22, 38, 400, "rgba(0,115,255,0.25)")}
      <div
        style={{
          opacity: op,
          transform: `scale(${scale})`,
          position: "relative",
          zIndex: 1,
        }}
      >
        <Img src={staticFile("Logo upskill.png")} style={{ height: 120 }} />
      </div>
    </AbsoluteFill>
  );
};

// ── SCENE 2: "Months to Fill." + floating vacant cards ───────────────────────
const VacantCard = ({
  x,
  y,
  frame,
  delay,
  size = 1,
  img,
}: {
  x: number;
  y: number;
  frame: number;
  delay: number;
  size?: number;
  img: number;
}) => {
  const op = fi(frame, delay, 18);
  const fy = floatY(frame, delay * 7);
  const rot = Math.sin((frame + delay * 13) / 40) * 5;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        opacity: op * 0.82,
        transform: `translateY(${fy}px) rotate(${rot}deg)`,
      }}
    >
      <div
        style={{
          width: 160 * size,
          background: "white",
          borderRadius: 20,
          padding: "22px 20px 18px",
          boxShadow: "0 12px 40px rgba(0,0,0,0.08)",
          border: "1px solid #E8EEFF",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
        }}
      >
        <Img
          src={`https://i.pravatar.cc/120?img=${img}`}
          style={{
            width: 62 * size,
            height: 62 * size,
            borderRadius: "50%",
            objectFit: "cover" as const,
            border: "2px solid #E2E8F0",
          }}
        />
        <div
          style={{
            fontSize: 16 * size,
            fontWeight: 600,
            color: "#94a3b8",
            fontFamily: "Inter, sans-serif",
          }}
        >
          Vacant
        </div>
      </div>
    </div>
  );
};

const VacantScene = () => {
  const f = useCurrentFrame();
  const words = ["Unqualified", "Candidates."];
  return (
    <AbsoluteFill>
      <BlobBg />
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            fontSize: 120,
            fontWeight: 800,
            color: DARK,
            fontFamily: "Inter, system-ui, sans-serif",
            letterSpacing: "-4px",
          }}
        >
          {words.map((w, i) => (
            <span key={i} style={wordStyle(f, i, 6)}>
              {w}
            </span>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ── SCENE 3: "Losing to the competition." + floating icons ────────────────────
const FloatIcon = ({
  icon,
  x,
  y,
  frame,
  delay,
  initRot = 0,
  size = 74,
}: {
  icon: string;
  x: number;
  y: number;
  frame: number;
  delay: number;
  initRot?: number;
  size?: number;
}) => {
  const op = fi(frame, delay, 18);
  const fy = floatY(frame, delay * 11, 14);
  const rot = initRot + Math.sin((frame + delay * 7) / 35) * 8;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        opacity: op,
        transform: `translateY(${fy}px) rotate(${rot}deg)`,
      }}
    >
      <div
        style={{
          width: size,
          height: size,
          borderRadius: 18,
          background: "white",
          boxShadow:
            "0 10px 34px rgba(0,115,255,0.12), 0 2px 10px rgba(0,0,0,0.06)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: size * 0.48,
        }}
      >
        {icon}
      </div>
    </div>
  );
};

const CompetitionScene = () => {
  const f = useCurrentFrame();
  const words = ["Hours", "Lost", "to", "Screening."];
  return (
    <AbsoluteFill>
      <BlobBg />
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            fontSize: 108,
            fontWeight: 800,
            color: DARK,
            fontFamily: "Inter, system-ui, sans-serif",
            letterSpacing: "-3px",
            textAlign: "center",
          }}
        >
          {words.map((w, i) => (
            <span key={i} style={wordStyle(f, i, 6, 10)}>
              {w}
            </span>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ── SCENE 4: Cost counter ─────────────────────────────────────────────────────
const CostScene = () => {
  const f = useCurrentFrame();
  const raw = interpolate(f, [5, 70], [0, 18000], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fmt = (n: number) => `$${Math.floor(n).toLocaleString()}`;
  const velocity = interpolate(f, [5, 70], [18000 / 65, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const blur = Math.min(velocity / 800, 12);
  const ghost = Math.min(blur * 3, 30);
  const cardOp = fi(f, 0, 12);
  const cardSc = interpolate(f, [0, 22], [0.88, 1], {
    easing: Easing.out(Easing.back(1.6)),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const subOp = fi(f, 72, 14);
  const subY = sp(f, 16, 72, 14);
  return (
    <AbsoluteFill>
      <BlobBg />
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            opacity: cardOp,
            transform: `scale(${cardSc})`,
            background: "white",
            borderRadius: 28,
            padding: "52px 90px",
            boxShadow: "0 24px 80px rgba(0,0,0,0.10)",
            border: "1px solid #F1F5F9",
            display: "flex",
            alignItems: "center",
            gap: 30,
          }}
        >
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              background: "#EF4444",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <span style={{ color: "white", fontSize: 36, fontWeight: 800 }}>
              ↑
            </span>
          </div>
          <div>
            <div
              style={{
                position: "relative",
                height: 110,
                display: "flex",
                alignItems: "center",
                overflow: "hidden",
              }}
            >
              {blur > 1 && (
                <div
                  style={{
                    position: "absolute",
                    top: -ghost,
                    left: 0,
                    right: 0,
                    opacity: (blur / 12) * 0.4,
                    filter: `blur(${blur * 0.5}px)`,
                    fontSize: 88,
                    fontWeight: 800,
                    color: DARK,
                    fontFamily: "Inter, sans-serif",
                    letterSpacing: "-3px",
                  }}
                >
                  {fmt(Math.max(0, raw - 1200))}
                </div>
              )}
              <div
                style={{
                  fontSize: 88,
                  fontWeight: 800,
                  color: DARK,
                  fontFamily: "Inter, sans-serif",
                  letterSpacing: "-3px",
                  lineHeight: 1,
                  filter: blur > 3 ? `blur(${blur * 0.1}px)` : "none",
                }}
              >
                {fmt(raw)}
              </div>
              {blur > 1 && (
                <div
                  style={{
                    position: "absolute",
                    bottom: -ghost,
                    left: 0,
                    right: 0,
                    opacity: (blur / 12) * 0.4,
                    filter: `blur(${blur * 0.5}px)`,
                    fontSize: 88,
                    fontWeight: 800,
                    color: DARK,
                    fontFamily: "Inter, sans-serif",
                    letterSpacing: "-3px",
                  }}
                >
                  {fmt(Math.min(18000, raw + 1200))}
                </div>
              )}
            </div>
            <div
              style={{
                opacity: subOp,
                transform: `translateY(${subY}px)`,
                fontSize: 18,
                color: GRAY,
                fontFamily: "Inter, sans-serif",
                marginTop: 6,
              }}
            >
              avg. cost per unfilled senior role
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ── SCENE 5: "What if sourcing ran itself?" ───────────────────────────────────
const PivotScene2 = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <BlobBg />
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            fontSize: 88,
            fontFamily: "Inter, system-ui, sans-serif",
            letterSpacing: "-2px",
            textAlign: "center",
            lineHeight: 1.18,
          }}
        >
          {(["What", "if", "sourcing"] as string[]).map((w, i) => (
            <span
              key={i}
              style={{ ...wordStyle(f, i, 0, 9), fontWeight: 800, color: DARK }}
            >
              {w}
            </span>
          ))}
          <br />
          {(["ran", "itself?"] as string[]).map((w, i) => (
            <span
              key={i}
              style={{
                ...wordStyle(f, i, 28, 9),
                fontWeight: 800,
                color: i === 0 ? BLUE : DARK,
              }}
            >
              {w}
            </span>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ── SCENE 6: Product reveal (swap content with your render) ──────────────────
const ProductRevealScene = () => {
  const f = useCurrentFrame();
  const scale = interpolate(f, [0, 40], [1.15, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const op = fi(f, 0, 18);
  return (
    <AbsoluteFill>
      <BlobBg />
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            opacity: op,
            transform: `scale(${scale})`,
            width: 1400,
            borderRadius: 24,
            overflow: "hidden",
            boxShadow: "0 40px 120px rgba(0,0,0,0.18)",
            border: "1px solid #E8EEFF",
          }}
        >
          {/* Browser chrome */}
          <div
            style={{
              background: "#F8FAFF",
              padding: "14px 20px",
              display: "flex",
              alignItems: "center",
              gap: 10,
              borderBottom: "1px solid #E8EEFF",
            }}
          >
            <div style={{ display: "flex", gap: 8 }}>
              {(["#FF5F57", "#FFBD2E", "#28CA41"] as string[]).map((c) => (
                <div
                  key={c}
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    background: c,
                  }}
                />
              ))}
            </div>
            <div
              style={{
                flex: 1,
                background: "white",
                borderRadius: 8,
                padding: "6px 14px",
                fontSize: 13,
                color: GRAY,
                fontFamily: "Inter, sans-serif",
                border: "1px solid #E2E8F0",
              }}
            >
              app.upskill.ai
            </div>
          </div>
          {/* App UI */}
          <div style={{ background: "#F8FAFF", padding: "40px 60px" }}>
            <div
              style={{
                display: "flex",
                gap: 32,
                marginBottom: 36,
                fontSize: 15,
                fontFamily: "Inter, sans-serif",
              }}
            >
              {(
                ["Find Talent", "My Agents", "Pipeline", "Jobs"] as string[]
              ).map((n, i) => (
                <span
                  key={n}
                  style={{
                    fontWeight: i === 0 ? 700 : 400,
                    color: i === 0 ? BLUE : GRAY,
                    borderBottom: i === 0 ? `2px solid ${BLUE}` : "none",
                    paddingBottom: 4,
                  }}
                >
                  {n}
                </span>
              ))}
            </div>
            <div
              style={{
                fontSize: 36,
                fontWeight: 800,
                color: DARK,
                fontFamily: "Inter, sans-serif",
                marginBottom: 8,
              }}
            >
              AI Talent Agent
            </div>
            <div
              style={{
                fontSize: 17,
                color: GRAY,
                fontFamily: "Inter, sans-serif",
                marginBottom: 28,
              }}
            >
              Describe who you're looking for — your agent searches 200M+
              profiles automatically.
            </div>
            <div
              style={{
                background: "white",
                borderRadius: 14,
                border: "2px solid rgba(0,115,255,0.2)",
                padding: "18px 22px",
                marginBottom: 20,
                fontSize: 16,
                color: "#334155",
                fontFamily: "Inter, sans-serif",
              }}
            >
              Senior Backend Engineer, TypeScript, fintech, London or remote
            </div>
            <div
              style={{
                background: "linear-gradient(90deg, #2563EB, #7C3AED)",
                color: "white",
                padding: "14px 28px",
                borderRadius: 100,
                fontSize: 16,
                fontWeight: 700,
                fontFamily: "Inter, sans-serif",
                display: "inline-block",
              }}
            >
              Start Search →
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ── SCENE 7: Search agent card ────────────────────────────────────────────────
const QUERY = "Senior Backend Engineer, London, TypeScript & Payments";

const DotMap = () => (
  <svg
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      opacity: 0.13,
    }}
    width="1920"
    height="1080"
    viewBox="0 0 1920 1080"
  >
    {Array.from({ length: 15 }, (_, r) =>
      Array.from({ length: 28 }, (_, c) => (
        <circle
          key={`${r}-${c}`}
          cx={c * 70 + 25}
          cy={r * 72 + 25}
          r={2.5}
          fill={BLUE}
        />
      )),
    )}
    {(
      [
        { cx: 920, cy: 310 },
        { cx: 960, cy: 350 },
        { cx: 870, cy: 340 },
      ] as { cx: number; cy: number }[]
    ).map((p, i) => (
      <g key={i}>
        <circle cx={p.cx} cy={p.cy} r={7} fill={BLUE} opacity={0.65} />
        <circle cx={p.cx} cy={p.cy} r={14} fill={BLUE} opacity={0.12} />
      </g>
    ))}
  </svg>
);

const MouseCursor = ({
  x,
  y,
  scale,
}: {
  x: number;
  y: number;
  scale: number;
}) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      transform: `scale(${scale})`,
      transformOrigin: "3.5px 3.5px",
      pointerEvents: "none",
      zIndex: 999,
      filter: "drop-shadow(0 2px 8px rgba(0,115,255,0.50))",
    }}
  >
    <svg width="39" height="45" viewBox="0 0 26 30" fill="none">
      <defs>
        <linearGradient
          id="cg"
          x1="0"
          y1="0"
          x2="26"
          y2="30"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#0073FF" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
      </defs>
      {/* Rounded triangle: tip top-left, base curves slightly at each vertex */}
      <path
        d="M 3.5 7 Q 3.5 3.5 6.5 5.5 L 20 14.5 Q 22 16 19.5 17.8 L 6.5 24.5 Q 3.5 26 3.5 23 Z"
        fill="url(#cg)"
        stroke="white"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

const SearchAgentScene = () => {
  const f = useCurrentFrame();

  // ── Timing ────────────────────────────────────────────────────────────────
  // Phase 1: cursor enters from right → arrives at input field
  // Phase 2: click input, dart aside to not block typing
  // Phase 3: typing happens, cursor drifts naturally
  // Phase 4: cursor moves to button, hovers, clicks
  // Phase 5: cursor lifts slightly after click
  const ARRIVE_F = 28; // cursor arrives at input & clicks
  const PARK_F = 44; // cursor finishes moving aside (out of the way)
  const TYPE_START = 34;
  const TYPE_END = 169; // 135 frames of typing (another 50% slower)
  const MOVE_BTN_F = 173; // start moving toward button
  const CLICK2_F = 191; // click button
  const LIFT_F = 203;

  // ── Cursor — precompute exact drift values at MOVE_BTN_F for smooth handoff
  const PARK_CY = 596; // where cursor settles after click 1 (near input center)
  const BTN_Y = 578; // button center Y (card 1280px, scale 1.3, body 234px)
  const driftXEnd = 1090 + Math.sin((MOVE_BTN_F - PARK_F) / 22) * 9;
  const driftYEnd = PARK_CY + Math.sin((MOVE_BTN_F - PARK_F) / 17) * 5;

  // ── Cursor X ──────────────────────────────────────────────────────────────
  let cx: number;
  if (f <= ARRIVE_F) {
    cx = interpolate(f, [2, ARRIVE_F], [1620, 660], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (f <= PARK_F) {
    cx = interpolate(f, [ARRIVE_F, PARK_F], [660, 1090], {
      easing: Easing.out(Easing.back(1.25)),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (f <= MOVE_BTN_F) {
    cx = 1090 + Math.sin((f - PARK_F) / 22) * 9;
  } else if (f <= CLICK2_F) {
    cx = interpolate(f, [MOVE_BTN_F, CLICK2_F], [driftXEnd, 960], {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else {
    cx = interpolate(f, [CLICK2_F, LIFT_F], [960, 978], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }

  // ── Cursor Y ──────────────────────────────────────────────────────────────
  let cy: number;
  if (f <= ARRIVE_F) {
    cy = interpolate(f, [2, ARRIVE_F], [160, 591], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (f <= PARK_F) {
    // Settle to PARK_CY — matches drift start exactly (sin(0)=0)
    cy = interpolate(f, [ARRIVE_F, PARK_F], [591, PARK_CY], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (f <= MOVE_BTN_F) {
    cy = PARK_CY + Math.sin((f - PARK_F) / 17) * 5;
  } else if (f <= CLICK2_F) {
    // Start exactly where drift ended — no jump
    cy = interpolate(f, [MOVE_BTN_F, CLICK2_F], [driftYEnd, BTN_Y], {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else {
    cy = interpolate(f, [CLICK2_F, LIFT_F], [BTN_Y, BTN_Y - 24], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }

  // ── Click squish ──────────────────────────────────────────────────────────
  const clickScale1 = interpolate(
    f,
    [ARRIVE_F, ARRIVE_F + 3, ARRIVE_F + 9],
    [1, 0.68, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const clickScale2 = interpolate(
    f,
    [CLICK2_F, CLICK2_F + 3, CLICK2_F + 9],
    [1, 0.68, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const cursorScale = f < MOVE_BTN_F ? clickScale1 : clickScale2;
  const cursorOp = Math.min(
    fi(f, 2, 10),
    interpolate(f, [LIFT_F, LIFT_F + 8], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  // ── Button pop & glow on hover + click ────────────────────────────────────
  const btnPop = interpolate(
    f,
    [CLICK2_F, CLICK2_F + 4, CLICK2_F + 10],
    [1, 1.13, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const buttonGlow = interpolate(f, [MOVE_BTN_F, CLICK2_F], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ── Typing ────────────────────────────────────────────────────────────────
  const inputFocused = f >= ARRIVE_F + 2;
  const chars = Math.floor(
    interpolate(f, [TYPE_START, TYPE_END], [0, QUERY.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const showCaret = f >= TYPE_START && f < TYPE_END + 10;
  const blink = Math.floor(f / 12) % 2 === 0;
  const isSearching = f >= CLICK2_F;
  const dotCount = isSearching ? Math.floor(((f - CLICK2_F) / 9) % 4) : 0;

  const headerOp = interpolate(f, [TYPE_START - 10, TYPE_START + 5], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Header collapses its height as it fades, then card scales up 30%
  const headerMaxH = interpolate(
    f,
    [TYPE_START - 8, TYPE_START + 6],
    [200, 0],
    {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const focusScale = interpolate(f, [TYPE_START, TYPE_START + 18], [1, 1.3], {
    easing: Easing.out(Easing.back(1.35)),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardOp = fi(f, 0, 14);
  const cardY = sp(f, 55, 0, 24);
  const cardScale = interpolate(f, [0, 24], [0.91, 1], {
    easing: Easing.out(Easing.back(1.6)),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <BlobBg />
      <DotMap />
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            opacity: cardOp,
            transform: `translateY(${cardY}px) scale(${cardScale * focusScale})`,
            background: "white",
            borderRadius: 28,
            boxShadow:
              "0 32px 100px rgba(0,115,255,0.14), 0 6px 28px rgba(0,0,0,0.07)",
            border: "1px solid rgba(0,115,255,0.10)",
            width: 1280,
            overflow: "hidden",
          }}
        >
          {/* Header collapses as typing begins, card then scales up to fill focus */}
          <div style={{ overflow: "hidden", maxHeight: headerMaxH }}>
            <div
              style={{
                padding: "52px 68px 32px",
                borderBottom: "1px solid #F1F5F9",
                opacity: headerOp,
              }}
            >
              <div
                style={{
                  fontSize: 66,
                  fontWeight: 800,
                  color: DARK,
                  fontFamily: "Inter, system-ui, sans-serif",
                  letterSpacing: "-2.5px",
                  marginBottom: 12,
                }}
              >
                AI Talent Agent
              </div>
              <div
                style={{
                  fontSize: 24,
                  color: GRAY,
                  fontFamily: "Inter, system-ui, sans-serif",
                  lineHeight: 1.5,
                }}
              >
                Describe who you're looking for — your agent does the rest.
              </div>
            </div>
          </div>
          <div style={{ padding: "32px 68px 52px" }}>
            <div
              style={{
                borderRadius: 16,
                border: `2px solid rgba(0,115,255,${inputFocused ? 0.2 + buttonGlow * 0.8 : 0.12})`,
                overflow: "hidden",
                boxShadow: `0 4px 32px rgba(0,115,255,${0.06 + buttonGlow * 0.2})`,
              }}
            >
              <div
                style={{
                  padding: "22px 28px",
                  minHeight: 72,
                  display: "flex",
                  alignItems: "center",
                  background: "white",
                }}
              >
                <span
                  style={{
                    fontSize: 28,
                    fontFamily: "Inter, system-ui, sans-serif",
                    color: chars > 0 ? DARK : "#94a3b8",
                    flex: 1,
                  }}
                >
                  {chars > 0
                    ? QUERY.slice(0, chars)
                    : "Senior Backend Engineer, London, TypeScript & Payments"}
                  {showCaret && (
                    <span
                      style={{
                        opacity: blink ? 1 : 0,
                        color: BLUE,
                        fontSize: 32,
                        fontWeight: 300,
                      }}
                    >
                      |
                    </span>
                  )}
                </span>
              </div>
              <div
                style={{
                  transform: `scale(${btnPop})`,
                  transformOrigin: "center",
                }}
              >
                <div
                  style={{
                    background:
                      "linear-gradient(90deg, #2563EB 0%, #7C3AED 100%)",
                    color: "white",
                    padding: "20px 28px",
                    fontSize: 24,
                    fontWeight: 700,
                    fontFamily: "Inter, system-ui, sans-serif",
                    textAlign: "center",
                  }}
                >
                  {isSearching
                    ? `Searching${".".repeat(dotCount)}`
                    : "Start Search"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>

      <div style={{ opacity: cursorOp }}>
        <MouseCursor x={cx} y={cy} scale={cursorScale} />
      </div>
    </AbsoluteFill>
  );
};

// ── SCENE A: Multi-source sweep ──────────────────────────────────────────────
const MULTI_SOURCES = [
  { name: "Web Search", color: "#60A5FA" },
  { name: "LinkedIn", color: "#0A66C2" },
  { name: "Apollo", color: "#FF6B6B" },
  { name: "GitHub", color: "#A78BFA" },
  { name: "Hunter.io", color: "#F59E0B" },
  { name: "Crunchbase", color: "#06B6D4" },
  { name: "AngelList", color: "#F472B6" },
  { name: "Stack Overflow", color: "#F97316" },
];

const MultiSourceScene = () => {
  const f = useCurrentFrame();
  const CX = 960,
    CY = 540,
    R = 370;

  // ── 1. Circle + query appear first ────────────────────────────────────────
  const circleOp = fi(f, 0, 12);
  const circleSc = interpolate(f, [0, 14], [0.55, 1], {
    easing: Easing.out(Easing.back(1.8)),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const queryOp = fi(f, 2, 12);
  const querySc = interpolate(f, [2, 16], [0.7, 1], {
    easing: Easing.out(Easing.back(1.8)),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ── 2. Counter runs the full scene, blows past 3000 ───────────────────────
  const counterVal = Math.floor(
    interpolate(f, [6, 149], [0, 3600], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  // ── 3. Nodes appear after circle (activateF shifted to f≥28) ──────────────
  // activateF = 28 + i*9 → first node at 28, last at 91

  // ── 4. Exit: blur → radial glow bloom → white flash (same as f940) ────────
  const EXIT_START = 112;
  const exitBlur = interpolate(f, [EXIT_START, 148], [0, 9], {
    easing: Easing.in(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const glowOp = interpolate(f, [EXIT_START, 143], [0, 0.52], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const whiteOp = interpolate(f, [135, 149], [0, 1], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      {/* Content wrapper — blurs on exit */}
      <AbsoluteFill
        style={{
          filter: exitBlur > 0 ? `blur(${exitBlur}px)` : undefined,
        }}
      >
        <BlobBg />
        <DotMap />
        {/* Center ambient glow */}
        <div
          style={{
            position: "absolute",
            left: CX - 280,
            top: CY - 280,
            width: 560,
            height: 560,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(0,115,255,0.09) 0%, transparent 65%)",
            pointerEvents: "none",
          }}
        />

        {/* SVG: lines + particles */}
        <svg
          style={{ position: "absolute", top: 0, left: 0 }}
          width="1920"
          height="1080"
        >
          {MULTI_SOURCES.map((src, i) => {
            const angle =
              (i / MULTI_SOURCES.length) * Math.PI * 2 - Math.PI / 2;
            const nx = CX + R * Math.cos(angle);
            const ny = CY + R * Math.sin(angle);
            const dx = nx - CX;
            const dy = ny - CY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const PILL_R = 106;
            const ex = nx - (dx / dist) * PILL_R;
            const ey = ny - (dy / dist) * PILL_R;
            const activateF = 28 + i * 9;
            const lineLen = Math.sqrt((ex - CX) ** 2 + (ey - CY) ** 2);
            const lineProg = interpolate(
              f,
              [activateF, activateF + 14],
              [0, 1],
              {
                easing: Easing.out(Easing.cubic),
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              },
            );

            const PULSE_SEG = 55;
            const PULSE_PERIOD = 40;
            const cycleF = Math.max(0, f - (activateF + 14));
            const prog = (cycleF % PULSE_PERIOD) / PULSE_PERIOD;
            const pulseOffset = -(1 - prog) * (lineLen - PULSE_SEG);

            return (
              <g key={i}>
                {/* Glow halo */}
                <line
                  x1={CX}
                  y1={CY}
                  x2={ex}
                  y2={ey}
                  stroke={src.color}
                  strokeWidth={7}
                  strokeOpacity={
                    lineProg * (0.06 + Math.sin(f / 9 + i * 0.8) * 0.025)
                  }
                  strokeLinecap="round"
                  strokeDasharray={lineLen}
                  strokeDashoffset={lineLen * (1 - lineProg)}
                />
                {/* Base line */}
                <line
                  x1={CX}
                  y1={CY}
                  x2={ex}
                  y2={ey}
                  stroke={src.color}
                  strokeWidth={1.5}
                  strokeOpacity={0.32}
                  strokeDasharray={lineLen}
                  strokeDashoffset={lineLen * (1 - lineProg)}
                />
                {/* Traveling pulse */}
                {lineProg >= 1 && (
                  <line
                    x1={CX}
                    y1={CY}
                    x2={ex}
                    y2={ey}
                    stroke={src.color}
                    strokeWidth={3}
                    strokeOpacity={0.9}
                    strokeLinecap="round"
                    strokeDasharray={`${PULSE_SEG} ${lineLen * 3}`}
                    strokeDashoffset={pulseOffset}
                  />
                )}
                {/* Particles */}
                {[0, 1, 2].map((j) => {
                  const pStart = activateF + 18 + j * 14;
                  const pT = interpolate(f, [pStart, pStart + 28], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  });
                  if (pT === 0 || pT === 1) return null;
                  const px = ex + (CX - ex) * pT;
                  const py = ey + (CY - ey) * pT;
                  const pOp = interpolate(
                    pT,
                    [0.0, 0.12, 0.78, 1.0],
                    [0, 1, 0.9, 0],
                    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                  );
                  return (
                    <g key={j}>
                      <circle
                        cx={px}
                        cy={py}
                        r={11}
                        fill={src.color}
                        opacity={pOp * 0.22}
                      />
                      <circle
                        cx={px}
                        cy={py}
                        r={5}
                        fill={src.color}
                        opacity={pOp}
                      />
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>

        {/* Source node pills */}
        {MULTI_SOURCES.map((src, i) => {
          const angle = (i / MULTI_SOURCES.length) * Math.PI * 2 - Math.PI / 2;
          const nx = CX + R * Math.cos(angle);
          const ny = CY + R * Math.sin(angle);
          const activateF = 28 + i * 9;
          const nodeOp = fi(f, activateF, 10);
          const nodeSc = interpolate(f, [activateF, activateF + 14], [0.4, 1], {
            easing: Easing.out(Easing.back(1.9)),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const dotPulse = 0.45 + Math.sin(f / 11 + i * 0.9) * 0.45;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: nx,
                top: ny,
                transform: `translate(-50%, -50%) scale(${nodeSc})`,
                opacity: nodeOp,
              }}
            >
              <div
                style={{
                  background: "white",
                  border: `2px solid ${src.color}80`,
                  borderRadius: 100,
                  padding: "13px 26px",
                  display: "flex",
                  alignItems: "center",
                  gap: 11,
                  boxShadow: `0 3px 18px ${src.color}28, 0 1px 6px rgba(0,0,0,0.07)`,
                  whiteSpace: "nowrap" as const,
                }}
              >
                <div
                  style={{
                    width: 9,
                    height: 9,
                    borderRadius: "50%",
                    background: src.color,
                    opacity: dotPulse,
                  }}
                />
                <span
                  style={{
                    fontSize: 18,
                    fontWeight: 600,
                    color: "#1E293B",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  {src.name}
                </span>
              </div>
            </div>
          );
        })}

        {/* Query pill — floats above the circle, independently positioned */}
        <div
          style={{
            position: "absolute",
            left: CX,
            top: CY - 182, // circle_r(130) + gap(24) + pill_half_h(28)
            transform: `translate(-50%, -50%) scale(${querySc})`,
            opacity: queryOp,
            background: "rgba(0,115,255,0.08)",
            border: "2px solid rgba(0,115,255,0.38)",
            borderRadius: 100,
            padding: "16px 38px",
            fontSize: 20,
            fontWeight: 600,
            color: "#0073FF",
            fontFamily: "Inter, sans-serif",
            boxShadow: "0 0 40px rgba(0,115,255,0.14)",
            whiteSpace: "nowrap" as const,
          }}
        >
          Senior Backend Engineer · London · TypeScript
        </div>

        {/* Counter circle — exactly at (CX, CY), where all lines converge */}
        <div
          style={{
            position: "absolute",
            left: CX,
            top: CY,
            transform: `translate(-50%, -50%) scale(${circleSc})`,
            opacity: circleOp,
            width: 260,
            height: 260,
            borderRadius: "50%",
            background: "white",
            border: "2.5px solid rgba(0,115,255,0.32)",
            boxShadow:
              "0 0 80px rgba(0,115,255,0.18), 0 6px 32px rgba(0,115,255,0.12), 0 2px 10px rgba(0,0,0,0.05)",
            display: "flex",
            flexDirection: "column" as const,
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
          }}
        >
          <div
            style={{
              fontSize: 68,
              fontWeight: 900,
              color: "#0F172A",
              letterSpacing: "-3px",
              fontFamily: "Inter, sans-serif",
              lineHeight: 1,
            }}
          >
            {counterVal.toLocaleString()}
          </div>
          <div
            style={{
              fontSize: 13,
              color: "#64748B",
              fontFamily: "Inter, sans-serif",
              textTransform: "uppercase" as const,
              letterSpacing: "2.5px",
              fontWeight: 600,
            }}
          >
            profiles found
          </div>
        </div>
      </AbsoluteFill>

      {/* Radial corporate glow bloom */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(0,115,255,0.55) 0%, rgba(99,102,241,0.30) 45%, transparent 75%)",
          opacity: glowOp,
          pointerEvents: "none",
        }}
      />
      {/* White flash */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "white",
          opacity: whiteOp,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

// ── SCENE B: Agent reasoning log ──────────────────────────────────────────────
const REASONING_LINES = [
  {
    icon: "✓",
    iconColor: "#22C55E",
    text: "Sweeping 8 data sources in parallel...",
    delay: 5,
    dur: 18,
  },
  {
    icon: "✓",
    iconColor: "#22C55E",
    text: "3,000+ raw profiles collected",
    delay: 24,
    dur: 16,
  },
  {
    icon: "⚡",
    iconColor: "#F59E0B",
    text: "Low match rate detected — expanding scope",
    delay: 42,
    dur: 18,
  },
  {
    icon: "+",
    iconColor: "#0073FF",
    text: 'Adding: "Staff Eng · TypeScript · Fintech UK"  (+89)',
    delay: 62,
    dur: 24,
  },
  {
    icon: "⚡",
    iconColor: "#F59E0B",
    text: "Pattern detected: top results share Payments API",
    delay: 88,
    dur: 22,
  },
  {
    icon: "+",
    iconColor: "#0073FF",
    text: 'Adding: "Backend · Stripe / Monzo alumni"  (+56)',
    delay: 112,
    dur: 20,
  },
  {
    icon: "✓",
    iconColor: "#22C55E",
    text: "Deduplicating · ranking · scoring...",
    delay: 134,
    dur: 16,
  },
  {
    icon: "→",
    iconColor: "#0073FF",
    text: "312 matched candidates ready",
    delay: 152,
    dur: 14,
  },
];

const CHAT_MSGS = [
  {
    role: "user",
    text: "Senior Backend Engineers · London · TypeScript & Payments",
    delay: 5,
    highlight: false,
  },
  {
    role: "agent",
    text: "Scanning 8 sources simultaneously...",
    delay: 28,
    highlight: false,
  },
  {
    role: "agent",
    text: "3,000+ profiles collected · Analysing quality...",
    delay: 56,
    highlight: false,
  },
  {
    role: "agent",
    text: "Low match rate — expanding scope (+89 profiles)",
    delay: 82,
    highlight: false,
  },
  {
    role: "agent",
    text: "Pattern: Payments API → Adding Stripe & Monzo alumni (+56)",
    delay: 108,
    highlight: false,
  },
  {
    role: "agent",
    text: "Ranking & scoring all candidates...",
    delay: 133,
    highlight: false,
  },
  {
    role: "agent",
    text: "✅  312 qualified candidates ready.",
    delay: 154,
    highlight: true,
  },
] as const;

const AgentReasoningScene = () => {
  const f = useCurrentFrame();

  const cardOp = fi(f, 0, 12);
  const cardSc = interpolate(f, [0, 16], [0.94, 1], {
    easing: Easing.out(Easing.back(1.3)),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Which agent messages show a typing indicator right before appearing
  const showTyping = (delay: number) => f >= delay - 13 && f < delay;

  // Bouncing dot animation offset per dot index
  const dotBounce = (dotIdx: number) => Math.sin(f / 5 + dotIdx * 1.1) * 4;

  return (
    <AbsoluteFill>
      <BlobBg />
      <DotMap />
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            opacity: cardOp,
            transform: `scale(${cardSc})`,
            width: 1540,
            background: "white",
            borderRadius: 24,
            border: "1px solid rgba(0,115,255,0.10)",
            boxShadow:
              "0 28px 80px rgba(0,115,255,0.10), 0 4px 24px rgba(0,0,0,0.05)",
            overflow: "hidden",
          }}
        >
          {/* Chat header */}
          <div
            style={{
              padding: "18px 28px",
              borderBottom: "1px solid #F1F5F9",
              background: "#FAFBFF",
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            {/* Agent avatar */}
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #0073FF, #7C3AED)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  fontSize: 16,
                  fontWeight: 800,
                  color: "white",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                U
              </span>
            </div>
            <div>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  color: "#0F172A",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                Upskill Agent
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  marginTop: 2,
                }}
              >
                <div
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: "#22C55E",
                    opacity: 0.6 + Math.sin(f / 8) * 0.4,
                  }}
                />
                <span
                  style={{
                    fontSize: 12,
                    color: "#22C55E",
                    fontWeight: 600,
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  Online · processing your request
                </span>
              </div>
            </div>
          </div>

          {/* Messages area */}
          <div
            style={{
              padding: "24px 32px 28px",
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            {CHAT_MSGS.map((msg, i) => {
              if (f < msg.delay) return null;
              const msgOp = fi(f, msg.delay, 7);
              const msgY = interpolate(
                f,
                [msg.delay, msg.delay + 10],
                [14, 0],
                {
                  easing: Easing.out(Easing.cubic),
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                },
              );
              const isUser = msg.role === "user";
              const isHighlight = msg.highlight;

              return (
                <div
                  key={i}
                  style={{
                    opacity: msgOp,
                    transform: `translateY(${msgY}px)`,
                    display: "flex",
                    justifyContent: isUser ? "flex-end" : "flex-start",
                    alignItems: "flex-end",
                    gap: 10,
                  }}
                >
                  {/* Agent avatar for agent messages */}
                  {!isUser && (
                    <div
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: "50%",
                        background: "linear-gradient(135deg, #0073FF, #7C3AED)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: 800,
                          color: "white",
                          fontFamily: "Inter, sans-serif",
                        }}
                      >
                        U
                      </span>
                    </div>
                  )}

                  {/* Bubble */}
                  <div
                    style={{
                      maxWidth: "72%",
                      padding: isHighlight ? "20px 32px" : "16px 26px",
                      borderRadius: isUser
                        ? "18px 18px 4px 18px"
                        : "18px 18px 18px 4px",
                      background: isUser
                        ? "linear-gradient(135deg, #0073FF, #2563EB)"
                        : isHighlight
                          ? "rgba(0,115,255,0.06)"
                          : "#F8FAFC",
                      border: isHighlight
                        ? "1.5px solid rgba(0,115,255,0.20)"
                        : isUser
                          ? "none"
                          : "1px solid #EEF2F7",
                      boxShadow: isUser
                        ? "0 4px 16px rgba(0,115,255,0.25)"
                        : isHighlight
                          ? "0 4px 20px rgba(0,115,255,0.10)"
                          : "0 1px 4px rgba(0,0,0,0.05)",
                    }}
                  >
                    <div
                      style={{
                        fontSize: isHighlight ? 26 : 22,
                        fontWeight: isHighlight ? 700 : isUser ? 500 : 400,
                        color: isUser
                          ? "white"
                          : isHighlight
                            ? "#0F172A"
                            : "#334155",
                        fontFamily: "Inter, sans-serif",
                        lineHeight: 1.5,
                      }}
                    >
                      {msg.text}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Typing indicator — shows before each agent message */}
            {CHAT_MSGS.filter((m) => m.role === "agent").map((msg, i) =>
              showTyping(msg.delay) ? (
                <div
                  key={`typing-${i}`}
                  style={{
                    display: "flex",
                    alignItems: "flex-end",
                    gap: 10,
                    opacity: interpolate(
                      f,
                      [msg.delay - 13, msg.delay - 8],
                      [0, 1],
                      {
                        extrapolateLeft: "clamp",
                        extrapolateRight: "clamp",
                      },
                    ),
                  }}
                >
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      background: "linear-gradient(135deg, #0073FF, #7C3AED)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 800,
                        color: "white",
                        fontFamily: "Inter, sans-serif",
                      }}
                    >
                      U
                    </span>
                  </div>
                  <div
                    style={{
                      padding: "14px 20px",
                      borderRadius: "18px 18px 18px 4px",
                      background: "#F8FAFC",
                      border: "1px solid #EEF2F7",
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    {[0, 1, 2].map((d) => (
                      <div
                        key={d}
                        style={{
                          width: 7,
                          height: 7,
                          borderRadius: "50%",
                          background: "#94A3B8",
                          transform: `translateY(${dotBounce(d)}px)`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              ) : null,
            )}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ── SCENE 8: Candidates flood list ───────────────────────────────────────────
// Card height: 80px content + 6px gap = 86px per card
// 50 candidates × 86px = 4300px total — viewport ~920px — max scroll 3380px
// We scroll to -3200px (safe, always shows content)
const FLOOD_CANDIDATES = [
  {
    name: "Alex Chen",
    role: "Senior Backend Engineer",
    company: "Stripe",
    loc: "London, UK",
    score: 97,
    img: 1,
  },
  {
    name: "James Morrison",
    role: "Lead Backend Developer",
    company: "Monzo",
    loc: "London, UK",
    score: 94,
    img: 2,
  },
  {
    name: "Priya Sharma",
    role: "Sr. Software Engineer",
    company: "Revolut",
    loc: "London, UK",
    score: 93,
    img: 3,
  },
  {
    name: "Luca Bianchi",
    role: "Backend Engineer",
    company: "Wise",
    loc: "London, UK",
    score: 91,
    img: 4,
  },
  {
    name: "Sophie Williams",
    role: "Platform Engineer",
    company: "Checkout.com",
    loc: "London, UK",
    score: 90,
    img: 5,
  },
  {
    name: "Kai Nakamura",
    role: "Sr. Backend Engineer",
    company: "GoCardless",
    loc: "London, UK",
    score: 89,
    img: 6,
  },
  {
    name: "Omar Hassan",
    role: "Backend Engineer",
    company: "Starling Bank",
    loc: "London, UK",
    score: 88,
    img: 7,
  },
  {
    name: "Elena Popescu",
    role: "Software Engineer",
    company: "Funding Circle",
    loc: "London, UK",
    score: 87,
    img: 8,
  },
  {
    name: "Ryan O'Brien",
    role: "Sr. Backend Engineer",
    company: "Atom Bank",
    loc: "Manchester, UK",
    score: 85,
    img: 9,
  },
  {
    name: "Anna Kowalski",
    role: "Backend Developer",
    company: "Klarna",
    loc: "Remote, EU",
    score: 84,
    img: 10,
  },
  {
    name: "David Park",
    role: "Sr. Backend Engineer",
    company: "PayPal",
    loc: "London, UK",
    score: 83,
    img: 11,
  },
  {
    name: "Nina Bergström",
    role: "Platform Engineer",
    company: "Adyen",
    loc: "Remote, EU",
    score: 82,
    img: 12,
  },
  {
    name: "Carlos Ruiz",
    role: "Backend Engineer",
    company: "Mambu",
    loc: "London, UK",
    score: 81,
    img: 13,
  },
  {
    name: "Fatima Al-Said",
    role: "Software Engineer",
    company: "Paysafe",
    loc: "London, UK",
    score: 80,
    img: 14,
  },
  {
    name: "Tom Fletcher",
    role: "Sr. Backend Developer",
    company: "Tandem",
    loc: "London, UK",
    score: 79,
    img: 15,
  },
  {
    name: "Yuki Tanaka",
    role: "Backend Engineer",
    company: "Volt.io",
    loc: "Remote",
    score: 78,
    img: 16,
  },
  {
    name: "Lucas Müller",
    role: "Sr. Software Engineer",
    company: "SumUp",
    loc: "London, UK",
    score: 77,
    img: 17,
  },
  {
    name: "Isabella Costa",
    role: "Backend Developer",
    company: "Primer",
    loc: "Remote, EU",
    score: 76,
    img: 18,
  },
  {
    name: "Amir Patel",
    role: "Platform Engineer",
    company: "Railsr",
    loc: "London, UK",
    score: 75,
    img: 19,
  },
  {
    name: "Charlotte Green",
    role: "Software Engineer",
    company: "ClearBank",
    loc: "London, UK",
    score: 74,
    img: 20,
  },
  {
    name: "Marco Rossi",
    role: "Backend Engineer",
    company: "Nuvei",
    loc: "Remote",
    score: 73,
    img: 21,
  },
  {
    name: "Sara Lindqvist",
    role: "Sr. Backend Engineer",
    company: "Pleo",
    loc: "Remote, EU",
    score: 72,
    img: 22,
  },
  {
    name: "Hassan Al-Farsi",
    role: "Backend Developer",
    company: "Ebury",
    loc: "London, UK",
    score: 71,
    img: 23,
  },
  {
    name: "Mei Lin",
    role: "Software Engineer",
    company: "Currencycloud",
    loc: "London, UK",
    score: 70,
    img: 24,
  },
  {
    name: "Ben Carter",
    role: "Backend Engineer",
    company: "OakNorth",
    loc: "London, UK",
    score: 69,
    img: 25,
  },
  {
    name: "Liu Wei",
    role: "Sr. Backend Engineer",
    company: "TrueLayer",
    loc: "London, UK",
    score: 68,
    img: 26,
  },
  {
    name: "Amara Diallo",
    role: "Software Engineer",
    company: "Griffin",
    loc: "London, UK",
    score: 67,
    img: 27,
  },
  {
    name: "Patrick O'Neill",
    role: "Backend Developer",
    company: "Plaid",
    loc: "Remote",
    score: 66,
    img: 28,
  },
  {
    name: "Zara Ahmed",
    role: "Sr. Software Engineer",
    company: "Yapily",
    loc: "London, UK",
    score: 65,
    img: 29,
  },
  {
    name: "Igor Petrov",
    role: "Backend Engineer",
    company: "Banking Circle",
    loc: "Remote, EU",
    score: 64,
    img: 30,
  },
  {
    name: "Chloe Dubois",
    role: "Platform Engineer",
    company: "Finastra",
    loc: "London, UK",
    score: 63,
    img: 31,
  },
  {
    name: "Rafael Santos",
    role: "Software Engineer",
    company: "Salt Edge",
    loc: "Remote",
    score: 62,
    img: 32,
  },
  {
    name: "Nadia Okonkwo",
    role: "Backend Developer",
    company: "Telleroo",
    loc: "London, UK",
    score: 61,
    img: 33,
  },
  {
    name: "Stefan Müller",
    role: "Sr. Backend Engineer",
    company: "Raisin",
    loc: "Remote, EU",
    score: 60,
    img: 34,
  },
  {
    name: "Emma Johnson",
    role: "Software Engineer",
    company: "Currensea",
    loc: "London, UK",
    score: 59,
    img: 35,
  },
  {
    name: "Olivia Brown",
    role: "Sr. Backend Engineer",
    company: "Modulr",
    loc: "London, UK",
    score: 58,
    img: 36,
  },
  {
    name: "Jin Park",
    role: "Backend Developer",
    company: "Contis",
    loc: "London, UK",
    score: 57,
    img: 37,
  },
  {
    name: "Francesca Ricci",
    role: "Software Engineer",
    company: "Soldo",
    loc: "Remote, EU",
    score: 56,
    img: 38,
  },
  {
    name: "Ali Mahmoud",
    role: "Platform Engineer",
    company: "Moneyhub",
    loc: "Bristol, UK",
    score: 55,
    img: 39,
  },
  {
    name: "Katya Sorokina",
    role: "Backend Engineer",
    company: "Flagstone",
    loc: "London, UK",
    score: 54,
    img: 40,
  },
  {
    name: "Diego Hernández",
    role: "Sr. Software Engineer",
    company: "Deposit Solutions",
    loc: "Remote, EU",
    score: 53,
    img: 41,
  },
  {
    name: "Fiona Campbell",
    role: "Backend Developer",
    company: "Countingup",
    loc: "London, UK",
    score: 52,
    img: 42,
  },
  {
    name: "Takeshi Yamamoto",
    role: "Backend Engineer",
    company: "Cleo",
    loc: "London, UK",
    score: 51,
    img: 43,
  },
  {
    name: "Layla Hassan",
    role: "Software Engineer",
    company: "Monese",
    loc: "London, UK",
    score: 50,
    img: 44,
  },
  {
    name: "Andrés Torres",
    role: "Sr. Backend Engineer",
    company: "Pareteum",
    loc: "Remote",
    score: 49,
    img: 45,
  },
  {
    name: "Ingrid Johansson",
    role: "Platform Engineer",
    company: "Vyne",
    loc: "London, UK",
    score: 48,
    img: 46,
  },
  {
    name: "Kevin Osei",
    role: "Backend Developer",
    company: "Zopa",
    loc: "London, UK",
    score: 47,
    img: 47,
  },
  {
    name: "Maria Fernández",
    role: "Software Engineer",
    company: "Bud",
    loc: "London, UK",
    score: 46,
    img: 48,
  },
  {
    name: "Sven Nielsen",
    role: "Backend Engineer",
    company: "Froda",
    loc: "Remote, EU",
    score: 45,
    img: 49,
  },
  {
    name: "Ava Thompson",
    role: "Sr. Software Engineer",
    company: "Flux",
    loc: "London, UK",
    score: 44,
    img: 50,
  },
];

const scoreColor = (s: number) => (s >= 90 ? GREEN : s >= 80 ? BLUE : GRAY);

// Card height ~86px × 50 = 4300px total. Viewport ≈ 920px. Max safe scroll = 3380px.
const FLOOD_MAX_SCROLL = 3200;

const CandidatesFloodScene = () => {
  const f = useCurrentFrame();

  const headerOp = fi(f, 0, 12);
  const headerY = sp(f, 16, 0, 14);

  const SCROLL_START = 16;
  const SCROLL_END = 172;
  const scrollY = interpolate(
    f,
    [SCROLL_START, SCROLL_END],
    [0, -FLOOD_MAX_SCROLL],
    {
      easing: Easing.in(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const counterVal = Math.floor(
    interpolate(f, [SCROLL_START, SCROLL_END], [0, 312], {
      easing: Easing.in(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  // ── Exit effect: blur → radial glow → white fade (~1.3s before end) ─────────
  const EXIT_START = 140;
  const exitT = interpolate(f, [EXIT_START, 176], [0, 1], {
    easing: Easing.in(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitBlur = exitT * 9;
  const glowOp = interpolate(f, [EXIT_START, 168], [0, 0.55], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const whiteOp = interpolate(f, [160, 179], [0, 1], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <BlobBg />
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          padding: "48px 180px 0",
          filter: exitBlur > 0 ? `blur(${exitBlur}px)` : undefined,
        }}
      >
        {/* Header */}
        <div
          style={{
            opacity: headerOp,
            transform: `translateY(${headerY}px)`,
            marginBottom: 18,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              fontSize: 12,
              color: BLUE,
              fontWeight: 700,
              fontFamily: "Inter, sans-serif",
              letterSpacing: "0.08em",
              marginBottom: 6,
              textTransform: "uppercase",
            }}
          >
            Search Results
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                fontSize: 25,
                fontWeight: 800,
                color: DARK,
                fontFamily: "Inter, sans-serif",
                letterSpacing: "-0.5px",
              }}
            >
              Senior Backend Engineer · London · TypeScript
            </div>
            <div style={{ fontSize: 16, fontFamily: "Inter, sans-serif" }}>
              <span style={{ color: BLUE, fontWeight: 800 }}>{counterVal}</span>
              <span style={{ color: GRAY, fontWeight: 500 }}>
                {" "}
                candidates found
              </span>
            </div>
          </div>
          <div
            style={{
              marginTop: 8,
              height: 2,
              background: "#F1F5F9",
              borderRadius: 2,
            }}
          >
            <div
              style={{
                width: `${Math.min(100, ((f - SCROLL_START) / (SCROLL_END - SCROLL_START)) * 100)}%`,
                height: "100%",
                background: `linear-gradient(90deg, ${BLUE}, #7C3AED)`,
                borderRadius: 2,
              }}
            />
          </div>
        </div>

        {/* List */}
        <div style={{ flex: 1, overflow: "hidden", position: "relative" }}>
          <div style={{ transform: `translateY(${scrollY}px)` }}>
            {FLOOD_CANDIDATES.map((c, i) => {
              const eOp = fi(f, 3 + i * 1.0, 6);
              const eY = interpolate(
                f,
                [3 + i * 1.0, 3 + i * 1.0 + 8],
                [18, 0],
                {
                  easing: Easing.out(Easing.quad),
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                },
              );
              const sc = scoreColor(c.score);
              return (
                <div
                  key={i}
                  style={{
                    opacity: eOp,
                    transform: `translateY(${eY}px)`,
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    background: "white",
                    borderRadius: 12,
                    padding: "11px 20px",
                    marginBottom: 6,
                    border: i === 0 ? `2px solid ${BLUE}` : "1px solid #E8EEFF",
                    boxShadow:
                      i === 0
                        ? "0 8px 32px rgba(0,115,255,0.13)"
                        : "0 2px 6px rgba(0,0,0,0.04)",
                  }}
                >
                  <Img
                    src={`https://i.pravatar.cc/56?img=${c.img}`}
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: "50%",
                      objectFit: "cover",
                      flexShrink: 0,
                      border: "2px solid #F1F5F9",
                    }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        marginBottom: 2,
                      }}
                    >
                      <span
                        style={{
                          fontSize: 15,
                          fontWeight: 700,
                          color: DARK,
                          fontFamily: "Inter, sans-serif",
                        }}
                      >
                        {c.name}
                      </span>
                      {i === 0 && (
                        <span
                          style={{
                            fontSize: 11,
                            fontWeight: 700,
                            color: BLUE,
                            background: "rgba(0,115,255,0.08)",
                            padding: "2px 8px",
                            borderRadius: 100,
                            fontFamily: "Inter, sans-serif",
                          }}
                        >
                          Top Match
                        </span>
                      )}
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        color: GRAY,
                        fontFamily: "Inter, sans-serif",
                      }}
                    >
                      {c.role} ·{" "}
                      <span style={{ color: "#475569" }}>{c.company}</span>
                    </div>
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: GRAY,
                      fontFamily: "Inter, sans-serif",
                      flexShrink: 0,
                    }}
                  >
                    📍 {c.loc}
                  </div>
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: "50%",
                      border: `3px solid ${sc}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 13,
                        fontWeight: 800,
                        color: sc,
                        fontFamily: "Inter, sans-serif",
                      }}
                    >
                      {c.score}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: 160,
              background: "linear-gradient(to bottom, transparent, white)",
              pointerEvents: "none",
            }}
          />
        </div>
      </AbsoluteFill>

      {/* Radial blue glow bloom */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(0,115,255,0.55) 0%, rgba(99,102,241,0.30) 45%, transparent 75%)",
          opacity: glowOp,
          pointerEvents: "none",
        }}
      />
      {/* Final white fade */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "white",
          opacity: whiteOp,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

// ── SCENE 9: Candidate profile card → 3×2 grid ───────────────────────────────
const PG_CARD_W = 573;
const PG_CARD_H = 460;
const PG_PAD_H = 80;
const PG_PAD_V = 65;
const PG_GAP = 20;
const pgPos = (row: number, col: number) => ({
  left: PG_PAD_H + col * (PG_CARD_W + PG_GAP),
  top: PG_PAD_V + row * (PG_CARD_H + PG_GAP),
});

type PGCardData = {
  name: string;
  role: string;
  company: string;
  loc: string;
  score: number;
  img: number;
};

const PGCard = ({
  d,
  highlight,
  style,
}: {
  d: PGCardData;
  highlight?: boolean;
  style?: React.CSSProperties;
}) => {
  const sc = scoreColor(d.score);
  return (
    <div
      style={{
        width: PG_CARD_W,
        height: PG_CARD_H,
        background: "white",
        borderRadius: 24,
        border: highlight ? `2.5px solid ${BLUE}` : "1.5px solid #E8EEFF",
        boxShadow: highlight
          ? "0 20px 60px rgba(0,115,255,0.18)"
          : "0 8px 28px rgba(0,0,0,0.08)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "32px 28px 26px",
        ...style,
      }}
    >
      <div style={{ position: "relative", marginBottom: 16, flexShrink: 0 }}>
        <Img
          src={`https://i.pravatar.cc/120?img=${d.img}`}
          style={{
            width: 108,
            height: 108,
            borderRadius: "50%",
            objectFit: "cover",
            border: `3px solid ${highlight ? BLUE : "#E8EEFF"}`,
            display: "block",
          }}
        />
        {highlight && (
          <div
            style={{
              position: "absolute",
              bottom: 2,
              right: 2,
              width: 28,
              height: 28,
              borderRadius: "50%",
              background: BLUE,
              border: "2.5px solid white",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ color: "white", fontSize: 12 }}>✦</span>
          </div>
        )}
      </div>
      {highlight && (
        <div
          style={{
            background: "rgba(0,115,255,0.09)",
            borderRadius: 100,
            padding: "3px 14px",
            fontSize: 12,
            fontWeight: 700,
            color: BLUE,
            fontFamily: "Inter, sans-serif",
            marginBottom: 8,
          }}
        >
          Top Match
        </div>
      )}
      <div
        style={{
          fontSize: 21,
          fontWeight: 800,
          color: DARK,
          fontFamily: "Inter, sans-serif",
          textAlign: "center",
          marginBottom: 4,
        }}
      >
        {d.name}
      </div>
      <div
        style={{
          fontSize: 13,
          color: GRAY,
          fontFamily: "Inter, sans-serif",
          textAlign: "center",
          marginBottom: 2,
        }}
      >
        {d.role}
      </div>
      <div
        style={{
          fontSize: 13,
          color: "#475569",
          fontFamily: "Inter, sans-serif",
          textAlign: "center",
        }}
      >
        {d.company} · {d.loc}
      </div>
      <div style={{ flex: 1 }} />
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div
          style={{
            width: 58,
            height: 58,
            borderRadius: "50%",
            border: `3px solid ${sc}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span
            style={{
              fontSize: 17,
              fontWeight: 800,
              color: sc,
              fontFamily: "Inter, sans-serif",
            }}
          >
            {d.score}%
          </span>
        </div>
        <div
          style={{
            fontSize: 13,
            color: GRAY,
            fontFamily: "Inter, sans-serif",
            lineHeight: 1.4,
          }}
        >
          Match
          <br />
          Score
        </div>
      </div>
    </div>
  );
};

// Grid cards defined inline in CandidateProfileScene

const ALEX: PGCardData = {
  name: "Alex Chen",
  role: "Senior Backend Engineer",
  company: "Stripe",
  loc: "London, UK",
  score: 97,
  img: 1,
};

const CandidateProfileScene = () => {
  const f = useCurrentFrame();

  // ── Timing ────────────────────────────────────────────────────────────────
  const CURSOR_ENTER_F = 46;
  const CURSOR_ARRIVE_F = 70;
  const CLICK_F = 70;
  const GRID_FADE_S = 74;
  const GRID_FADE_E = 94;
  const PROFILE_IN_S = 78;
  const SCROLL_START = 118;
  const SCROLL_END = 220;

  // ── Cursor: enters from right, clicks Alex Chen (pgPos(0,0) = left:80,top:65) ─
  const cx = interpolate(f, [CURSOR_ENTER_F, CURSOR_ARRIVE_F], [1720, 366], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cy = interpolate(f, [CURSOR_ENTER_F, CURSOR_ARRIVE_F], [680, 270], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const clickSc = interpolate(
    f,
    [CLICK_F, CLICK_F + 3, CLICK_F + 9],
    [1, 0.68, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const cursorOp = Math.min(
    fi(f, CURSOR_ENTER_F - 4, 8),
    interpolate(f, [GRID_FADE_S, GRID_FADE_S + 14], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  // ── Grid: left-to-right, top-to-bottom appearance ────────────────────────
  const gridOp = interpolate(f, [GRID_FADE_S, GRID_FADE_E], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const GRID_CARDS: (PGCardData & {
    row: number;
    col: number;
    delay: number;
    highlight: boolean;
  })[] = [
    { ...ALEX, row: 0, col: 0, delay: 0, highlight: true },
    {
      name: "James Morrison",
      role: "Lead Backend Developer",
      company: "Monzo",
      loc: "London, UK",
      score: 94,
      img: 2,
      row: 0,
      col: 1,
      delay: 10,
      highlight: false,
    },
    {
      name: "Priya Sharma",
      role: "Sr. Software Engineer",
      company: "Revolut",
      loc: "London, UK",
      score: 93,
      img: 3,
      row: 0,
      col: 2,
      delay: 20,
      highlight: false,
    },
    {
      name: "Luca Bianchi",
      role: "Backend Engineer",
      company: "Wise",
      loc: "London, UK",
      score: 91,
      img: 4,
      row: 1,
      col: 0,
      delay: 30,
      highlight: false,
    },
    {
      name: "Sophie Williams",
      role: "Platform Engineer",
      company: "Checkout.com",
      loc: "London, UK",
      score: 90,
      img: 5,
      row: 1,
      col: 1,
      delay: 40,
      highlight: false,
    },
    {
      name: "Kai Nakamura",
      role: "Sr. Backend Engineer",
      company: "GoCardless",
      loc: "London, UK",
      score: 89,
      img: 6,
      row: 1,
      col: 2,
      delay: 50,
      highlight: false,
    },
  ];

  // ── Profile auto-scroll ───────────────────────────────────────────────────
  const profileOp = fi(f, PROFILE_IN_S, 16);
  const profileY = sp(f, 40, PROFILE_IN_S, 22);
  const innerScrollY = interpolate(f, [SCROLL_START, SCROLL_END], [0, -520], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const CRITERIA = [
    {
      title: "Located in London, UK",
      text: "Alex's LinkedIn profile confirms London, United Kingdom as his current location. He has been based at Stripe's London engineering hub for the past 4 years, working from their East London offices.",
      evidence: [
        {
          label: "linkedin.com/in/alex-chen",
          sub: "Staff Backend Engineer at Stripe · London, United Kingdom · 500+ connections",
        },
        {
          label: "Stripe, Inc.",
          sub: "Engineering hub confirmed in London, UK · East London office since 2018",
        },
      ],
    },
    {
      title: "TypeScript & Node.js expertise — 6+ years",
      text: "TypeScript is Alex's primary language across LinkedIn and GitHub. At Stripe he leads a squad building payment APIs, real-time data pipelines and developer tooling — all in TypeScript and Node.js.",
      evidence: [
        {
          label: "github.com/alexchen",
          sub: "Top languages: TypeScript 68% · Go 22% · SQL 10% · 4,200+ contributions last year",
        },
        {
          label: "Stripe Engineering Blog",
          sub: "Co-author: Scaling our TypeScript monorepo to 2M+ lines — 8,400 reads",
        },
      ],
    },
    {
      title: "Payments & fintech background",
      text: "Alex has spent 4 years at Stripe building payment orchestration infrastructure processing $2B+ annually. His work spans card network integrations, cross-border compliance and fraud-detection APIs.",
      evidence: [
        {
          label: "stripe.com",
          sub: "Global financial infrastructure · $50B valuation · Alex's squad owns transaction routing layer",
        },
        {
          label: "linkedin.com/in/alex-chen",
          sub: "Staff Engineer · Payments Infrastructure · Previously at Monzo and GoCardless",
        },
      ],
    },
    {
      title: "Staff-level leadership & technical mentorship",
      text: "Alex holds the Staff Engineer title at Stripe, requiring cross-team technical leadership. He leads architecture reviews, mentors 6 engineers on his squad, and drove two migrations reducing API latency by 38%.",
      evidence: [
        {
          label: "linkedin.com/in/alex-chen",
          sub: "Staff Backend Engineer · Promoted 2022 after leading Payments v2 migration · 6-engineer squad",
        },
        {
          label: "Stripe Engineering Blog",
          sub: "Author: How we cut payment API latency by 38% — cited in 3 internal RFC documents",
        },
      ],
    },
    {
      title: "Distributed systems & high-scale engineering",
      text: "Stripe handles hundreds of millions of API calls daily. Alex's squad owns the core transaction routing layer at sub-30ms p99 latency, with expertise in Kafka, event-driven architecture and multi-region failover.",
      evidence: [
        {
          label: "github.com/alexchen",
          sub: "stripe-payments-core — TypeScript · Kafka · PostgreSQL · Redis · 142 stars",
        },
        {
          label: "linkedin.com/in/alex-chen",
          sub: "Endorsed: Distributed systems · High availability · Kafka — 28 colleagues",
        },
      ],
    },
  ];

  const SKILLS = [
    "TypeScript",
    "Node.js",
    "Go",
    "Kafka",
    "PostgreSQL",
    "Redis",
    "gRPC",
    "Docker",
    "Kubernetes",
    "AWS",
    "Payment APIs",
    "GraphQL",
  ];

  const EXPERIENCE = [
    {
      company: "Stripe",
      role: "Staff Backend Engineer",
      period: "Jan 2020 – Present",
      color: "#635BFF",
    },
    {
      company: "Monzo",
      role: "Senior Backend Engineer",
      period: "Mar 2018 – Dec 2019",
      color: "#00B2FF",
    },
    {
      company: "GoCardless",
      role: "Backend Engineer",
      period: "Jun 2016 – Feb 2018",
      color: "#22C55E",
    },
  ];

  return (
    <AbsoluteFill>
      <BlobBg />

      {/* ── Grid: 6 candidates appear left-to-right, top-to-bottom ── */}
      <AbsoluteFill style={{ opacity: gridOp }}>
        {GRID_CARDS.map((c, i) => {
          const ap = fi(f, c.delay, 12);
          const ay = sp(f, 24, c.delay, 14);
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                ...pgPos(c.row, c.col),
                opacity: ap,
                transform: `translateY(${ay}px)`,
              }}
            >
              <PGCard d={c} highlight={c.highlight} />
            </div>
          );
        })}
      </AbsoluteFill>

      {/* ── Cursor: enters, clicks Alex Chen ── */}
      <div style={{ opacity: cursorOp }}>
        <MouseCursor x={cx} y={cy} scale={clickSc} />
      </div>

      {/* ── Profile: detailed view with auto-scroll ── */}
      <AbsoluteFill
        style={{
          opacity: profileOp,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            transform: `translateY(${profileY}px)`,
            width: 1100,
            height: 880,
            background: "white",
            borderRadius: 24,
            boxShadow: "0 32px 100px rgba(0,0,0,0.12)",
            border: "2px solid rgba(0,115,255,0.15)",
            overflow: "hidden",
            position: "relative",
          }}
        >
          <div style={{ transform: `translateY(${innerScrollY}px)` }}>
            {/* Header */}
            <div
              style={{
                padding: "26px 44px 20px",
                display: "flex",
                alignItems: "flex-start",
                gap: 20,
                borderBottom: "1px solid #F1F5F9",
              }}
            >
              <Img
                src="https://i.pravatar.cc/80?img=1"
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: `3px solid ${BLUE}`,
                  flexShrink: 0,
                }}
              />
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    marginBottom: 4,
                  }}
                >
                  <span
                    style={{
                      fontSize: 26,
                      fontWeight: 800,
                      color: DARK,
                      fontFamily: "Inter, sans-serif",
                    }}
                  >
                    Alex Chen
                  </span>
                  <div
                    style={{
                      background: "#DCFCE7",
                      color: "#16A34A",
                      fontSize: 12,
                      fontWeight: 700,
                      fontFamily: "Inter, sans-serif",
                      padding: "4px 14px",
                      borderRadius: 100,
                      border: "1.5px solid #86EFAC",
                    }}
                  >
                    Matched 5/5
                  </div>
                </div>
                <div
                  style={{
                    fontSize: 14,
                    color: GRAY,
                    fontFamily: "Inter, sans-serif",
                    marginBottom: 6,
                  }}
                >
                  Staff Backend Engineer · Stripe
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: 20,
                    fontSize: 13,
                    color: GRAY,
                    fontFamily: "Inter, sans-serif",
                    flexWrap: "wrap",
                  }}
                >
                  <span>London, UK</span>
                  <span>8 years exp.</span>
                  <span>Fintech · Payments</span>
                  <span>alex.chen@gmail.com</span>
                </div>
              </div>
              <div
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 13,
                  background: `linear-gradient(135deg, ${BLUE}, #4F46E5)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <span style={{ fontSize: 22, color: "white" }}>✦</span>
              </div>
            </div>

            {/* Bio */}
            <div style={{ padding: "16px 44px 0" }}>
              <p
                style={{
                  fontSize: 14,
                  color: "#475569",
                  fontFamily: "Inter, sans-serif",
                  lineHeight: 1.8,
                  margin: 0,
                }}
              >
                Alex Chen is a{" "}
                <strong style={{ color: DARK }}>
                  Staff Backend Engineer at Stripe's London office
                </strong>{" "}
                with 8+ years building high-scale payment systems. He
                specialises in TypeScript, distributed systems and payment API
                infrastructure. Previously senior roles at{" "}
                <strong style={{ color: DARK }}>Monzo</strong> and{" "}
                <strong style={{ color: DARK }}>GoCardless</strong>. A{" "}
                <strong style={{ color: BLUE }}>
                  direct match for all 5 criteria
                </strong>
                .
              </p>
            </div>

            {/* Criteria Evaluation */}
            <div style={{ padding: "18px 44px 0" }}>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 800,
                  color: DARK,
                  fontFamily: "Inter, sans-serif",
                  marginBottom: 14,
                }}
              >
                Criteria Evaluation
              </div>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 12 }}
              >
                {CRITERIA.map((c, i) => (
                  <div
                    key={i}
                    style={{
                      background: "#F8FAFF",
                      borderRadius: 16,
                      padding: "18px 22px",
                      border: "1px solid #E8EEFF",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        marginBottom: 10,
                      }}
                    >
                      <div
                        style={{
                          width: 22,
                          height: 22,
                          borderRadius: "50%",
                          background: GREEN,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <span
                          style={{
                            fontSize: 11,
                            color: "white",
                            fontWeight: 800,
                          }}
                        >
                          ✓
                        </span>
                      </div>
                      <span
                        style={{
                          fontSize: 14,
                          fontWeight: 700,
                          color: DARK,
                          fontFamily: "Inter, sans-serif",
                        }}
                      >
                        {c.title}
                      </span>
                    </div>
                    <p
                      style={{
                        fontSize: 13,
                        color: "#475569",
                        fontFamily: "Inter, sans-serif",
                        lineHeight: 1.72,
                        margin: "0 0 12px 0",
                      }}
                    >
                      {c.text}
                    </p>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 8,
                      }}
                    >
                      {c.evidence.map((e, j) => (
                        <div
                          key={j}
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: 12,
                            background: "white",
                            borderRadius: 10,
                            padding: "10px 14px",
                            border: "1px solid #E8EEFF",
                          }}
                        >
                          <div
                            style={{
                              width: 30,
                              height: 30,
                              borderRadius: 8,
                              background: BLUE,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                            }}
                          >
                            <span style={{ fontSize: 13, color: "white" }}>
                              🔗
                            </span>
                          </div>
                          <div>
                            <div
                              style={{
                                fontSize: 13,
                                fontWeight: 700,
                                color: BLUE,
                                fontFamily: "Inter, sans-serif",
                              }}
                            >
                              {e.label}
                            </div>
                            <div
                              style={{
                                fontSize: 12,
                                color: GRAY,
                                fontFamily: "Inter, sans-serif",
                                marginTop: 2,
                              }}
                            >
                              {e.sub}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack */}
            <div style={{ padding: "22px 44px 0" }}>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 800,
                  color: DARK,
                  fontFamily: "Inter, sans-serif",
                  marginBottom: 12,
                }}
              >
                Tech Stack
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {SKILLS.map((s, i) => (
                  <div
                    key={i}
                    style={{
                      background: "#EFF6FF",
                      color: BLUE,
                      fontSize: 13,
                      fontWeight: 600,
                      fontFamily: "Inter, sans-serif",
                      padding: "6px 16px",
                      borderRadius: 100,
                      border: "1px solid rgba(0,115,255,0.15)",
                    }}
                  >
                    {s}
                  </div>
                ))}
              </div>
            </div>

            {/* Career Timeline */}
            <div style={{ padding: "22px 44px 48px" }}>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 800,
                  color: DARK,
                  fontFamily: "Inter, sans-serif",
                  marginBottom: 14,
                }}
              >
                Career Timeline
              </div>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 10 }}
              >
                {EXPERIENCE.map((e, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 16,
                      background: "#F8FAFF",
                      borderRadius: 14,
                      padding: "16px 20px",
                      border: "1px solid #E8EEFF",
                    }}
                  >
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 12,
                        background: e.color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <span
                        style={{
                          fontSize: 18,
                          color: "white",
                          fontWeight: 800,
                        }}
                      >
                        {e.company[0]}
                      </span>
                    </div>
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          fontSize: 14,
                          fontWeight: 700,
                          color: DARK,
                          fontFamily: "Inter, sans-serif",
                        }}
                      >
                        {e.company}
                      </div>
                      <div
                        style={{
                          fontSize: 13,
                          color: GRAY,
                          fontFamily: "Inter, sans-serif",
                        }}
                      >
                        {e.role}
                      </div>
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        color: GRAY,
                        fontFamily: "Inter, sans-serif",
                      }}
                    >
                      {e.period}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: 70,
              background: "linear-gradient(to bottom, transparent, white)",
              pointerEvents: "none",
            }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ── SCENE 9: Outreach scroll ───────────────────────────────────────────────────
const OutreachScene = () => {
  const f = useCurrentFrame();
  const SCROLL_START = 20;
  const SCROLL_END = 90;
  const scrollT = interpolate(f, [SCROLL_START, SCROLL_END], [0, -490], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardOp = fi(f, 0, 12);
  const maskOp = interpolate(f, [SCROLL_START, SCROLL_START + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <BlobBg />
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            opacity: cardOp,
            width: 820,
            height: 780,
            background: "white",
            borderRadius: 28,
            boxShadow: "0 32px 100px rgba(0,0,0,0.12)",
            border: `2px solid rgba(0,115,255,0.15)`,
            overflow: "hidden",
            position: "relative",
          }}
        >
          <div style={{ transform: `translateY(${scrollT}px)` }}>
            {/* Mini header */}
            <div
              style={{
                padding: "32px 44px 24px",
                borderBottom: "1px solid #F1F5F9",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #6366F1, #4F46E5)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 20,
                    fontWeight: 700,
                    color: "white",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  AC
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontSize: 22,
                      fontWeight: 800,
                      color: DARK,
                      fontFamily: "Inter, sans-serif",
                    }}
                  >
                    Alex Chen
                  </div>
                  <div
                    style={{
                      fontSize: 14,
                      color: GRAY,
                      fontFamily: "Inter, sans-serif",
                    }}
                  >
                    Senior Backend Engineer · London, UK
                  </div>
                </div>
                <div
                  style={{
                    background: "#DCFCE7",
                    color: "#16A34A",
                    fontSize: 13,
                    fontWeight: 700,
                    fontFamily: "Inter, sans-serif",
                    padding: "5px 14px",
                    borderRadius: 100,
                    border: "1.5px solid #86EFAC",
                  }}
                >
                  94% Match
                </div>
              </div>
            </div>
            {/* Tabs */}
            <div
              style={{
                display: "flex",
                borderBottom: "1px solid #F1F5F9",
                padding: "0 44px",
              }}
            >
              {(["Call Transcript", "Email & Outreach"] as string[]).map(
                (tab, i) => (
                  <div
                    key={tab}
                    style={{
                      padding: "16px 20px",
                      fontSize: 14,
                      fontWeight: i === 1 ? 700 : 400,
                      color: i === 1 ? BLUE : GRAY,
                      fontFamily: "Inter, sans-serif",
                      borderBottom: i === 1 ? `2px solid ${BLUE}` : "none",
                      marginBottom: -1,
                    }}
                  >
                    {tab}
                  </div>
                ),
              )}
            </div>
            {/* Email */}
            <div
              style={{
                padding: "24px 44px 40px",
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              <div
                style={{
                  background: "#F8FAFF",
                  borderRadius: 16,
                  padding: "20px 22px",
                  border: "1px solid #E8EEFF",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 12,
                  }}
                >
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 8,
                      background: BLUE,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span style={{ fontSize: 14, color: "white" }}>✦</span>
                  </div>
                  <span
                    style={{
                      fontSize: 14,
                      fontWeight: 700,
                      color: DARK,
                      fontFamily: "Inter, sans-serif",
                    }}
                  >
                    AI Assistant (Maya)
                  </span>
                </div>
                <p
                  style={{
                    fontSize: 14,
                    color: "#334155",
                    fontFamily: "Inter, sans-serif",
                    lineHeight: 1.65,
                    margin: 0,
                  }}
                >
                  Dear Alex,
                  <br />
                  <br />
                  My name is Maya, and I'm a sourcing agent at Upskill. Your
                  fintech engineering background at Stripe caught my attention —
                  your experience in high-volume payments aligns perfectly with
                  a Senior Backend role I'm currently recruiting for.
                </p>
              </div>
              <div
                style={{
                  background: DARK,
                  borderRadius: 16,
                  padding: "20px 22px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 12,
                  }}
                >
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      background: "rgba(255,255,255,0.15)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span style={{ fontSize: 14 }}>👤</span>
                  </div>
                  <span
                    style={{
                      fontSize: 14,
                      fontWeight: 700,
                      color: "white",
                      fontFamily: "Inter, sans-serif",
                    }}
                  >
                    Candidate
                  </span>
                </div>
                <p
                  style={{
                    fontSize: 14,
                    color: "rgba(255,255,255,0.85)",
                    fontFamily: "Inter, sans-serif",
                    lineHeight: 1.65,
                    margin: 0,
                  }}
                >
                  Hi Maya, I'd love to hear more details. Could we get on a
                  quick call?
                </p>
              </div>
            </div>
          </div>
          {/* Fade masks */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 40,
              background: "linear-gradient(to bottom, white, transparent)",
              pointerEvents: "none",
              opacity: maskOp,
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: 60,
              background: "linear-gradient(to top, white, transparent)",
              pointerEvents: "none",
            }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ── SCENE 10: My Agents dashboard ─────────────────────────────────────────────
const AGENTS_DATA = [
  {
    name: "Senior Backend Engineer",
    job: "BACKEND ENG @ STRIPE",
    lastAdded: "about 2 hours ago",
    found: 312,
    analyzed: 4680,
    progress: 78,
    on: true,
    nextRun: "ABOUT 2 HOURS",
    onDelay: 8,
  },
  {
    name: "Staff React Developer",
    job: null,
    lastAdded: "about 4 hours ago",
    found: 87,
    analyzed: 2140,
    progress: 62,
    on: true,
    nextRun: "ABOUT 1 HOUR",
    onDelay: 18,
  },
  {
    name: "ML Engineer",
    job: "ML ENGINEER @ CITADEL",
    lastAdded: "about 6 hours ago",
    found: 241,
    analyzed: 5920,
    progress: 85,
    on: true,
    nextRun: "ABOUT 4 HOURS",
    onDelay: 28,
  },
  {
    name: "DevOps Engineer",
    job: null,
    lastAdded: "about 12 hours ago",
    found: 156,
    analyzed: 3410,
    progress: 53,
    on: true,
    nextRun: "ABOUT 3 HOURS",
    onDelay: 38,
  },
  {
    name: "Product Manager",
    job: "PM @ REVOLUT",
    lastAdded: "1 day ago",
    found: 43,
    analyzed: 1290,
    progress: 31,
    on: true,
    nextRun: "ABOUT 6 HOURS",
    onDelay: 48,
  },
  {
    name: "iOS Developer",
    job: "IOS DEV @ MONZO",
    lastAdded: "3 days ago",
    found: 178,
    analyzed: 4120,
    progress: 100,
    on: false,
    nextRun: null,
    onDelay: 0,
  },
  {
    name: "Data Engineer",
    job: null,
    lastAdded: "5 days ago",
    found: 134,
    analyzed: 3680,
    progress: 100,
    on: false,
    nextRun: null,
    onDelay: 0,
  },
  {
    name: "Head of Engineering",
    job: "HEAD OF ENG @ BOLT",
    lastAdded: "8 days ago",
    found: 203,
    analyzed: 5340,
    progress: 100,
    on: false,
    nextRun: null,
    onDelay: 0,
  },
];

const MyAgentsScene = () => {
  const f = useCurrentFrame();
  const pageOp = fi(f, 0, 12);
  const totalFound = AGENTS_DATA.reduce((a, d) => a + d.found, 0);
  const totalAnalyzed = AGENTS_DATA.reduce((a, d) => a + d.analyzed, 0);
  const totalRunning = AGENTS_DATA.filter((d) => d.on).length;

  const animFound = Math.floor(
    interpolate(f, [8, 110], [0, totalFound], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const animAnalyzed = Math.floor(
    interpolate(f, [8, 120], [0, totalAnalyzed], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  return (
    <AbsoluteFill>
      <BlobBg />
      <AbsoluteFill
        style={{
          fontFamily: "Inter, system-ui, sans-serif",
          display: "flex",
          flexDirection: "column",
          padding: "50px 70px",
          opacity: pageOp,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 20,
            flexShrink: 0,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div
              style={{
                fontSize: 52,
                fontWeight: 800,
                color: DARK,
                letterSpacing: "-2px",
                lineHeight: 1,
              }}
            >
              My Agents
            </div>
            <div
              style={{
                border: "1px solid #E2E8F0",
                borderRadius: 10,
                padding: "11px 18px",
                fontSize: 15,
                color: "#94A3B8",
                background: "white",
                display: "flex",
                alignItems: "center",
                gap: 10,
                minWidth: 300,
              }}
            >
              🔍 Search by name or linked job...
            </div>
            <div
              style={{
                display: "flex",
                border: "1px solid #E2E8F0",
                borderRadius: 10,
                overflow: "hidden",
                background: "white",
              }}
            >
              <div
                style={{
                  padding: "11px 22px",
                  fontSize: 15,
                  fontWeight: 700,
                  color: DARK,
                  borderRight: "1px solid #E2E8F0",
                }}
              >
                Active
              </div>
              <div
                style={{ padding: "11px 22px", fontSize: 15, color: "#94A3B8" }}
              >
                Archived
              </div>
            </div>
          </div>
          <div
            style={{
              background: BLUE,
              color: "white",
              borderRadius: 100,
              padding: "14px 32px",
              fontSize: 17,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              gap: 8,
              boxShadow: "0 4px 20px rgba(0,115,255,0.32)",
            }}
          >
            🤖 New Agent
          </div>
        </div>

        {/* Stats line */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontSize: 16,
            marginBottom: 18,
            color: "#64748B",
            flexShrink: 0,
          }}
        >
          <span>
            <strong style={{ color: DARK }}>{AGENTS_DATA.length}</strong> agents
          </span>
          <span style={{ color: "#CBD5E1" }}>·</span>
          <span>
            <strong style={{ color: DARK }}>{totalRunning}</strong> running
          </span>
          <span style={{ color: "#CBD5E1" }}>·</span>
          <span>
            <strong style={{ color: BLUE }}>
              {animFound.toLocaleString()}
            </strong>{" "}
            found
          </span>
          <span style={{ color: "#CBD5E1" }}>·</span>
          <span>
            <strong style={{ color: GREEN }}>
              {animAnalyzed.toLocaleString()}
            </strong>{" "}
            analyzed
          </span>
        </div>

        {/* Agent cards — flex:1 fills all remaining vertical space */}
        <div
          style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}
        >
          {AGENTS_DATA.map((agent, i) => {
            const rowDelay = 6 + i * 9;
            const rowOp = fi(f, rowDelay, 10);
            const rowY = sp(f, 14, rowDelay, 12);

            const toggleT = agent.on
              ? interpolate(f, [agent.onDelay, agent.onDelay + 14], [0, 1], {
                  easing: Easing.out(Easing.cubic),
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })
              : 0;
            const toggleBg = agent.on
              ? `rgb(${Math.round(203 - 203 * toggleT)},${Math.round(213 - 98 * toggleT)},${Math.round(225 + 30 * toggleT)})`
              : "#CBD5E1";
            const circleX = agent.on ? 2 + toggleT * 18 : 2;

            const foundVal = Math.floor(
              interpolate(f, [rowDelay + 10, 120], [0, agent.found], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            );
            const analyzedVal = Math.floor(
              interpolate(f, [rowDelay + 10, 125], [0, agent.analyzed], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            );
            const progressW = agent.on
              ? interpolate(f, [rowDelay + 10, 130], [0, agent.progress], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })
              : agent.progress;
            const pulse =
              agent.on && toggleT >= 0.9
                ? 0.5 + Math.sin(f / 8 + i * 1.2) * 0.5
                : 0;

            return (
              <div
                key={i}
                style={{
                  flex: 1,
                  opacity: rowOp,
                  transform: `translateY(${rowY}px)`,
                  background: "white",
                  borderRadius: 14,
                  border: "1px solid #E2E8F0",
                  padding: "0 36px",
                  display: "flex",
                  alignItems: "center",
                  gap: 24,
                  boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                  overflow: "hidden",
                }}
              >
                {/* Name + job link + last added + progress bar */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: 20,
                      fontWeight: 700,
                      color: agent.on ? DARK : "#64748B",
                    }}
                  >
                    {agent.name}
                  </div>
                  {agent.job && (
                    <div
                      style={{
                        fontSize: 13,
                        color: BLUE,
                        fontWeight: 600,
                        marginTop: 3,
                      }}
                    >
                      🔗 {agent.job}
                    </div>
                  )}
                  <div
                    style={{
                      fontSize: 13,
                      color: "#94A3B8",
                      marginTop: agent.job ? 2 : 4,
                    }}
                  >
                    Last added · {agent.lastAdded}
                  </div>
                  {/* Progress bar */}
                  <div
                    style={{
                      marginTop: 8,
                      height: 4,
                      background: "#F1F5F9",
                      borderRadius: 100,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${progressW}%`,
                        height: "100%",
                        background: agent.on ? BLUE : GREEN,
                        borderRadius: 100,
                      }}
                    />
                  </div>
                </div>

                {/* Found */}
                <div style={{ textAlign: "center", minWidth: 90 }}>
                  <div
                    style={{
                      fontSize: 34,
                      fontWeight: 800,
                      color: BLUE,
                      letterSpacing: "-1px",
                      lineHeight: 1,
                    }}
                  >
                    {foundVal}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: "#94A3B8",
                      textTransform: "uppercase" as const,
                      letterSpacing: "0.5px",
                      marginTop: 4,
                    }}
                  >
                    Found
                  </div>
                </div>

                {/* Analyzed */}
                <div style={{ textAlign: "center", minWidth: 110 }}>
                  <div
                    style={{
                      fontSize: 34,
                      fontWeight: 800,
                      color: GREEN,
                      letterSpacing: "-1px",
                      lineHeight: 1,
                    }}
                  >
                    {analyzedVal.toLocaleString()}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: "#94A3B8",
                      textTransform: "uppercase" as const,
                      letterSpacing: "0.5px",
                      marginTop: 4,
                    }}
                  >
                    Analyzed
                  </div>
                </div>

                {/* Status + next run */}
                <div style={{ textAlign: "center", minWidth: 160 }}>
                  {agent.on ? (
                    <>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 6,
                        }}
                      >
                        <div
                          style={{
                            width: 7,
                            height: 7,
                            borderRadius: "50%",
                            background: BLUE,
                            opacity: pulse,
                          }}
                        />
                        <span
                          style={{ fontSize: 13, fontWeight: 700, color: BLUE }}
                        >
                          Running
                        </span>
                      </div>
                      <div
                        style={{ fontSize: 11, color: "#94A3B8", marginTop: 3 }}
                      >
                        Next run in {agent.nextRun}
                      </div>
                    </>
                  ) : (
                    <span
                      style={{ fontSize: 13, fontWeight: 700, color: GREEN }}
                    >
                      ✓ Done
                    </span>
                  )}
                </div>

                {/* Actions + toggle */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    flexShrink: 0,
                  }}
                >
                  <div
                    style={{
                      border: "1px solid #E2E8F0",
                      borderRadius: 10,
                      padding: "11px 22px",
                      fontSize: 15,
                      fontWeight: 600,
                      color: DARK,
                      whiteSpace: "nowrap" as const,
                    }}
                  >
                    + Link to Job
                  </div>
                  <div
                    style={{
                      border: "1px solid #E2E8F0",
                      borderRadius: 10,
                      padding: "11px 18px",
                      fontSize: 15,
                      fontWeight: 600,
                      color: DARK,
                    }}
                  >
                    ↓ Export
                  </div>
                  {/* Toggle */}
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 6 }}
                  >
                    <div
                      style={{
                        width: 42,
                        height: 24,
                        borderRadius: 100,
                        background: toggleBg,
                        position: "relative",
                        boxShadow:
                          agent.on && toggleT > 0.5
                            ? "0 2px 8px rgba(0,115,255,0.28)"
                            : "none",
                      }}
                    >
                      <div
                        style={{
                          position: "absolute",
                          top: 2,
                          left: circleX,
                          width: 20,
                          height: 20,
                          borderRadius: "50%",
                          background: "white",
                          boxShadow: "0 1px 3px rgba(0,0,0,0.18)",
                        }}
                      />
                    </div>
                    <span
                      style={{
                        fontSize: 13,
                        fontWeight: 600,
                        color: agent.on && toggleT > 0.5 ? BLUE : "#94A3B8",
                        minWidth: 24,
                      }}
                    >
                      {agent.on && toggleT > 0.5 ? "On" : "Off"}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ── SCENE 11: My Jobs ────────────────────────────────────────────────────────
const JOBS_DATA = [
  {
    title: "Senior Backend Engineer",
    company: "Stripe",
    created: "May 20, 2026",
    matched: 312,
    interested: 87,
    screening: 23,
    qualified: 8,
    closed: false,
  },
  {
    title: "Staff React Developer",
    company: "Vercel",
    created: "May 18, 2026",
    matched: 87,
    interested: 34,
    screening: 0,
    qualified: 0,
    closed: false,
  },
  {
    title: "ML Engineer",
    company: "Citadel",
    created: "May 15, 2026",
    matched: 241,
    interested: 102,
    screening: 41,
    qualified: 12,
    closed: false,
  },
  {
    title: "DevOps Engineer",
    company: "Monzo",
    created: "May 10, 2026",
    matched: 156,
    interested: 67,
    screening: 0,
    qualified: 0,
    closed: false,
  },
  {
    title: "Head of Product",
    company: "Revolut",
    created: "May  5, 2026",
    matched: 94,
    interested: 28,
    screening: 0,
    qualified: 0,
    closed: false,
  },
  {
    title: "iOS Developer",
    company: "GoCardless",
    created: "Apr 28, 2026",
    matched: 43,
    interested: 19,
    screening: 7,
    qualified: 0,
    closed: true,
  },
];

const MyJobsScene = () => {
  const f = useCurrentFrame();
  const pageOp = fi(f, 0, 12);

  return (
    <AbsoluteFill>
      <BlobBg />
      <AbsoluteFill
        style={{
          fontFamily: "Inter, system-ui, sans-serif",
          display: "flex",
          flexDirection: "column",
          padding: "50px 70px",
          opacity: pageOp,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 26,
            flexShrink: 0,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div
              style={{
                fontSize: 52,
                fontWeight: 800,
                color: DARK,
                letterSpacing: "-2px",
                lineHeight: 1,
              }}
            >
              My Jobs
            </div>
            <div
              style={{
                border: "1px solid #E2E8F0",
                borderRadius: 10,
                padding: "11px 18px",
                fontSize: 15,
                color: "#94A3B8",
                background: "white",
                display: "flex",
                alignItems: "center",
                gap: 10,
                minWidth: 300,
              }}
            >
              🔍 Search by title or company...
            </div>
            <div style={{ display: "flex" }}>
              <div
                style={{
                  border: "1px solid #E2E8F0",
                  borderRadius: "10px 0 0 10px",
                  padding: "11px 16px",
                  background: BLUE,
                  color: "white",
                  fontSize: 17,
                }}
              >
                ⊞
              </div>
              <div
                style={{
                  border: "1px solid #E2E8F0",
                  borderTopRightRadius: 10,
                  borderBottomRightRadius: 10,
                  padding: "11px 16px",
                  background: "white",
                  color: "#94A3B8",
                  fontSize: 16,
                }}
              >
                ☰
              </div>
            </div>
          </div>
          <div
            style={{
              background: BLUE,
              color: "white",
              borderRadius: 100,
              padding: "14px 32px",
              fontSize: 17,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              gap: 8,
              boxShadow: "0 4px 20px rgba(0,115,255,0.32)",
            }}
          >
            Post a Job +
          </div>
        </div>

        {/* Cards — flex:1 so they fill all remaining vertical space */}
        <div
          style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}
        >
          {JOBS_DATA.map((job, i) => {
            const rowDelay = 8 + i * 14;
            const rowOp = fi(f, rowDelay, 12);
            const rowY = sp(f, 20, rowDelay, 14);

            const matchedVal = job.matched;
            const interestedVal = job.interested;
            const screeningVal = job.screening;
            const qualifiedVal = job.qualified;

            return (
              <div
                key={i}
                style={{
                  flex: 1,
                  opacity: rowOp,
                  transform: `translateY(${rowY}px)`,
                  background: "white",
                  borderRadius: 14,
                  border: "1px solid #E2E8F0",
                  padding: "0 36px",
                  display: "flex",
                  alignItems: "center",
                  gap: 24,
                  boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                  position: "relative" as const,
                  overflow: "hidden",
                }}
              >
                {/* Closed badge */}
                {job.closed && (
                  <div
                    style={{
                      position: "absolute",
                      top: 14,
                      right: 200,
                      background: "#0891b2",
                      color: "white",
                      fontSize: 11,
                      fontWeight: 700,
                      padding: "4px 12px",
                      borderRadius: 100,
                      letterSpacing: "0.5px",
                      textTransform: "uppercase" as const,
                    }}
                  >
                    CLOSED
                  </div>
                )}

                {/* Job info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 20, fontWeight: 700, color: DARK }}>
                    {job.title}
                  </div>
                  <div style={{ fontSize: 15, color: "#64748B", marginTop: 5 }}>
                    {job.company}
                  </div>
                  <div style={{ fontSize: 13, color: "#94A3B8", marginTop: 3 }}>
                    Created {job.created}
                  </div>
                </div>

                {/* Stat: Matched */}
                <div style={{ textAlign: "center", minWidth: 110 }}>
                  <div
                    style={{
                      fontSize: 34,
                      fontWeight: 800,
                      color: BLUE,
                      letterSpacing: "-1px",
                      lineHeight: 1,
                    }}
                  >
                    {matchedVal}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: "#94A3B8",
                      textTransform: "uppercase" as const,
                      letterSpacing: "0.5px",
                      marginTop: 4,
                    }}
                  >
                    Matched
                  </div>
                </div>

                {/* Stat: Interested */}
                <div style={{ textAlign: "center", minWidth: 110 }}>
                  <div
                    style={{
                      fontSize: 34,
                      fontWeight: 800,
                      color: interestedVal > 0 ? DARK : "#CBD5E1",
                      letterSpacing: "-1px",
                      lineHeight: 1,
                    }}
                  >
                    {interestedVal > 0 ? interestedVal : "—"}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: "#94A3B8",
                      textTransform: "uppercase" as const,
                      letterSpacing: "0.5px",
                      marginTop: 4,
                    }}
                  >
                    Interested
                  </div>
                </div>

                {/* Stat: Screening */}
                <div style={{ textAlign: "center", minWidth: 110 }}>
                  <div
                    style={{
                      fontSize: 34,
                      fontWeight: 800,
                      color: screeningVal > 0 ? DARK : "#CBD5E1",
                      letterSpacing: "-1px",
                      lineHeight: 1,
                    }}
                  >
                    {screeningVal > 0 ? screeningVal : "—"}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: "#94A3B8",
                      textTransform: "uppercase" as const,
                      letterSpacing: "0.5px",
                      marginTop: 4,
                    }}
                  >
                    Screening
                  </div>
                </div>

                {/* Stat: Qualified */}
                <div style={{ textAlign: "center", minWidth: 110 }}>
                  <div
                    style={{
                      fontSize: 34,
                      fontWeight: 800,
                      color: qualifiedVal > 0 ? GREEN : "#CBD5E1",
                      letterSpacing: "-1px",
                      lineHeight: 1,
                    }}
                  >
                    {qualifiedVal > 0 ? qualifiedVal : "—"}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: "#94A3B8",
                      textTransform: "uppercase" as const,
                      letterSpacing: "0.5px",
                      marginTop: 4,
                    }}
                  >
                    Qualified
                  </div>
                </div>

                {/* Actions */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    flexShrink: 0,
                  }}
                >
                  <div
                    style={{
                      background: BLUE,
                      color: "white",
                      borderRadius: 10,
                      padding: "13px 28px",
                      fontSize: 15,
                      fontWeight: 700,
                      whiteSpace: "nowrap" as const,
                      boxShadow: "0 3px 14px rgba(0,115,255,0.25)",
                    }}
                  >
                    View Dashboard
                  </div>
                  <div
                    style={{
                      border: "1px solid #E2E8F0",
                      borderRadius: 10,
                      padding: "13px 16px",
                      color: "#94A3B8",
                      fontSize: 17,
                      lineHeight: 1,
                    }}
                  >
                    ⎘
                  </div>
                  <div
                    style={{
                      border: "1px solid #E2E8F0",
                      borderRadius: 10,
                      padding: "13px 16px",
                      color: "#94A3B8",
                      fontSize: 16,
                      lineHeight: 1,
                    }}
                  >
                    ↗
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ── SCENE 12: "The result?" — crossing curves ─────────────────────────────────
// ── "The result?" — Option A (glow radial, branding blanco) ──────────────────
const TheResultScene = () => {
  const f = useCurrentFrame();

  const glowSc = interpolate(f, [0, 22], [0.3, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const glowOp =
    interpolate(f, [0, 18], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    (0.88 + Math.sin(f / 18) * 0.12);

  const textOp = fi(f, 4, 12);
  const textSc = interpolate(f, [4, 22], [0.72, 1], {
    easing: Easing.out(Easing.back(1.7)),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const qOp = fi(f, 14, 10);
  const qSc = interpolate(f, [14, 30], [0.5, 1], {
    easing: Easing.out(Easing.back(2.2)),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lineW = interpolate(f, [28, 52], [0, 260], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lineOp = fi(f, 28, 10);

  const subOp = fi(f, 48, 14);
  const subY = interpolate(f, [48, 64], [10, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <BlobBg />
      <DotMap />
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 860,
          height: 860,
          transform: `translate(-50%, -50%) scale(${glowSc})`,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,115,255,0.14) 0%, rgba(99,102,241,0.07) 45%, transparent 72%)",
          opacity: glowOp,
          pointerEvents: "none",
        }}
      />
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-end", gap: 0 }}>
          <div
            style={{
              opacity: textOp,
              transform: `scale(${textSc})`,
              fontSize: 118,
              fontWeight: 900,
              color: DARK,
              fontFamily: "Inter, system-ui, sans-serif",
              letterSpacing: "-4px",
              lineHeight: 1,
            }}
          >
            The result
          </div>
          <div
            style={{
              opacity: qOp,
              transform: `scale(${qSc})`,
              fontSize: 118,
              fontWeight: 900,
              color: BLUE,
              fontFamily: "Inter, system-ui, sans-serif",
              letterSpacing: "-4px",
              lineHeight: 1,
              transformOrigin: "bottom left",
            }}
          >
            ?
          </div>
        </div>
        <div
          style={{
            opacity: lineOp,
            width: lineW,
            height: 4,
            background: `linear-gradient(90deg, ${BLUE}, #7C3AED)`,
            borderRadius: 2,
            marginTop: 18,
          }}
        />
        <div
          style={{
            opacity: subOp,
            transform: `translateY(${subY}px)`,
            marginTop: 28,
            fontSize: 22,
            fontWeight: 500,
            color: GRAY,
            fontFamily: "Inter, system-ui, sans-serif",
          }}
        >
          of hiring with AI
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ── Top matches flood — 28 profiles, 4×7, all matched ────────────────────────
const MATCH_PROFILES = [
  {
    name: "Alex Chen",
    role: "Sr. Backend Engineer",
    company: "Stripe",
    match: 98,
    img: 1,
  },
  {
    name: "James Morrison",
    role: "Lead Backend Dev",
    company: "Monzo",
    match: 96,
    img: 2,
  },
  {
    name: "Priya Sharma",
    role: "Sr. Software Engineer",
    company: "Revolut",
    match: 95,
    img: 3,
  },
  {
    name: "Luca Bianchi",
    role: "Backend Engineer",
    company: "Wise",
    match: 93,
    img: 4,
  },
  {
    name: "Sophie Williams",
    role: "Platform Engineer",
    company: "Checkout.com",
    match: 92,
    img: 5,
  },
  {
    name: "Marcus Reid",
    role: "Staff Engineer",
    company: "GoCardless",
    match: 91,
    img: 6,
  },
  {
    name: "Aisha Patel",
    role: "Backend Developer",
    company: "Starling",
    match: 90,
    img: 7,
  },
  {
    name: "Tom Clarke",
    role: "Senior Engineer",
    company: "N26",
    match: 89,
    img: 8,
  },
  {
    name: "Elena Kovacs",
    role: "Software Engineer",
    company: "Klarna",
    match: 89,
    img: 9,
  },
  {
    name: "Daniel Park",
    role: "Sr. Backend Engineer",
    company: "Plaid",
    match: 88,
    img: 10,
  },
  {
    name: "Sarah Mitchell",
    role: "Backend Lead",
    company: "Tide",
    match: 87,
    img: 11,
  },
  {
    name: "Omar Hassan",
    role: "Principal Engineer",
    company: "Railsr",
    match: 87,
    img: 12,
  },
  {
    name: "Chloe Laurent",
    role: "Staff Engineer",
    company: "Mollie",
    match: 86,
    img: 13,
  },
  {
    name: "Raj Mehta",
    role: "Backend Developer",
    company: "Paysafe",
    match: 86,
    img: 14,
  },
  {
    name: "Hannah Berg",
    role: "Sr. Platform Engineer",
    company: "SumUp",
    match: 86,
    img: 15,
  },
  {
    name: "Ben Taylor",
    role: "Senior Engineer",
    company: "Form3",
    match: 85,
    img: 16,
  },
  {
    name: "Nina Rodriguez",
    role: "Backend Developer",
    company: "Yapily",
    match: 85,
    img: 17,
  },
  {
    name: "Carlos Silva",
    role: "Platform Engineer",
    company: "ClearBank",
    match: 85,
    img: 18,
  },
  {
    name: "Amy Walsh",
    role: "Sr. Software Engineer",
    company: "Monese",
    match: 85,
    img: 19,
  },
  {
    name: "Kevin O'Brien",
    role: "Backend Lead",
    company: "Transferwise",
    match: 85,
    img: 20,
  },
  {
    name: "Felix Wagner",
    role: "Senior Engineer",
    company: "Solarisbank",
    match: 85,
    img: 21,
  },
  {
    name: "Yuki Tanaka",
    role: "Backend Developer",
    company: "Marqeta",
    match: 85,
    img: 22,
  },
  {
    name: "Isabella Costa",
    role: "Platform Engineer",
    company: "ClearBank",
    match: 85,
    img: 23,
  },
  {
    name: "Andrei Popescu",
    role: "Backend Lead",
    company: "Mambu",
    match: 85,
    img: 24,
  },
  {
    name: "Emma Johnson",
    role: "Sr. Software Engineer",
    company: "Rapyd",
    match: 85,
    img: 25,
  },
  {
    name: "David Kim",
    role: "Staff Engineer",
    company: "Thought Machine",
    match: 85,
    img: 26,
  },
  {
    name: "Fatima Hassan",
    role: "Backend Developer",
    company: "Temenos",
    match: 85,
    img: 27,
  },
  {
    name: "Lucas Martin",
    role: "Senior Engineer",
    company: "Finastra",
    match: 85,
    img: 28,
  },
];

const TopMatchesScene = () => {
  const f = useCurrentFrame();

  // Header
  const headerOp = fi(f, 0, 12);
  const counterVal = Math.floor(
    interpolate(f, [4, 70], [0, 312], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  // ── Connection reinforcement ───────────────────────────────────────────────
  // 1. Scan line sweeps top→bottom of grid once all profiles visible (f112-148)
  const SCAN_START = 112;
  const scanT = interpolate(f, [SCAN_START, 148], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scanOp = interpolate(
    f,
    [SCAN_START, SCAN_START + 4, 144, 148],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  // Grid area: top ~107px from scene top, height ~830px
  const GRID_TOP = 107;
  const GRID_H = 830;
  const scanY = GRID_TOP + scanT * GRID_H;

  // 2. Synchronized badge pulse — all cards beat together after scan (f149+)
  const syncGlow =
    f >= 149 && f < 150
      ? 0 // brief pause
      : f >= 149
        ? Math.max(0, Math.sin((f - 149) / 12) * 0.22)
        : 0;

  // Exit transition: hold ~40f then blur → glow → white flash
  // Scene is 185f. Last profile visible ~f110. Hold until f150, then exit.
  const EXIT_START = 150;
  const exitBlur = interpolate(f, [EXIT_START, 183], [0, 9], {
    easing: Easing.in(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const glowOp = interpolate(f, [EXIT_START, 180], [0, 0.52], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const whiteOp = interpolate(f, [168, 184], [0, 1], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      {/* Content — blurs on exit */}
      <AbsoluteFill
        style={{
          filter: exitBlur > 0 ? `blur(${exitBlur}px)` : undefined,
        }}
      >
        <BlobBg />
        <DotMap />
        <AbsoluteFill
          style={{
            padding: "32px 60px",
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          {/* Header */}
          <div
            style={{
              opacity: headerOp,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexShrink: 0,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: BLUE,
                  letterSpacing: "2.5px",
                  textTransform: "uppercase" as const,
                  fontFamily: "Inter, system-ui, sans-serif",
                  marginBottom: 4,
                }}
              >
                Matched candidates
              </div>
              <div
                style={{
                  fontSize: 30,
                  fontWeight: 900,
                  color: DARK,
                  letterSpacing: "-1px",
                  fontFamily: "Inter, system-ui, sans-serif",
                }}
              >
                <span style={{ color: BLUE }}>{counterVal}</span> qualified ·
                all match your criteria
              </div>
            </div>
            <div
              style={{
                padding: "9px 20px",
                borderRadius: 100,
                background: "rgba(34,197,94,0.10)",
                border: "1.5px solid rgba(34,197,94,0.30)",
                fontSize: 13,
                fontWeight: 700,
                color: "#16A34A",
                fontFamily: "Inter, system-ui, sans-serif",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <div
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: "#22C55E",
                  opacity: 0.7 + Math.sin(f / 8) * 0.3,
                }}
              />
              Agent complete
            </div>
          </div>

          {/* 3 columnas — todo el contenido cabe sin cortarse */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 15,
              flex: 1,
              alignContent: "start",
            }}
          >
            {MATCH_PROFILES.slice(0, 21).map((c, i) => {
              const col = i % 3;
              const row = Math.floor(i / 3);
              const startF = 6 + col * 20 + row * 5;

              const cardOp = fi(f, startF, 8);
              const cardY = interpolate(f, [startF, startF + 14], [20, 0], {
                easing: Easing.out(Easing.back(1.2)),
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });

              return (
                <div
                  key={i}
                  style={{
                    opacity: cardOp,
                    transform: `translateY(${cardY}px)`,
                    background: "white",
                    borderRadius: 20,
                    border: `1px solid ${syncGlow > 0.05 ? `rgba(0,115,255,${syncGlow * 2})` : "#E8EEF4"}`,
                    boxShadow:
                      syncGlow > 0.05
                        ? `0 0 ${syncGlow * 60}px rgba(0,115,255,${syncGlow * 0.8}), 0 3px 12px rgba(0,0,0,0.06)`
                        : "0 3px 12px rgba(0,0,0,0.06)",
                    padding: "20px 26px",
                    display: "flex",
                    alignItems: "center",
                    gap: 20,
                  }}
                >
                  <Img
                    src={`https://i.pravatar.cc/80?img=${c.img}`}
                    style={{
                      width: 68,
                      height: 68,
                      borderRadius: "50%",
                      objectFit: "cover" as const,
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: 22,
                        fontWeight: 700,
                        color: DARK,
                        fontFamily: "Inter, system-ui, sans-serif",
                        whiteSpace: "nowrap" as const,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {c.name}
                    </div>
                    <div
                      style={{
                        fontSize: 17,
                        color: GRAY,
                        fontFamily: "Inter, system-ui, sans-serif",
                        whiteSpace: "nowrap" as const,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        marginTop: 3,
                      }}
                    >
                      {c.role} · {c.company}
                    </div>
                  </div>
                  <div
                    style={{
                      flexShrink: 0,
                      display: "flex",
                      flexDirection: "column" as const,
                      alignItems: "flex-end",
                      gap: 7,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 30,
                        fontWeight: 900,
                        color: BLUE,
                        fontFamily: "Inter, system-ui, sans-serif",
                        letterSpacing: "-1px",
                        lineHeight: 1,
                      }}
                    >
                      {c.match}%
                    </div>
                    <div
                      style={{
                        padding: "4px 14px",
                        borderRadius: 100,
                        background:
                          syncGlow > 0.05
                            ? `rgba(0,115,255,${syncGlow * 0.6})`
                            : "rgba(34,197,94,0.09)",
                        border: `1px solid ${syncGlow > 0.05 ? `rgba(0,115,255,${syncGlow})` : "rgba(34,197,94,0.22)"}`,
                        fontSize: 14,
                        fontWeight: 700,
                        color: syncGlow > 0.05 ? BLUE : "#16A34A",
                        fontFamily: "Inter, system-ui, sans-serif",
                        letterSpacing: "0.3px",
                      }}
                    >
                      ✓ MATCH
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>

        {/* Scan line — sweeps grid top→bottom confirming connections */}
        {scanOp > 0 && (
          <div
            style={{
              position: "absolute",
              left: 60,
              right: 60,
              top: scanY - 50,
              height: 100,
              background:
                "linear-gradient(to bottom, transparent, rgba(0,115,255,0.07) 40%, rgba(0,115,255,0.12) 50%, rgba(0,115,255,0.07) 60%, transparent)",
              opacity: scanOp,
              pointerEvents: "none",
            }}
          />
        )}
      </AbsoluteFill>

      {/* Radial corporate glow bloom */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(0,115,255,0.55) 0%, rgba(99,102,241,0.30) 45%, transparent 75%)",
          opacity: glowOp,
          pointerEvents: "none",
        }}
      />
      {/* White flash */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "white",
          opacity: whiteOp,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

// ── SCENE 12: Jobs grid ───────────────────────────────────────────────────────
const JOBS = [
  {
    title: "Staff React Developer",
    company: "Series B Startup",
    score: 76,
    done: false,
  },
  {
    title: "Senior Backend Engineer",
    company: "Stripe",
    score: 100,
    done: true,
    candidates: 14,
    location: "London",
  },
  { title: "ML Engineer", company: "Citadel", score: 89, done: false },
  { title: "Data Scientist", company: "DeepMind", score: 45, done: false },
  { title: "DevOps Lead", company: "Monzo", score: 67, done: false },
  { title: "Product Designer", company: "Revolut", score: 23, done: false },
];

const JobsGridScene = () => {
  const f = useCurrentFrame();
  const gridOp = fi(f, 0, 14);
  const gridSc = interpolate(f, [0, 22], [0.92, 1], {
    easing: Easing.out(Easing.back(1.4)),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <BlobBg />
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 18,
            width: 1200,
            opacity: gridOp,
            transform: `scale(${gridSc})`,
          }}
        >
          {JOBS.map((job, i) => {
            const highlight = i === 1;
            const op = fi(f, 8 + i * 10, 14);
            const ty = sp(f, 30, 8 + i * 10, 18);
            return (
              <div
                key={i}
                style={{
                  opacity: highlight ? op : op * 0.62,
                  transform: `translateY(${ty}px)`,
                  background: "white",
                  borderRadius: 18,
                  padding: "22px 24px",
                  boxShadow: highlight
                    ? `0 20px 60px rgba(0,115,255,0.18), 0 4px 20px rgba(0,0,0,0.06)`
                    : "0 6px 24px rgba(0,0,0,0.07)",
                  border: highlight ? `2px solid ${BLUE}` : "1px solid #E8EEFF",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: 12,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: highlight ? 17 : 15,
                        fontWeight: 700,
                        color: DARK,
                        fontFamily: "Inter, sans-serif",
                        marginBottom: 3,
                      }}
                    >
                      {job.title}
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: GRAY,
                        fontFamily: "Inter, sans-serif",
                      }}
                    >
                      For {job.company}
                    </div>
                  </div>
                  <div
                    style={{
                      background: job.done ? "#DCFCE7" : "#F1F5F9",
                      color: job.done ? "#16A34A" : GRAY,
                      fontSize: 12,
                      fontWeight: 700,
                      fontFamily: "Inter, sans-serif",
                      padding: "4px 10px",
                      borderRadius: 100,
                      border: job.done ? "1.5px solid #86EFAC" : "none",
                      flexShrink: 0,
                    }}
                  >
                    {job.done ? "Completed" : "Active"}
                  </div>
                </div>
                <div
                  style={{
                    height: 6,
                    background: "#F1F5F9",
                    borderRadius: 100,
                    overflow: "hidden",
                    marginBottom: 12,
                  }}
                >
                  <div
                    style={{
                      width: `${job.score}%`,
                      height: "100%",
                      background: job.done
                        ? "#22C55E"
                        : `linear-gradient(90deg, ${BLUE}, #7C3AED)`,
                      borderRadius: 100,
                    }}
                  />
                </div>
                {highlight && job.candidates ? (
                  <div
                    style={{
                      display: "flex",
                      gap: 12,
                      fontSize: 13,
                      color: GRAY,
                      fontFamily: "Inter, sans-serif",
                    }}
                  >
                    <span>✦ {job.score}%</span>
                    <span>👤 {job.candidates} candidates</span>
                    <span>📍 {job.location}</span>
                  </div>
                ) : (
                  <div
                    style={{
                      fontSize: 12,
                      color: GRAY,
                      fontFamily: "Inter, sans-serif",
                    }}
                  >
                    ✦ {job.score}%
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Background avatars: position, size, img, isRight (highlighted = the right ones)
const BG_AVATARS = [
  // Left side
  { x: 68, y: 140, size: 72, img: 20, isRight: false },
  { x: 120, y: 380, size: 58, img: 22, isRight: false },
  { x: 52, y: 620, size: 80, img: 24, isRight: false },
  { x: 200, y: 820, size: 60, img: 26, isRight: false },
  { x: 310, y: 180, size: 52, img: 28, isRight: false },
  { x: 260, y: 700, size: 68, img: 30, isRight: false },
  // Right side
  { x: 1700, y: 160, size: 70, img: 32, isRight: false },
  { x: 1760, y: 420, size: 56, img: 34, isRight: false },
  { x: 1640, y: 650, size: 78, img: 36, isRight: false },
  { x: 1720, y: 860, size: 62, img: 38, isRight: false },
  { x: 1480, y: 200, size: 54, img: 12, isRight: false },
  { x: 1530, y: 780, size: 66, img: 14, isRight: false },
  // "The right ones" — highlighted, closer to center
  { x: 180, y: 520, size: 88, img: 1, isRight: true },
  { x: 370, y: 880, size: 80, img: 3, isRight: true },
  { x: 1500, y: 500, size: 90, img: 5, isRight: true },
  { x: 1340, y: 860, size: 82, img: 7, isRight: true },
];

// ── SCENE 13: Precision — "The right ones" ────────────────────────────────────
const OutcomeTextScene = () => {
  const f = useCurrentFrame();

  // Frame when "The right ones" text appears (after +30f extra hold on line 1)
  const DIFF_F = 56;

  // Line 1: "Not just candidates."
  const line1Op = fi(f, 4, 14);
  const line1Y = interpolate(f, [4, 20], [22, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Line 2: "The right ones." — bigger, blue, staggered (+30f delay)
  const line2Op = fi(f, DIFF_F, 14);
  const line2Y = interpolate(f, [DIFF_F, DIFF_F + 16], [22, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line2Sc = interpolate(f, [DIFF_F, DIFF_F + 16], [0.88, 1], {
    easing: Easing.out(Easing.back(1.5)),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Underline draws under "The right ones."
  const lineW = interpolate(f, [DIFF_F + 18, DIFF_F + 46], [0, 580], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lineOp = fi(f, DIFF_F + 18, 10);

  // Supporting stat pills — appear after headline
  const pill1Op = fi(f, DIFF_F + 34, 12);
  const pill2Op = fi(f, DIFF_F + 46, 12);
  const pill3Op = fi(f, DIFF_F + 58, 12);

  // Glow behind headline — appears just before line 2
  const glowOp = fi(f, DIFF_F - 6, 20);

  return (
    <AbsoluteFill>
      <BlobBg />
      <DotMap />
      {/* Radial glow centred on line 2 */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "48%",
          width: 900,
          height: 600,
          transform: "translate(-50%, -50%)",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse, rgba(0,115,255,0.09) 0%, transparent 68%)",
          opacity: glowOp,
          pointerEvents: "none",
        }}
      />

      {/* Background avatars — tenue = searched, highlighted = the right ones */}
      {BG_AVATARS.map((a, i) => {
        const startF = 2 + i * 3;
        // Phase 1: all appear at full opacity
        const phase1 = interpolate(f, [startF, startF + 14], [0, 1], {
          easing: Easing.out(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        // Phase 2: at "The right ones", highlighted stay at 1, rest fade to 0.15
        const phase2 = interpolate(
          f,
          [DIFF_F, DIFF_F + 20],
          [1, a.isRight ? 1 : 0.15],
          {
            easing: Easing.out(Easing.cubic),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          },
        );
        const aOp = f < DIFF_F ? phase1 : phase2;
        const aSc = interpolate(f, [startF, startF + 16], [0.6, 1], {
          easing: Easing.out(Easing.back(1.4)),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        // Highlighted avatars pulse gently
        const pulse = a.isRight ? 1 + Math.sin(f / 16 + i) * 0.03 : 1;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: a.x,
              top: a.y,
              transform: `translate(-50%, -50%) scale(${aSc * pulse})`,
              opacity: aOp,
            }}
          >
            <Img
              src={`https://i.pravatar.cc/120?img=${a.img}`}
              style={{
                width: a.size,
                height: a.size,
                borderRadius: "50%",
                objectFit: "cover" as const,
                border: a.isRight ? `3px solid ${BLUE}` : "2px solid #E2E8F0",
                boxShadow: a.isRight
                  ? `0 0 0 4px rgba(0,115,255,0.15), 0 8px 24px rgba(0,115,255,0.20)`
                  : "0 2px 8px rgba(0,0,0,0.08)",
                filter: a.isRight ? "none" : "grayscale(40%)",
              }}
            />
            {/* ✓ badge only on highlighted */}
            {a.isRight && (
              <div
                style={{
                  position: "absolute",
                  bottom: -3,
                  right: -3,
                  width: 26,
                  height: 26,
                  borderRadius: "50%",
                  background: BLUE,
                  border: "2px solid white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 2px 8px rgba(0,115,255,0.4)",
                  opacity: fi(f, DIFF_F + 10, 10),
                }}
              >
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 900,
                    color: "white",
                    fontFamily: "Inter",
                  }}
                >
                  ✓
                </span>
              </div>
            )}
          </div>
        );
      })}

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 0,
        }}
      >
        {/* Line 1 */}
        <div
          style={{
            opacity: line1Op,
            transform: `translateY(${line1Y}px)`,
            fontSize: 72,
            fontWeight: 800,
            color: GRAY,
            fontFamily: "Inter, system-ui, sans-serif",
            letterSpacing: "-2px",
            lineHeight: 1,
          }}
        >
          Not just candidates.
        </div>

        {/* Line 2 */}
        <div
          style={{
            opacity: line2Op,
            transform: `translateY(${line2Y}px) scale(${line2Sc})`,
            fontSize: 110,
            fontWeight: 900,
            color: BLUE,
            fontFamily: "Inter, system-ui, sans-serif",
            letterSpacing: "-4px",
            lineHeight: 1.05,
            marginTop: 8,
          }}
        >
          The right ones.
        </div>

        {/* Animated underline */}
        <div
          style={{
            opacity: lineOp,
            width: lineW,
            height: 5,
            background: `linear-gradient(90deg, ${BLUE}, #7C3AED)`,
            borderRadius: 3,
            marginTop: 20,
          }}
        />

        {/* Supporting stat pills */}
        <div
          style={{
            display: "flex",
            gap: 20,
            marginTop: 44,
            alignItems: "center",
          }}
        >
          {[
            { op: pill1Op, text: "3,000+ profiles scanned", color: BLUE },
            { op: pill2Op, text: "8 sources cross-checked", color: "#7C3AED" },
            { op: pill3Op, text: "312 perfect matches", color: "#22C55E" },
          ].map((p, i) => (
            <div
              key={i}
              style={{
                opacity: p.op,
                padding: "10px 22px",
                borderRadius: 100,
                background: "white",
                border: `1.5px solid ${p.color}30`,
                boxShadow: `0 4px 16px ${p.color}15`,
                fontSize: 16,
                fontWeight: 600,
                color: p.color,
                fontFamily: "Inter, system-ui, sans-serif",
                whiteSpace: "nowrap" as const,
              }}
            >
              {p.text}
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ── SCENE 14: "Save Up to 70% on sourcing costs" + animated curve ─────────────
const SavingsScene = () => {
  const f = useCurrentFrame();
  const textOp = fi(f, 0, 16);
  const textY = sp(f, 24, 0, 20);
  const line2Op = fi(f, 16, 14);
  const line2Y = sp(f, 20, 16, 18);

  const PATH_LEN = 1800;
  const DRAW_START = 20;
  const DRAW_DUR = 70;
  const dashOffset = interpolate(
    f,
    [DRAW_START, DRAW_START + DRAW_DUR],
    [PATH_LEN, 0],
    {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const t = interpolate(f, [DRAW_START, DRAW_START + DRAW_DUR], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Bezier: P0=(150,920) P1=(500,920) P2=(1100,200) P3=(1650,120)
  const pillX =
    (1 - t) ** 3 * 150 +
    3 * (1 - t) ** 2 * t * 500 +
    3 * (1 - t) * t ** 2 * 1100 +
    t ** 3 * 1650;
  const pillY =
    (1 - t) ** 3 * 920 +
    3 * (1 - t) ** 2 * t * 920 +
    3 * (1 - t) * t ** 2 * 200 +
    t ** 3 * 120;
  const pillPct = Math.floor(t * 70);
  const arrowOp = interpolate(t, [0.88, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <BlobBg />
      <svg
        style={{ position: "absolute", top: 0, left: 0 }}
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
      >
        <path
          d="M 150,920 C 500,920 1100,200 1650,120"
          stroke={BLUE}
          fill="none"
          strokeWidth={18}
          strokeLinecap="round"
          strokeDasharray={PATH_LEN}
          strokeDashoffset={dashOffset}
          opacity={0.9}
        />
        <polygon
          points="1650,95 1632,132 1668,132"
          fill={BLUE}
          opacity={arrowOp}
        />
      </svg>
      {/* Riding pill */}
      {f >= DRAW_START && (
        <div
          style={{
            position: "absolute",
            left: pillX - 42,
            top: pillY - 22,
            background: "white",
            borderRadius: 100,
            padding: "6px 16px",
            fontSize: 18,
            fontWeight: 800,
            color: BLUE,
            fontFamily: "Inter, sans-serif",
            boxShadow: "0 4px 20px rgba(0,0,0,0.10)",
            border: `2px solid rgba(0,115,255,0.18)`,
            whiteSpace: "nowrap",
          }}
        >
          {pillPct}%
        </div>
      )}
      {/* Text */}
      <div style={{ position: "absolute", top: 200, left: 160 }}>
        <div
          style={{
            opacity: textOp,
            transform: `translateY(${textY}px)`,
            fontSize: 90,
            fontWeight: 800,
            color: DARK,
            fontFamily: "Inter, system-ui, sans-serif",
            letterSpacing: "-3px",
            lineHeight: 1,
          }}
        >
          Save Up to 70%
        </div>
        <div
          style={{
            opacity: line2Op,
            transform: `translateY(${line2Y}px)`,
            fontSize: 68,
            fontWeight: 400,
            color: GRAY,
            fontFamily: "Inter, system-ui, sans-serif",
            letterSpacing: "-2px",
            marginTop: 14,
          }}
        >
          on sourcing costs
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ── SCENE 15: Logo outro (210 frames ≈ 7s) ───────────────────────────────────
const LogoOutroScene2 = () => {
  const f = useCurrentFrame();

  // ── Expanding rings from center (ambient) ─────────────────────────────────
  const ring = (
    start: number,
    dur: number,
    maxR: number,
    color: string,
    baseOp: number,
  ) => {
    const r = interpolate(f, [start, start + dur], [0, maxR], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const rOp = interpolate(f, [start, start + dur], [baseOp, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return (
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: r * 2,
          height: r * 2,
          borderRadius: "50%",
          border: `2px solid ${color}`,
          opacity: rOp,
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
        }}
      />
    );
  };

  // Ambient pulse rings that repeat after the intro ones
  const ambientRing = (
    cycleOffset: number,
    period: number,
    maxR: number,
    color: string,
  ) => {
    const HOLD = 110;
    if (f < HOLD) return null;
    const t = ((f - HOLD + cycleOffset) % period) / period;
    const r = t * maxR;
    const rOp = (1 - t) * 0.25;
    return (
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: r * 2,
          height: r * 2,
          borderRadius: "50%",
          border: `1.5px solid ${color}`,
          opacity: rOp,
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
        }}
      />
    );
  };

  // ── Logo ──────────────────────────────────────────────────────────────────
  const logoOp = fi(f, 8, 18);
  const logoSc = interpolate(f, [8, 30], [0.78, 1], {
    easing: Easing.out(Easing.back(1.7)),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const logoGlow = f > 30 ? 0.12 + Math.sin((f - 30) / 28) * 0.06 : 0;

  // ── Headline ──────────────────────────────────────────────────────────────
  const headOp = fi(f, 34, 16);
  const headY = sp(f, 22, 34, 20);

  // ── Stat pills — stagger ──────────────────────────────────────────────────
  const s1Op = fi(f, 58, 14);
  const s1Y = sp(f, 18, 58, 16);
  const s2Op = fi(f, 72, 14);
  const s2Y = sp(f, 18, 72, 16);
  const s3Op = fi(f, 86, 14);
  const s3Y = sp(f, 18, 86, 16);

  // ── CTA button ────────────────────────────────────────────────────────────
  const ctaOp = fi(f, 104, 16);
  const ctaSc = interpolate(f, [104, 122], [0.84, 1], {
    easing: Easing.out(Easing.back(1.8)),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Gentle persistent glow pulse after appearing
  const btnGlow = f > 122 ? 0.32 + Math.sin((f - 122) / 22) * 0.14 : 0.32;
  const btnScale = f > 122 ? 1 + Math.sin((f - 122) / 30) * 0.012 : 1;

  const STATS = [
    {
      op: s1Op,
      y: s1Y,
      label: "Profiles indexed",
      value: "200M+",
      color: BLUE,
    },
    {
      op: s2Op,
      y: s2Y,
      label: "Time to first match",
      value: "48h",
      color: "#7C3AED",
    },
    {
      op: s3Op,
      y: s3Y,
      label: "Cost reduction",
      value: "−70%",
      color: "#22C55E",
    },
  ];

  return (
    <AbsoluteFill style={{ background: "white" }}>
      <BlobBg />
      <DotMap />

      {/* Intro rings */}
      {ring(0, 44, 260, BLUE, 0.5)}
      {ring(10, 44, 340, "rgba(0,115,255,0.55)", 0.35)}
      {ring(20, 44, 420, "rgba(99,102,241,0.45)", 0.22)}

      {/* Ambient pulse rings (hold phase) */}
      {ambientRing(0, 90, 520, `rgba(0,115,255,0.6)`)}
      {ambientRing(30, 90, 600, `rgba(99,102,241,0.5)`)}
      {ambientRing(60, 90, 480, `rgba(0,115,255,0.5)`)}

      {/* Central radial glow */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 900,
          height: 700,
          transform: "translate(-50%, -50%)",
          borderRadius: "50%",
          background: `radial-gradient(ellipse, rgba(0,115,255,${logoGlow + 0.04}) 0%, transparent 65%)`,
          pointerEvents: "none",
          transition: "opacity 0.1s",
        }}
      />

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 0,
        }}
      >
        {/* Logo */}
        <div
          style={{
            opacity: logoOp,
            transform: `scale(${logoSc})`,
            filter: `drop-shadow(0 0 ${28 + logoGlow * 120}px rgba(0,115,255,${logoGlow * 2}))`,
          }}
        >
          <Img src={staticFile("Logo upskill.png")} style={{ height: 110 }} />
        </div>

        {/* Headline */}
        <div
          style={{
            opacity: headOp,
            transform: `translateY(${headY}px)`,
            marginTop: 38,
            fontSize: 78,
            fontWeight: 900,
            color: DARK,
            fontFamily: "Inter, system-ui, sans-serif",
            letterSpacing: "-3px",
            textAlign: "center" as const,
            lineHeight: 1.08,
          }}
        >
          Start hiring smarter.
        </div>

        {/* Stats row */}
        <div style={{ display: "flex", gap: 18, marginTop: 48 }}>
          {STATS.map((s, i) => (
            <div
              key={i}
              style={{
                opacity: s.op,
                transform: `translateY(${s.y}px)`,
                padding: "18px 32px",
                borderRadius: 18,
                background: "white",
                border: `1.5px solid ${s.color}28`,
                boxShadow: `0 6px 24px ${s.color}14`,
                textAlign: "center" as const,
                minWidth: 196,
              }}
            >
              <div
                style={{
                  fontSize: 40,
                  fontWeight: 900,
                  color: s.color,
                  fontFamily: "Inter, system-ui, sans-serif",
                  letterSpacing: "-2px",
                  lineHeight: 1,
                }}
              >
                {s.value}
              </div>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 500,
                  color: GRAY,
                  fontFamily: "Inter, system-ui, sans-serif",
                  marginTop: 6,
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* CTA + URL */}
        <div
          style={{
            opacity: ctaOp,
            transform: `scale(${ctaSc * btnScale})`,
            marginTop: 54,
            display: "flex",
            alignItems: "center",
            gap: 26,
          }}
        >
          <div
            style={{
              padding: "22px 56px",
              borderRadius: 100,
              background: "linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)",
              boxShadow: `0 10px 40px rgba(37,99,235,${btnGlow}), 0 2px 10px rgba(124,58,237,0.22)`,
              fontSize: 24,
              fontWeight: 700,
              color: "white",
              fontFamily: "Inter, system-ui, sans-serif",
              letterSpacing: "-0.4px",
              whiteSpace: "nowrap" as const,
            }}
          >
            Try Upskill for free →
          </div>

          <div style={{ width: 1, height: 38, background: "#E2E8F0" }} />

          <div
            style={{
              fontSize: 19,
              fontWeight: 600,
              color: GRAY,
              fontFamily: "Inter, system-ui, sans-serif",
              letterSpacing: "-0.3px",
            }}
          >
            upskill.com
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ── Main composition ──────────────────────────────────────────────────────────
// Scene frames: 60+90+90+210+150+180+180+240+150+180+75+120+60+120+75 = 1980
// 14 transitions × 1 = -14 → total 1966 frames ≈ 65.5s
export const MyComposition2 = () => (
  <AbsoluteFill>
    <BlobBg />
    <Audio
      src={staticFile("Momentum_Shift_2026-06-02T222638 (1).mp3")}
      volume={0.12}
    />
    <Audio src={staticFile("sfx_mix.mp3")} volume={1} />
    <Audio src={staticFile("ElevenLabs_2026-06-03T17_18_03_Zoe - Charismatic , Gritty and Engaging_pvc_sp100_s46_sb75_se25_b_m2.mp3")} volume={0.9} />
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={60} name="01 · Logo Intro">
        <LogoIntroScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 1 })}
      />
      <TransitionSeries.Sequence
        durationInFrames={90}
        name="02 · Months to Fill"
      >
        <VacantScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 1 })}
      />
      <TransitionSeries.Sequence
        durationInFrames={90}
        name="03 · Losing to Competition"
      >
        <CompetitionScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 1 })}
      />
      <TransitionSeries.Sequence
        durationInFrames={210}
        name="04 · AI Search Agent"
      >
        <SearchAgentScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 1 })}
      />
      <TransitionSeries.Sequence
        durationInFrames={150}
        name="05 · Multi-Source Sweep"
      >
        <MultiSourceScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 1 })}
      />
      <TransitionSeries.Sequence
        durationInFrames={180}
        name="06 · Agent Reasoning"
      >
        <AgentReasoningScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 1 })}
      />
      <TransitionSeries.Sequence
        durationInFrames={180}
        name="07 · Candidates Flood"
      >
        <CandidatesFloodScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 1 })}
      />
      <TransitionSeries.Sequence
        durationInFrames={240}
        name="08 · Candidate Profile"
      >
        <CandidateProfileScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 1 })}
      />
      <TransitionSeries.Sequence durationInFrames={150} name="09 · My Agents">
        <MyAgentsScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 1 })}
      />
      <TransitionSeries.Sequence durationInFrames={180} name="10 · My Jobs">
        <MyJobsScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 1 })}
      />
      <TransitionSeries.Sequence durationInFrames={75} name="11 · The Result?">
        <TheResultScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 1 })}
      />
      <TransitionSeries.Sequence durationInFrames={185} name="12 · Top Matches">
        <TopMatchesScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 1 })}
      />
      <TransitionSeries.Sequence
        durationInFrames={150}
        name="13 · Matched in 48h"
      >
        <OutcomeTextScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 1 })}
      />
      <TransitionSeries.Sequence durationInFrames={180} name="14 · Logo Outro">
        <LogoOutroScene2 />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);

```
