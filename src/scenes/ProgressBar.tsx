import { useCurrentFrame, useVideoConfig } from "remotion";

type Props = {
  readonly accent: string;
};

// Barra de progreso inferior: ayuda a que la gente vea el Short hasta el final.
export const ProgressBar: React.FC<Props> = ({ accent }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        bottom: 0,
        height: 14,
        width: `${(frame / (durationInFrames - 1)) * 100}%`,
        backgroundColor: accent,
      }}
    />
  );
};
