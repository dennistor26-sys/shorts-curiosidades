import {
  Easing,
  interpolate,
  Interactive,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import "../fonts";

type Props = {
  readonly question: string;
  readonly accent: string;
};

const CtaSceneInner: React.FC<Props> = ({ question, accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <>
      <Interactive.Div
        name="Pregunta"
        style={{
          fontFamily: "Montserrat",
          fontWeight: 900,
          fontSize: 96,
          lineHeight: 1.1,
          color: "white",
          textAlign: "center",
          maxWidth: 900,
          opacity: interpolate(frame, [0, 0.4 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {question}
      </Interactive.Div>
      <Interactive.Div
        name="Botón suscribirse"
        style={{
          fontFamily: "Montserrat",
          fontWeight: 800,
          fontSize: 60,
          color: "white",
          backgroundColor: "#e62117",
          borderRadius: 24,
          padding: "32px 64px",
          marginTop: 90,
          boxShadow: `0 0 80px ${accent}88`,
          scale: interpolate(
            frame,
            [0.6 * fps, 1 * fps, 1.6 * fps, 2 * fps],
            [0, 1, 1.08, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.42, 0, 0.58, 1),
              output: "perceptual-scale",
            },
          ),
        }}
      >
        SUSCRÍBETE
      </Interactive.Div>
      <Interactive.Div
        name="Texto final"
        style={{
          fontFamily: "Montserrat",
          fontWeight: 600,
          fontSize: 48,
          color: "#d7dbe8",
          textAlign: "center",
          marginTop: 50,
          opacity: interpolate(frame, [1 * fps, 1.4 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        para una curiosidad nueva cada día
      </Interactive.Div>
    </>
  );
};

export const CtaScene = Interactive.create({
  Component: CtaSceneInner,
  layout: "absolute-fill",
  schema: {
    question: {
      type: "string",
      default: "¿Cuál no sabías?",
      description: "Pregunta final",
    },
    accent: {
      type: "color",
      default: "#7c5cff",
      description: "Color de acento",
    },
  },
});
