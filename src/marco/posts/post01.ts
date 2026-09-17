import { encuadrar } from "../layout";
import type { MarcoProps } from "../tipos";

// Post 1 — "Así se le pide una búsqueda a un agente"
// Con video: null se ve la réplica de la web. Cuando exista la grabación:
//   1. Copiarla a public/grabaciones/post01.mp4 y poner video: "grabaciones/post01.mp4"
//   2. Poner en `tramos` los segundos reales de la grabación
//   3. Reajustar tiempos de camara / rotulos / resaltados / efectos

const W = 1440;
const H = 1120;
const cam = (t: number, rect: [number, number, number, number]) => encuadrar(t, rect, W, H);

// Encuadres: rectángulos de la página que se ven ENTEROS (nada cortado por la ventana)
const PORTADA_ENTERA: [number, number, number, number] = [0, 0, 1440, 1120];
const PORTADA_BUSCADOR: [number, number, number, number] = [270, 0, 1170, 888];
const CHAT: [number, number, number, number] = [270, 61, 1170, 949];
const PAGINA_ENTERA: [number, number, number, number] = [0, 0, 1440, 1120];
const CRITERIOS: [number, number, number, number] = [932, 210, 1418, 690];
const NUMERO_RESULTADOS: [number, number, number, number] = [937, 687, 1375, 1117];
const MENSAJE_Y_PERFILES: [number, number, number, number] = [0, 0, 944, 932];

export const post01: MarcoProps = {
  etiqueta: "CÓMO BUSCA UN AGENTE · 1",
  titulo: "Así se le pide una búsqueda a un agente",
  video: null,
  videoAncho: W,
  videoAlto: H,
  tramos: [
    // { desde: 0, hasta: 4, velocidad: 1 },   // portada
    // { desde: 4, hasta: 40, velocidad: 3 },  // escribir el encargo, acelerado
    // { desde: 40, hasta: 70, velocidad: 1 }, // chat con el agente
    // { desde: 70, hasta: 90, velocidad: 1 }, // criterios, 20 resultados, Start Search, mensaje del Agent
  ],
  camara: [
    cam(0, PORTADA_ENTERA),
    cam(1, PORTADA_BUSCADOR),
    cam(7.9, PORTADA_BUSCADOR),
    cam(8.1, CHAT),
    cam(18.3, CHAT),
    cam(18.6, PAGINA_ENTERA),
    cam(19.4, PAGINA_ENTERA),
    cam(20.2, CRITERIOS),
    cam(26.4, CRITERIOS),
    cam(26.9, NUMERO_RESULTADOS),
    cam(28.6, NUMERO_RESULTADOS),
    cam(29.4, MENSAJE_Y_PERFILES),
  ],
  rotulos: [
    { desde: 0, texto: "Así se le pide una búsqueda a un agente" },
    { desde: 3.5, texto: "Se lo cuentas como a un compañero" },
    { desde: 8, texto: "Si le falta algo, te lo pregunta" },
    { desde: 11.3, texto: "Le contestas hablando" },
    { desde: 15.2, texto: "Y prepara la búsqueda" },
    { desde: 18.5, texto: "Lo convierte en criterios" },
    { desde: 22.7, texto: "Y marca lo que es opcional" },
    { desde: 26.6, texto: "Eliges cuántos resultados quieres" },
    { desde: 29, texto: "Y se pone a buscar" },
  ],
  resaltados: [{ desde: 22.9, hasta: 26.2, x: 66.6, y: 45, ancho: 24.3, alto: 7.7 }],
  difuminados: [],
  musica: "bg_music_short.mp3",
  volumenMusica: 0.3,
  volumenEfectos: 0.5,
  efectos: [
    { t: 1, archivo: "sfx/CMPTKey-{_cue_id_SFX_02_keyb-Elevenlabs.mp3", volumen: 0.5, duracion: 5.6 },
    { t: 7.5, archivo: "sfx/Confirmation CLik.mp3", volumen: 0.6 },
    { t: 7.85, archivo: "sfx/sfx-whoosh.wav", volumen: 0.5 },
    { t: 10, archivo: "sfx/sfx-msg-in.wav", volumen: 0.6 },
    { t: 11.4, archivo: "sfx/CMPTKey-{_cue_id_SFX_02_keyb-Elevenlabs.mp3", volumen: 0.5, duracion: 3 },
    { t: 14.8, archivo: "sfx/sfx-msg-out.wav", volumen: 0.6 },
    { t: 16.5, archivo: "sfx/sfx-msg-in.wav", volumen: 0.6 },
    { t: 18.25, archivo: "sfx/sfx-whoosh.wav", volumen: 0.5 },
    ...[19.2, 19.7, 20.2, 20.7, 21.2].map((t) => ({ t, archivo: "sfx/sfx-pulse.wav", volumen: 0.45 })),
    { t: 22.9, archivo: "sfx/sfx-tick.wav", volumen: 0.6 },
    { t: 26.4, archivo: "sfx/sfx-whoosh.wav", volumen: 0.3 },
    { t: 27.4, archivo: "sfx/Confirmation CLik.mp3", volumen: 0.5 },
    { t: 28.3, archivo: "sfx/Confirmation CLik.mp3", volumen: 0.6 },
    { t: 28.6, archivo: "sfx/sfx-whoosh.wav", volumen: 0.3 },
    { t: 29, archivo: "sfx/sfx-success.wav", volumen: 0.5 },
  ],
  duracionSinVideo: 34,
};
