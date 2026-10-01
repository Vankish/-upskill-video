import type { MarcoProps } from "../tipos";
import { H, W, encadenar, type Trozo } from "./encadenar";

// Post 5 — "Encontrar clientes": el mismo agente, pero buscando clientes B2B en vez de candidatos.
// Enseña las dos formas de pedirlo (describir al cliente ideal / darle empresas y cargos) y
// sigue con el listado y la campaña. Réplicas de los posts 1-3 con los datos B2B de contenido.tsx
// (empresas, nombres y mensajes INVENTADOS).

const TROZOS: Trozo[] = [
  { maqueta: "pedir-busqueda", contenido: "b2b-ideal", inicio: 0.8, fin: 6.9, etiqueta: "OPCIÓN 1 · DESCRIBES A TU CLIENTE", rotulos: [[0, "¿Vendes a empresas? Búscalas así"], [2.4, "Opción 1: describes a tu cliente ideal"]] },
  { maqueta: "pedir-busqueda", contenido: "b2b-ideal", inicio: 18.6, fin: 23.0, rotulos: [[0, "Y lo convierte en criterios"]] },
  { maqueta: "pedir-busqueda", contenido: "b2b-lista", inicio: 0.8, fin: 6.9, etiqueta: "OPCIÓN 2 · LE DAS NOMBRES", rotulos: [[0, "Opción 2: le das las empresas y los cargos"]] },
  { maqueta: "pedir-busqueda", contenido: "b2b-lista", inicio: 18.6, fin: 22.4, rotulos: [[0, "Y busca en cada una de ellas"]] },
  { maqueta: "resultados", contenido: "b2b-lista", inicio: 0.2, fin: 7.6, etiqueta: "TE TRAE EL LISTADO", rotulos: [[0, "Te devuelve el listado de personas"], [3.4, "Cada una, con su porqué"]] },
  { maqueta: "campana", contenido: "b2b-lista", inicio: 7.8, fin: 12.6, etiqueta: "LAS CONTACTAS", rotulos: [[0, "Te prepara el mensaje y los seguimientos"]] },
  { maqueta: "campana", contenido: "b2b-lista", inicio: 13.4, fin: 16.0, rotulos: [[0, "Tú decides si sale"]] },
  { maqueta: "campana", contenido: "b2b-lista", inicio: 19.8, fin: 24.6, rotulos: [[0, "Y hablas con quien responde"]] },
];

const { escenas, camara, rotulos, etiquetas, efectos, fin: FIN } = encadenar(TROZOS);
efectos.push({ t: FIN, archivo: "sfx/sfx-whoosh.wav", volumen: 0.4 }, { t: FIN + 0.5, archivo: "sfx/sfx-success.wav", volumen: 0.4 });

export const post05: MarcoProps = {
  etiqueta: "OPCIÓN 1 · DESCRIBES A TU CLIENTE",
  etiquetas,
  titulo: "¿Vendes a empresas? Búscalas así",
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
    frase: "¿Lo vemos con tus clientes?",
    llamada: "15 minutos en directo",
  },
};
