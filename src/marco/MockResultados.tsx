import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { AZUL, AZUL_CLARO, DEGRADADO, FUENTE, OSCURO } from "./estilo";
import { AvatarAgente, Cabecera, Circulos, Cursor } from "./MockWeb";

// Post 2 — página de resultados de una búsqueda.
// Estructura copiada de la app real de Orbit (orbitpeople.ai/searches/…, vista el 18-sept):
// barra STRATEGIES / RESULTS / MATCHING / MONITORING, "Set up where these people go",
// tarjetas con Strong match + "N criteria met", Details (Title, Company, Location, LinkedIn) y
// una línea por criterio con ✓ y el porqué; ventana "Keep this search running" (Budget USD + Per
// day/week) y ventana "Where do these people go?" (HeyReach · Connected / Ashby).
// Pasada a la estética clara de connectupskill.com. Nombres, empresas y enlaces INVENTADOS.

export const GRIS_BORDE = "#E4E7EC";
export const GRIS_TEXTO = "#667085";
export const VERDE = "#12B76A";
export const VERDE_OSCURO = "#039855";
export const VERDE_CLARO = "#ECFDF3";

const X = 260; // columna principal
const PRECIO = 0.04; // $ por perfil (4-5 centavos; se enseña el de abajo)
const ANCHO_COL = 920;

type Perfil = { nombre: string; puesto: string; empresa: string; ciudad: string; criterios: number };

export const PERFILES: Perfil[] = [
  { nombre: "Laura M.", puesto: "Directora comercial", empresa: "Software de RRHH", ciudad: "Madrid", criterios: 5 },
  { nombre: "Marc P.", puesto: "Head of Sales", empresa: "SaaS B2B", ciudad: "Barcelona", criterios: 5 },
  { nombre: "Sergio R.", puesto: "Director de ventas", empresa: "Startup HR tech", ciudad: "Valencia", criterios: 5 },
  { nombre: "Ana G.", puesto: "Sales Manager", empresa: "Software de nóminas", ciudad: "Madrid", criterios: 5 },
  { nombre: "Pablo V.", puesto: "Country Manager", empresa: "Plataforma de talento", ciudad: "Bilbao", criterios: 5 },
  { nombre: "Nerea C.", puesto: "Directora de ventas", empresa: "SaaS de formación", ciudad: "Sevilla", criterios: 5 },
];

const NUEVOS: Perfil[] = [
  { nombre: "Jordi T.", puesto: "Director comercial", empresa: "Software de talento", ciudad: "Barcelona", criterios: 5 },
  { nombre: "Elena S.", puesto: "Head of Sales Iberia", empresa: "HR SaaS", ciudad: "Madrid", criterios: 5 },
  { nombre: "Iván R.", puesto: "Sales Director", empresa: "Software de selección", ciudad: "Zaragoza", criterios: 5 },
];

const DETALLES: [string, string][] = [
  ["Title", "Directora comercial"],
  ["Company", "Software de RRHH (40 empleados)"],
  ["Location", "Madrid, Spain"],
  ["LinkedIn", "linkedin.com/in/laura-m-••••••"],
];

// Lo que añade el enriquecimiento cuando se le pide por el chat
const CONTACTO: [string, string][] = [
  ["Email", "laura.m••••@••••••.com"],
  ["Phone", "+34 6•• ••• •••"],
];
const EXTRA = CONTACTO.length * 30;

const PIDE = "¿Me sacas el email y el teléfono de los que encajan?";
const RESPONDE = "Hecho. Ya tienes el email y el teléfono en la ficha de cada uno.";

const CRITERIOS: [string, string][] = [
  ["Dirección comercial en software, España, 5+ años", "Directora comercial desde 2017 en una empresa de software de Madrid."],
  ["Ha vendido a departamentos de RRHH", "Su empresa vende software a equipos de RRHH; ella lleva esas cuentas."],
  ["Inglés fluido", "Lleva cuentas internacionales y su perfil está escrito en inglés."],
  ["Startup y equipo desde cero (preferible)", "Primera comercial de la empresa; hoy dirige un equipo de 7."],
  ["No viene de grandes consultoras", "Toda su carrera en empresas de producto, ninguna consultora."],
];

// Guion en segundos
export const T2 = {
  tarjetas: [0.3, 0.6, 0.9, 1.2, 1.5, 1.8],
  abre: 4,
  criterios: [4.7, 5.2, 5.7, 6.2, 6.7],
  linkedin: [8.2, 10.4],
  // chat: pedirle email y teléfono (enriquecimiento)
  chat: { abre: 11.2, escribe: [11.9, 13.6] as [number, number], envia: 13.9, puntos: [14.2, 15.1] as [number, number], responde: 15.1, cierra: 16.7 },
  enriquece: 17.1,
  cierra: 19.4,
  clickMonitor: 21.2,
  clickPresupuesto: 22.4,
  escribe5: 22.7,
  clickPer: 23.6,
  eligeDia: 24.0,
  clickActivar: 25.5,
  nuevos: [27.4, 28.1, 28.8],
  clickSetup: 51.3,
  clickHeyReach: 52.6,
  clickContinue: 53.8,
  conectado: 54.1,
  clickDone: 55.5,
};

const MODAL = { left: 440, top: 260, width: 560, height: 520 };

// Recorrido del cursor: [segundo, x, y]
const RUTA: [number, number, number][] = [
  [2.6, 1000, 900],
  [3.8, 560, 422],
  [7.6, 560, 422],
  [8.2, 560, 617],
  [10.4, 560, 617],
  [11.0, 1052, 101],
  [11.3, 1052, 101],
  [11.9, 1120, 958],
  [16.8, 1120, 958],
  [17.4, 560, 648],
  [19.0, 560, 648],
  [19.2, 560, 422],
  [19.8, 560, 422],
  [21.0, 900, 110],
  [21.8, 900, 110],
  [22.3, 908, 410],
  [23.3, 908, 410],
  [23.5, 928, 460],
  [25.0, 928, 460],
  [25.4, 908, 740],
  [26.2, 908, 740],
  [27.4, 1150, 950],
  [30.6, 1150, 950],
  // (post 3) ventana de destino, fuera de este vídeo
  [51.2, 1110, 334],
  [52.0, 1110, 334],
  [52.5, 700, 428],
  [53.2, 700, 428],
  [53.7, 903, 740],
  [55.8, 903, 740],
  [56.8, 1150, 980],
];

const CLICKS = [T2.abre, T2.chat.abre, T2.chat.envia, T2.cierra, T2.clickMonitor, T2.clickPresupuesto, T2.clickPer, T2.clickActivar, T2.clickSetup, T2.clickHeyReach, T2.clickContinue, T2.clickDone];

export const entre = (f: number, a: number, b: number, fps: number) =>
  interpolate(f, [a * fps, b * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

export const Tick: React.FC<{ color: string; size?: number; grosor?: number }> = ({ color, size = 14, grosor = 3 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={grosor} strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

const Estrella: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={GRIS_TEXTO} strokeWidth="1.8" strokeLinejoin="round">
    <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" />
  </svg>
);

const PulgarAbajo: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={GRIS_TEXTO} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
    <path d="M10 15v4a3 3 0 0 0 3 3l4-9V3H5.7a2 2 0 0 0-2 1.7l-1.4 9A2 2 0 0 0 4.3 16H10zM17 3h2.7A2.3 2.3 0 0 1 22 5v6a2.3 2.3 0 0 1-2.3 2H17" />
  </svg>
);

export const Chip: React.FC<{ texto: string; lleno?: boolean; color?: string }> = ({ texto, lleno = false, color = VERDE_OSCURO }) => (
  <div
    style={{
      height: 26,
      padding: "0 10px",
      borderRadius: 999,
      border: `1px solid ${lleno ? color : color}`,
      background: lleno ? color : "#fff",
      color: lleno ? "#fff" : color,
      fontSize: 13,
      fontWeight: 600,
      display: "flex",
      alignItems: "center",
    }}
  >
    {texto}
  </div>
);

const ALTO_CERRADA = 86;
const ALTO_ABIERTA = 530;

export const Tarjeta: React.FC<{ p: Perfil; top: number; o: number; abierta: number; nuevo: boolean; frame: number; fps: number; brilloLinkedin: number; enr: number }> = ({
  p,
  top,
  o,
  abierta,
  nuevo,
  frame,
  fps,
  brilloLinkedin,
  enr,
}) => (
  <div
    style={{
      position: "absolute",
      left: X,
      top,
      width: ANCHO_COL,
      height: ALTO_CERRADA + (ALTO_ABIERTA + EXTRA * enr - ALTO_CERRADA) * abierta,
      overflow: "hidden",
      borderRadius: 14,
      border: `1px solid ${abierta > 0 ? AZUL : nuevo ? "#A6D4FA" : GRIS_BORDE}`,
      background: nuevo ? "#F5FAFF" : "#fff",
      opacity: o,
      transform: `translateY(${(1 - o) * 14}px)`,
      boxShadow: abierta > 0 ? "0 8px 30px rgba(34,139,230,0.14)" : "0 1px 2px rgba(16,24,40,0.04)",
    }}
  >
    <div style={{ position: "absolute", left: 18, top: 22 }}>
      <Estrella />
    </div>
    <div style={{ position: "absolute", left: 48, top: 22 }}>
      <PulgarAbajo />
    </div>
    <div style={{ position: "absolute", left: 80, top: 14, width: 36, height: 36, borderRadius: 18, background: AZUL_CLARO, color: AZUL, fontSize: 15, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center" }}>
      {p.nombre[0]}
    </div>
    <div style={{ position: "absolute", left: 128, top: 16, fontSize: 20, fontWeight: 600, color: OSCURO, display: "flex", alignItems: "center", gap: 10 }}>
      {p.nombre}
      {nuevo && <span style={{ fontSize: 12, fontWeight: 600, color: "#fff", background: AZUL, borderRadius: 999, padding: "2px 9px" }}>new</span>}
    </div>
    <div style={{ position: "absolute", left: 128, top: 50, fontSize: 14, color: GRIS_TEXTO }}>
      {p.puesto} · {p.empresa} · {p.ciudad}
    </div>
    <div style={{ position: "absolute", right: 18, top: 18, display: "flex", gap: 8 }}>
      <Chip texto={p.criterios === 5 ? "Strong match" : "Good match"} color={p.criterios === 5 ? VERDE_OSCURO : "#DC6803"} />
      <Chip texto={`${p.criterios} criteria met`} lleno color={p.criterios === 5 ? VERDE : "#F79009"} />
    </div>

    {abierta > 0 && (
      <div style={{ opacity: abierta }}>
        <div style={{ position: "absolute", left: 18, top: 92, fontSize: 14, color: GRIS_TEXTO }}>▲ Details</div>
        {DETALLES.map(([k, v], i) => {
          const esLinkedin = k === "LinkedIn";
          return (
            <div key={k} style={{ position: "absolute", left: 18, top: 124 + i * 30, display: "flex", fontSize: 15 }}>
              <div style={{ width: 110, color: GRIS_TEXTO, fontSize: 13, lineHeight: "22px" }}>{k}</div>
              <div
                style={{
                  color: esLinkedin ? AZUL : OSCURO,
                  textDecoration: esLinkedin && brilloLinkedin > 0 ? "underline" : "none",
                  background: esLinkedin ? `rgba(34,139,230,${0.12 * brilloLinkedin})` : "none",
                  borderRadius: 6,
                  padding: "0 6px",
                  marginLeft: -6,
                  lineHeight: "22px",
                }}
              >
                {v}
              </div>
            </div>
          );
        })}
        {enr > 0 &&
          CONTACTO.map(([k, v], i) => {
            const a = Math.min(1, Math.max(0, enr * 2 - i * 0.6));
            return (
              <div key={k} style={{ position: "absolute", left: 18, top: 124 + (DETALLES.length + i) * 30, display: "flex", fontSize: 15, opacity: a, transform: `translateX(${(1 - a) * -8}px)` }}>
                <div style={{ width: 110, color: GRIS_TEXTO, fontSize: 13, lineHeight: "22px" }}>{k}</div>
                <div style={{ color: OSCURO, lineHeight: "22px", background: `rgba(18,183,106,${0.14 * a})`, borderRadius: 6, padding: "0 6px", marginLeft: -6, display: "flex", alignItems: "center", gap: 6 }}>
                  {v}
                  <Tick color={VERDE_OSCURO} size={13} />
                </div>
              </div>
            );
          })}
        <div style={{ position: "absolute", left: 18, top: 252 + EXTRA * enr, width: ANCHO_COL - 36, height: 1, background: GRIS_BORDE }} />
        {CRITERIOS.map(([c, porque], i) => {
          const a = entre(frame, T2.criterios[i], T2.criterios[i] + 0.3, fps);
          return (
            <div key={c} style={{ position: "absolute", left: 18, top: 268 + EXTRA * enr + i * 50, width: ANCHO_COL - 40, display: "flex", gap: 10, opacity: a, transform: `translateY(${(1 - a) * 6}px)` }}>
              <div style={{ marginTop: 3 }}>
                <Tick color={VERDE} size={16} />
              </div>
              <div style={{ fontSize: 15, lineHeight: "22px", color: GRIS_TEXTO }}>
                <b style={{ color: OSCURO, fontWeight: 600 }}>{c}</b> — {porque}
              </div>
            </div>
          );
        })}
      </div>
    )}
  </div>
);

export const Dato: React.FC<{ left: number; etiqueta: string; children: React.ReactNode }> = ({ left, etiqueta, children }) => (
  <div style={{ position: "absolute", left, top: 76 }}>
    <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: 0.6, color: GRIS_TEXTO }}>{etiqueta}</div>
    <div style={{ marginTop: 4, display: "flex", alignItems: "baseline", gap: 6 }}>{children}</div>
  </div>
);

export const Boton: React.FC<{ texto: string; primario?: boolean; pulsado?: boolean; style: React.CSSProperties }> = ({ texto, primario = false, pulsado = false, style }) => (
  <div
    style={{
      position: "absolute",
      height: 40,
      borderRadius: 8,
      background: primario ? DEGRADADO : "#fff",
      border: primario ? "none" : `1px solid ${GRIS_BORDE}`,
      color: primario ? "#fff" : OSCURO,
      fontSize: 15,
      fontWeight: 600,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      filter: pulsado ? "brightness(0.9)" : "none",
      ...style,
    }}
  >
    {texto}
  </div>
);

const VentanaMonitor: React.FC<{ o: number; presupuesto: string; per: string; pulsado: boolean; foco: "presupuesto" | "per" | null }> = ({ o, presupuesto, per, pulsado, foco }) => (
  <AbsoluteFill style={{ background: `rgba(16,24,40,${0.3 * o})` }}>
    <div style={{ position: "absolute", ...MODAL, borderRadius: 16, background: "#fff", opacity: o, transform: `scale(${0.96 + 0.04 * o})`, boxShadow: "0 20px 60px rgba(16,24,40,0.22)" }}>
      <div style={{ position: "absolute", left: 24, top: 22, fontSize: 21, fontWeight: 700, color: OSCURO }}>Keep this search running</div>
      <div style={{ position: "absolute", left: 24, top: 62, width: 500, fontSize: 15, lineHeight: "23px", color: GRIS_TEXTO }}>
        Set how much you&apos;re willing to spend and how often. You can change or stop it at any time.
      </div>

      <div style={{ position: "absolute", left: 24, top: 142, fontSize: 15, color: OSCURO }}>Budget (USD)</div>
      <div style={{ position: "absolute", left: 400, top: 132, width: 136, height: 38, borderRadius: 8, border: `${foco === "presupuesto" ? 2 : 1}px solid ${foco === "presupuesto" ? AZUL : "#D0D5DD"}`, fontSize: 17, display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 12px", color: OSCURO }}>
        {presupuesto}
      </div>
      <div style={{ position: "absolute", left: 24, top: 192, fontSize: 15, color: OSCURO }}>Per</div>
      <div style={{ position: "absolute", left: 440, top: 182, width: 96, height: 38, borderRadius: 8, border: `${foco === "per" ? 2 : 1}px solid ${foco === "per" ? AZUL : "#D0D5DD"}`, fontSize: 16, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 12px", color: OSCURO }}>
        {per}
        <span style={{ fontSize: 11, color: GRIS_TEXTO }}>▼</span>
      </div>

      <div style={{ position: "absolute", left: 24, top: 244, width: 512, padding: "14px 16px", borderRadius: 10, background: "#F9FAFB", border: `1px solid ${GRIS_BORDE}`, fontSize: 14, lineHeight: "21px", color: "#475467" }}>
        <div>Your agent keeps searching on its own and adds people it hasn&apos;t shown you before — nobody on this list is charged for or surfaced twice.</div>
        <div style={{ marginTop: 10 }}>
          It spends at most <b style={{ color: OSCURO }}>${presupuesto}</b> per {per}. New matches appear on this page as they arrive.
        </div>
      </div>

      <Boton texto="Cancel" style={{ left: 250, top: 460, width: 130 }} />
      <Boton texto="Start monitoring" primario pulsado={pulsado} style={{ left: 390, top: 460, width: 146 }} />
    </div>
  </AbsoluteFill>
);

// generico: sin nombres de herramientas (post 3 no nombra empresas).
export const VentanaDestino: React.FC<{ o: number; elegido: boolean; pulsado: boolean; conectado: number; generico?: boolean }> = ({ o, elegido, pulsado, conectado, generico = false }) => (
  <AbsoluteFill style={{ background: `rgba(16,24,40,${0.3 * o})` }}>
    <div style={{ position: "absolute", ...MODAL, borderRadius: 16, background: "#fff", opacity: o, transform: `scale(${0.96 + 0.04 * o})`, boxShadow: "0 20px 60px rgba(16,24,40,0.22)" }}>
      <div style={{ position: "absolute", left: 24, top: 22, fontSize: 21, fontWeight: 700, color: OSCURO }}>Where do these people go?</div>
      <div style={{ position: "absolute", left: 24, top: 60, width: 500, fontSize: 15, lineHeight: "23px", color: GRIS_TEXTO }}>
        Feed <b style={{ color: OSCURO }}>Passes all hard criteria</b> into your ATS or an outreach campaign.
      </div>
      <div style={{ position: "absolute", left: 24, top: 106, display: "flex", gap: 10, alignItems: "center", fontSize: 13 }}>
        <span style={{ padding: "3px 10px", borderRadius: 999, background: AZUL_CLARO, color: AZUL, fontWeight: 600 }}>Destination</span>
        <span style={{ color: GRIS_TEXTO }}>—</span>
        <span style={{ color: GRIS_TEXTO }}>Configure</span>
      </div>

      {conectado < 1 && (
        <div style={{ opacity: 1 - conectado }}>
          <div style={{ position: "absolute", left: 24, top: 140, width: 512, height: 58, borderRadius: 10, border: `${elegido ? 2 : 1}px solid ${elegido ? AZUL : GRIS_BORDE}`, background: elegido ? AZUL_CLARO : "#fff", display: "flex", alignItems: "center", padding: "0 16px", gap: 12 }}>
            <div style={{ width: 30, height: 30, borderRadius: 7, background: "#0A66C2", color: "#fff", fontSize: 15, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>in</div>
            <span style={{ fontSize: 17, fontWeight: 600, color: OSCURO }}>{generico ? "Your outreach tool" : "HeyReach"}</span>
            <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: 0.6, color: GRIS_TEXTO }}>OUTREACH</span>
            <span style={{ marginLeft: "auto", fontSize: 14, color: VERDE_OSCURO, display: "flex", alignItems: "center", gap: 6 }}>
              <Tick color={VERDE_OSCURO} size={14} /> Connected
            </span>
          </div>
          <div style={{ position: "absolute", left: 24, top: 210, width: 512, height: 58, borderRadius: 10, border: `1px solid ${GRIS_BORDE}`, display: "flex", alignItems: "center", padding: "0 16px", gap: 12 }}>
            <div style={{ width: 30, height: 30, borderRadius: 7, background: "#F2F4F7", color: OSCURO, fontSize: 15, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>A</div>
            <span style={{ fontSize: 17, fontWeight: 600, color: OSCURO }}>{generico ? "Your ATS" : "Ashby"}</span>
            <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: 0.6, color: GRIS_TEXTO }}>ATS</span>
            <span style={{ marginLeft: "auto", fontSize: 14, color: GRIS_TEXTO }}>Needs your key</span>
          </div>
        </div>
      )}

      {conectado > 0 && (
        <div style={{ position: "absolute", left: 24, top: 150, width: 512, textAlign: "center", opacity: conectado, transform: `translateY(${(1 - conectado) * 8}px)` }}>
          <div style={{ margin: "0 auto", width: 64, height: 64, borderRadius: 32, background: VERDE_CLARO, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Tick color={VERDE_OSCURO} size={32} />
          </div>
          <div style={{ marginTop: 16, fontSize: 20, fontWeight: 700, color: OSCURO }}>{generico ? "Connected to your outreach tool" : "Connected to HeyReach"}</div>
          <div style={{ marginTop: 8, fontSize: 15, lineHeight: "23px", color: GRIS_TEXTO }}>
            Everyone who passes your criteria {generico ? "goes straight into your campaign — including the new ones." : "goes straight into your LinkedIn campaign — including the new ones."}
          </div>
        </div>
      )}

      <Boton texto={conectado > 0 ? "Done" : "Continue"} primario pulsado={pulsado} style={{ left: 390, top: 460, width: 146, opacity: elegido ? 1 : 0.5 }} />
    </div>
  </AbsoluteFill>
);


// Panel de chat con el agente, encima de los resultados (mismo estilo que el chat del post 1).
// INVENTADO: la web de Orbit no tiene chat en esta página; el chat real es el de Slack.
const CHAT_X = 700;
const CHAT_W = 500;
const CHAT_TOP = 146;
const CHAT_BOTTOM = 1010;

const PanelChat: React.FC<{ o: number; frame: number; fps: number }> = ({ o, frame, fps }) => {
  const c = T2.chat;
  const s = frame / fps;
  const escrito = PIDE.slice(0, Math.floor(entre(frame, c.escribe[0], c.escribe[1], fps) * PIDE.length));
  const enviado = s >= c.envia;
  const escribiendo = s >= c.escribe[0] && !enviado;
  const parpadeo = Math.floor(frame / 15) % 2 === 0;
  const ap = (t: number) => entre(frame, t, t + 0.3, fps);
  return (
    <div
      style={{
        position: "absolute",
        left: CHAT_X,
        top: CHAT_TOP,
        width: CHAT_W,
        height: CHAT_BOTTOM - CHAT_TOP,
        background: "#fff",
        border: `1px solid ${GRIS_BORDE}`,
        borderRadius: 16,
        boxShadow: "-12px 0 40px rgba(16,24,40,0.12)",
        opacity: o,
        transform: `translateX(${(1 - o) * 60}px)`,
      }}
    >
      <div style={{ position: "absolute", left: 22, top: 20, display: "flex", alignItems: "center", gap: 12 }}>
        <AvatarAgente />
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, color: OSCURO }}>Agent</div>
          <div style={{ fontSize: 13, color: GRIS_TEXTO }}>Responsable de ventas · software</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, top: 80, width: CHAT_W, height: 1, background: GRIS_BORDE }} />

      {enviado && (
        <div style={{ position: "absolute", right: 22, top: 110, maxWidth: 380, opacity: ap(c.envia), transform: `translateY(${(1 - ap(c.envia)) * 10}px)` }}>
          <div style={{ padding: "12px 16px", borderRadius: "12px 12px 4px 12px", background: AZUL, color: "#fff", fontSize: 19, lineHeight: "28px" }}>{PIDE}</div>
        </div>
      )}
      {s >= c.puntos[0] && s < c.puntos[1] && (
        <div style={{ position: "absolute", left: 22, top: 230, display: "flex", gap: 12 }}>
          <AvatarAgente />
          <div style={{ marginTop: 4, padding: "14px 18px", borderRadius: 12, background: AZUL_CLARO, display: "flex", gap: 6 }}>
            {[0, 1, 2].map((i) => (
              <div key={i} style={{ width: 8, height: 8, borderRadius: 4, background: AZUL, opacity: 0.3 + 0.7 * Math.abs(Math.sin(frame / 6 - i * 0.6)) }} />
            ))}
          </div>
        </div>
      )}
      {s >= c.responde && (
        <div style={{ position: "absolute", left: 22, top: 230, width: 430, display: "flex", gap: 12, opacity: ap(c.responde), transform: `translateY(${(1 - ap(c.responde)) * 10}px)` }}>
          <AvatarAgente />
          <div style={{ padding: "12px 16px", borderRadius: "4px 12px 12px 12px", background: AZUL_CLARO, fontSize: 19, lineHeight: "28px", color: "#000" }}>{RESPONDE}</div>
        </div>
      )}

      <div style={{ position: "absolute", left: 18, top: CHAT_BOTTOM - CHAT_TOP - 96, width: CHAT_W - 36, height: 76, borderRadius: 14, padding: 2, background: DEGRADADO }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 12, background: "#fff", position: "relative" }}>
          <div style={{ position: "absolute", left: 14, top: 12, width: 330, height: 48, display: "flex", alignItems: "center", fontSize: 16, color: escribiendo ? "#000" : "#ADB5BD", overflow: "hidden", whiteSpace: "nowrap" }}>
            {escribiendo ? `${escrito.length > 32 ? "…" + escrito.slice(-32) : escrito}${parpadeo ? "|" : " "}` : "Escribe un mensaje…"}
          </div>
          <div style={{ position: "absolute", right: 12, top: 12, width: 84, height: 48, borderRadius: 8, background: DEGRADADO, color: "#fff", fontSize: 16, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", filter: s >= c.envia && s < c.envia + 0.18 ? "brightness(0.9)" : "none" }}>
            Send
          </div>
        </div>
      </div>
    </div>
  );
};

export const MockResultados: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = frame / fps;

  const cx = interpolate(frame, RUTA.map((r) => r[0] * fps), RUTA.map((r) => r[1]), { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cy = interpolate(frame, RUTA.map((r) => r[0] * fps), RUTA.map((r) => r[2]), { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ultimo = CLICKS.filter((c) => s >= c).pop();
  const click = ultimo === undefined ? 0 : entre(frame, ultimo, ultimo + 0.4, fps);
  const pulsadoEn = (t: number) => s >= t && s < t + 0.18;

  const abierta = Math.min(entre(frame, T2.abre, T2.abre + 0.4, fps), 1 - entre(frame, T2.cierra, T2.cierra + 0.4, fps));
  const oChat = Math.min(entre(frame, T2.chat.abre, T2.chat.abre + 0.35, fps), 1 - entre(frame, T2.chat.cierra, T2.chat.cierra + 0.35, fps));
  const enr = entre(frame, T2.enriquece, T2.enriquece + 0.8, fps);
  const brilloLinkedin = Math.min(entre(frame, T2.linkedin[0], T2.linkedin[0] + 0.3, fps), 1 - entre(frame, T2.linkedin[1], T2.linkedin[1] + 0.3, fps));

  const oMonitor = Math.min(entre(frame, T2.clickMonitor, T2.clickMonitor + 0.3, fps), 1 - entre(frame, T2.clickActivar + 0.2, T2.clickActivar + 0.5, fps));
  const monitorOn = s >= T2.clickActivar + 0.3;
  const presupuesto = s >= T2.escribe5 ? "5" : "0";
  const per = s >= T2.eligeDia ? "day" : "week";
  const foco = s >= T2.clickPer ? "per" : s >= T2.clickPresupuesto ? "presupuesto" : null;

  const oDestino = Math.min(entre(frame, T2.clickSetup, T2.clickSetup + 0.3, fps), 1 - entre(frame, T2.clickDone + 0.15, T2.clickDone + 0.45, fps));
  const conectado = entre(frame, T2.conectado, T2.conectado + 0.4, fps);

  const nuevos = NUEVOS.filter((_, i) => s >= T2.nuevos[i]).length;
  const lista = [
    ...NUEVOS.slice(0, nuevos).reverse().map((p, i) => ({ p, nuevo: true, aparece: T2.nuevos[nuevos - 1 - i] })),
    ...PERFILES.map((p, i) => ({ p, nuevo: false, aparece: T2.tarjetas[i] })),
  ];
  const resultados = 20 + nuevos;
  const encajan = 18 + nuevos;
  const gastado = resultados * PRECIO;
  const ultimoNuevo = T2.nuevos.filter((t) => s >= t).pop();
  const destelloCoste = ultimoNuevo === undefined ? 0 : 1 - entre(frame, ultimoNuevo, ultimoNuevo + 0.6, fps);

  let y = 392;
  const posiciones = lista.map(({ p }) => {
    const top = y;
    y += (p === PERFILES[0] ? ALTO_CERRADA + (ALTO_ABIERTA + EXTRA * enr - ALTO_CERRADA) * abierta : ALTO_CERRADA) + 12;
    return top;
  });

  const pulso = monitorOn ? 0.5 + 0.5 * Math.sin(frame / 5) : 0;

  return (
    <AbsoluteFill style={{ fontFamily: FUENTE, background: "#fff" }}>
      <Circulos />

      {/* lista (debajo de la barra fija) */}
      {lista.map(({ p, nuevo, aparece }, i) => (
        <Tarjeta
          key={p.nombre}
          p={p}
          top={posiciones[i]}
          o={entre(frame, aparece, aparece + 0.35, fps)}
          abierta={p === PERFILES[0] ? abierta : 0}
          nuevo={nuevo}
          frame={frame}
          fps={fps}
          brilloLinkedin={brilloLinkedin}
          enr={p === PERFILES[0] ? enr : 0}
        />
      ))}

      <div style={{ position: "absolute", left: X, top: 176, fontSize: 34, fontWeight: 700, color: OSCURO }}>Responsable de ventas · software</div>
      <div style={{ position: "absolute", left: X, top: 230, width: ANCHO_COL, paddingLeft: 14, borderLeft: `3px solid ${GRIS_BORDE}`, fontSize: 15, lineHeight: "23px", color: GRIS_TEXTO }}>
        Busco un responsable de ventas para una empresa de software en Barcelona. Tiene que haber vendido a departamentos de RRHH y hablar inglés con soltura…
      </div>

      <div style={{ position: "absolute", left: X, top: 300, width: ANCHO_COL, height: 66, borderRadius: 12, border: `1px dashed ${conectado > 0 ? VERDE : "#D0D5DD"}`, background: conectado > 0 ? VERDE_CLARO : "#fff" }}>
        <div style={{ position: "absolute", left: 18, top: 12, fontSize: 16, fontWeight: 600, color: OSCURO }}>
          {conectado > 0 ? "People go to HeyReach" : "Set up where these people go"}
        </div>
        <div style={{ position: "absolute", left: 18, top: 36, fontSize: 13, color: GRIS_TEXTO }}>
          {conectado > 0 ? "New matches are added to your LinkedIn campaign automatically." : "Feed this list into your ATS or an outreach campaign."}
        </div>
        <div style={{ position: "absolute", right: 16, top: 13, height: 38, padding: "0 16px", borderRadius: 8, border: `1px solid ${GRIS_BORDE}`, background: "#fff", fontSize: 15, fontWeight: 600, color: OSCURO, display: "flex", alignItems: "center", filter: pulsadoEn(T2.clickSetup) ? "brightness(0.9)" : "none" }}>
          {conectado > 0 ? "✓ Connected" : "Set up →"}
        </div>
      </div>

      {/* cabecera + barra de estado fijas */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1440, height: 146, background: "#fff", borderBottom: `1px solid ${GRIS_BORDE}` }} />
      <Cabecera />
      <Dato left={X} etiqueta="STRATEGIES">
        <span style={{ fontSize: 26, fontWeight: 700, color: OSCURO }}>7</span>
      </Dato>
      <Dato left={X + 110} etiqueta="RESULTS">
        <span style={{ fontSize: 26, fontWeight: 700, color: OSCURO }}>{resultados}</span>
      </Dato>
      <Dato left={X + 210} etiqueta="MATCHING">
        <span style={{ fontSize: 26, fontWeight: 700, color: OSCURO }}>{encajan}</span>
        <span style={{ fontSize: 13, color: GRIS_TEXTO }}>of 50 goal</span>
      </Dato>
      <Dato left={X + 375} etiqueta="SPENT">
        <span style={{ fontSize: 26, fontWeight: 700, color: OSCURO, background: `rgba(18,183,106,${0.16 * destelloCoste})`, borderRadius: 6, padding: "0 4px", margin: "0 -4px" }}>${gastado.toFixed(2)}</span>
        <span style={{ fontSize: 13, color: GRIS_TEXTO }}>$0.04 / profile</span>
      </Dato>
      <div
        style={{
          position: "absolute",
          left: X + 575,
          top: 68,
          width: 170,
          height: 66,
          borderRadius: 10,
          border: `1px solid ${monitorOn ? "#A6F4C5" : "#D0D5DD"}`,
          background: monitorOn ? VERDE_CLARO : pulsadoEn(T2.clickMonitor) ? AZUL_CLARO : "#fff",
          padding: "8px 12px",
        }}
      >
        <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: 0.6, color: GRIS_TEXTO }}>MONITORING</div>
        <div style={{ marginTop: 6, display: "flex", alignItems: "center", gap: 7, fontSize: 16 }}>
          <div style={{ width: 8, height: 8, borderRadius: 4, background: monitorOn ? VERDE : "#98A2B3", boxShadow: monitorOn ? `0 0 0 ${3 * pulso}px rgba(18,183,106,0.25)` : "none" }} />
          <b style={{ color: monitorOn ? VERDE_OSCURO : GRIS_TEXTO }}>{monitorOn ? "On" : "Off"}</b>
          <span style={{ color: GRIS_TEXTO }}>{monitorOn ? "$5/day" : "Start"}</span>
        </div>
      </div>
      <div style={{ position: "absolute", left: X + 760, top: 84, height: 34, padding: "0 14px", borderRadius: 8, background: pulsadoEn(T2.chat.abre) ? AZUL_CLARO : "#fff", border: `1px solid ${oChat > 0 ? AZUL : GRIS_BORDE}`, fontSize: 14, fontWeight: 600, color: AZUL, display: "flex", alignItems: "center" }}>
        Chat
      </div>
      <div style={{ position: "absolute", left: X + ANCHO_COL - 84, top: 88, height: 26, padding: "0 10px", borderRadius: 999, background: monitorOn ? AZUL_CLARO : VERDE_CLARO, color: monitorOn ? AZUL : VERDE_OSCURO, fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center" }}>
        {monitorOn ? "SEARCHING" : "READY"}
      </div>

      {oChat > 0 && <PanelChat o={oChat} frame={frame} fps={fps} />}
      {oMonitor > 0 && <VentanaMonitor o={oMonitor} presupuesto={presupuesto} per={per} pulsado={pulsadoEn(T2.clickActivar)} foco={foco} />}
      {oDestino > 0 && <VentanaDestino o={oDestino} elegido={s >= T2.clickHeyReach} pulsado={pulsadoEn(T2.clickContinue) || pulsadoEn(T2.clickDone)} conectado={conectado} />}

      {s >= 2.6 && s < 57 && !(s >= 27.6 && s < 50.7) && <Cursor x={cx} y={cy} click={click} />}
    </AbsoluteFill>
  );
};
