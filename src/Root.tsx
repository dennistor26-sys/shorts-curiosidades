import { Composition, Folder } from "remotion";
import { CuriosityShort } from "./curiosity/CuriosityShort";
import { shorts } from "./data";

// Cada Short se registra a partir de src/data/<id>.json (lo genera scripts/build.py).
// Se registran en bucle porque todos comparten la misma plantilla.
export const RemotionRoot: React.FC = () => {
  return (
    <Folder name="Shorts">
      {shorts.map((d) => (
        <Composition
          key={d.id}
          id={`Short-${d.id}`}
          component={CuriosityShort}
          durationInFrames={d.durationInFrames}
          fps={d.fps}
          width={1080}
          height={1920}
          defaultProps={{ data: d }}
        />
      ))}
    </Folder>
  );
};
