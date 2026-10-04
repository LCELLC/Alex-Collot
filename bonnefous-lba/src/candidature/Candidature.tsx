import React from "react";
import { Series } from "remotion";
import { sec } from "../lib/theme";
import { C1Hook } from "./C1Hook";
import { C2Why } from "./C2Why";
import { C3Skills } from "./C3Skills";
import { C4House } from "./C4House";
import { C5Tools } from "./C5Tools";
import { C6bCost } from "./C6bCost";
import { C6Plan } from "./C6Plan";
import { C7Close } from "./C7Close";
import script from "./script.json";

const byId: Record<string, React.FC> = {
  accroche: C1Hook,
  transparence: C2Why,
  competences: C3Skills,
  maison: C4House,
  outils: C5Tools,
  plan: C6Plan,
  cout: C6bCost,
  cloture: C7Close,
};

export const CANDIDATURE_FRAMES = sec(script.scenes.reduce((n, s) => n + s.duration, 0));

// Coupes sèches entre les scènes, à la demande de Lucas.
export const Candidature: React.FC = () => (
  <Series>
    {script.scenes.map((s) => {
      const Scene = byId[s.id];
      return (
        <Series.Sequence key={s.id} durationInFrames={sec(s.duration)}>
          <Scene />
        </Series.Sequence>
      );
    })}
  </Series>
);
