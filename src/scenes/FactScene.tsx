import {
  Easing,
  interpolate,
  Interactive,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import "../fonts";

type Props = {
  readonly number: string;
  readonly headline: string;
  readonly detail: string;
  readonly accent: string;
  // Fotograma en el que aparece la explicación (sincronizado con la voz).
  readonly detailFrom: number;
};

const FactSceneInner: React.FC<Props> = ({
  number,
  headline,
  detail,
  accent,
  detailFrom,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <>
      <Interactive.Div
        name="Número"
        style={{
          fontFamily: "Montserrat",
          fontWeight: 900,
          fontSize: 120,
          lineHeight: 1,
          color: "#0b0d17",
          backgroundColor: accent,
          borderRadius: 40,
          padding: "30px 60px",
          marginBottom: 70,
          rotate: interpolate(frame, [0, 0.6 * fps], ["-12deg", "-4deg"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 10 }),
          }),
          scale: interpolate(frame, [0, 0.6 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 12 }),
            output: "perceptual-scale",
          }),
        }}
      >
        {number}
      </Interactive.Div>
      <Interactive.Div
        name="Dato"
        style={{
          fontFamily: "Montserrat",
          fontWeight: 900,
          fontSize: 92,
          lineHeight: 1.1,
          color: "white",
          textAlign: "center",
          maxWidth: 900,
          opacity: interpolate(frame, [0.4 * fps, 0.8 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(
            frame,
            [0.4 * fps, 1 * fps],
            ["0px 60px", "0px 0px"],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            },
          ),
        }}
      >
        {headline}
      </Interactive.Div>
      <Interactive.Div
        name="Explicación"
        style={{
          fontFamily: "Montserrat",
          fontWeight: 600,
          fontSize: 52,
          lineHeight: 1.3,
          color: "#d7dbe8",
          textAlign: "center",
          maxWidth: 880,
          marginTop: 60,
          opacity: interpolate(frame - detailFrom, [0, 0.4 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(
            frame - detailFrom,
            [0, 0.6 * fps],
            ["0px 40px", "0px 0px"],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            },
          ),
        }}
      >
        {detail}
      </Interactive.Div>
    </>
  );
};

export const FactScene = Interactive.create({
  Component: FactSceneInner,
  layout: "absolute-fill",
  schema: {
    number: { type: "string", default: "#1", description: "Número del dato" },
    headline: { type: "string", default: "", description: "Dato" },
    detail: { type: "string", default: "", description: "Explicación" },
    accent: {
      type: "color",
      default: "#7c5cff",
      description: "Color de acento",
    },
    detailFrom: {
      type: "number",
      default: 60,
      min: 0,
      step: 1,
      hiddenFromList: false,
      description: "Fotograma de la explicación",
    },
  },
});
