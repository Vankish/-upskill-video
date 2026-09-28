import { encuadrar } from "../layout";
import type { MarcoProps } from "../tipos";

// Post 3 — "La campaña": mandas los perfiles a HeyReach, el agente escribe el mensaje y los
// seguimientos (en borrador), tú lo revisas y lo lanzas, y entras solo con quien responde.
// Maqueta en MockCampana.tsx (guion en T3).

const W = 1440;
const H = 1120;
const cam = (t: number, rect: [number, number, number, number]) => encuadrar(t, rect, W, H);

const LISTA: [number, number, number, number] = [240, 50, 1200, 1010];
const MODAL: [number, number, number, number] = [400, 150, 1040, 830];
const SECUENCIA: [number, number, number, number] = [240, 160, 1200, 1100];
const PRIMEROS: [number, number, number, number] = [250, 160, 1190, 1000];
const REJILLA: [number, number, number, number] = [240, 150, 1200, 1110];
const RESPUESTA: [number, number, number, number] = [240, 270, 1200, 880];

const clic = (t: number, volumen = 0.6) => ({ t, archivo: "sfx/Confirmation CLik.mp3", volumen });
const barrido = (t: number, volumen = 0.3) => ({ t, archivo: "sfx/sfx-whoosh.wav", volumen });

export const post03: MarcoProps = {
  etiqueta: "CÓMO BUSCA UN AGENTE · 3",
  titulo: "Tienes 50 perfiles. ¿Y ahora?",
  video: null,
  maqueta: "campana",
  videoAncho: W,
  videoAlto: H,
  tramos: [],
  camara: [
    cam(0, LISTA),
    cam(2.4, LISTA),
    cam(3.1, MODAL),
    cam(6.8, MODAL),
    cam(7.3, SECUENCIA),
    cam(7.7, PRIMEROS),
    cam(10.6, PRIMEROS),
    cam(11.4, SECUENCIA),
    cam(16.3, SECUENCIA),
    cam(16.6, REJILLA),
    cam(22.3, REJILLA),
    cam(23.1, RESPUESTA),
  ],
  rotulos: [
    { desde: 0, texto: "Tienes 50 perfiles. ¿Y ahora?" },
    { desde: 2.5, texto: "Los conectas a la herramienta con la que ya contactas" },
    { desde: 7.4, texto: "El agente escribe el mensaje" },
    { desde: 10.8, texto: "Y los seguimientos" },
    { desde: 13.1, texto: "Tú lo revisas y decides si sale" },
    { desde: 16.6, texto: "Les escribe a los 50" },
    { desde: 19.2, texto: "Los seguimientos los hace el agente" },
    { desde: 20.3, texto: "Tú solo atiendes a los interesados" },
    { desde: 22.5, texto: "Y ahí entras tú" },
    { desde: 25.2, texto: "¿Prefieres escribir tú? También vale" },
    { desde: 27.6, texto: "El agente te ayuda en el paso que tú quieras" },
  ],
  resaltados: [],
  difuminados: [],
  musica: "bg_music_short.mp3",
  volumenMusica: 0.3,
  volumenEfectos: 0.5,
  efectos: [
    ...[0.3, 0.6, 0.9, 1.2, 1.5, 1.8].map((t) => ({ t, archivo: "sfx/sfx-card.wav", volumen: 0.35 })),
    // destino: la herramienta de contacto
    clic(2.8),
    barrido(2.9, 0.25),
    { t: 2.85, archivo: "sfx/sfx-panel.wav", volumen: 0.45 },
    clic(4.0, 0.5),
    clic(5.0),
    { t: 5.35, archivo: "sfx/sfx-success.wav", volumen: 0.4 },
    clic(6.6, 0.5),
    // la secuencia
    barrido(7.2),
    { t: 8.2, archivo: "sfx/CMPTKey-{_cue_id_SFX_02_keyb-Elevenlabs.mp3", volumen: 0.45, duracion: 1.4 },
    { t: 10.0, archivo: "sfx/CMPTKey-{_cue_id_SFX_02_keyb-Elevenlabs.mp3", volumen: 0.4, duracion: 1.0 },
    barrido(10.7, 0.25),
    { t: 11.2, archivo: "sfx/CMPTKey-{_cue_id_SFX_02_keyb-Elevenlabs.mp3", volumen: 0.35, duracion: 0.8 },
    { t: 12.2, archivo: "sfx/CMPTKey-{_cue_id_SFX_02_keyb-Elevenlabs.mp3", volumen: 0.35, duracion: 0.8 },
    { t: 13.8, archivo: "sfx/sfx-pulse.wav", volumen: 0.35 },
    clic(15.4),
    { t: 15.6, archivo: "sfx/sfx-success.wav", volumen: 0.45 },
    // los 50
    barrido(16.4),
    { t: 17.1, archivo: "sfx/sfx-scroll-accel.mp3", volumen: 0.3, duracion: 1.5 },
    { t: 19.4, archivo: "sfx/sfx-pulse.wav", volumen: 0.3 },
    ...[20.5, 20.9, 21.3, 21.7].map((t) => ({ t, archivo: "sfx/sfx-ping.wav", volumen: 0.45 })),
    barrido(22.7, 0.3),
    { t: 23.4, archivo: "sfx/sfx-msg-in.wav", volumen: 0.6 },
    // cierre
    { t: 25.2, archivo: "sfx/sfx-pulse.wav", volumen: 0.3 },
    { t: 27.6, archivo: "sfx/sfx-pulse.wav", volumen: 0.3 },
    barrido(30.0, 0.4),
    { t: 30.5, archivo: "sfx/sfx-success.wav", volumen: 0.4 },
  ],
  duracionSinVideo: 30.0,
  cierre: {
    segundos: 3.6,
    frase: "¿Lo vemos con una vacante tuya?",
    llamada: "15 minutos en directo",
  },
};
