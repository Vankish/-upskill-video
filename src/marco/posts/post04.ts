import type { MarcoProps } from "../tipos";
import { H, W, encadenar, type Trozo } from "./encadenar";

// Post 4 — "Una vacante, de principio a fin": resumen de la serie en un solo vídeo.
// Encadena trozos de las réplicas de los posts 1-3 (con su cámara y sus sonidos, desplazados)
// y añade lo que faltaba: las estrategias (el agente decide dónde y cómo buscar) y el ATS
// como destino, y un apartado final de notas ("Lo que conviene saber"). Sin el chat del post 1: que el agente pregunte lo que falta está sin confirmar.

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

const { escenas, camara, rotulos, etiquetas, efectos, fin: FIN } = encadenar(TROZOS);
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
