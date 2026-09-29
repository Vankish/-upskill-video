import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { DEGRADADO, FUENTE, OSCURO } from "./estilo";
import { Circulos } from "./MockWeb";
import { GRIS_BORDE, GRIS_TEXTO, Tick, entre } from "./MockResultados";

// Post 4 (resumen) — "Lo que conviene saber": apartado de notas antes del cierre.
// Solo cosas que existen en Orbit hoy (29-sept):
//  - ATS + herramienta de contacto: plugins de Ashby y HeyReach construidos.
//  - Slack: se le piden búsquedas y campañas por chat (plugin de Slack construido).
//  - Nunca dos veces la misma persona: lo dice la ventana real "Keep this search running".
//  - Nada sale sin verlo: las campañas se crean en borrador (plugins/heyreach/mintCampaign.ts).
// FUERA a propósito: conectar la base de datos propia (plan 096 en borrador, sin construir).

export const NOTAS: { titulo: string; texto: string; aparece: number }[] = [
  { titulo: "Todo en un mismo sitio", texto: "Se conecta a tu ATS y a la herramienta con la que ya contactas.", aparece: 0.6 },
  { titulo: "También por Slack", texto: "Le pides búsquedas y campañas desde el chat de tu equipo.", aparece: 2.4 },
  { titulo: "Nunca dos veces la misma persona", texto: "Ni te la enseña ni te la cobra de nuevo.", aparece: 4.2 },
  { titulo: "Nada sale sin que lo veas", texto: "Los mensajes se quedan en borrador hasta que tú decides.", aparece: 6.0 },
];

export const MockSaber: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ fontFamily: FUENTE, background: "#fff" }}>
      <Circulos />
      {NOTAS.map((n, i) => {
        const o = entre(frame, n.aparece, n.aparece + 0.4, fps);
        return (
          <div
            key={n.titulo}
            style={{
              position: "absolute",
              left: 120,
              top: 150 + i * 220,
              width: 1200,
              height: 180,
              borderRadius: 20,
              border: `1px solid ${GRIS_BORDE}`,
              background: "#fff",
              boxShadow: "0 12px 40px rgba(16,24,40,0.07)",
              opacity: o,
              transform: `translateY(${(1 - o) * 20}px)`,
            }}
          >
            <div style={{ position: "absolute", left: 36, top: 52, width: 76, height: 76, borderRadius: 38, background: DEGRADADO, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Tick color="#fff" size={36} grosor={4} />
            </div>
            <div style={{ position: "absolute", left: 146, top: 38, fontSize: 42, fontWeight: 700, color: OSCURO }}>{n.titulo}</div>
            <div style={{ position: "absolute", left: 146, top: 100, fontSize: 32, color: GRIS_TEXTO }}>{n.texto}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
