import type { Variante } from "./contenido";

// Tiempos en SEGUNDOS del vídeo final (salvo en `tramos`, que van en segundos de la grabación).
// Posiciones en PORCENTAJE de la grabación (0-100), así no dependen de la resolución.

export type Tramo = {
  desde: number; // segundo de la grabación donde empieza
  hasta: number; // segundo de la grabación donde acaba
  velocidad: number; // 1 = normal, 2 = el doble de rápido
};

export type PuntoCamara = {
  t: number; // segundo del vídeo final (tienen que ir en orden creciente)
  x: number; // centro de la cámara, % horizontal
  y: number; // centro de la cámara, % vertical
  zoom: number; // 1 = encuadre base
};

// Texto de apoyo de arriba: cada uno se queda hasta que empieza el siguiente
export type Rotulo = { desde: number; texto: string };

export type Resaltado = {
  desde: number;
  hasta: number;
  x: number;
  y: number;
  ancho: number;
  alto: number;
};

export type Difuminado = {
  x: number;
  y: number;
  ancho: number;
  alto: number;
  desde?: number;
  hasta?: number;
};

export type Efecto = {
  t: number; // segundo del vídeo final
  archivo: string; // dentro de public/
  volumen: number;
  duracion?: number; // segundos; si se pone, el sonido se repite hasta llenarla
};

export type MarcoProps = {
  etiqueta: string;
  titulo: string; // texto de arriba antes del primer rótulo
  video: string | null; // archivo dentro de public/, o null para ver la maqueta
  videoAncho: number;
  videoAlto: number;
  tramos: Tramo[];
  camara: PuntoCamara[];
  rotulos: Rotulo[];
  resaltados: Resaltado[];
  difuminados: Difuminado[];
  musica: string | null; // dentro de public/
  volumenMusica: number;
  efectos: Efecto[];
  volumenEfectos: number; // multiplica el volumen de todos los efectos
  duracionSinVideo: number;
  maqueta?: Maqueta; // qué réplica se ve cuando no hay grabación
  escenas?: Escena[]; // si se ponen, se encadenan trozos de varias réplicas (vídeo resumen)
  etiquetas?: Rotulo[]; // la etiqueta de arriba cambia con el tiempo (si no, `etiqueta` fija)
  cierre?: Cierre; // pantalla final de marca, se suma a la duración
};

export type Cierre = {
  segundos: number;
  frase: string; // la pregunta grande
  llamada: string; // lo que va en la píldora
  web?: string; // opcional: sin web, la pantalla acaba en la píldora
};

export type Maqueta = "pedir-busqueda" | "resultados" | "campana" | "estrategias" | "saber";

// Trozo de una réplica: se ve de `desde` a `hasta` (segundos del vídeo final),
// empezando en el segundo `inicio` del guion propio de esa réplica.
export type Escena = { maqueta: Maqueta; desde: number; hasta: number; inicio: number; contenido?: Variante };
