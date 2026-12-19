// Archivo generado por scripts/build-shorts.py. Edita los textos allí.
import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { staticFile, Track } from "remotion";
import { Background } from "../scenes/Background";
import { CtaScene } from "../scenes/CtaScene";
import { FactScene } from "../scenes/FactScene";
import { HookScene } from "../scenes/HookScene";
import { ProgressBar } from "../scenes/ProgressBar";

export const ShortAnimales = () => {
  return (
    <>
      <Background accent="#22d3a6" />
      <TransitionSeries>
        <TransitionSeries.Sequence name="Gancho" durationInFrames={133}>
          <HookScene
            name="Gancho"
            kicker="3 datos sobre"
            title="animales"
            subtitle="que parecen inventados (pero son reales)"
            accent="#22d3a6"
            style={{
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: "120px 90px",
            }}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 15 })}
        />
        <TransitionSeries.Sequence name="Dato 1" durationInFrames={280}>
          <FactScene
            name="Dato 1"
            number="#1"
            headline="Los pulpos tienen tres corazones"
            detail="Dos bombean sangre a las branquias y el tercero al resto del cuerpo. Y su sangre es azul."
            accent="#22d3a6"
            detailFrom={93}
            style={{
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: "120px 90px",
            }}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 15 })}
        />
        <TransitionSeries.Sequence name="Dato 2" durationInFrames={255}>
          <FactScene
            name="Dato 2"
            number="#2"
            headline="Las nutrias marinas duermen de la mano"
            detail="Se agarran entre ellas mientras flotan para que la corriente no las separe."
            accent="#22d3a6"
            detailFrom={108}
            style={{
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: "120px 90px",
            }}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 15 })}
        />
        <TransitionSeries.Sequence name="Dato 3" durationInFrames={280}>
          <FactScene
            name="Dato 3"
            number="#3"
            headline="Los flamencos no nacen rosas"
            detail="Nacen grises. El color rosa viene de los pigmentos de las algas y los crustáceos que comen."
            accent="#22d3a6"
            detailFrom={103}
            style={{
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: "120px 90px",
            }}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 15 })}
        />
        <TransitionSeries.Sequence name="Cierre" durationInFrames={202}>
          <CtaScene
            name="Cierre"
            question="¿Cuál te sorprendió más?"
            accent="#22d3a6"
            style={{
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: "120px 90px",
            }}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
      <Track name="Voz">
        <Audio
          name="Voz gancho"
          src={staticFile("audio/voz/animales-gancho.wav")}
          from={8}
          volume={0.72}
        />
        <Audio
          name="Voz dato 1"
          src={staticFile("audio/voz/animales-dato1-a.wav")}
          from={126}
          volume={0.72}
        />
        <Audio
          name="Voz explicación 1"
          src={staticFile("audio/voz/animales-dato1-b.wav")}
          from={211}
          volume={0.72}
        />
        <Audio
          name="Voz dato 2"
          src={staticFile("audio/voz/animales-dato2-a.wav")}
          from={391}
          volume={0.72}
        />
        <Audio
          name="Voz explicación 2"
          src={staticFile("audio/voz/animales-dato2-b.wav")}
          from={491}
          volume={0.72}
        />
        <Audio
          name="Voz dato 3"
          src={staticFile("audio/voz/animales-dato3-a.wav")}
          from={631}
          volume={0.72}
        />
        <Audio
          name="Voz explicación 3"
          src={staticFile("audio/voz/animales-dato3-b.wav")}
          from={726}
          volume={0.72}
        />
        <Audio
          name="Voz cierre"
          src={staticFile("audio/voz/animales-cierre.wav")}
          from={896}
          volume={0.72}
        />
      </Track>
      <Track name="Música">
        <Audio
          name="Música de fondo"
          src={staticFile("audio/music-animales.wav")}
          volume={0.18}
        />
      </Track>
      <Track name="Transiciones">
        <Audio
          name="Whoosh 1"
          src={staticFile("audio/whoosh.wav")}
          from={108}
          volume={0.4}
        />
        <Audio
          name="Whoosh 2"
          src={staticFile("audio/whoosh.wav")}
          from={373}
          volume={0.4}
        />
        <Audio
          name="Whoosh 3"
          src={staticFile("audio/whoosh.wav")}
          from={613}
          volume={0.4}
        />
        <Audio
          name="Whoosh 4"
          src={staticFile("audio/whoosh.wav")}
          from={878}
          volume={0.4}
        />
      </Track>
      <Track name="Efectos">
        <Audio
          name="Pop título"
          src={staticFile("audio/pop.wav")}
          from={8}
          volume={0.5}
        />
        <Audio
          name="Pop dato 1"
          src={staticFile("audio/pop.wav")}
          from={124}
          volume={0.5}
        />
        <Audio
          name="Pop dato 2"
          src={staticFile("audio/pop.wav")}
          from={389}
          volume={0.5}
        />
        <Audio
          name="Pop dato 3"
          src={staticFile("audio/pop.wav")}
          from={629}
          volume={0.5}
        />
        <Audio
          name="Ding suscribirse"
          src={staticFile("audio/ding.wav")}
          from={912}
          volume={0.5}
        />
      </Track>
      <ProgressBar accent="#22d3a6" />
    </>
  );
};
