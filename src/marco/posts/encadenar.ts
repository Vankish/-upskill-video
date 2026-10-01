import { Easing, interpolate } from "remotion";
import { encuadrar } from "../layout";
import type { Variante } from "../contenido";
import type { Efecto, Escena, Maqueta, PuntoCamara, Rotulo } from "../tipos";
import { post01 } from "./post01";
import { post02 } from "./post02";
import { post03 } from "./post03";

// Encadena trozos de las réplicas de los posts 1-3 (con su cámara y sus sonidos, desplazados)
// en un solo vídeo. Lo usan el resumen (post 4) y el de clientes (post 5).

export const W = 1440;
export const H = 1120;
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

export type Trozo = {
  maqueta: Maqueta;
  inicio: number; // segundo del guion de la réplica
  fin: number;
  etiqueta?: string;
  contenido?: Variante; // qué datos enseña la réplica (por defecto, la búsqueda de candidatos)
  rotulos: [number, string][]; // [segundo dentro del trozo, texto]
};

export const encadenar = (TROZOS: Trozo[]) => {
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
    escenas.push({ maqueta: z.maqueta, desde, hasta, inicio: z.inicio, contenido: z.contenido });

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

  return { escenas, camara, rotulos, etiquetas, efectos, fin: t };
};
