import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { FUENTE, OSCURO } from "./estilo";
import { Cabecera, Circulos } from "./MockWeb";
import { Dato, GRIS_BORDE, GRIS_TEXTO, VERDE, VERDE_CLARO, VERDE_OSCURO, entre } from "./MockResultados";

// Post 4 (resumen) — "Decide él dónde y cómo buscar".
// Calcado de la app real de Orbit (src/app/searches/[projectId]/page.tsx): la cifra STRATEGIES de la
// barra se despliega en una lista, una línea por estrategia con punto, nombre, Running/Done,
// "N results" y duración. INVENTADO: los nombres de las estrategias, las cifras y los tiempos.

const X = 260;
const ANCHO_COL = 920;

type Estrategia = { nombre: string; aparece: number; termina: number; resultados: number };

const ESTRATEGIAS: Estrategia[] = [
  { nombre: "Directores comerciales en empresas de software de RRHH", aparece: 1.0, termina: 3.6, resultados: 6 },
  { nombre: "Quien ha vendido a departamentos de personas", aparece: 1.4, termina: 4.2, resultados: 5 },
  { nombre: "Primeros comerciales de startups que montaron equipo", aparece: 1.8, termina: 4.8, resultados: 4 },
  { nombre: "Responsables de ventas SaaS en España", aparece: 2.2, termina: 99, resultados: 3 },
  { nombre: "Ventas internacionales con clientes en inglés", aparece: 2.6, termina: 99, resultados: 2 },
];

export const MockEstrategias: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = frame / fps;

  const abre = entre(frame, 0.5, 0.9, fps);
  const pulso = 0.5 + 0.5 * Math.sin(frame / 5);
  const cuenta = (e: Estrategia) => Math.round(e.resultados * entre(frame, e.aparece + 0.4, Math.min(e.termina, 6), fps));
  const visibles = ESTRATEGIAS.filter((e) => s >= e.aparece);
  const corriendo = visibles.filter((e) => s < e.termina).length;
  const total = ESTRATEGIAS.reduce((n, e) => n + (s >= e.aparece ? cuenta(e) : 0), 0);

  return (
    <AbsoluteFill style={{ fontFamily: FUENTE, background: "#fff" }}>
      <Circulos />
      <div style={{ position: "absolute", left: 0, top: 0, width: 1440, height: 146, background: "#fff", borderBottom: `1px solid ${GRIS_BORDE}` }} />
      <Cabecera />
      <Dato left={X} etiqueta="STRATEGIES">
        <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {corriendo > 0 && <span style={{ width: 8, height: 8, borderRadius: 4, background: VERDE, boxShadow: `0 0 0 ${3 * pulso}px rgba(18,183,106,0.25)` }} />}
          <span style={{ fontSize: 26, fontWeight: 700, color: OSCURO }}>{visibles.length}</span>
          {corriendo > 0 && <span style={{ fontSize: 13, color: GRIS_TEXTO }}>{corriendo} running</span>}
          <span style={{ fontSize: 14, color: GRIS_TEXTO, transform: `rotate(${180 * abre}deg)` }}>▾</span>
        </span>
      </Dato>
      <Dato left={X + 230} etiqueta="RESULTS">
        <span style={{ fontSize: 26, fontWeight: 700, color: OSCURO }}>{total}</span>
      </Dato>
      <div style={{ position: "absolute", left: X + ANCHO_COL - 104, top: 88, height: 26, padding: "0 10px", borderRadius: 999, background: VERDE_CLARO, color: VERDE_OSCURO, fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center" }}>
        SEARCHING
      </div>

      <div style={{ position: "absolute", left: X, top: 176, fontSize: 34, fontWeight: 700, color: OSCURO }}>Responsable de ventas · software</div>

      <div style={{ position: "absolute", left: X, top: 250, width: ANCHO_COL, borderRadius: 14, border: `1px solid ${GRIS_BORDE}`, background: "#fff", padding: "22px 26px", opacity: abre, transform: `translateY(${(1 - abre) * -12}px)`, boxShadow: "0 12px 40px rgba(16,24,40,0.08)" }}>
        {ESTRATEGIAS.map((e) => {
          const o = entre(frame, e.aparece, e.aparece + 0.35, fps);
          const hecho = s >= e.termina;
          return (
            <div key={e.nombre} style={{ height: 58, display: "flex", alignItems: "center", gap: 16, fontSize: 19, borderTop: e === ESTRATEGIAS[0] ? "none" : `1px solid ${GRIS_BORDE}`, opacity: o, transform: `translateX(${(1 - o) * 20}px)` }}>
              <span style={{ width: 10, height: 10, borderRadius: 5, flexShrink: 0, background: VERDE, opacity: hecho ? 1 : 0.4 + 0.6 * pulso }} />
              <span style={{ flex: 1, fontWeight: 600, color: OSCURO }}>{e.nombre}</span>
              <span style={{ width: 70, color: hecho ? VERDE_OSCURO : GRIS_TEXTO }}>{hecho ? "Done" : "Running"}</span>
              <span style={{ width: 96, textAlign: "right", color: GRIS_TEXTO, fontVariantNumeric: "tabular-nums" }}>{cuenta(e)} {cuenta(e) === 1 ? "result" : "results"}</span>
            </div>
          );
        })}
      </div>

      {/* van entrando los primeros perfiles debajo */}
      {[3.0, 3.5, 4.0].map((t0, i) => {
        const o = entre(frame, t0, t0 + 0.35, fps);
        const brillo = (frame / fps - t0) * 0.6;
        return (
          <div key={i} style={{ position: "absolute", left: X, top: 640 + i * 104, width: ANCHO_COL, height: 90, borderRadius: 12, border: `1px solid ${GRIS_BORDE}`, background: "#fff", opacity: o, transform: `translateY(${(1 - o) * 14}px)` }}>
            <div style={{ position: "absolute", left: 20, top: 22, width: 46, height: 46, borderRadius: 23, background: "#EEF4FF" }} />
            <div style={{ position: "absolute", left: 84, top: 26, width: 220, height: 14, borderRadius: 7, background: "#EAECF0" }} />
            <div style={{ position: "absolute", left: 84, top: 52, width: 340, height: 12, borderRadius: 6, background: "#F2F4F7" }} />
            <div style={{ position: "absolute", right: 20, top: 30, width: 120, height: 28, borderRadius: 14, background: VERDE_CLARO, opacity: 0.6 + 0.4 * Math.abs(Math.sin(brillo * 3)) }} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
