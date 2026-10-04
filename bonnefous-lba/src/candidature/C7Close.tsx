import React from "react";
import { Logo, Stage } from "../lib/Chrome";
import { FadeIn, LineUp, Shown } from "../lib/motion";
import { color } from "../lib/theme";

export const C7Close: React.FC = () => (
  <Stage n="08" label="La proposition">
    <Shown from={0} to={9.3} fade={0.12}>
      <FadeIn at={0.2} style={{ position: "absolute", left: 120, top: 230, fontSize: 22, letterSpacing: "0.06em", textTransform: "uppercase", color: color.graphite, fontWeight: 520 }}>
        Ma proposition
      </FadeIn>
      <div style={{ position: "absolute", left: 120, top: 290, fontSize: 104, fontWeight: 300, letterSpacing: "-0.05em", lineHeight: 1.02 }}>
        <LineUp at={0.4}>Un poste de compliance</LineUp>
        <LineUp at={0.8}>officer dédié,</LineUp>
        <LineUp at={1.4}>
          <span style={{ color: color.teal }}>en CDI.</span>
        </LineUp>
      </div>
      <FadeIn at={4.7} style={{ position: "absolute", left: 120, top: 740, fontSize: 36, lineHeight: 1.3, color: color.graphite, maxWidth: 1300 }}>
        Je viens avec une comparaison chiffrée détaillée, <span style={{ color: color.ink }}>pour la présenter en rendez-vous.</span>
      </FadeIn>
    </Shown>
    <Shown from={9.3} to={30} fade={0.12} style={{ position: "absolute", inset: 0, background: "#fff" }}>
      <div style={{ position: "absolute", left: 120, top: 380, fontSize: 120, fontWeight: 300, letterSpacing: "-0.05em" }}>
        <LineUp at={9.4}>Merci.</LineUp>
      </div>
      <FadeIn at={9.9} style={{ position: "absolute", left: 120, top: 560, fontSize: 36, display: "flex", gap: 26, alignItems: "baseline" }}>
        <span style={{ fontWeight: 520 }}>Lucas</span>
        <span style={{ color: color.graphite }}>Candidature · compliance officer LBA</span>
      </FadeIn>
      <div style={{ position: "absolute", left: 120, bottom: 90 }}>
        <Logo size={44} />
      </div>
    </Shown>
  </Stage>
);
