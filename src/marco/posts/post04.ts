import { Easing, interpolate } from "remotion";
import { encuadrar } from "../layout";
import type { Efecto, Escena, MarcoProps, Maqueta, PuntoCamara, Rotulo } from "../tipos";
import { post01 } from "./post01";
import { post02 } from "./post02";
import { post03 } from "./post03";

// Post 4 — "Una vacante, de principio a fin": resumen de la serie en un solo vídeo.
// Encadena trozos de las réplicas de los posts 1-3 (con su cámara y sus sonidos, desplazados)
// y añade lo que faltaba: las estrategias (el agente decide dónde y cómo buscar) y el ATS
// como destino, y un apartado final de notas ("Lo que conviene saber"). Sin el chat del post 1: que el agente pregunte lo que falta está sin confirmar.

const W = 1440;
const H = 1120;
const cam = (t: number, rect: [number, number, number, number]) => encuadrar(t, rect, W, H);

// Cámara propia de la pantalla nueva (en segundos de su guion)
const camEstrategias: PuntoCamara[] = [cam(0, [200, 40, 1240, 1000]), cam(0.9, [220, 50, 1220, 700]), cam(2.8, [220, 50, 1220, 700]), cam(3.6, [220, 60, 1220, 980])];

const fuente: Record<Maqueta, { camara: PuntoCamara[]; efectos: Efecto[] }> = {
  "pedir-busqueda": post01,
  resultados: post02,
  campana: post03,
  saber: {
    camara: [cam(0, [80, 110, 1360, 1030])],
    efectos: [0.6, 2.4, 4.2, 6.0].map((t) => ({ t, archivo: "sfx/sfx-pulse.wav", volumen: 0.45 })),
  },
  estrategias: {
    camara: camEstrategias,
    efectos: [
      { t: 0.5, archivo: "sfx/Confirmation CLik.mp3", volumen: 0.5 },
      { t: 0.55, archivo: "sfx/sfx-panel.wav", volumen: 0.45 },
      ...[1.0, 1.4, 1.8, 2.2, 2.6].map((t) => ({ t, archivo: "sfx/sfx-pulse.wav", volumen: 0.4 })),
      ...[3.6, 4.2, 4.8].map((t) => ({ t, archivo: "sfx/sfx-tick.wav", volumen: 0.45 })),
    ],
  },
};

// La cámara de la réplica en un segundo cualquiera de su guion (misma curva que el marco)
const camaraEn = (puntos: PuntoCamara[], t: number): PuntoCamara => {
  if (puntos.length === 1) return { ...puntos[0], t };
  const v = (k: "x" | "y" | "zoom") =>
    interpolate(t, puntos.map((p) => p.t), puntos.map((p) => p[k]), {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  return { t, x: v("x"), y: v("y"), zoom: v("zoom") };
};

type Trozo = {
  maqueta: Maqueta;
  inicio: number; // segundo del guion de la réplica
  fin: number;
  etiqueta?: string;
  rotulos: [number, string][]; // [segundo dentro del trozo, texto]
};

const TROZOS: Trozo[] = [
  { maqueta: "pedir-busqueda", inicio: 0.8, fin: 6.9, etiqueta: "PASO 1 · LE PIDES", rotulos: [[0, "Una vacante, de principio a fin"], [2.2, "Le pides lo que buscas, como a un compañero"]] },
  { maqueta: "pedir-busqueda", inicio: 18.6, fin: 22.0, rotulos: [[0, "Y lo convierte en criterios"]] },
  { maqueta: "estrategias", inicio: 0, fin: 5.2, etiqueta: "PASO 2 · BUSCA", rotulos: [[0, "Decide él dónde y cómo buscar"], [2.4, "Y prueba varios caminos a la vez"]] },
  { maqueta: "resultados", inicio: 3.4, fin: 7.4, etiqueta: "PASO 3 · TE TRAE PERFILES", rotulos: [[0, "Cada perfil, con su porqué"]] },
  { maqueta: "resultados", inicio: 15.0, fin: 18.4, rotulos: [[0, "¿Su email o su teléfono? Pídeselo"]] },
  { maqueta: "resultados", inicio: 22.0, fin: 28.6, rotulos: [[0, "Déjalo vigilando, con tu tope de gasto"], [4.6, "Y sigue trayendo perfiles nuevos"]] },
  { maqueta: "campana", inicio: 2.6, fin: 6.9, etiqueta: "PASO 4 · CONTACTAS", rotulos: [[0, "Los mandas a tu herramienta de contacto o a tu ATS"]] },
  { maqueta: "campana", inicio: 7.8, fin: 12.6, rotulos: [[0, "Si quieres, te prepara el mensaje y los seguimientos"]] },
  { maqueta: "campana", inicio: 13.4, fin: 16.0, rotulos: [[0, "Tú decides si sale"]] },
  { maqueta: "campana", inicio: 19.8, fin: 24.6, rotulos: [[0, "Y hablas solo con quien responde"], [2.6, "Tú eliges en qué pasos te ayuda"]] },
  { maqueta: "saber", inicio: 0, fin: 8.4, etiqueta: "ANTES DE ACABAR", rotulos: [[0, "Lo que conviene saber"]] },
];

const escenas: Escena[] = [];
const camara: PuntoCamara[] = [];
const rotulos: Rotulo[] = [];
const etiquetas: Rotulo[] = [];
const efectos: Efecto[] = [];
let t = 0;

for (const z of TROZOS) {
  const dur = z.fin - z.inicio;
  const desde = t;
  const hasta = t + dur;
  escenas.push({ maqueta: z.maqueta, desde, hasta, inicio: z.inicio });

  const f = fuente[z.maqueta];
  camara.push({ ...camaraEn(f.camara, z.inicio), t: desde + 0.001 });
  for (const p of f.camara) if (p.t > z.inicio && p.t < z.fin) camara.push({ ...p, t: desde + p.t - z.inicio });
  camara.push({ ...camaraEn(f.camara, z.fin), t: hasta - 0.001 });

  for (const e of f.efectos) {
    if (e.t < z.inicio || e.t >= z.fin) continue;
    const libre = z.fin - e.t;
    efectos.push({ ...e, t: desde + e.t - z.inicio, ...(e.duracion !== undefined ? { duracion: Math.min(e.duracion, libre) } : {}) });
  }
  if (desde > 0) efectos.push({ t: desde - 0.15, archivo: "sfx/sfx-whoosh.wav", volumen: 0.3 });

  if (z.etiqueta) etiquetas.push({ desde, texto: z.etiqueta });
  for (const [r, texto] of z.rotulos) rotulos.push({ desde: desde + r, texto });
  t = hasta;
}

const FIN = t;
efectos.push({ t: FIN, archivo: "sfx/sfx-whoosh.wav", volumen: 0.4 }, { t: FIN + 0.5, archivo: "sfx/sfx-success.wav", volumen: 0.4 });

export const post04: MarcoProps = {
  etiqueta: "PASO 1 · LE PIDES",
  etiquetas,
  titulo: "Una vacante, de principio a fin",
  video: null,
  escenas,
  videoAncho: W,
  videoAlto: H,
  tramos: [],
  camara,
  rotulos,
  resaltados: [],
  difuminados: [],
  musica: "bg_music_short.mp3",
  volumenMusica: 0.3,
  volumenEfectos: 0.5,
  efectos,
  duracionSinVideo: FIN,
  cierre: {
    segundos: 3.6,
    frase: "¿Lo vemos con una vacante tuya?",
    llamada: "15 minutos en directo",
  },
};
