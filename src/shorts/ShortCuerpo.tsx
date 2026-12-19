// Archivo generado por scripts/build-shorts.py. Edita los textos allí.
import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { staticFile, Track } from "remotion";
import { Background } from "../scenes/Background";
import { CtaScene } from "../scenes/CtaScene";
import { FactScene } from "../scenes/FactScene";
import { HookScene } from "../scenes/HookScene";
import { ProgressBar } from "../scenes/ProgressBar";

export const ShortCuerpo = () => {
  return (
    <>
      <Background accent="#ffb020" />
      <TransitionSeries>
        <TransitionSeries.Sequence name="Gancho" durationInFrames={111}>
          <HookScene
            name="Gancho"
            kicker="3 datos sobre"
            title="tu cuerpo"
            subtitle="que nadie te contó en el colegio"
            accent="#ffb020"
            style={{
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: "120px 90px",
            }}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 15 })}
        />
        <TransitionSeries.Sequence name="Dato 1" durationInFrames={244}>
          <FactScene
            name="Dato 1"
            number="#1"
            headline="Naces con unos 300 huesos"
            detail="Muchos se van fusionando al crecer. De adulto te quedan 206."
            accent="#ffb020"
            detailFrom={94}
            style={{
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: "120px 90px",
            }}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 15 })}
        />
        <TransitionSeries.Sequence name="Dato 2" durationInFrames={255}>
          <FactScene
            name="Dato 2"
            number="#2"
            headline="Por la mañana eres más alto"
            detail="Durante el día los discos de la columna se comprimen. Puedes perder hasta un centímetro."
            accent="#ffb020"
            detailFrom={94}
            style={{
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: "120px 90px",
            }}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 15 })}
        />
        <TransitionSeries.Sequence name="Dato 3" durationInFrames={262}>
          <FactScene
            name="Dato 3"
            number="#3"
            headline="Tu hueso más pequeño mide 3 mm"
            detail="Es el estribo, está dentro del oído y ayuda a transmitir el sonido."
            accent="#ffb020"
            detailFrom={116}
            style={{
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: "120px 90px",
            }}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 15 })}
        />
        <TransitionSeries.Sequence name="Cierre" durationInFrames={207}>
          <CtaScene
            name="Cierre"
            question="¿Lo sabías?"
            accent="#ffb020"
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
          src={staticFile("audio/voz/cuerpo-gancho.wav")}
          from={8}
          volume={0.72}
        />
        <Audio
          name="Voz dato 1"
          src={staticFile("audio/voz/cuerpo-dato1-a.wav")}
          from={104}
          volume={0.72}
        />
        <Audio
          name="Voz explicación 1"
          src={staticFile("audio/voz/cuerpo-dato1-b.wav")}
          from={190}
          volume={0.72}
        />
        <Audio
          name="Voz dato 2"
          src={staticFile("audio/voz/cuerpo-dato2-a.wav")}
          from={333}
          volume={0.72}
        />
        <Audio
          name="Voz explicación 2"
          src={staticFile("audio/voz/cuerpo-dato2-b.wav")}
          from={419}
          volume={0.72}
        />
        <Audio
          name="Voz dato 3"
          src={staticFile("audio/voz/cuerpo-dato3-a.wav")}
          from={573}
          volume={0.72}
        />
        <Audio
          name="Voz explicación 3"
          src={staticFile("audio/voz/cuerpo-dato3-b.wav")}
          from={681}
          volume={0.72}
        />
        <Audio
          name="Voz cierre"
          src={staticFile("audio/voz/cuerpo-cierre.wav")}
          from={820}
          volume={0.72}
        />
      </Track>
      <Track name="Música">
        <Audio
          name="Música de fondo"
          src={staticFile("audio/music-cuerpo.wav")}
          volume={0.18}
        />
      </Track>
      <Track name="Transiciones">
        <Audio
          name="Whoosh 1"
          src={staticFile("audio/whoosh.wav")}
          from={86}
          volume={0.4}
        />
        <Audio
          name="Whoosh 2"
          src={staticFile("audio/whoosh.wav")}
          from={315}
          volume={0.4}
        />
        <Audio
          name="Whoosh 3"
          src={staticFile("audio/whoosh.wav")}
          from={555}
          volume={0.4}
        />
        <Audio
          name="Whoosh 4"
          src={staticFile("audio/whoosh.wav")}
          from={802}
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
          from={102}
          volume={0.5}
        />
        <Audio
          name="Pop dato 2"
          src={staticFile("audio/pop.wav")}
          from={331}
          volume={0.5}
        />
        <Audio
          name="Pop dato 3"
          src={staticFile("audio/pop.wav")}
          from={571}
          volume={0.5}
        />
        <Audio
          name="Ding suscribirse"
          src={staticFile("audio/ding.wav")}
          from={836}
          volume={0.5}
        />
      </Track>
      <ProgressBar accent="#ffb020" />
    </>
  );
};
