import React from "react";
import { Caveat, Plus, Stage } from "../lib/Chrome";
import { FadeIn, LineUp, Rule, ramp, useTime } from "../lib/motion";
import { color } from "../lib/theme";

const after = [
  { text: "Trier les mandats concernés parmi les 1 200 clients", at: 5.4 },
  { text: "Écrire la directive interne et l'analyse des risques", at: 7.0 },
  { text: "Former les collaborateurs", at: 8.8 },
  { text: "Préparer le contrôle par une société d'audit externe", at: 10.0 },
];

export const C6Plan: React.FC = () => {
  const t = useTime();
  const dot = (at: number, fill: string) => ({ width: 19, height: 19, borderRadius: 19, background: fill, opacity: ramp(t, at, 0.3), position: "absolute" as const, top: -9 });
  return (
    <Stage n="06" label="Les premiers mois">
      <div style={{ position: "absolute", left: 120, top: 165, fontSize: 64, fontWeight: 330, letterSpacing: "-0.035em" }}>
        <LineUp at={0.2}>Les premiers mois.</LineUp>
      </div>

      <div style={{ position: "absolute", left: 120, right: 120, top: 330 }}>
        <Rule at={0.6} dur={1.6} color={color.ink} />
        <div style={{ ...dot(0.6, color.ink), left: 0 }} />
        <div style={{ ...dot(1.4, color.teal), left: 560 }} />

        <FadeIn at={0.7} style={{ position: "absolute", left: 0, top: 36, width: 500 }}>
          <div style={{ fontSize: 20, letterSpacing: "0.06em", textTransform: "uppercase", color: color.graphite, fontWeight: 520 }}>Aujourd'hui</div>
        </FadeIn>
        <FadeIn at={1.4} style={{ position: "absolute", left: 560, top: 36, width: 520 }}>
          <div style={{ fontSize: 20, letterSpacing: "0.06em", textTransform: "uppercase", color: color.tealDeep, fontWeight: 560 }}>D'ici le 1er décembre 2026</div>
          <div style={{ fontSize: 36, letterSpacing: "-0.02em", marginTop: 14, lineHeight: 1.2 }}>Choisir l'OAR et déposer la demande d'affiliation</div>
        </FadeIn>
        <FadeIn at={5.3} style={{ position: "absolute", left: 1140, top: 36, right: 0 }}>
          <div style={{ fontSize: 20, letterSpacing: "0.06em", textTransform: "uppercase", color: color.graphite, fontWeight: 520 }}>Ensuite</div>
          <div style={{ marginTop: 6 }}>
            {after.map((a) => (
              <FadeIn key={a.text} at={a.at} style={{ display: "flex", gap: 12, alignItems: "baseline", padding: "14px 0", borderBottom: `1px solid ${color.rule}`, fontSize: 26, lineHeight: 1.25 }}>
                <Plus size={22} />
                <span>{a.text}</span>
              </FadeIn>
            ))}
          </div>
        </FadeIn>
      </div>

      <div style={{ position: "absolute", left: 120, top: 640, display: "flex", gap: 20 }}>
        {["Formation attendue par l'OAR", "Supervision d'un associé les premiers mois"].map((x, i) => (
          <FadeIn key={x} at={12.4 + i * 1.2} style={{ fontSize: 30, background: color.mist, padding: "18px 26px", letterSpacing: "-0.01em" }}>
            {x}
          </FadeIn>
        ))}
      </div>
      <FadeIn at={16.7} style={{ position: "absolute", left: 120, top: 800 }}>
        <Caveat>Les attentes précises dépendront de l'OAR choisi.</Caveat>
      </FadeIn>
    </Stage>
  );
};
