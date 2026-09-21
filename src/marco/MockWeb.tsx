import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { AZUL, AZUL_CLARO, DEGRADADO, FUENTE, OSCURO } from "./estilo";

// Réplica de connectupskill.com/candidate-discovery (medidas en px CSS del navegador a 1440 de ancho).
// Se usa mientras no hay grabación; con `video` en el post, se sustituye por la grabación real.

export const MOCK_ANCHO = 1440;
export const MOCK_ALTO = 1120;

const GRIS_BORDE = "#DEE2E6";
const GRIS_INPUT = "#CED4DA";
const GRIS_TEXTO = "#868E96";
const SKELETON = "#E9ECEF";

const ENCARGO =
  "Busco un responsable de ventas para una empresa de software en Barcelona. Tiene que haber vendido a departamentos de RRHH y hablar inglés con soltura. Si viene de startup y ha montado un equipo desde cero, mejor. Nadie de las grandes consultoras.";

const CRITERIOS = [
  { color: "rgb(0, 0, 255)", alto: 77, texto: "Ocupa un puesto de dirección comercial en una empresa de software en España, con más de 5 años vendiendo software" },
  { color: "rgb(0, 128, 0)", alto: 77, texto: "Experiencia demostrada vendiendo soluciones de software a departamentos de Recursos Humanos (RRHH)" },
  { color: "rgb(255, 165, 0)", alto: 40, texto: "Inglés fluido (nivel profesional)" },
  { color: "rgb(255, 0, 0)", alto: 77, texto: "Ha trabajado en una startup y ha montado un equipo de ventas desde cero (preferible, pero no imprescindible)" },
  { color: "rgb(238, 130, 238)", alto: 58, texto: "No ha trabajado anteriormente en grandes consultoras" },
];

export const MENSAJE_AGENTE =
  "¡Genial! Me pongo con esta nueva búsqueda. Dame un par de minutos y te entrego los primeros 20 resultados para que veas si son lo que buscas.";

// Guion de la maqueta, en segundos
const CHAT = {
  puntos1: [8.8, 10],
  agente1: 10,
  escribe: [11.4, 14.4],
  envia: 14.8,
  puntos2: [15.4, 16.5],
  agente2: 16.5,
};

export const T = {
  escribe: [1, 6.6],
  clickPortada: 7.5,
  cambioChat: 7.9,
  chat: CHAT,
  cambioPagina: 18.3,
  criterios: [19.2, 19.7, 20.2, 20.7, 21.2],
  click20: 27.4,
  clickBuscar: 28.3,
  agente: 29,
};

const RESPUESTA = "Al menos 5 años vendiendo software. Y vale cualquier ciudad de España.";
const PREGUNTA = "Entendido. Antes de preparar la búsqueda: ¿cuántos años de experiencia buscas, y tiene que ser de Barcelona?";
const CIERRE_CHAT = "Perfecto. Te dejo los criterios listos para que los revises.";

// Diferencia de altura por el primer criterio más largo
const DY = 19;

const entre = (f: number, a: number, b: number, fps: number) =>
  interpolate(f, [a * fps, b * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

// ── piezas comunes ────────────────────────────────────────────────────────────
export const Circulos: React.FC = () => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    {[1500, 1050, 640].map((d) => (
      <div
        key={d}
        style={{
          position: "absolute",
          left: 830 - d / 2,
          top: 520 - d / 2,
          width: d,
          height: d,
          borderRadius: "50%",
          background: "#fff",
          boxShadow: "0 0 60px rgba(34,139,230,0.10)",
        }}
      />
    ))}
  </AbsoluteFill>
);

export const Cabecera: React.FC = () => (
  <div
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      width: MOCK_ANCHO,
      height: 60,
      background: "#fff",
      borderBottom: "1px solid #F1F3F5",
    }}
  >
    <Img src={staticFile("Logo upskill.png")} style={{ position: "absolute", left: 24, top: 14, height: 32 }} />
    <div
      style={{
        position: "absolute",
        left: 106,
        top: 24,
        padding: "0 6px",
        height: 12,
        lineHeight: "12px",
        borderRadius: 6,
        border: `1px solid ${AZUL}`,
        color: AZUL,
        fontSize: 7,
        fontWeight: 600,
      }}
    >
      Beta
    </div>
  </div>
);

export const Cursor: React.FC<{ x: number; y: number; click: number }> = ({ x, y, click }) => (
  <div style={{ position: "absolute", left: x, top: y, zIndex: 10 }}>
    {click > 0 && click < 1 && (
      <div
        style={{
          position: "absolute",
          left: -22 * (0.4 + click),
          top: -22 * (0.4 + click),
          width: 44 * (0.4 + click),
          height: 44 * (0.4 + click),
          borderRadius: "50%",
          background: `rgba(34,139,230,${0.35 * (1 - click)})`,
        }}
      />
    )}
    <svg width="22" height="30" viewBox="0 0 22 30" style={{ transform: `scale(${click > 0 && click < 0.4 ? 0.88 : 1})`, transformOrigin: "0 0" }}>
      <path d="M1 1 L1 23 L7 17.5 L11 27 L15 25.3 L11 16 L19 16 Z" fill="#000" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  </div>
);

const IconoPapelera: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FA5252" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 7h16M10 11v6M14 11v6M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-12M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" />
  </svg>
);

const BotonMas: React.FC<{ top: number }> = ({ top }) => (
  <div
    style={{
      position: "absolute",
      left: 1319,
      top,
      width: 28,
      height: 28,
      borderRadius: 4,
      background: AZUL_CLARO,
      color: AZUL,
      fontSize: 20,
      lineHeight: "26px",
      textAlign: "center",
    }}
  >
    +
  </div>
);

// ── pantalla 1: portada con el buscador ───────────────────────────────────────
const Portada: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const texto = ENCARGO.slice(0, Math.floor(entre(frame, T.escribe[0], T.escribe[1], fps) * ENCARGO.length));
  const escribiendo = frame >= T.escribe[0] * fps;
  const pulsado = frame >= T.clickPortada * fps && frame < T.clickPortada * fps + 5;
  const cursorParpadeo = Math.floor(frame / 15) % 2 === 0;

  const cx = interpolate(frame, [6.8 * fps, 7.35 * fps], [960, 730], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cy = interpolate(frame, [6.8 * fps, 7.35 * fps], [690, 505], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      <Circulos />
      <Cabecera />
      <div style={{ position: "absolute", top: 222, width: MOCK_ANCHO, textAlign: "center", fontSize: 60, fontWeight: 700, color: OSCURO, lineHeight: "90px" }}>
        AI Talent Agent
      </div>
      <div style={{ position: "absolute", top: 304, left: 310, width: 820, textAlign: "center", fontSize: 18, lineHeight: "28px", color: "#475467" }}>
        Describe who you&apos;re looking for. Your AI agent searches the web, evaluates candidates against your criteria, and delivers qualified matches.
      </div>

      <div style={{ position: "absolute", left: 400, top: 376, width: 640, height: 174, borderRadius: 16, padding: 2, background: DEGRADADO, boxShadow: "0 10px 40px rgba(34,139,230,0.12)" }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 14, background: "#fff", position: "relative" }}>
          <div
            style={{
              position: "absolute",
              left: 20,
              top: 19,
              width: 596,
              height: 72,
              borderRadius: 10,
              border: `1px solid ${escribiendo ? "rgb(49, 146, 230)" : "#E0E0E0"}`,
              padding: "10px 17px",
              fontSize: 16,
              lineHeight: "25px",
              color: texto ? "#000" : "#ADB5BD",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              justifyContent: texto ? "flex-end" : "flex-start",
            }}
          >
            <div style={{ height: 50, overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: texto ? "flex-end" : "flex-start" }}>
              <span>
                {texto || "Senior React developer in fintech, 5+ years, TypeScript"}
                {escribiendo && cursorParpadeo ? <span style={{ color: "#000" }}>|</span> : null}
              </span>
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              left: 20,
              top: 107,
              width: 596,
              height: 44,
              borderRadius: 8,
              background: DEGRADADO,
              color: "#fff",
              fontSize: 16,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              filter: pulsado ? "brightness(0.9)" : "none",
            }}
          >
            Start Search
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", top: 560, left: 490, width: 460, display: "flex", justifyContent: "space-between" }}>
        {[
          ["200M+", "Profiles Indexed"],
          ["Unlimited", "Search Results"],
          ["CSV", "Export"],
        ].map(([a, b], i) => (
          <div key={a} style={{ flex: 1, textAlign: "center", borderLeft: i ? "1px solid #D0D5DD" : "none" }}>
            <div style={{ fontSize: 26, color: OSCURO, lineHeight: "34px" }}>{a}</div>
            <div style={{ fontSize: 13, color: "#475467" }}>{b}</div>
          </div>
        ))}
      </div>

      {frame >= 6.8 * fps && (
        <Cursor x={cx} y={cy} click={entre(frame, T.clickPortada, T.clickPortada + 0.4, fps)} />
      )}
    </AbsoluteFill>
  );
};

// ── pantalla 2: conversación con el agente ────────────────────────────────────
export const AvatarAgente: React.FC = () => (
  <div style={{ width: 40, height: 40, borderRadius: 20, background: AZUL_CLARO, flexShrink: 0, overflow: "hidden", position: "relative" }}>
    <svg style={{ position: "absolute", left: 9, top: 9 }} width="22" height="22" viewBox="0 0 24 24" fill="none">
      <defs>
        <linearGradient id="flechaA" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#1CB3FF" />
          <stop offset="1" stopColor="#573FFF" />
        </linearGradient>
      </defs>
      <path d="M22 2 L2 9.5 L10 13.5 L14 22 Z M10 13.5 L22 2" stroke="url(#flechaA)" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  </div>
);

const MensajeAgente: React.FC<{ top: number; o: number; children: React.ReactNode }> = ({ top, o, children }) => (
  <div style={{ position: "absolute", left: 290, top, width: 780, display: "flex", gap: 14, opacity: o, transform: `translateY(${(1 - o) * 10}px)` }}>
    <AvatarAgente />
    <div>
      <div style={{ fontSize: 17, fontWeight: 600, color: "#000" }}>Agent</div>
      <div style={{ marginTop: 4, padding: "12px 16px", borderRadius: "4px 12px 12px 12px", background: AZUL_CLARO, fontSize: 22, lineHeight: "33px", color: "#000" }}>
        {children}
      </div>
    </div>
  </div>
);

const MensajeUsuario: React.FC<{ top: number; o: number; children: React.ReactNode }> = ({ top, o, children }) => (
  <div style={{ position: "absolute", right: 290, top, maxWidth: 760, opacity: o, transform: `translateY(${(1 - o) * 10}px)` }}>
    <div style={{ padding: "12px 18px", borderRadius: "12px 12px 4px 12px", background: AZUL, color: "#fff", fontSize: 22, lineHeight: "33px" }}>
      {children}
    </div>
  </div>
);

const Escribiendo: React.FC<{ top: number }> = ({ top }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 290, top, display: "flex", gap: 14 }}>
      <AvatarAgente />
      <div style={{ marginTop: 22, padding: "14px 18px", borderRadius: 12, background: AZUL_CLARO, display: "flex", gap: 6 }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ width: 8, height: 8, borderRadius: 4, background: AZUL, opacity: 0.3 + 0.7 * Math.abs(Math.sin(frame / 6 - i * 0.6)) }} />
        ))}
      </div>
    </div>
  );
};

const Chat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = T.chat;
  const escrito = RESPUESTA.slice(0, Math.floor(entre(frame, c.escribe[0], c.escribe[1], fps) * RESPUESTA.length));
  const enviado = frame >= c.envia * fps;
  const escribiendo = frame >= c.escribe[0] * fps && !enviado;
  const parpadeo = Math.floor(frame / 15) % 2 === 0;
  const en = (a: number, b: number) => frame >= a * fps && frame < b * fps;
  const ap = (t: number) => entre(frame, t, t + 0.3, fps);

  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      <Circulos />
      <Cabecera />

      <MensajeUsuario top={100} o={1}>{ENCARGO}</MensajeUsuario>
      {en(c.puntos1[0], c.puntos1[1]) && <Escribiendo top={318} />}
      {frame >= c.agente1 * fps && <MensajeAgente top={318} o={ap(c.agente1)}>{PREGUNTA}</MensajeAgente>}
      {enviado && <MensajeUsuario top={468} o={ap(c.envia)}>{RESPUESTA}</MensajeUsuario>}
      {en(c.puntos2[0], c.puntos2[1]) && <Escribiendo top={596} />}
      {frame >= c.agente2 * fps && <MensajeAgente top={596} o={ap(c.agente2)}>{CIERRE_CHAT}</MensajeAgente>}

      <div style={{ position: "absolute", left: 290, top: 770, width: 860, height: 96, borderRadius: 16, padding: 2, background: DEGRADADO, boxShadow: "0 10px 40px rgba(34,139,230,0.12)" }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 14, background: "#fff", position: "relative" }}>
          <div
            style={{
              position: "absolute",
              left: 18,
              top: 16,
              width: 690,
              height: 60,
              borderRadius: 10,
              border: `1px solid ${escribiendo ? "rgb(49, 146, 230)" : "#E0E0E0"}`,
              padding: "0 16px",
              fontSize: 20,
              display: "flex",
              alignItems: "center",
              color: escribiendo ? "#000" : "#ADB5BD",
            }}
          >
            {escribiendo ? `${escrito}${parpadeo ? "|" : " "}` : "Escribe un mensaje…"}
          </div>
          <div
            style={{
              position: "absolute",
              left: 722,
              top: 16,
              width: 116,
              height: 60,
              borderRadius: 8,
              background: DEGRADADO,
              color: "#fff",
              fontSize: 19,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            Send
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ── pantalla 3: revisión de criterios ─────────────────────────────────────────
const TarjetaEsqueleto: React.FC<{ top: number; brillo: number | null }> = ({ top, brillo }) => {
  const barra = (s: React.CSSProperties) => (
    <div
      style={{
        position: "absolute",
        borderRadius: 999,
        background:
          brillo === null
            ? SKELETON
            : `linear-gradient(90deg, ${SKELETON} ${brillo - 20}%, #F8F9FA ${brillo}%, ${SKELETON} ${brillo + 20}%)`,
        backgroundSize: "100% 100%",
        ...s,
      }}
    />
  );
  return (
    <div style={{ position: "absolute", left: 76, top, width: 852, height: 163, borderRadius: 16, border: `1px solid ${GRIS_BORDE}`, background: "#fff" }}>
      {barra({ left: 16, top: 16, width: 52, height: 52 })}
      {barra({ left: 80, top: 23, width: 365, height: 20, borderRadius: 4 })}
      {barra({ left: 80, top: 45, width: 281, height: 16, borderRadius: 4 })}
      {barra({ left: 654, top: 21, width: 130, height: 42 })}
      {barra({ left: 792, top: 21, width: 42, height: 42 })}
      {[0, 1, 2].map((i) => barra({ left: 16 + i * 142, top: 80, width: 140, height: 20, borderRadius: 4 }))}
      {barra({ left: 16, top: 112, width: 818, height: 14, borderRadius: 4 })}
      {barra({ left: 16, top: 132, width: 753, height: 14, borderRadius: 4 })}
    </div>
  );
};

const Criterios: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const buscando = frame >= T.agente * fps;
  const brillo = buscando ? -20 + (((frame - T.agente * fps) / fps) * 70) % 140 : null;
  const elegido20 = frame >= T.click20 * fps;

  // cursor: hacia "20" y luego a "Start Search"
  const cx = interpolate(frame, [26.7 * fps, 27.25 * fps, 27.7 * fps, 28.15 * fps], [1100, 1224, 1224, 1262], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cy = interpolate(frame, [26.7 * fps, 27.25 * fps, 27.7 * fps, 28.15 * fps], [840, 1005, 1005, 1080], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const click = frame < T.clickBuscar * fps ? entre(frame, T.click20, T.click20 + 0.4, fps) : entre(frame, T.clickBuscar, T.clickBuscar + 0.4, fps);

  let y = 279;
  const posiciones = CRITERIOS.map((c) => {
    const top = y;
    y += c.alto + 12;
    return top;
  });

  const entradaAgente = entre(frame, T.agente, T.agente + 0.35, fps);

  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      <Circulos />
      <Cabecera />

      {/* aviso de arriba / mensaje del agente */}
      {!buscando ? (
        <div style={{ position: "absolute", left: 76, top: 80, width: 852, height: 48, borderRadius: 8, background: AZUL_CLARO, display: "flex", alignItems: "center", fontSize: 14 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" style={{ marginLeft: 17, marginRight: 20 }} fill="none" stroke={AZUL} strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4M12 8h.01" strokeLinecap="round" />
          </svg>
          Review your search criteria using the panel on the right. Start the search when you&apos;re ready.
        </div>
      ) : (
        <div
          style={{
            position: "absolute",
            left: 76,
            top: 80,
            width: 852,
            borderRadius: 8,
            background: AZUL_CLARO,
            padding: "14px 18px",
            display: "flex",
            gap: 14,
            opacity: entradaAgente,
            transform: `translateY(${(1 - entradaAgente) * 8}px)`,
          }}
        >
          <div style={{ width: 36, height: 36, borderRadius: 18, background: "#fff", flexShrink: 0, overflow: "hidden", position: "relative" }}>
            <svg style={{ position: "absolute", left: 8, top: 8 }} width="20" height="20" viewBox="0 0 24 24" fill="none">
      <defs>
        <linearGradient id="flechaB" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#1CB3FF" />
          <stop offset="1" stopColor="#573FFF" />
        </linearGradient>
      </defs>
      <path d="M22 2 L2 9.5 L10 13.5 L14 22 Z M10 13.5 L22 2" stroke="url(#flechaB)" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#000" }}>Agent</div>
            <div style={{ fontSize: 14, lineHeight: "21px", color: "#000", marginTop: 2 }}>{MENSAJE_AGENTE}</div>
          </div>
        </div>
      )}

      {[0, 1, 2].map((i) => (
        <TarjetaEsqueleto key={i} top={(buscando ? 186 : 141) + i * 176} brillo={brillo} />
      ))}

      {/* panel de criterios */}
      <div style={{ position: "absolute", left: 948, top: 80, width: 416, height: 581 + DY, borderRadius: 8, border: `1px solid ${GRIS_BORDE}`, background: "#fff" }} />
      <div
        style={{
          position: "absolute",
          left: 965,
          top: 97,
          width: 382,
          height: 110,
          borderRadius: 4,
          border: `1px solid ${GRIS_INPUT}`,
          padding: "10px 12px",
          fontSize: 14,
          lineHeight: "21.7px",
          overflow: "hidden",
          color: "#000",
        }}
      >
        {ENCARGO}
      </div>
      <div style={{ position: "absolute", left: 965, top: 227, fontSize: 14, fontWeight: 600, lineHeight: "21.7px" }}>Criteria</div>
      <div style={{ position: "absolute", left: 965, top: 249, fontSize: 12, color: GRIS_TEXTO }}>Filter for candidates that match this criteria</div>
      <BotonMas top={235} />
      {CRITERIOS.map((c, i) => {
        const o = entre(frame, T.criterios[i], T.criterios[i] + 0.3, fps);
        return (
          <div key={i} style={{ opacity: o }}>
            <div
              style={{
                position: "absolute",
                left: 965,
                top: posiciones[i],
                width: 338,
                height: c.alto,
                borderRadius: 4,
                border: `1px solid ${GRIS_INPUT}`,
                borderLeft: `4px solid ${c.color}`,
                padding: "8px 8px 8px 8px",
                fontSize: 14,
                lineHeight: "18.6px",
                color: "#000",
                background: "#fff",
              }}
            >
              {c.texto}
            </div>
            <div style={{ position: "absolute", left: 1319, top: posiciones[i] + 1, width: 28, height: 28, borderRadius: 4, background: "#FFF5F5", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <IconoPapelera />
            </div>
          </div>
        );
      })}

      {/* Data Enrichment */}
      <div style={{ position: "absolute", left: 948, top: 678 + DY, width: 416, height: 200, borderRadius: 8, border: `1px solid ${GRIS_BORDE}`, background: "#fff" }}>
        <div style={{ position: "absolute", left: 16, top: 16, fontSize: 14, fontWeight: 600 }}>Data Enrichment</div>
        <div style={{ position: "absolute", left: 16, top: 38, width: 300, fontSize: 12, lineHeight: "18.6px", color: GRIS_TEXTO }}>
          Find information you want to know about each candidate
        </div>
        <div style={{ position: "absolute", left: 30, top: 118, width: 356, textAlign: "center", fontSize: 14, lineHeight: "22px", color: GRIS_TEXTO }}>
          No additional fields yet. Add one to collect more information.
        </div>
      </div>
      <BotonMas top={694 + DY} />

      {/* Number of Results */}
      <div style={{ position: "absolute", left: 948, top: 895 + DY, width: 416, height: 115, borderRadius: 8, border: `1px solid ${GRIS_BORDE}`, background: "#fff" }}>
        <div style={{ position: "absolute", left: 16, top: 16, fontSize: 14, fontWeight: 600 }}>Number of Results</div>
        <div style={{ position: "absolute", left: 16, top: 38, fontSize: 12, color: GRIS_TEXTO }}>Default search is 5 candidates</div>
        {["5", "10", "20", "Custom"].map((n, i) => {
          const activo = n === "20" && elegido20;
          const custom = n === "Custom";
          return (
            <div
              key={n}
              style={{
                position: "absolute",
                left: 16 + i * 97.5,
                top: 68,
                width: 90,
                height: 30,
                borderRadius: 8,
                border: `1px solid ${custom ? GRIS_INPUT : AZUL}`,
                background: activo ? AZUL : "#fff",
                color: activo ? "#fff" : custom ? "#ADB5BD" : AZUL,
                fontSize: 12,
                fontWeight: custom ? 400 : 600,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {n}
            </div>
          );
        })}
      </div>

      <div
        style={{
          position: "absolute",
          left: 948,
          top: 1027 + DY,
          width: 416,
          height: 42,
          borderRadius: 8,
          background: buscando ? "#74B4ED" : AZUL,
          color: "#fff",
          fontSize: 16,
          fontWeight: 600,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        Start Search
      </div>

      {frame >= 26.7 * fps && frame < (T.agente + 1.5) * fps && <Cursor x={cx} y={cy} click={click} />}
    </AbsoluteFill>
  );
};

export const MockWeb: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const flashEn = (t: number) =>
    interpolate(frame, [t * fps - 3, t * fps, t * fps + 6], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const flash = Math.max(flashEn(T.cambioChat), flashEn(T.cambioPagina));
  const escena = frame < T.cambioChat * fps ? <Portada /> : frame < T.cambioPagina * fps ? <Chat /> : <Criterios />;
  return (
    <AbsoluteFill style={{ fontFamily: FUENTE, background: "#fff" }}>
      {escena}
      <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
    </AbsoluteFill>
  );
};
