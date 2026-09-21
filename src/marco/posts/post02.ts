import { encuadrar } from "../layout";
import type { MarcoProps } from "../tipos";

// Post 2 — "Qué haces cuando llegan los perfiles": revisar el porqué, dejarlo buscando solo
// con un tope de gasto; entre medias, pedirle al agente email y teléfono (enriquecimiento).
// La campaña va en el post 3.
// Maqueta (MockResultados) calcada de la app real de Orbit, con la estética de connectupskill.

const W = 1440;
const H = 1120;
const cam = (t: number, rect: [number, number, number, number]) => encuadrar(t, rect, W, H);

const LISTA: [number, number, number, number] = [240, 50, 1200, 1010];
const TARJETA: [number, number, number, number] = [250, 300, 1190, 930];
const MONITOR: [number, number, number, number] = [400, 60, 1040, 800];
const CHAT: [number, number, number, number] = [560, 60, 1220, 1010];
const CONTACTO: [number, number, number, number] = [250, 250, 1190, 980];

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
    cam(10.2, TARJETA),
    cam(10.9, LISTA),
    cam(11.4, LISTA),
    cam(12.0, CHAT),
    cam(16.5, CHAT),
    cam(17.1, CONTACTO),
    cam(19.0, CONTACTO),
    cam(20.0, LISTA),
    cam(20.6, LISTA),
    cam(21.5, MONITOR),
    cam(25.9, MONITOR),
    cam(26.7, LISTA),
  ],
  rotulos: [
    { desde: 0, texto: "Empiezan a llegar los perfiles" },
    { desde: 3.4, texto: "Cada uno, con su porqué" },
    { desde: 7.8, texto: "Y su LinkedIn, para comprobarlo" },
    { desde: 11.0, texto: "¿Su email o su teléfono? Pídeselo" },
    { desde: 16.8, texto: "Más de una vía para contactar" },
    { desde: 19.8, texto: "¿Te gustan? Déjalo buscando" },
    { desde: 22.6, texto: "Tú pones el tope de gasto" },
    { desde: 26.4, texto: "Y sigue buscando solo" },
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
    // chat: pedirle email y teléfono
    barrido(10.9, 0.25),
    clic(11.2),
    { t: 11.25, archivo: "sfx/sfx-panel.wav", volumen: 0.45 },
    { t: 11.9, archivo: "sfx/CMPTKey-{_cue_id_SFX_02_keyb-Elevenlabs.mp3", volumen: 0.5, duracion: 1.7 },
    { t: 13.9, archivo: "sfx/sfx-msg-out.wav", volumen: 0.6 },
    { t: 15.1, archivo: "sfx/sfx-msg-in.wav", volumen: 0.6 },
    barrido(16.7),
    ...[17.2, 17.6].map((t) => ({ t, archivo: "sfx/sfx-tick.wav", volumen: 0.45 })),
    // dejarlo buscando
    clic(19.4, 0.5),
    barrido(20.0),
    clic(21.2),
    barrido(21.3, 0.35),
    clic(22.4, 0.5),
    { t: 22.7, archivo: "sfx/sfx-key.wav", volumen: 0.5 },
    clic(23.6, 0.5),
    clic(25.5),
    { t: 25.9, archivo: "sfx/sfx-success.wav", volumen: 0.45 },
    barrido(26.7),
    ...[27.4, 28.1, 28.8].map((t) => ({ t, archivo: "sfx/sfx-ping.wav", volumen: 0.4 })),
    // cierre
    barrido(31.4, 0.4),
    { t: 31.9, archivo: "sfx/sfx-success.wav", volumen: 0.4 },
  ],
  duracionSinVideo: 31.4,
  cierre: {
    segundos: 3.6,
    frase: "¿Lo vemos con una vacante tuya?",
    llamada: "15 minutos en directo",
    web: "connectupskill.com",
  },
};
