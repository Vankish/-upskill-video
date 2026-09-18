import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { AZUL, AZUL_CLARO, DEGRADADO, FUENTE, OSCURO } from "./estilo";
import { Cabecera, Circulos, Cursor } from "./MockWeb";

// Post 2 — la página de resultados después de "Start Search".
// ⚠️ Maqueta INVENTADA: la web real no enseña resultados sin sesión. Las piezas salen de lo que
// Orbit tiene de verdad (justificación por criterio, "más como estos", listas que se vuelcan a
// HeyReach), pero la disposición en pantalla es nuestra. Nombres y empresas inventados.

const GRIS_BORDE = "#DEE2E6";
const GRIS_TEXTO = "#868E96";
const VERDE = "#2F9E44";
const VERDE_CLARO = "#EBFBEE";
const SKELETON = "#E9ECEF";

const COLORES = ["rgb(0, 0, 255)", "rgb(0, 128, 0)", "rgb(255, 165, 0)", "rgb(255, 0, 0)", "rgb(238, 130, 238)"];

type Perfil = { nombre: string; iniciales: string; puesto: string; motivo: string; cumple: number };

const PERFILES: Perfil[] = [
  { nombre: "Laura M.", iniciales: "LM", puesto: "Directora comercial · Software de RRHH · Madrid", motivo: "8 años vendiendo software a equipos de RRHH; montó el equipo de ventas desde cero.", cumple: 5 },
  { nombre: "Marc P.", iniciales: "MP", puesto: "Head of Sales · SaaS B2B · Barcelona", motivo: "Vende a directores de personas desde 2018; trabaja en inglés a diario.", cumple: 5 },
  { nombre: "Sergio R.", iniciales: "SR", puesto: "Director de ventas · Startup HR tech · Valencia", motivo: "Primer comercial de la startup; hoy dirige un equipo de 6.", cumple: 4 },
  { nombre: "Ana G.", iniciales: "AG", puesto: "Sales Manager · Software de nóminas · Madrid", motivo: "6 años vendiendo a RRHH en empresas medianas.", cumple: 4 },
];

const NUEVOS: Perfil[] = [
  { nombre: "Jordi T.", iniciales: "JT", puesto: "Director comercial · Software de talento · Barcelona", motivo: "Parecido a los que marcaste: vende a RRHH y montó su equipo.", cumple: 5 },
  { nombre: "Elena S.", iniciales: "ES", puesto: "Head of Sales Iberia · HR SaaS · Madrid", motivo: "Parecido a los que marcaste: startup, inglés, equipo propio.", cumple: 5 },
];

const MOTIVOS = [
  { criterio: "Dirección comercial en software, España, 5+ años", porque: "Directora comercial desde 2017 en una empresa de software de Madrid." },
  { criterio: "Ha vendido a departamentos de RRHH", porque: "Su cartera son directores de personas de empresas medianas." },
  { criterio: "Inglés fluido", porque: "Cuentas internacionales; perfil y publicaciones en inglés." },
  { criterio: "Startup y equipo desde cero (preferible)", porque: "Primera comercial de la empresa; hoy lleva un equipo de 7." },
  { criterio: "No viene de grandes consultoras", porque: "Toda su carrera en empresas de producto." },
];

const MENSAJE_CAMPANA =
  "Hola {{firstName}}, he visto que llevas años vendiendo software a equipos de RRHH. Estamos buscando a alguien para dirigir ventas en una empresa de software en Barcelona. ¿Te apetece que te cuente?";

// Guion en segundos
export const T2 = {
  tarjetas: [0.4, 0.8, 1.2, 1.6],
  clickPerfil: 4.3,
  motivos: [5, 5.6, 6.2, 6.8, 7.4],
  cierraDetalle: 10.2,
  likes: [11, 11.8, 12.6],
  clickMas: 14.6,
  nuevos: [16.2, 16.7],
  clickCampana: 19.2,
  clickCrear: 24.4,
  exito: 24.8,
};

const entre = (f: number, a: number, b: number, fps: number) =>
  interpolate(f, [a * fps, b * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

// Recorrido del cursor: [segundo, x, y]
const RUTA: [number, number, number][] = [
  [3, 700, 700],
  [4.1, 330, 270],
  [9.6, 330, 270],
  [10.8, 889, 270],
  [11.5, 889, 270],
  [11.7, 889, 446],
  [12.3, 889, 446],
  [12.5, 889, 622],
  [13.8, 889, 622],
  [14.4, 625, 186],
  [18.4, 625, 186],
  [19, 835, 186],
  [20.5, 835, 186],
  [23.6, 720, 850],
  [26, 720, 850],
];

const Tick: React.FC<{ color: string; size?: number }> = ({ color, size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

const Corazon: React.FC<{ lleno: boolean }> = ({ lleno }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill={lleno ? AZUL : "none"} stroke={AZUL} strokeWidth="2" strokeLinejoin="round">
    <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z" />
  </svg>
);

const Tarjeta: React.FC<{ p: Perfil; top: number; o: number; like: boolean; seleccionada: boolean; nuevo: boolean }> = ({ p, top, o, like, seleccionada, nuevo }) => (
  <div
    style={{
      position: "absolute",
      left: 76,
      top,
      width: 852,
      height: 163,
      borderRadius: 16,
      border: `${seleccionada ? 2 : 1}px solid ${seleccionada ? AZUL : GRIS_BORDE}`,
      background: "#fff",
      opacity: o,
      transform: `translateY(${(1 - o) * 14}px)`,
      boxShadow: seleccionada ? "0 6px 24px rgba(34,139,230,0.18)" : "none",
    }}
  >
    <div style={{ position: "absolute", left: 16, top: 16, width: 52, height: 52, borderRadius: 26, background: DEGRADADO, color: "#fff", fontSize: 18, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center" }}>
      {p.iniciales}
    </div>
    <div style={{ position: "absolute", left: 80, top: 16, fontSize: 19, fontWeight: 600, color: OSCURO, display: "flex", alignItems: "center", gap: 10 }}>
      {p.nombre}
      {nuevo && (
        <span style={{ fontSize: 11, fontWeight: 600, color: AZUL, background: AZUL_CLARO, borderRadius: 999, padding: "2px 8px" }}>Nuevo</span>
      )}
    </div>
    <div style={{ position: "absolute", left: 80, top: 45, fontSize: 14, color: "#475467" }}>{p.puesto}</div>
    <div style={{ position: "absolute", left: 614, top: 21, height: 42, padding: "0 14px", borderRadius: 999, background: p.cumple === 5 ? VERDE_CLARO : "#FFF9DB", color: p.cumple === 5 ? VERDE : "#E67700", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
      <Tick color={p.cumple === 5 ? VERDE : "#E67700"} />
      {p.cumple}/5 criterios
    </div>
    <div style={{ position: "absolute", left: 792, top: 21, width: 42, height: 42, borderRadius: 21, border: `1px solid ${like ? AZUL : GRIS_BORDE}`, background: like ? AZUL_CLARO : "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Corazon lleno={like} />
    </div>
    <div style={{ position: "absolute", left: 16, top: 84, display: "flex", gap: 8 }}>
      {COLORES.map((c, i) => (
        <div key={c} style={{ width: 22, height: 22, borderRadius: 11, background: i < p.cumple ? c : "#F1F3F5", display: "flex", alignItems: "center", justifyContent: "center" }}>
          {i < p.cumple ? <Tick color="#fff" size={12} /> : null}
        </div>
      ))}
    </div>
    <div style={{ position: "absolute", left: 16, top: 118, width: 818, fontSize: 14, lineHeight: "20px", color: "#344054" }}>
      <b style={{ fontWeight: 600 }}>Por qué: </b>
      {p.motivo}
    </div>
  </div>
);

const Esqueleto: React.FC<{ top: number; brillo: number }> = ({ top, brillo }) => {
  const barra = (s: React.CSSProperties) => (
    <div style={{ position: "absolute", borderRadius: 4, background: `linear-gradient(90deg, ${SKELETON} ${brillo - 20}%, #F8F9FA ${brillo}%, ${SKELETON} ${brillo + 20}%)`, ...s }} />
  );
  return (
    <div style={{ position: "absolute", left: 76, top, width: 852, height: 163, borderRadius: 16, border: `1px solid ${GRIS_BORDE}`, background: "#fff" }}>
      {barra({ left: 16, top: 16, width: 52, height: 52, borderRadius: 26 })}
      {barra({ left: 80, top: 23, width: 365, height: 20 })}
      {barra({ left: 80, top: 45, width: 281, height: 16 })}
      {barra({ left: 16, top: 112, width: 818, height: 14 })}
      {barra({ left: 16, top: 132, width: 753, height: 14 })}
    </div>
  );
};

const PanelCriterios: React.FC = () => (
  <div style={{ position: "absolute", left: 948, top: 80, width: 416, height: 520, borderRadius: 8, border: `1px solid ${GRIS_BORDE}`, background: "#fff" }}>
    <div style={{ position: "absolute", left: 16, top: 16, fontSize: 14, fontWeight: 600 }}>Criteria</div>
    <div style={{ position: "absolute", left: 16, top: 38, fontSize: 12, color: GRIS_TEXTO }}>Filter for candidates that match this criteria</div>
    {MOTIVOS.map((m, i) => (
      <div key={i} style={{ position: "absolute", left: 16, top: 72 + i * 86, width: 384, height: 74, borderRadius: 4, border: "1px solid #CED4DA", borderLeft: `4px solid ${COLORES[i]}`, padding: 8, fontSize: 14, lineHeight: "18.6px" }}>
        {m.criterio}
      </div>
    ))}
  </div>
);

const PanelDetalle: React.FC<{ o: number; frame: number; fps: number }> = ({ o, frame, fps }) => (
  <div style={{ position: "absolute", left: 948, top: 80, width: 416, height: 900, borderRadius: 8, border: `2px solid ${AZUL}`, background: "#fff", opacity: o, transform: `translateX(${(1 - o) * 30}px)`, boxShadow: "0 10px 40px rgba(34,139,230,0.15)" }}>
    <div style={{ position: "absolute", left: 18, top: 18, width: 52, height: 52, borderRadius: 26, background: DEGRADADO, color: "#fff", fontSize: 18, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center" }}>LM</div>
    <div style={{ position: "absolute", left: 82, top: 18, fontSize: 20, fontWeight: 600, color: OSCURO }}>Laura M.</div>
    <div style={{ position: "absolute", left: 82, top: 48, width: 320, fontSize: 13, color: "#475467" }}>Directora comercial · Software de RRHH</div>
    <div style={{ position: "absolute", left: 18, top: 96, fontSize: 15, fontWeight: 600, color: OSCURO }}>Por qué está aquí</div>
    {MOTIVOS.map((m, i) => {
      const a = entre(frame, T2.motivos[i], T2.motivos[i] + 0.3, fps);
      return (
        <div key={i} style={{ position: "absolute", left: 18, top: 130 + i * 150, width: 380, opacity: a, transform: `translateY(${(1 - a) * 8}px)` }}>
          <div style={{ borderLeft: `4px solid ${COLORES[i]}`, paddingLeft: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, fontWeight: 600, color: OSCURO, lineHeight: "20px" }}>
              <div style={{ width: 20, height: 20, borderRadius: 10, background: VERDE, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Tick color="#fff" size={12} />
              </div>
              {m.criterio}
            </div>
            <div style={{ marginTop: 8, fontSize: 14, lineHeight: "21px", color: "#344054" }}>{m.porque}</div>
          </div>
        </div>
      );
    })}
  </div>
);

const Boton: React.FC<{ left: number; width: number; texto: string; lleno: boolean; pulsado: boolean }> = ({ left, width, texto, lleno, pulsado }) => (
  <div
    style={{
      position: "absolute",
      left,
      top: 164,
      width,
      height: 44,
      borderRadius: 8,
      background: lleno ? DEGRADADO : "#fff",
      border: lleno ? "none" : `1px solid ${AZUL}`,
      color: lleno ? "#fff" : AZUL,
      fontSize: 15,
      fontWeight: 600,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      filter: pulsado ? "brightness(0.9)" : "none",
    }}
  >
    {texto}
  </div>
);

const Modal: React.FC<{ o: number; exito: number; pulsado: boolean }> = ({ o, exito, pulsado }) => (
  <AbsoluteFill style={{ background: `rgba(16,24,40,${0.35 * o})` }}>
    <div
      style={{
        position: "absolute",
        left: 400,
        top: 230,
        width: 640,
        height: 660,
        borderRadius: 16,
        background: "#fff",
        opacity: o,
        transform: `scale(${0.96 + 0.04 * o})`,
        boxShadow: "0 20px 60px rgba(16,24,40,0.25)",
      }}
    >
      <div style={{ position: "absolute", left: 32, top: 28, fontSize: 24, fontWeight: 700, color: OSCURO }}>Crear campaña</div>
      <div style={{ position: "absolute", left: 32, top: 66, fontSize: 14, color: "#475467" }}>Los perfiles de esta lista se envían a una campaña de LinkedIn.</div>

      <div style={{ position: "absolute", left: 32, top: 112, fontSize: 13, fontWeight: 600, color: OSCURO }}>Destino</div>
      <div style={{ position: "absolute", left: 32, top: 136, width: 576, height: 52, borderRadius: 8, border: `1px solid ${AZUL}`, background: AZUL_CLARO, display: "flex", alignItems: "center", padding: "0 16px", gap: 12, fontSize: 16, fontWeight: 600, color: OSCURO }}>
        <div style={{ width: 28, height: 28, borderRadius: 6, background: "#0A66C2", color: "#fff", fontSize: 15, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>in</div>
        HeyReach · campañas en LinkedIn
        <div style={{ marginLeft: "auto" }}>
          <Tick color={AZUL} size={18} />
        </div>
      </div>

      <div style={{ position: "absolute", left: 32, top: 212, fontSize: 13, fontWeight: 600, color: OSCURO }}>Perfiles</div>
      <div style={{ position: "absolute", left: 32, top: 236, fontSize: 16, color: OSCURO }}>
        <b>22</b> de la lista <span style={{ color: GRIS_TEXTO }}>(los 20 primeros + 2 nuevos)</span>
      </div>

      <div style={{ position: "absolute", left: 32, top: 286, fontSize: 13, fontWeight: 600, color: OSCURO }}>Primer mensaje (lo escribe el agente)</div>
      <div style={{ position: "absolute", left: 32, top: 310, width: 576, height: 150, borderRadius: 8, border: "1px solid #CED4DA", padding: "14px 16px", fontSize: 16, lineHeight: "25px", color: "#344054" }}>
        {MENSAJE_CAMPANA}
      </div>

      <div
        style={{
          position: "absolute",
          left: 32,
          top: 596,
          width: 576,
          height: 48,
          borderRadius: 8,
          background: exito > 0 ? VERDE : DEGRADADO,
          color: "#fff",
          fontSize: 17,
          fontWeight: 700,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          filter: pulsado ? "brightness(0.9)" : "none",
        }}
      >
        {exito > 0 ? (
          <>
            <Tick color="#fff" size={18} /> Campaña creada · 22 perfiles enviados
          </>
        ) : (
          "Crear campaña"
        )}
      </div>

      <div
        style={{
          position: "absolute",
          left: 32,
          top: 484,
          width: 576,
          padding: "14px 16px",
          borderRadius: 8,
          background: VERDE_CLARO,
          fontSize: 15,
          lineHeight: "22px",
          color: "#2B8A3E",
          opacity: exito,
          transform: `translateY(${(1 - exito) * 8}px)`,
        }}
      >
        Los mensajes salen solos. Tú entras cuando alguien responde con interés.
      </div>
    </div>
  </AbsoluteFill>
);

export const MockResultados: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cx = interpolate(frame, RUTA.map((r) => r[0] * fps), RUTA.map((r) => r[1]), { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cy = interpolate(frame, RUTA.map((r) => r[0] * fps), RUTA.map((r) => r[2]), { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const clicks = [T2.clickPerfil, ...T2.likes, T2.clickMas, T2.clickCampana, T2.clickCrear];
  const ultimoClick = clicks.filter((c) => frame >= c * fps).pop();
  const click = ultimoClick === undefined ? 0 : entre(frame, ultimoClick, ultimoClick + 0.4, fps);
  const pulsadoEn = (t: number) => frame >= t * fps && frame < t * fps + 5;

  const detalle = frame >= T2.clickPerfil * fps && frame < T2.cierraDetalle * fps;
  const oDetalle = Math.min(entre(frame, T2.clickPerfil, T2.clickPerfil + 0.35, fps), 1 - entre(frame, T2.cierraDetalle - 0.3, T2.cierraDetalle, fps));
  const marcados = T2.likes.filter((t) => frame >= t * fps).length;
  const buscandoMas = frame >= T2.clickMas * fps;
  const brillo = -20 + (((frame - T2.clickMas * fps) / fps) * 90) % 140;
  const modal = entre(frame, T2.clickCampana, T2.clickCampana + 0.35, fps);
  const exito = entre(frame, T2.exito, T2.exito + 0.4, fps);

  const mensaje = !buscandoMas
    ? "Ya tienes los primeros 20 resultados. Marca los que te encajen y busco más como esos."
    : frame < T2.nuevos[0] * fps
      ? "Buscando perfiles parecidos a los 3 que has marcado…"
      : "He encontrado más perfiles parecidos a los que marcaste. Los tienes arriba del todo.";

  // Cuando llegan los nuevos, se colocan arriba y empujan al resto
  const nuevosVisibles = NUEVOS.filter((_, i) => frame >= T2.nuevos[i] * fps).length;
  const esperandoNuevos = buscandoMas && nuevosVisibles < NUEVOS.length;
  const lista: { p: Perfil; nuevo: boolean; aparece: number }[] = [
    ...NUEVOS.slice(0, nuevosVisibles).map((p, i) => ({ p, nuevo: true, aparece: T2.nuevos[i] })),
    ...PERFILES.map((p, i) => ({ p, nuevo: false, aparece: T2.tarjetas[i] })),
  ];

  return (
    <AbsoluteFill style={{ fontFamily: FUENTE, background: "#fff" }}>
      <Circulos />
      <Cabecera />

      <div style={{ position: "absolute", left: 76, top: 80, width: 852, height: 64, borderRadius: 8, background: AZUL_CLARO, padding: "10px 18px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: "#000" }}>Agent</div>
        <div style={{ fontSize: 14, lineHeight: "21px", color: "#000" }}>{mensaje}</div>
      </div>

      <div style={{ position: "absolute", left: 76, top: 176, fontSize: 16, color: OSCURO }}>
        <b>{20 + nuevosVisibles}</b> resultados
        {marcados > 0 && <span style={{ color: AZUL, fontWeight: 600 }}> · {marcados} marcados</span>}
      </div>
      <Boton left={520} width={210} texto="Buscar más como estos" lleno={false} pulsado={pulsadoEn(T2.clickMas)} />
      <Boton left={742} width={186} texto="Crear campaña" lleno pulsado={pulsadoEn(T2.clickCampana)} />

      {esperandoNuevos && <Esqueleto top={228} brillo={brillo} />}
      {lista.map(({ p, nuevo, aparece }, i) => {
        const fila = i + (esperandoNuevos ? 1 : 0);
        const indicePerfil = PERFILES.indexOf(p);
        return (
          <Tarjeta
            key={p.nombre}
            p={p}
            top={228 + fila * 176}
            o={entre(frame, aparece, aparece + 0.35, fps)}
            like={indicePerfil >= 0 && indicePerfil < marcados}
            seleccionada={detalle && indicePerfil === 0}
            nuevo={nuevo}
          />
        );
      })}

      {detalle ? <PanelDetalle o={oDetalle} frame={frame} fps={fps} /> : <PanelCriterios />}

      {modal > 0 && <Modal o={modal} exito={exito} pulsado={pulsadoEn(T2.clickCrear)} />}

      {frame >= 3 * fps && frame < 26.5 * fps && <Cursor x={cx} y={cy} click={click} />}
    </AbsoluteFill>
  );
};
