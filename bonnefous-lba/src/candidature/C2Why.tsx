import React from "react";
import { Stage } from "../lib/Chrome";
import { FadeIn, LineUp, Shown } from "../lib/motion";
import { color } from "../lib/theme";
import { MissionsGrid } from "./MissionsGrid";

const W = (a: number) => `rgba(255,255,255,${a})`;

export const C2Why: React.FC = () => (
  <Stage n="02" label="Pourquoi le dire franchement" tone="dark">
    <Shown from={0} to={9.6}>
      <div style={{ position: "absolute", left: 120, top: 220, width: 1500, fontSize: 70, fontWeight: 320, letterSpacing: "-0.04em", lineHeight: 1.1 }}>
        <LineUp at={0.4}>Ma vidéo sur la LBA recommandait</LineUp>
        <LineUp at={0.9}>un compliance officer dédié.</LineUp>
        <LineUp at={3.0}>
          <span style={{ color: color.teal }}>Je me propose pour le poste.</span>
        </LineUp>
      </div>
      <FadeIn at={5.4} style={{ position: "absolute", left: 120, top: 640, width: 1300, fontSize: 38, lineHeight: 1.3, color: W(0.72) }}>
        L'analyse tient, quel que soit celui qui occupe la fonction.
        <br />
        <span style={{ color: "#fff" }}>Je vous demande de la juger sur les faits.</span>
      </FadeIn>
    </Shown>

    <Shown from={9.7} to={30} fade={0.4}>
      <div style={{ position: "absolute", left: 120, top: 160, fontSize: 22, letterSpacing: "0.06em", textTransform: "uppercase", color: W(0.5), fontWeight: 520 }}>
        Le poste, pour rappel
      </div>
      <MissionsGrid at={9.9} step={0.22} top={215} />
    </Shown>
  </Stage>
);
