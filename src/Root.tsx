import { Composition, Folder } from "remotion";
import { CtaScene } from "./scenes/CtaScene";
import { FactScene } from "./scenes/FactScene";
import { HookScene } from "./scenes/HookScene";
import { ShortAnimales } from "./shorts/ShortAnimales";
import { ShortCuerpo } from "./shorts/ShortCuerpo";
import { ShortEspacio } from "./shorts/ShortEspacio";

// Las duraciones de los Shorts las calcula scripts/build-shorts.py según la voz.
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Shorts">
        <Composition
          id="Short-01-Espacio"
          component={ShortEspacio}
          durationInFrames={1194}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Short-02-Animales"
          component={ShortAnimales}
          durationInFrames={1090}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Short-03-Cuerpo"
          component={ShortCuerpo}
          durationInFrames={1019}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>
      <Folder name="Escenas">
        <Composition
          id="Gancho"
          component={HookScene}
          durationInFrames={105}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{
            kicker: "3 datos sobre",
            title: "el espacio",
            subtitle: "que te van a volar la cabeza",
            accent: "#7c5cff",
            style: {
              backgroundColor: "#0b0d17",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: "120px 90px",
            },
          }}
        />
        <Composition
          id="Dato"
          component={FactScene}
          durationInFrames={210}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{
            number: "#1",
            headline: "Un día en Venus dura más que su año",
            detail:
              "Venus tarda 243 días en girar sobre sí mismo, pero solo 225 en dar la vuelta al Sol.",
            accent: "#7c5cff",
            detailFrom: 60,
            style: {
              backgroundColor: "#0b0d17",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: "120px 90px",
            },
          }}
        />
        <Composition
          id="Cierre"
          component={CtaScene}
          durationInFrames={120}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{
            question: "¿Cuál no sabías?",
            accent: "#7c5cff",
            style: {
              backgroundColor: "#0b0d17",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: "120px 90px",
            },
          }}
        />
      </Folder>
    </>
  );
};
