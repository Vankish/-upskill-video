import { encuadrar } from "../layout";
import type { MarcoProps } from "../tipos";

// Post 2 — "Qué haces cuando llegan los perfiles": revisar el porqué, dejarlo buscando solo
// con un tope de gasto y mandar los nuevos a una campaña.
// Maqueta (MockResultados) calcada de la app real de Orbit, con la estética de connectupskill.

const W = 1440;
const H = 1120;
const cam = (t: number, rect: [number, number, number, number]) => encuadrar(t, rect, W, H);

const LISTA: [number, number, number, number] = [240, 50, 1200, 1010];
const TARJETA: [number, number, number, number] = [250, 300, 1190, 930];
const MONITOR: [number, number, number, number] = [400, 60, 1040, 800];
const DESTINO: [number, number, number, number] = [380, 250, 1180, 800];

const clic = (t: number, volumen = 0.6) => ({ t, archivo: "sfx/Confirmation CLik.mp3", volumen });
const barrido = (t: number, volumen = 0.3) => ({ t, archivo: "sfx/sfx-whoosh.wav", volumen });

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
    cam(3.6, LISTA),
    cam(4.5, TARJETA),
    cam(10.8, TARJETA),
    cam(11.6, LISTA),
    cam(12.2, LISTA),
    cam(13.1, MONITOR),
    cam(17.5, MONITOR),
    cam(18.3, LISTA),
    cam(22.2, LISTA),
    cam(23.1, DESTINO),
    cam(27, DESTINO),
    cam(27.9, LISTA),
  ],
  rotulos: [
    { desde: 0, texto: "Empiezan a llegar los perfiles" },
    { desde: 3.4, texto: "Cada uno, con su porqué" },
    { desde: 7.8, texto: "Y su LinkedIn, para comprobarlo" },
    { desde: 11.4, texto: "¿Te gustan? Déjalo buscando" },
    { desde: 14.2, texto: "Tú pones el tope de gasto" },
    { desde: 18, texto: "Y sigue buscando solo" },
    { desde: 22.3, texto: "Los nuevos, a tu campaña" },
    { desde: 27.3, texto: "Tú entras cuando te responden" },
  ],
  resaltados: [],
  difuminados: [],
  musica: "bg_music_short.mp3",
  volumenMusica: 0.3,
  volumenEfectos: 0.5,
  efectos: [
    ...[0.3, 0.6, 0.9, 1.2, 1.5, 1.8].map((t) => ({ t, archivo: "sfx/sfx-card.wav", volumen: 0.35 })),
    barrido(3.6),
    clic(4),
    { t: 4.05, archivo: "sfx/sfx-panel.wav", volumen: 0.45 },
    ...[4.7, 5.2, 5.7, 6.2, 6.7].map((t) => ({ t, archivo: "sfx/sfx-tick.wav", volumen: 0.4 })),
    { t: 8.2, archivo: "sfx/sfx-pulse.wav", volumen: 0.4 },
    clic(11, 0.5),
    barrido(11.6),
    clic(12.8),
    barrido(12.9, 0.35),
    clic(14, 0.5),
    { t: 14.3, archivo: "sfx/sfx-key.wav", volumen: 0.5 },
    clic(15.2, 0.5),
    clic(17.1),
    { t: 17.5, archivo: "sfx/sfx-success.wav", volumen: 0.45 },
    barrido(18.3),
    ...[19, 19.7, 20.4].map((t) => ({ t, archivo: "sfx/sfx-ping.wav", volumen: 0.4 })),
    clic(22.9),
    barrido(23, 0.35),
    clic(24.2, 0.5),
    clic(25.4),
    { t: 25.7, archivo: "sfx/sfx-success.wav", volumen: 0.5 },
    clic(27.1, 0.5),
    barrido(27.9),
  ],
  duracionSinVideo: 31,
};
