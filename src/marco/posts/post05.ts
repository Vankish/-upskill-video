import type { MarcoProps } from "../tipos";
import { H, W, encadenar, type Trozo } from "./encadenar";

// Post 5 — "Encontrar clientes": el mismo agente, pero buscando clientes B2B en vez de candidatos.
// Se le da una lista de empresas y los cargos; trae el listado (con correo y teléfono ya en la
// ficha, para contactar tú) o las manda a una campaña de LinkedIn. Réplicas de los posts 1-3 con los datos B2B de contenido.tsx
// (empresas, nombres y mensajes INVENTADOS).

const TROZOS: Trozo[] = [
  { maqueta: "pedir-busqueda", contenido: "b2b-lista", inicio: 0.8, fin: 6.9, etiqueta: "LE PIDES", rotulos: [[0, "¿Vendes a empresas? Búscalas así"], [2.4, "Le das las empresas y los cargos"]] },
  { maqueta: "pedir-busqueda", contenido: "b2b-lista", inicio: 18.6, fin: 22.6, rotulos: [[0, "Y busca en cada una de ellas"]] },
  { maqueta: "resultados", contenido: "b2b-lista", inicio: 0.2, fin: 8.4, etiqueta: "TE TRAE EL LISTADO", rotulos: [[0, "Te devuelve el listado de personas"], [1.8, "Con su correo y su teléfono"], [3.6, "Para escribirles o llamarles tú"], [5.6, "Y el porqué de cada una"]] },
  { maqueta: "campana", contenido: "b2b-lista", inicio: 2.6, fin: 6.9, etiqueta: "O UNA CAMPAÑA", rotulos: [[0, "O las mandas a una campaña"], [2.3, "Conectada a tu herramienta de contacto"]] },
  { maqueta: "campana", contenido: "b2b-lista", inicio: 7.8, fin: 12.6, rotulos: [[0, "El agente escribe el mensaje y los seguimientos"]] },
  { maqueta: "campana", contenido: "b2b-lista", inicio: 13.4, fin: 16.0, rotulos: [[0, "Tú decides si sale"]] },
  { maqueta: "campana", contenido: "b2b-lista", inicio: 19.8, fin: 24.6, rotulos: [[0, "Y hablas con quien responde"]] },
];

const { escenas, camara, rotulos, etiquetas, efectos, fin: FIN } = encadenar(TROZOS);
efectos.push({ t: FIN, archivo: "sfx/sfx-whoosh.wav", volumen: 0.4 }, { t: FIN + 0.5, archivo: "sfx/sfx-success.wav", volumen: 0.4 });

export const post05: MarcoProps = {
  etiqueta: "LE PIDES",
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
