import "./index.css";
import { Composition } from "remotion";
import { MyComposition2 } from "./Composition2";
import { MarcoGrabacion, calcularDuracion } from "./marco/MarcoGrabacion";
import { ALTO, ANCHO, FPS } from "./marco/layout";
import { post01 } from "./marco/posts/post01";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="UpskillV2"
        component={MyComposition2}
        durationInFrames={2107}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Post01-PedirBusqueda"
        component={MarcoGrabacion}
        defaultProps={post01}
        calculateMetadata={calcularDuracion}
        durationInFrames={1}
        fps={FPS}
        width={ANCHO}
        height={ALTO}
      />
    </>
  );
};
