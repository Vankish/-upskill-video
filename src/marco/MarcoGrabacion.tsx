import {
  AbsoluteFill,
  CalculateMetadataFunction,
  Easing,
  OffthreadVideo,
  Sequence,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import { MOCK_ALTO, MOCK_ANCHO, MockWeb } from "./MockWeb";
import { MockResultados } from "./MockResultados";
import { MockCampana } from "./MockCampana";
import { MockEstrategias } from "./MockEstrategias";
import { MockSaber } from "./MockSaber";
import type { Cierre, MarcoProps, Maqueta } from "./tipos";
import { ProveedorContenido, type Variante } from "./contenido";
import { CH, CW, FPS, VENTANA } from "./layout";
import { AZUL, AZUL_CLARO, BORDE, DEGRADADO, FUENTE, OSCURO } from "./estilo";

// Marco para posts de LinkedIn (4:5): la grabación real va dentro de una ventana
// y encima se animan cámara (zoom/encuadre), resaltados, difuminados y rótulos.


const duracionContenido = (p: MarcoProps) =>
  p.video && p.tramos.length > 0
    ? p.tramos.reduce((s, t) => s + (t.hasta - t.desde) / t.velocidad, 0)
    : p.duracionSinVideo;

export const calcularDuracion: CalculateMetadataFunction<MarcoProps> = ({ props }) => ({
  durationInFrames: Math.ceil((duracionContenido(props) + (props.cierre?.segundos ?? 0)) * FPS),
});

// Pantalla final: logo de Upskill + invitación + web, sobre el mismo fondo
const PantallaCierre: React.FC<{ c: Cierre; desde: number }> = ({ c, desde }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = frame - desde * fps;
  if (f < 0) return null;
  const paso = (retraso: number) => spring({ frame: f - retraso * fps, fps, config: { damping: 200 }, durationInFrames: 18 });
  const logo = paso(0.15);
  const frase = paso(0.5);
  const llamada = paso(0.85);
  const web = paso(1.1);
  const sube = (a: number) => ({ opacity: a, transform: `translateY(${(1 - a) * 24}px)` });
  return (
    <AbsoluteFill style={{ fontFamily: FUENTE, alignItems: "center", justifyContent: "center", flexDirection: "column", textAlign: "center", padding: "0 110px" }}>
      <Img src={staticFile("Logo upskill.png")} style={{ width: 360, opacity: logo, transform: `scale(${0.9 + 0.1 * logo})` }} />
      <div style={{ marginTop: 90, fontSize: 60, fontWeight: 700, lineHeight: 1.15, color: OSCURO, ...sube(frase) }}>{c.frase}</div>
      <div style={{ marginTop: 50, padding: "22px 44px", borderRadius: 999, background: DEGRADADO, color: "#fff", fontSize: 36, fontWeight: 600, boxShadow: "0 20px 50px rgba(87,63,255,0.25)", ...sube(llamada) }}>
        {c.llamada}
      </div>
      {c.web && <div style={{ marginTop: 44, fontSize: 30, fontWeight: 500, color: AZUL, ...sube(web) }}>{c.web}</div>}
    </AbsoluteFill>
  );
};

const Replica: React.FC<{ maqueta?: Maqueta; contenido?: Variante }> = ({ maqueta, contenido }) => (
  <ProveedorContenido variante={contenido}>
    {maqueta === "resultados" ? <MockResultados /> : maqueta === "campana" ? <MockCampana /> : maqueta === "estrategias" ? <MockEstrategias /> : maqueta === "saber" ? <MockSaber /> : <MockWeb />}
  </ProveedorContenido>
);

const ventanaTemporal = (frame: number, desde: number, hasta: number, fps: number) =>
  interpolate(
    frame,
    [desde * fps, desde * fps + 8, hasta * fps - 8, hasta * fps],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

const Fondo: React.FC = () => (
  <AbsoluteFill style={{ background: "#fff", overflow: "hidden" }}>
    {[1500, 1100, 720].map((d) => (
      <div
        key={d}
        style={{
          position: "absolute",
          left: 540 - d / 2,
          top: 720 - d / 2,
          width: d,
          height: d,
          borderRadius: "50%",
          background: "#fff",
          boxShadow: "0 0 90px rgba(34,139,230,0.13)",
        }}
      />
    ))}
    <div style={{ position: "absolute", left: 40, top: 560, width: 50, height: 50, borderRadius: 25, background: "radial-gradient(circle at 35% 35%, #EAF4FF, #CFE5FF)" }} />
    <div style={{ position: "absolute", right: -30, top: 1290, width: 120, height: 120, borderRadius: 60, background: "radial-gradient(circle at 35% 35%, #EAF4FF, #CFE5FF)" }} />
  </AbsoluteFill>
);

// Etiqueta de la serie + texto de apoyo que va cambiando con cada paso
const Cabecera: React.FC<Pick<MarcoProps, "etiqueta" | "titulo" | "rotulos" | "etiquetas">> = ({ etiqueta: fija, titulo, rotulos, etiquetas }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entrada = spring({ frame, fps, config: { damping: 200 } });
  const etiquetaActual = etiquetas ? [...etiquetas].reverse().find((r) => frame >= r.desde * fps) : undefined;
  const etiqueta = etiquetaActual?.texto ?? fija;

  const actual = [...rotulos].reverse().find((r) => frame >= r.desde * fps);
  const texto = actual?.texto ?? titulo;
  const inicio = actual ? actual.desde * fps : 0;
  const entra = spring({ frame: frame - inicio, fps, config: { damping: 200 }, durationInFrames: 14 });
  const siguiente = rotulos.find((r) => r.desde * fps > frame);
  const sale = siguiente
    ? interpolate(frame, [siguiente.desde * fps - 6, siguiente.desde * fps], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : 1;

  return (
    <div style={{ position: "absolute", top: 70, left: 70, right: 70, fontFamily: FUENTE }}>
      <div
        style={{
          display: "inline-block",
          padding: "10px 22px",
          borderRadius: 8,
          background: AZUL_CLARO,
          color: AZUL,
          fontSize: 22,
          fontWeight: 600,
          letterSpacing: 1.5,
          opacity: entrada,
        }}
      >
        {etiqueta}
      </div>
      <div
        style={{
          marginTop: 20,
          height: 124,
          fontSize: 52,
          fontWeight: 700,
          lineHeight: 1.15,
          color: OSCURO,
          opacity: Math.min(entra, sale),
          transform: `translateY(${(1 - entra) * 24 - (1 - sale) * 12}px)`,
        }}
      >
        {texto}
      </div>
    </div>
  );
};

const Pantalla: React.FC<MarcoProps> = (p) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const vw = p.video ? p.videoAncho : MOCK_ANCHO;
  const vh = p.video ? p.videoAlto : MOCK_ALTO;

  // Cámara
  const puntos = p.camara.length > 0 ? p.camara : [{ t: 0, x: 50, y: 50, zoom: 1 }];
  const valor = (k: "x" | "y" | "zoom") =>
    puntos.length === 1
      ? puntos[0][k]
      : interpolate(
          frame,
          puntos.map((c) => c.t * fps),
          puntos.map((c) => c[k]),
          {
            easing: Easing.inOut(Easing.cubic),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          },
        );
  // zoom < 1 permite ver la página entera; el sobrante queda en blanco y centrado
  const escala = Math.max(CW / vw, CH / vh) * valor("zoom");
  const encuadre = (centro: number, lado: number, ventana: number) =>
    lado * escala <= ventana
      ? (ventana - lado * escala) / 2
      : Math.min(0, Math.max(ventana - lado * escala, ventana / 2 - (centro / 100) * lado * escala));
  const left = encuadre(valor("x"), vw, CW);
  const top = encuadre(valor("y"), vh, CH);

  let acumulado = 0;
  const secuencias = p.video
    ? p.tramos.map((t, i) => {
        const dur = Math.round(((t.hasta - t.desde) / t.velocidad) * fps);
        const desde = acumulado;
        acumulado += dur;
        const ultimo = i === p.tramos.length - 1;
        return (
          <Sequence key={i} from={desde} durationInFrames={ultimo ? dur + fps : dur}>
            <OffthreadVideo
              src={staticFile(p.video!)}
              trimBefore={Math.round(t.desde * fps)}
              playbackRate={t.velocidad}
              muted
              style={{ width: vw, height: vh }}
            />
          </Sequence>
        );
      })
    : null;

  return (
    <div
      style={{
        position: "absolute",
        left: VENTANA.left,
        top: VENTANA.top,
        width: VENTANA.width,
        height: VENTANA.height,
        borderRadius: 22,
        padding: 3,
        background: DEGRADADO,
        boxShadow: "0 30px 80px rgba(34,139,230,0.22)",
      }}
    >
      <div style={{ borderRadius: 19, overflow: "hidden", background: "#fff", width: CW, height: VENTANA.height - 6 }}>
      <div
        style={{
          height: VENTANA.barra,
          background: "#fff",
          borderBottom: `1px solid ${BORDE}`,
          display: "flex",
          alignItems: "center",
          paddingLeft: 24,
        }}
      >
        <div style={{ display: "flex", gap: 8, marginRight: 18 }}>
          {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
            <div key={c} style={{ width: 12, height: 12, borderRadius: 6, background: c }} />
          ))}
        </div>
        <div
          style={{
            flex: 1,
            marginRight: 24,
            height: 32,
            borderRadius: 8,
            background: "#F2F4F7",
            display: "flex",
            alignItems: "center",
            paddingLeft: 14,
            fontFamily: FUENTE,
            fontSize: 17,
            color: "#475467",
          }}
        >
          connectupskill.com/candidate-discovery
        </div>
      </div>

      <div style={{ position: "relative", width: CW, height: CH, overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            width: vw,
            height: vh,
            transformOrigin: "0 0",
            transform: `translate(${left}px, ${top}px) scale(${escala})`,
          }}
        >
          {secuencias ??
            (p.escenas ? (
              p.escenas.map((e, i) => (
                <Sequence key={`e${i}`} from={Math.round(e.desde * fps)} durationInFrames={Math.round((e.hasta - e.desde) * fps)}>
                  <AbsoluteFill style={{ opacity: ventanaTemporal(frame, e.desde, e.hasta, fps) }}>
                    <Sequence from={-Math.round(e.inicio * fps)}>
                      <Replica maqueta={e.maqueta} contenido={e.contenido} />
                    </Sequence>
                  </AbsoluteFill>
                </Sequence>
              ))
            ) : (
              <Replica maqueta={p.maqueta} />
            ))}

          {p.difuminados.map((d, i) => {
            const opacidad =
              d.desde !== undefined && d.hasta !== undefined
                ? ventanaTemporal(frame, d.desde, d.hasta, fps)
                : 1;
            return (
              <div
                key={`d${i}`}
                style={{
                  position: "absolute",
                  left: `${d.x}%`,
                  top: `${d.y}%`,
                  width: `${d.ancho}%`,
                  height: `${d.alto}%`,
                  opacity: opacidad,
                  backdropFilter: `blur(${12 / escala}px)`,
                  background: "rgba(255,255,255,0.25)",
                  borderRadius: 10 / escala,
                }}
              />
            );
          })}

          {p.resaltados.map((r, i) => {
            const o = ventanaTemporal(frame, r.desde, r.hasta, fps);
            return (
              <div
                key={`r${i}`}
                style={{
                  position: "absolute",
                  left: `${r.x}%`,
                  top: `${r.y}%`,
                  width: `${r.ancho}%`,
                  height: `${r.alto}%`,
                  opacity: o,
                  border: `${5 / escala}px solid ${AZUL}`,
                  borderRadius: 16 / escala,
                  boxShadow: `0 0 0 ${4000 / escala}px rgba(15,23,42,${0.35 * o})`,
                }}
              />
            );
          })}
        </div>
      </div>
      </div>
    </div>
  );
};

const Sonido: React.FC<Pick<MarcoProps, "musica" | "volumenMusica" | "efectos" | "volumenEfectos">> = ({ musica, volumenMusica, efectos, volumenEfectos }) => {
  const { fps, durationInFrames } = useVideoConfig();
  return (
    <>
      {musica && (
        <Audio
          src={staticFile(musica)}
          volume={(f) =>
            volumenMusica *
            interpolate(f, [0, fps, durationInFrames - 2 * fps, durationInFrames - 1], [0, 1, 1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      )}
      {efectos.map((e, i) => (
        <Sequence key={i} from={Math.round(e.t * fps)} durationInFrames={Math.max(1, Math.round((e.duracion ?? 2) * fps))}>
          <Audio src={staticFile(e.archivo)} volume={e.volumen * volumenEfectos} loop={e.duracion !== undefined} />
        </Sequence>
      ))}
    </>
  );
};

export const MarcoGrabacion: React.FC<MarcoProps> = (p) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fin = duracionContenido(p);
  // al llegar al cierre, cabecera y ventana se van hacia arriba y se desvanecen
  const sale = p.cierre ? interpolate(frame, [fin * fps, fin * fps + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.cubic) }) : 0;
  return (
    <AbsoluteFill>
      <Sonido musica={p.musica} volumenMusica={p.volumenMusica} efectos={p.efectos} volumenEfectos={p.volumenEfectos} />
      <Fondo />
      {sale < 1 && (
        <AbsoluteFill style={{ opacity: 1 - sale, transform: `translateY(${-60 * sale}px) scale(${1 - 0.04 * sale})` }}>
          <Cabecera etiqueta={p.etiqueta} titulo={p.titulo} rotulos={p.rotulos} etiquetas={p.etiquetas} />
          <Pantalla {...p} />
        </AbsoluteFill>
      )}
      {p.cierre && <PantallaCierre c={p.cierre} desde={fin} />}
    </AbsoluteFill>
  );
};
