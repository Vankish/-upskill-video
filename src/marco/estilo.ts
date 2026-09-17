import { loadFont } from "@remotion/google-fonts/Poppins";

// Estilo de connectupskill.com
const { fontFamily } = loadFont("normal", { weights: ["400", "500", "600", "700"], subsets: ["latin", "latin-ext"] });

export const FUENTE = fontFamily;
export const AZUL = "#228BE6";
export const AZUL_CLARO = "#E7F5FF";
export const OSCURO = "#101828";
export const GRIS = "#475467";
export const BORDE = "#EAECF0";
export const DEGRADADO = "linear-gradient(93.15deg, rgb(28, 179, 255) 0.52%, rgb(87, 63, 255) 74.09%, rgb(87, 63, 252) 100%)";
