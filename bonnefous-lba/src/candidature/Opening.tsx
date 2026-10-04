import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { sec } from "../lib/theme";
import { C1Hook } from "./C1Hook";
import { C2Why } from "./C2Why";

const D = 15;

// Les scènes 1 et 2 à leur vrai rythme (30 s).
export const Opening: React.FC = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={sec(15) + D}>
      <C1Hook />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: D })} />
    <TransitionSeries.Sequence durationInFrames={sec(15)}>
      <C2Why />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);

// Aperçu de 10 s : quatre extraits des scènes 1 et 2, montés bout à bout.
const cuts: { scene: React.FC; from: number; len: number }[] = [
  { scene: C1Hook, from: 2.4, len: 3.0 },
  { scene: C1Hook, from: 9.9, len: 2.4 },
  { scene: C2Why, from: 2.6, len: 2.4 },
  { scene: C2Why, from: 12.4, len: 2.2 },
];

export const OpeningTeaser: React.FC = () => {
  let at = 0;
  return (
    <AbsoluteFill>
      {cuts.map((c, i) => {
        const start = sec(at);
        at += c.len;
        const S = c.scene;
        return (
          <Sequence key={i} from={start} durationInFrames={sec(c.len)}>
            <Sequence from={-sec(c.from)}>
              <S />
            </Sequence>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
