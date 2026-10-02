import React from "react";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { sec } from "./lib/theme";
import { S1Hook } from "./scenes/S1Hook";
import { S2Texts } from "./scenes/S2Texts";
import { S3Metier } from "./scenes/S3Metier";
import { S4Concerne } from "./scenes/S4Concerne";
import { S5Calendrier } from "./scenes/S5Calendrier";
import { S6Registre } from "./scenes/S6Registre";
import { S7Officer } from "./scenes/S7Officer";
import { S8Software } from "./scenes/S8Software";
import { S9End } from "./scenes/S9End";
import script from "./voiceover.json";

export type MainProps = { asOf: string };

export const DISSOLVE = 18;

const scenes = (asOf: string): Record<string, React.ReactNode> => ({
  accroche: <S1Hook />,
  "deux-textes": <S2Texts />,
  "notre-metier": <S3Metier />,
  "sommes-nous-concernes": <S4Concerne />,
  calendrier: <S5Calendrier asOf={asOf} />,
  registre: <S6Registre />,
  "compliance-officer": <S7Officer />,
  logiciel: <S8Software />,
  fin: <S9End />,
});

export const TOTAL_FRAMES = sec(script.scenes.reduce((s, x) => s + x.duration, 0));

// Chaque scène déborde de la durée du fondu : le fondu mange ce débord,
// et chaque scène démarre pile au temps prévu dans voiceover.json.
export const Main: React.FC<MainProps> = ({ asOf }) => {
  const byId = scenes(asOf);
  const list = script.scenes;
  return (
    <TransitionSeries>
      {list.map((s, i) => {
        const last = i === list.length - 1;
        return (
          <React.Fragment key={s.id}>
            <TransitionSeries.Sequence durationInFrames={sec(s.duration) + (last ? 0 : DISSOLVE)}>{byId[s.id]}</TransitionSeries.Sequence>
            {!last && <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: DISSOLVE })} />}
          </React.Fragment>
        );
      })}
    </TransitionSeries>
  );
};
