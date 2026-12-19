import {
  Easing,
  interpolate,
  Interactive,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import "../fonts";

type Props = {
  readonly kicker: string;
  readonly title: string;
  readonly subtitle: string;
  readonly accent: string;
};

const HookSceneInner: React.FC<Props> = ({
  kicker,
  title,
  subtitle,
  accent,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <>
      <Interactive.Div
        name="Kicker"
        style={{
          fontFamily: "Montserrat",
          fontWeight: 800,
          fontSize: 64,
          color: "white",
          textTransform: "uppercase",
          letterSpacing: 4,
          opacity: interpolate(frame, [0, 0.4 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(
            frame,
            [0, 0.5 * fps],
            ["0px 40px", "0px 0px"],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            },
          ),
        }}
      >
        {kicker}
      </Interactive.Div>
      <Interactive.Div
        name="Título"
        style={{
          fontFamily: "Montserrat",
          fontWeight: 900,
          fontSize: 150,
          lineHeight: 1,
          color: accent,
          textTransform: "uppercase",
          textAlign: "center",
          margin: "24px 0",
          scale: interpolate(frame, [0.2 * fps, 0.9 * fps], [0.6, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 12 }),
            output: "perceptual-scale",
          }),
          opacity: interpolate(frame, [0.2 * fps, 0.5 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {title}
      </Interactive.Div>
      <Interactive.Div
        name="Subtítulo"
        style={{
          fontFamily: "Montserrat",
          fontWeight: 600,
          fontSize: 56,
          color: "#d7dbe8",
          textAlign: "center",
          maxWidth: 860,
          opacity: interpolate(frame, [0.8 * fps, 1.2 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {subtitle}
      </Interactive.Div>
    </>
  );
};

export const HookScene = Interactive.create({
  Component: HookSceneInner,
  layout: "absolute-fill",
  schema: {
    kicker: {
      type: "string",
      default: "3 datos sobre",
      description: "Texto superior",
    },
    title: { type: "string", default: "El espacio", description: "Título" },
    subtitle: { type: "string", default: "", description: "Subtítulo" },
    accent: {
      type: "color",
      default: "#7c5cff",
      description: "Color de acento",
    },
  },
});
