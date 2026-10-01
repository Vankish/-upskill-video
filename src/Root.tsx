import "./index.css";
import { Composition } from "remotion";
import { MyComposition2 } from "./Composition2";
import { MarcoGrabacion, calcularDuracion } from "./marco/MarcoGrabacion";
import { ALTO, ANCHO, FPS } from "./marco/layout";
import { post01 } from "./marco/posts/post01";
import { post02 } from "./marco/posts/post02";
import { post03 } from "./marco/posts/post03";
import { post04 } from "./marco/posts/post04";
import { post05 } from "./marco/posts/post05";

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
      <Composition
        id="Post02-LleganPerfiles"
        component={MarcoGrabacion}
        defaultProps={post02}
        calculateMetadata={calcularDuracion}
        durationInFrames={1}
        fps={FPS}
        width={ANCHO}
        height={ALTO}
      />
      <Composition
        id="Post03-Campana"
        component={MarcoGrabacion}
        defaultProps={post03}
        calculateMetadata={calcularDuracion}
        durationInFrames={1}
        fps={FPS}
        width={ANCHO}
        height={ALTO}
      />
      <Composition
        id="Post04-Resumen"
        component={MarcoGrabacion}
        defaultProps={post04}
        calculateMetadata={calcularDuracion}
        durationInFrames={1}
        fps={FPS}
        width={ANCHO}
        height={ALTO}
      />
      <Composition
        id="Post05-Clientes"
        component={MarcoGrabacion}
        defaultProps={post05}
        calculateMetadata={calcularDuracion}
        durationInFrames={1}
        fps={FPS}
        width={ANCHO}
        height={ALTO}
      />
    </>
  );
};
