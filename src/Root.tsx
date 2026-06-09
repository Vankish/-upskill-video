import "./index.css";
import { Composition } from "remotion";
import { MyComposition2 } from "./Composition2";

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
    </>
  );
};
