import type { PuntoCamara } from "./tipos";

// Medidas del marco 1080×1350
export const FPS = 30;
export const ANCHO = 1080;
export const ALTO = 1350;

// Ventana donde va la grabación (ocupa todo lo que queda bajo el texto de arriba)
export const VENTANA = { left: 70, top: 290, width: 940, height: 980, barra: 52 };
export const CW = VENTANA.width - 6;
export const CH = VENTANA.height - 6 - VENTANA.barra;

// Punto de cámara que encaja el rectángulo (x0,y0)-(x1,y1) de la grabación, en px de la grabación.
// Así se piensa en "qué quiero que se vea entero", no en porcentajes de zoom.
export const encuadrar = (
  t: number,
  [x0, y0, x1, y1]: [number, number, number, number],
  anchoGrabacion: number,
  altoGrabacion: number,
): PuntoCamara => {
  const base = Math.max(CW / anchoGrabacion, CH / altoGrabacion);
  const escala = Math.min(CW / (x1 - x0), CH / (y1 - y0));
  return {
    t,
    x: ((x0 + x1) / 2 / anchoGrabacion) * 100,
    y: ((y0 + y1) / 2 / altoGrabacion) * 100,
    zoom: escala / base,
  };
};
