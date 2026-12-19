import {
  AbsoluteFill,
  random,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const PARTICLES = new Array(36).fill(true).map((_, i) => ({
  x: random(`x${i}`) * 1080,
  y: random(`y${i}`) * 1920,
  size: 6 + random(`s${i}`) * 18,
  speed: 0.6 + random(`v${i}`) * 1.8,
  alpha: 0.15 + random(`a${i}`) * 0.4,
}));

// Fondo animado: degradado de color, rayos girando y partículas que suben.
export const Background: React.FC<{ accent: string; accent2: string }> = ({
  accent,
  accent2,
}) => {
  const frame = useCurrentFrame();
  const { height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#07031a", overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          background: `linear-gradient(170deg, ${accent}55 0%, #07031a 45%, ${accent2}55 100%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -900,
          top: -500,
          width: 2880,
          height: 2880,
          background: `repeating-conic-gradient(from 0deg, #ffffff0d 0deg 7deg, transparent 7deg 18deg)`,
          rotate: `${frame * 0.25}deg`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 540 - 650 + Math.sin(frame / 40) * 80,
          top: 760 - 650 + Math.cos(frame / 50) * 80,
          width: 1300,
          height: 1300,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accent}66 0%, transparent 62%)`,
        }}
      />
      {PARTICLES.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: p.x + Math.sin((frame + i * 20) / 30) * 20,
            top: (((p.y - frame * p.speed * 2) % height) + height) % height,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            backgroundColor: i % 2 ? accent : accent2,
            opacity: p.alpha,
            boxShadow: `0 0 ${p.size}px ${i % 2 ? accent : accent2}`,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};
