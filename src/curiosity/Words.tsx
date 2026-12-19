import { Easing, interpolate, useCurrentFrame } from "remotion";
import type { Word } from "./types";
import { fontFamily } from "./fonts";

// Texto que aparece palabra por palabra al ritmo de la voz.
// La palabra que se está diciendo se resalta.
export const Words: React.FC<{
  words: Word[];
  fontSize: number;
  color: string;
  highlight: string;
  weight?: number;
  maxWidth?: number;
}> = ({ words, fontSize, color, highlight, weight = 900, maxWidth = 900 }) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        columnGap: fontSize * 0.34,
        rowGap: fontSize * 0.08,
        maxWidth,
        fontFamily,
        fontWeight: weight,
        fontSize,
        lineHeight: 1.12,
        textAlign: "center",
      }}
    >
      {words.map((w, i) => {
        const end = Math.max(w.end, w.start + 4);
        const active = frame >= w.start && frame < end + 2;
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              color: active ? highlight : color,
              opacity: interpolate(frame, [w.start - 2, w.start + 1], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              scale: interpolate(
                frame,
                [w.start - 2, w.start + 3, end, end + 3],
                [0.5, active ? 1.06 : 1, active ? 1.06 : 1, 1],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.out(Easing.back(2)),
                },
              ),
              textShadow:
                "0 6px 0 #000000aa, 0 0 24px #00000099, -3px -3px 0 #000, 3px -3px 0 #000, -3px 3px 0 #000, 3px 3px 0 #000",
            }}
          >
            {w.text}
          </span>
        );
      })}
    </div>
  );
};
