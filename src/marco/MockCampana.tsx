import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { AZUL, AZUL_CLARO, FUENTE, OSCURO } from "./estilo";
import { AvatarAgente, Cabecera, Circulos, Cursor } from "./MockWeb";
import { Boton, Chip, Dato, GRIS_BORDE, GRIS_TEXTO, PERFILES, Tarjeta, Tick, VentanaDestino, VERDE, VERDE_CLARO, VERDE_OSCURO, entre } from "./MockResultados";

// Post 3 — la campaña. Tres pantallas:
//  1. Resultados → "Where do these people go?" → HeyReach (ventana calcada de la app real de Orbit).
//  2. La secuencia que escribe el agente, en BORRADOR en HeyReach. Orbit nunca la lanza: el botón
//     lo pulsa la persona (en el código, plugins/heyreach/mintCampaign.ts crea solo borradores).
//  3. Los 50 contactados: la mayoría no contesta, unos pocos responden y ahí entra la persona.
// INVENTADO: el texto de los mensajes, los nombres, quién responde y la pantalla de la secuencia
// (en la realidad se revisa y se lanza dentro de HeyReach, no en esta página).

const X = 260;
const ANCHO_COL = 920;

export const T3 = {
  tarjetas: [0.3, 0.6, 0.9, 1.2, 1.5, 1.8],
  clickSetup: 2.8,
  clickHeyReach: 4.0,
  clickContinue: 5.0,
  conectado: 5.3,
  clickDone: 6.6,
  pantalla2: 7.3,
  pasos: [8.0, 9.8, 11.0, 12.0],
  clickLanzar: 15.4,
  pantalla3: 16.5,
  enviados: 17.1,
  sinRespuesta: 19.4,
  respuestas: [20.5, 20.9, 21.3, 21.7],
  foco: 22.6,
  mensaje: 23.4,
};

type Paso = { tipo: string; cuando: string; texto: string; escribe: number };

const PASOS: Paso[] = [
  { tipo: "Connection request", cuando: "Day 0", texto: "Hola {{firstName}}, he visto que llevas las ventas de {{companyName}} a equipos de RRHH. Me gustaría conectar.", escribe: 1.4 },
  { tipo: "Message", cuando: "When they accept", texto: "Gracias por aceptar. Busco a alguien que dirija las ventas de una empresa de software en Barcelona. ¿Te cuento?", escribe: 1.0 },
  { tipo: "Follow-up", cuando: "No reply · 3 days", texto: "{{firstName}}, por si se te pasó: ¿te encaja hablarlo 10 minutos esta semana?", escribe: 0.8 },
  { tipo: "Follow-up", cuando: "No reply · 5 days", texto: "No te escribo más después de este. Si en algún momento te interesa, aquí estoy.", escribe: 0.8 },
];

const NOMBRES = [
  "Laura", "Marc", "Sergio", "Ana", "Pablo", "Nerea", "Jordi", "Elena", "Iván", "Marta",
  "Óscar", "Lucía", "Diego", "Clara", "Raúl", "Sara", "Álex", "Irene", "Carlos", "Paula",
  "Javier", "Noelia", "Hugo", "Alba", "Rubén", "Cristina", "Tomás", "Eva", "Adrián", "Rocío",
  "Víctor", "Silvia", "Andrés", "Julia", "Martín", "Inés", "Gonzalo", "Beatriz", "Mario", "Aitana",
  "Luis", "Sofía", "Daniel", "Carla", "Íker", "Laia", "Rafa", "Olga", "Samuel", "Nuria",
];
const RESPONDEN = [7, 18, 26, 41];
const ELEGIDO = 18; // el que se abre al final
const RESPUESTA = "Hola David, me interesa. ¿Lo hablamos el jueves?";

// Rejilla de los 50
const COLS = 10;
const CELDA_W = 86;
const CELDA_H = 92;
const HUECO = 7;
const REJILLA_TOP = 250;
const celda = (i: number) => ({ left: X + (i % COLS) * (CELDA_W + HUECO), top: REJILLA_TOP + Math.floor(i / COLS) * (CELDA_H + HUECO) });

const LANZAR = { left: X + ANCHO_COL - 210, top: 176, width: 210 };

const RUTA: [number, number, number][] = [
  [2.1, 1000, 900],
  [2.7, 1110, 334],
  [3.4, 1110, 334],
  [3.9, 700, 428],
  [4.4, 700, 428],
  [4.9, 903, 740],
  [7.2, 903, 740],
  [12.9, 1000, 1000],
  [13.7, 720, 520],
  [14.8, 720, 520],
  [15.3, LANZAR.left + 110, 198],
  [16.4, LANZAR.left + 110, 198],
];
const CLICKS = [T3.clickSetup, T3.clickHeyReach, T3.clickContinue, T3.clickDone, T3.clickLanzar];

const PasoCard: React.FC<{ p: Paso; i: number; top: number; frame: number; fps: number; foco: boolean }> = ({ p, i, top, frame, fps, foco }) => {
  const t = T3.pasos[i];
  const a = entre(frame, t, t + 0.35, fps);
  const n = Math.floor(entre(frame, t + 0.2, t + 0.2 + p.escribe, fps) * p.texto.length);
  const escribiendo = n > 0 && n < p.texto.length;
  const parpadeo = Math.floor(frame / 15) % 2 === 0;
  return (
    <div style={{ position: "absolute", left: X, top, width: ANCHO_COL, opacity: a, transform: `translateY(${(1 - a) * 14}px)` }}>
      {i > 0 && <div style={{ position: "absolute", left: 21, top: -18, width: 2, height: 18, background: GRIS_BORDE }} />}
      <div style={{ position: "absolute", left: 0, top: 0, width: 44, height: 44, borderRadius: 22, background: AZUL_CLARO, color: AZUL, fontSize: 18, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</div>
      <div
        style={{
          position: "absolute",
          left: 62,
          top: 0,
          width: ANCHO_COL - 62,
          height: 132,
          borderRadius: 14,
          border: `${foco ? 2 : 1}px solid ${foco ? AZUL : GRIS_BORDE}`,
          background: "#fff",
          boxShadow: foco ? "0 8px 30px rgba(34,139,230,0.14)" : "0 1px 2px rgba(16,24,40,0.04)",
        }}
      >
        <div style={{ position: "absolute", left: 18, top: 14, display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 17, fontWeight: 600, color: OSCURO }}>{p.tipo}</span>
          <span style={{ fontSize: 13, color: GRIS_TEXTO }}>· {p.cuando}</span>
        </div>
        {foco && <div style={{ position: "absolute", right: 16, top: 12, fontSize: 14, fontWeight: 600, color: AZUL }}>✎ Edit</div>}
        <div style={{ position: "absolute", left: 18, top: 48, width: ANCHO_COL - 110, fontSize: 17, lineHeight: "26px", color: "#344054" }}>
          {p.texto.slice(0, n)}
          {escribiendo && parpadeo ? "|" : ""}
        </div>
      </div>
    </div>
  );
};

const PantallaResultados: React.FC<{ frame: number; fps: number; conectado: number }> = ({ frame, fps, conectado }) => (
  <>
    {PERFILES.map((p, i) => (
      <Tarjeta key={p.nombre} p={p} top={392 + i * 98} o={entre(frame, T3.tarjetas[i], T3.tarjetas[i] + 0.35, fps)} abierta={0} nuevo={false} frame={frame} fps={fps} brilloLinkedin={0} enr={0} />
    ))}
    <div style={{ position: "absolute", left: X, top: 176, fontSize: 34, fontWeight: 700, color: OSCURO }}>Responsable de ventas · software</div>
    <div style={{ position: "absolute", left: X, top: 230, width: ANCHO_COL, paddingLeft: 14, borderLeft: `3px solid ${GRIS_BORDE}`, fontSize: 15, lineHeight: "23px", color: GRIS_TEXTO }}>
      Busco un responsable de ventas para una empresa de software en Barcelona. Tiene que haber vendido a departamentos de RRHH y hablar inglés con soltura…
    </div>
    <div style={{ position: "absolute", left: X, top: 300, width: ANCHO_COL, height: 66, borderRadius: 12, border: `1px dashed ${conectado > 0 ? VERDE : "#D0D5DD"}`, background: conectado > 0 ? VERDE_CLARO : "#fff" }}>
      <div style={{ position: "absolute", left: 18, top: 12, fontSize: 16, fontWeight: 600, color: OSCURO }}>{conectado > 0 ? "People go to your outreach tool" : "Set up where these people go"}</div>
      <div style={{ position: "absolute", left: 18, top: 36, fontSize: 13, color: GRIS_TEXTO }}>
        {conectado > 0 ? "Your agent is writing the campaign." : "Feed this list into your ATS or an outreach campaign."}
      </div>
      <div style={{ position: "absolute", right: 16, top: 13, height: 38, padding: "0 16px", borderRadius: 8, border: `1px solid ${GRIS_BORDE}`, background: "#fff", fontSize: 15, fontWeight: 600, color: OSCURO, display: "flex", alignItems: "center" }}>
        {conectado > 0 ? "✓ Connected" : "Set up →"}
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1440, height: 146, background: "#fff", borderBottom: `1px solid ${GRIS_BORDE}` }} />
    <Dato left={X} etiqueta="STRATEGIES">
      <span style={{ fontSize: 26, fontWeight: 700, color: OSCURO }}>7</span>
    </Dato>
    <Dato left={X + 110} etiqueta="RESULTS">
      <span style={{ fontSize: 26, fontWeight: 700, color: OSCURO }}>52</span>
    </Dato>
    <Dato left={X + 210} etiqueta="MATCHING">
      <span style={{ fontSize: 26, fontWeight: 700, color: OSCURO }}>50</span>
      <span style={{ fontSize: 13, color: GRIS_TEXTO }}>of 50 goal</span>
    </Dato>
    <div style={{ position: "absolute", left: X + ANCHO_COL - 84, top: 88, height: 26, padding: "0 10px", borderRadius: 999, background: VERDE_CLARO, color: VERDE_OSCURO, fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center" }}>
      DONE
    </div>
  </>
);

const PantallaSecuencia: React.FC<{ frame: number; fps: number; s: number }> = ({ frame, fps, s }) => {
  const activa = s >= T3.clickLanzar + 0.2;
  const pulsado = s >= T3.clickLanzar && s < T3.clickLanzar + 0.18;
  const foco = s >= 13.7 && s < 15.0;
  return (
    <>
      <div style={{ position: "absolute", left: X, top: 176, fontSize: 34, fontWeight: 700, color: OSCURO }}>Campaign · Responsable de ventas</div>
      <div style={{ position: "absolute", left: X, top: 230, display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 26, height: 26, borderRadius: 6, background: "#0A66C2", color: "#fff", fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>in</div>
        <span style={{ fontSize: 16, fontWeight: 600, color: OSCURO }}>Your outreach tool</span>
        <Chip texto={activa ? "● Active" : "Draft"} lleno={activa} color={activa ? VERDE : "#98A2B3"} />
        <span style={{ fontSize: 15, color: GRIS_TEXTO }}>50 people</span>
        <span style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, color: GRIS_TEXTO, marginLeft: 12 }}>
          <div style={{ transform: "scale(0.7)", transformOrigin: "center", margin: "-8px" }}>
            <AvatarAgente />
          </div>
          Written by your agent
        </span>
      </div>
      <Boton texto={activa ? "✓ Launched" : "Launch campaign"} primario pulsado={pulsado} style={{ ...LANZAR, height: 44 }} />
      {PASOS.map((p, i) => (
        <PasoCard key={i} p={p} i={i} top={296 + i * 160} frame={frame} fps={fps} foco={foco && i === 1} />
      ))}
    </>
  );
};

const PantallaContactos: React.FC<{ frame: number; fps: number; s: number }> = ({ frame, fps, s }) => {
  const foco = entre(frame, T3.foco, T3.foco + 0.4, fps);
  const msg = entre(frame, T3.mensaje, T3.mensaje + 0.4, fps);
  const e = celda(ELEGIDO);
  return (
    <>
      <div style={{ position: "absolute", left: X, top: 176, fontSize: 34, fontWeight: 700, color: OSCURO }}>Campaign · 50 people</div>
      <div style={{ position: "absolute", left: X + ANCHO_COL - 120, top: 186 }}>
        <Chip texto="● Active" lleno color={VERDE} />
      </div>
      {NOMBRES.map((nombre, i) => {
        const { left, top } = celda(i);
        const tEnvio = T3.enviados + i * 0.03;
        const aparece = entre(frame, T3.pantalla3 + 0.2 + (i % COLS) * 0.02, T3.pantalla3 + 0.5 + (i % COLS) * 0.02, fps);
        const enviado = s >= tEnvio;
        const responde = RESPONDEN.indexOf(i);
        const tResp = responde >= 0 ? T3.respuestas[responde] : null;
        const respondido = tResp !== null && s >= tResp;
        const apaga = responde >= 0 ? 0 : entre(frame, T3.sinRespuesta + (i % COLS) * 0.03, T3.sinRespuesta + 0.45 + (i % COLS) * 0.03, fps);
        const destello = respondido ? 1 - entre(frame, tResp!, tResp! + 0.8, fps) : 0;
        const anillo = i === ELEGIDO ? foco : 0;
        const estado = respondido ? "Replied" : apaga > 0.5 ? "No reply" : enviado ? "Sent" : "Queued";
        const color = respondido ? VERDE_OSCURO : estado === "Sent" ? AZUL : GRIS_TEXTO;
        return (
          <div
            key={nombre}
            style={{
              position: "absolute",
              left,
              top,
              width: CELDA_W,
              height: CELDA_H,
              borderRadius: 12,
              border: `${anillo > 0 ? 2 : 1}px solid ${anillo > 0 ? AZUL : respondido ? "#A6F4C5" : GRIS_BORDE}`,
              background: respondido ? VERDE_CLARO : "#fff",
              opacity: aparece * (1 - 0.6 * apaga),
              transform: `scale(${1 + 0.12 * destello})`,
              boxShadow: respondido ? `0 0 0 ${8 * destello}px rgba(18,183,106,${0.25 * destello})` : "none",
              textAlign: "center",
            }}
          >
            <div style={{ margin: "10px auto 0", width: 32, height: 32, borderRadius: 16, background: respondido ? "#D1FADF" : AZUL_CLARO, color: respondido ? VERDE_OSCURO : AZUL, fontSize: 14, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {nombre[0]}
            </div>
            <div style={{ marginTop: 4, fontSize: 13, fontWeight: 600, color: OSCURO }}>{nombre}</div>
            <div style={{ marginTop: 1, fontSize: 11, fontWeight: 600, color, display: "flex", alignItems: "center", justifyContent: "center", gap: 3 }}>
              {(estado === "Sent" || respondido) && <Tick color={color} size={10} />}
              {estado}
            </div>
          </div>
        );
      })}

      {msg > 0 && (
        <div style={{ position: "absolute", left: X, top: 770, width: ANCHO_COL, height: 200, borderRadius: 16, border: `1px solid ${AZUL}`, background: "#fff", boxShadow: "0 12px 40px rgba(34,139,230,0.16)", opacity: msg, transform: `translateY(${(1 - msg) * 16}px)` }}>
          <div style={{ position: "absolute", left: 22, top: 20, display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 20, background: "#D1FADF", color: VERDE_OSCURO, fontSize: 17, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center" }}>{NOMBRES[ELEGIDO][0]}</div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 700, color: OSCURO }}>{NOMBRES[ELEGIDO]} R.</div>
              <div style={{ fontSize: 13, color: GRIS_TEXTO }}>Replied on LinkedIn</div>
            </div>
          </div>
          <div style={{ position: "absolute", right: 22, top: 22 }}>
            <Chip texto="Replied" lleno color={VERDE} />
          </div>
          <div style={{ position: "absolute", left: 22, top: 84, maxWidth: 560, padding: "12px 16px", borderRadius: "4px 12px 12px 12px", background: "#F2F4F7", fontSize: 19, lineHeight: "28px", color: OSCURO }}>{RESPUESTA}</div>
          <Boton texto="Reply" primario style={{ right: 22, top: 136, width: 130 }} />
        </div>
      )}
      {foco > 0 && msg === 0 && <div style={{ position: "absolute", left: e.left, top: e.top, width: CELDA_W, height: CELDA_H }} />}
    </>
  );
};

export const MockCampana: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = frame / fps;

  const cx = interpolate(frame, RUTA.map((r) => r[0] * fps), RUTA.map((r) => r[1]), { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cy = interpolate(frame, RUTA.map((r) => r[0] * fps), RUTA.map((r) => r[2]), { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ultimo = CLICKS.filter((c) => s >= c).pop();
  const click = ultimo === undefined ? 0 : entre(frame, ultimo, ultimo + 0.4, fps);
  const pulsadoEn = (t: number) => s >= t && s < t + 0.18;

  const oDestino = Math.min(entre(frame, T3.clickSetup, T3.clickSetup + 0.3, fps), 1 - entre(frame, T3.clickDone + 0.15, T3.clickDone + 0.45, fps));
  const conectado = entre(frame, T3.conectado, T3.conectado + 0.4, fps);

  const o1 = 1 - entre(frame, T3.pantalla2 - 0.3, T3.pantalla2, fps);
  const o2 = Math.min(entre(frame, T3.pantalla2, T3.pantalla2 + 0.3, fps), 1 - entre(frame, T3.pantalla3 - 0.3, T3.pantalla3, fps));
  const o3 = entre(frame, T3.pantalla3, T3.pantalla3 + 0.3, fps);

  const cursorVisible = (s >= 2.1 && s < 7.2) || (s >= 12.9 && s < 16.4);

  return (
    <AbsoluteFill style={{ fontFamily: FUENTE, background: "#fff" }}>
      <Circulos />
      {o1 > 0 && (
        <AbsoluteFill style={{ opacity: o1 }}>
          <PantallaResultados frame={frame} fps={fps} conectado={conectado} />
        </AbsoluteFill>
      )}
      {o2 > 0 && (
        <AbsoluteFill style={{ opacity: o2 }}>
          <PantallaSecuencia frame={frame} fps={fps} s={s} />
        </AbsoluteFill>
      )}
      {o3 > 0 && (
        <AbsoluteFill style={{ opacity: o3 }}>
          <PantallaContactos frame={frame} fps={fps} s={s} />
        </AbsoluteFill>
      )}
      <Cabecera />
      {oDestino > 0 && <VentanaDestino o={oDestino} elegido={s >= T3.clickHeyReach} pulsado={pulsadoEn(T3.clickContinue) || pulsadoEn(T3.clickDone)} conectado={conectado} generico />}
      {cursorVisible && <Cursor x={cx} y={cy} click={click} />}
    </AbsoluteFill>
  );
};
