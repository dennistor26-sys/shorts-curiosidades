import { AbsoluteFill, useCurrentFrame } from "remotion";

type Props = {
  readonly accent: string;
};

// Fondo decorativo continuo: dos manchas de luz que se mueven despacio.
// Se calcula por fotograma, así que no es editable en Studio.
export const Background: React.FC<Props> = ({ accent }) => {
  const frame = useCurrentFrame();
  const t = frame / 30;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0d17", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          width: 1100,
          height: 1100,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accent}55 0%, transparent 65%)`,
          left: -300 + Math.sin(t * 0.4) * 120,
          top: -200 + Math.cos(t * 0.3) * 160,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 1200,
          height: 1200,
          borderRadius: "50%",
          background: "radial-gradient(circle, #ffffff14 0%, transparent 60%)",
          right: -400 + Math.cos(t * 0.35) * 140,
          bottom: -300 + Math.sin(t * 0.25) * 180,
        }}
      />
    </AbsoluteFill>
  );
};
