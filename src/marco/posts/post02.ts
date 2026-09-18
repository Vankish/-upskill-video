import { encuadrar } from "../layout";
import type { MarcoProps } from "../tipos";

// Post 2 — "Qué haces cuando llegan los perfiles"
// Maqueta de la página de resultados (MockResultados). ⚠️ Inventada: sin sesión no se ve la web real.

const W = 1440;
const H = 1120;
const cam = (t: number, rect: [number, number, number, number]) => encuadrar(t, rect, W, H);

const LISTA: [number, number, number, number] = [10, 70, 940, 990];
const DETALLE: [number, number, number, number] = [470, 60, 1400, 990];
const MODAL: [number, number, number, number] = [380, 210, 1060, 910];

const clic = (t: number, volumen = 0.6) => ({ t, archivo: "sfx/Confirmation CLik.mp3", volumen });

export const post02: MarcoProps = {
  etiqueta: "CÓMO BUSCA UN AGENTE · 2",
  titulo: "Empiezan a llegar los perfiles",
  video: null,
  maqueta: "resultados",
  videoAncho: W,
  videoAlto: H,
  tramos: [],
  camara: [
    cam(0, LISTA),
    cam(3.4, LISTA),
    cam(4.4, DETALLE),
    cam(9.8, DETALLE),
    cam(10.5, LISTA),
    cam(18.7, LISTA),
    cam(19.6, MODAL),
  ],
  rotulos: [
    { desde: 0, texto: "Empiezan a llegar los perfiles" },
    { desde: 3.6, texto: "Abres uno y ves por qué está ahí" },
    { desde: 10.3, texto: "Marcas los que te encajan" },
    { desde: 13.9, texto: "Y busca más como esos" },
    { desde: 18.4, texto: "Luego los mandas a una campaña" },
    { desde: 21, texto: "El agente escribe el primer mensaje" },
    { desde: 24.6, texto: "Tú entras cuando te responden" },
  ],
  resaltados: [],
  difuminados: [],
  musica: "bg_music_short.mp3",
  volumenMusica: 0.3,
  volumenEfectos: 0.5,
  efectos: [
    ...[0.4, 0.8, 1.2, 1.6].map((t) => ({ t, archivo: "sfx/sfx-card.wav", volumen: 0.45 })),
    { t: 3.4, archivo: "sfx/sfx-whoosh.wav", volumen: 0.3 },
    clic(4.3),
    { t: 4.4, archivo: "sfx/sfx-panel.wav", volumen: 0.5 },
    ...[5, 5.6, 6.2, 6.8, 7.4].map((t) => ({ t, archivo: "sfx/sfx-tick.wav", volumen: 0.45 })),
    { t: 10.2, archivo: "sfx/sfx-whoosh.wav", volumen: 0.3 },
    ...[11, 11.8, 12.6].map((t) => clic(t, 0.5)),
    clic(14.6),
    ...[16.2, 16.7].map((t) => ({ t, archivo: "sfx/sfx-card.wav", volumen: 0.5 })),
    clic(19.2),
    { t: 19.3, archivo: "sfx/sfx-whoosh.wav", volumen: 0.35 },
    clic(24.4),
    { t: 24.8, archivo: "sfx/sfx-success.wav", volumen: 0.5 },
  ],
  duracionSinVideo: 29,
};
