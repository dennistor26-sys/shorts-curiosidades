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

export const ShortEspacio = () => {
  return (
    <>
      <Background accent="#7c5cff" />
      <TransitionSeries>
        <TransitionSeries.Sequence name="Gancho" durationInFrames={103}>
          <HookScene
            name="Gancho"
            kicker="3 datos sobre"
            title="el espacio"
            subtitle="que te van a volar la cabeza"
            accent="#7c5cff"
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
        <TransitionSeries.Sequence name="Dato 1" durationInFrames={325}>
          <FactScene
            name="Dato 1"
            number="#1"
            headline="Un día en Venus dura más que su año"
            detail="Venus tarda 243 días en girar sobre sí mismo, pero solo 225 en dar la vuelta al Sol."
            accent="#7c5cff"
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
        <TransitionSeries.Sequence name="Dato 2" durationInFrames={319}>
          <FactScene
            name="Dato 2"
            number="#2"
            headline="La luz del Sol que ves salió hace 8 minutos"
            detail="Viaja a casi 300.000 km por segundo y aun así tarda unos 8 minutos y 20 segundos en llegar."
            accent="#7c5cff"
            detailFrom={113}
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
        <TransitionSeries.Sequence name="Dato 3" durationInFrames={299}>
          <FactScene
            name="Dato 3"
            number="#3"
            headline="En el espacio no se oye nada"
            detail="El sonido necesita aire o materia para viajar. En el vacío, una explosión sería totalmente silenciosa."
            accent="#7c5cff"
            detailFrom={96}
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
        <TransitionSeries.Sequence name="Cierre" durationInFrames={208}>
          <CtaScene
            name="Cierre"
            question="¿Cuál no sabías?"
            accent="#7c5cff"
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
          src={staticFile("audio/voz/espacio-gancho.wav")}
          from={8}
          volume={0.72}
        />
        <Audio
          name="Voz dato 1"
          src={staticFile("audio/voz/espacio-dato1-a.wav")}
          from={96}
          volume={0.72}
        />
        <Audio
          name="Voz explicación 1"
          src={staticFile("audio/voz/espacio-dato1-b.wav")}
          from={182}
          volume={0.72}
        />
        <Audio
          name="Voz dato 2"
          src={staticFile("audio/voz/espacio-dato2-a.wav")}
          from={406}
          volume={0.72}
        />
        <Audio
          name="Voz explicación 2"
          src={staticFile("audio/voz/espacio-dato2-b.wav")}
          from={511}
          volume={0.72}
        />
        <Audio
          name="Voz dato 3"
          src={staticFile("audio/voz/espacio-dato3-a.wav")}
          from={710}
          volume={0.72}
        />
        <Audio
          name="Voz explicación 3"
          src={staticFile("audio/voz/espacio-dato3-b.wav")}
          from={798}
          volume={0.72}
        />
        <Audio
          name="Voz cierre"
          src={staticFile("audio/voz/espacio-cierre.wav")}
          from={994}
          volume={0.72}
        />
      </Track>
      <Track name="Música">
        <Audio
          name="Música de fondo"
          src={staticFile("audio/music-espacio.wav")}
          volume={0.18}
        />
      </Track>
      <Track name="Transiciones">
        <Audio
          name="Whoosh 1"
          src={staticFile("audio/whoosh.wav")}
          from={78}
          volume={0.4}
        />
        <Audio
          name="Whoosh 2"
          src={staticFile("audio/whoosh.wav")}
          from={388}
          volume={0.4}
        />
        <Audio
          name="Whoosh 3"
          src={staticFile("audio/whoosh.wav")}
          from={692}
          volume={0.4}
        />
        <Audio
          name="Whoosh 4"
          src={staticFile("audio/whoosh.wav")}
          from={976}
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
          from={94}
          volume={0.5}
        />
        <Audio
          name="Pop dato 2"
          src={staticFile("audio/pop.wav")}
          from={404}
          volume={0.5}
        />
        <Audio
          name="Pop dato 3"
          src={staticFile("audio/pop.wav")}
          from={708}
          volume={0.5}
        />
        <Audio
          name="Ding suscribirse"
          src={staticFile("audio/ding.wav")}
          from={1010}
          volume={0.5}
        />
      </Track>
      <ProgressBar accent="#7c5cff" />
    </>
  );
};
