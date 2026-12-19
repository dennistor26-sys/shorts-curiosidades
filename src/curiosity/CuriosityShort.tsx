import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Background } from "./Background";
import { CtaScene, FactScene, HookScene } from "./Scenes";
import type { ShortData } from "./types";

// Este componente es una plantilla: el contenido viene de src/data/<id>.json,
// que genera scripts/build.py. Por eso las escenas no se editan en Studio.

const Flash: React.FC<{ at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "white",
        pointerEvents: "none",
        opacity: interpolate(frame, [at - 3, at, at + 7], [0, 0.55, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    />
  );
};

const ProgressBar: React.FC<{ accent: string; accent2: string }> = ({
  accent,
  accent2,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        height: 12,
        width: "100%",
        transformOrigin: "left center",
        scale: `${frame / (durationInFrames - 1)} 1`,
        background: `linear-gradient(90deg, ${accent}, ${accent2})`,
        boxShadow: `0 0 20px ${accent}`,
      }}
    />
  );
};

export const CuriosityShort: React.FC<{ data: ShortData }> = ({ data }) => {
  const { accent, accent2, transition } = data;
  const starts: number[] = [];
  let t = 0;
  for (const s of data.scenes) {
    starts.push(t);
    t += s.durationInFrames - transition;
  }

  return (
    <AbsoluteFill>
      <Background accent={accent} accent2={accent2} />
      <TransitionSeries>
        {data.scenes.flatMap((scene, i) => {
          const seq = (
            <TransitionSeries.Sequence
              key={`s${i}`}
              name={scene.type === "fact" ? `Dato ${scene.n}` : scene.type}
              durationInFrames={scene.durationInFrames}
            >
              {scene.type === "hook" ? (
                <HookScene scene={scene} accent={accent} accent2={accent2} />
              ) : scene.type === "fact" ? (
                <FactScene scene={scene} accent={accent} accent2={accent2} />
              ) : (
                <CtaScene scene={scene} accent={accent} accent2={accent2} />
              )}
            </TransitionSeries.Sequence>
          );
          if (i === 0) return [seq];
          return [
            <TransitionSeries.Transition
              key={`t${i}`}
              presentation={
                i % 2
                  ? slide({
                      direction: i % 4 === 1 ? "from-right" : "from-bottom",
                    })
                  : (wipe({
                      direction: "from-bottom",
                    }) as unknown as ReturnType<typeof slide>)
              }
              timing={linearTiming({ durationInFrames: transition })}
            />,
            seq,
          ];
        })}
      </TransitionSeries>
      {starts.slice(1).map((s, i) => (
        <Flash key={i} at={s} />
      ))}
      <ProgressBar accent={accent} accent2={accent2} />

      {data.scenes.flatMap((scene, i) =>
        (scene.type === "fact" ? scene.voices : [scene.voice]).map((v, j) => (
          <Sequence
            key={`v${i}-${j}`}
            from={starts[i] + v.from}
            layout="none"
            name="Voz"
          >
            <Audio src={staticFile(v.src)} volume={data.voiceVolume} />
          </Sequence>
        )),
      )}
      <Audio src={staticFile(data.music)} volume={0.16} name="Música" />
      {data.sfx.map((s, i) => (
        <Sequence key={`fx${i}`} from={s.from} layout="none" name="Efecto">
          <Audio src={staticFile(s.src)} volume={s.volume} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
