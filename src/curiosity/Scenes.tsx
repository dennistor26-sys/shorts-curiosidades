import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { emojiFont, fontFamily } from "./fonts";
import type { CtaSceneData, FactSceneData, HookSceneData } from "./types";
import { Words } from "./Words";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const HIGHLIGHT = "#ffe600";

// Acercamiento rápido al entrar en cada escena.
const Punch: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        scale: interpolate(frame, [0, 10], [1.15, 1], {
          ...clamp,
          easing: Easing.out(Easing.cubic),
        }),
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

const BigEmoji: React.FC<{
  emoji: string;
  size: number;
  accent: string;
  delay: number;
}> = ({ emoji, size, accent, delay }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "relative",
        width: size * 1.5,
        height: size * 1.3,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: size * 1.35,
          height: size * 1.35,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accent}aa 0%, ${accent}00 70%)`,
          scale: 0.9 + Math.sin(frame / 8) * 0.08,
        }}
      />
      <div
        style={{
          fontFamily: emojiFont,
          fontSize: size,
          lineHeight: 1,
          scale: interpolate(frame, [delay, delay + 12], [0, 1], {
            ...clamp,
            easing: Easing.out(Easing.back(2.5)),
          }),
          rotate: `${Math.sin(frame / 10) * 6}deg`,
          translate: `0px ${Math.sin(frame / 12) * 14}px`,
          filter: "drop-shadow(0 20px 30px #00000088)",
        }}
      >
        {emoji}
      </div>
    </div>
  );
};

export const HookScene: React.FC<{
  scene: HookSceneData;
  accent: string;
  accent2: string;
}> = ({ scene, accent, accent2 }) => {
  const frame = useCurrentFrame();
  return (
    <Punch>
      <AbsoluteFill
        style={{
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "100px 70px 420px",
        }}
      >
        <BigEmoji emoji={scene.emoji} size={300} accent={accent} delay={0} />
        <div
          style={{
            fontFamily,
            fontWeight: 900,
            fontSize: 58,
            color: "#07031a",
            backgroundColor: HIGHLIGHT,
            padding: "10px 34px",
            borderRadius: 18,
            textTransform: "uppercase",
            marginTop: 30,
            rotate: "-3deg",
            scale: interpolate(frame, [3, 10], [0, 1], {
              ...clamp,
              easing: Easing.out(Easing.back(3)),
            }),
          }}
        >
          {scene.kicker}
        </div>
        <div
          style={{
            fontFamily,
            fontWeight: 900,
            fontSize: 132,
            lineHeight: 1,
            textTransform: "uppercase",
            textAlign: "center",
            marginTop: 26,
            background: `linear-gradient(90deg, ${accent}, ${accent2})`,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            filter: "drop-shadow(0 8px 0 #000) drop-shadow(0 0 30px #00000099)",
            scale: interpolate(frame, [6, 16], [2.2, 1], {
              ...clamp,
              easing: Easing.out(Easing.cubic),
            }),
            opacity: interpolate(frame, [6, 10], [0, 1], clamp),
          }}
        >
          {scene.title}
        </div>
        <div style={{ marginTop: 70 }}>
          <Words
            words={scene.voice.words}
            fontSize={66}
            color="white"
            highlight={HIGHLIGHT}
          />
        </div>
      </AbsoluteFill>
    </Punch>
  );
};

export const FactScene: React.FC<{
  scene: FactSceneData;
  accent: string;
  accent2: string;
}> = ({ scene, accent, accent2 }) => {
  const frame = useCurrentFrame();
  return (
    <Punch>
      <AbsoluteFill
        style={{
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "100px 70px 380px",
        }}
      >
        <div
          style={{
            fontFamily,
            fontWeight: 900,
            fontSize: 96,
            lineHeight: 1,
            color: "white",
            background: `linear-gradient(135deg, ${accent}, ${accent2})`,
            borderRadius: 34,
            padding: "22px 46px",
            border: "6px solid white",
            boxShadow: `0 12px 0 #000000aa, 0 0 60px ${accent}`,
            marginBottom: 40,
            rotate: interpolate(frame, [0, 10], ["-25deg", "-5deg"], {
              ...clamp,
              easing: Easing.out(Easing.back(3)),
            }),
            scale: interpolate(frame, [0, 10], [0, 1], {
              ...clamp,
              easing: Easing.out(Easing.back(3)),
            }),
          }}
        >
          #{scene.n}
        </div>
        <Words
          words={scene.headline}
          fontSize={98}
          color="white"
          highlight={HIGHLIGHT}
        />
        <BigEmoji emoji={scene.emoji} size={290} accent={accent} delay={4} />
        <Words
          words={scene.detail}
          fontSize={60}
          weight={800}
          color="#f1f1f7"
          highlight={HIGHLIGHT}
          maxWidth={860}
        />
      </AbsoluteFill>
    </Punch>
  );
};

export const CtaScene: React.FC<{
  scene: CtaSceneData;
  accent: string;
  accent2: string;
}> = ({ scene, accent }) => {
  const frame = useCurrentFrame();
  const click = 34;
  const subscribed = frame >= click;
  return (
    <Punch>
      <AbsoluteFill
        style={{
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "100px 70px 420px",
        }}
      >
        <Words
          words={scene.voice.words.slice(0, scene.question.split(" ").length)}
          fontSize={104}
          color="white"
          highlight={HIGHLIGHT}
        />
        <div
          style={{
            fontFamily: emojiFont,
            fontSize: 150,
            marginTop: 60,
            rotate: `${Math.sin(frame / 2.5) * (subscribed ? 18 : 4)}deg`,
            transformOrigin: "50% 10%",
          }}
        >
          🔔
        </div>
        <div style={{ position: "relative", marginTop: 40 }}>
          <div
            style={{
              fontFamily,
              fontWeight: 900,
              fontSize: 66,
              color: "white",
              backgroundColor: subscribed ? "#3f3f46" : "#ff0033",
              borderRadius: 999,
              padding: "30px 70px",
              boxShadow: subscribed
                ? "none"
                : `0 0 70px #ff0033aa, 0 10px 0 #00000088`,
              scale: interpolate(
                frame,
                [0, 8, click - 2, click, click + 4],
                [0, 1, 1, 0.9, 1],
                { ...clamp, easing: Easing.out(Easing.back(2)) },
              ),
            }}
          >
            {subscribed ? "SUSCRITO ✓" : "SUSCRÍBETE"}
          </div>
          <div
            style={{
              position: "absolute",
              fontFamily: emojiFont,
              fontSize: 120,
              right: -20,
              bottom: -110,
              translate: interpolate(
                frame,
                [10, click - 2],
                ["260px 260px", "0px 0px"],
                {
                  ...clamp,
                  easing: Easing.inOut(Easing.cubic),
                },
              ),
              scale: interpolate(
                frame,
                [click - 2, click, click + 4],
                [1, 0.8, 1],
                clamp,
              ),
            }}
          >
            👆
          </div>
        </div>
        <div
          style={{
            fontFamily,
            fontWeight: 800,
            fontSize: 50,
            color: "#f1f1f7",
            marginTop: 140,
            textAlign: "center",
            opacity: interpolate(frame, [click, click + 8], [0, 1], clamp),
            textShadow: "0 4px 0 #000",
          }}
        >
          Una curiosidad nueva <span style={{ color: accent }}>cada día</span>
        </div>
      </AbsoluteFill>
    </Punch>
  );
};
