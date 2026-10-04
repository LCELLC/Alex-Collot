import React from "react";
import { Plus, Stage } from "../lib/Chrome";
import { FadeIn, LineUp, Shown, ramp, useTime } from "../lib/motion";
import { color } from "../lib/theme";

const known = [
  { text: "Les équipes", at: 4.3 },
  { text: "Les outils", at: 5.0 },
  { text: "Les clients et les méthodes", at: 5.7 },
];

const Independence: React.FC = () => {
  const t = useTime();
  const no = ramp(t, 13.0, 0.5);
  return (
    <Stage n="04" label="L'indépendance" tone="dark">
      <div style={{ position: "absolute", left: 120, top: 230, width: 1300, fontSize: 64, fontWeight: 320, letterSpacing: "-0.035em", lineHeight: 1.12 }}>
        <LineUp at={8.9}>Connaître l'équipe ne veut pas dire</LineUp>
        <LineUp at={9.4}>céder sur un dossier.</LineUp>
      </div>
      <div style={{ position: "absolute", left: 110, top: 470, fontSize: 330, fontWeight: 260, letterSpacing: "-0.07em", lineHeight: 1, color: color.teal, opacity: no, transform: `translateY(${(1 - no) * 30}px)` }}>
        Non.
      </div>
      <div style={{ position: "absolute", left: 900, top: 640, fontSize: 40, lineHeight: 1.3, letterSpacing: "-0.02em" }}>
        <LineUp at={14.4}>À un collègue.</LineUp>
        <LineUp at={15.6}>
          <span style={{ color: "rgba(255,255,255,0.7)" }}>À un bon client.</span>
        </LineUp>
      </div>
    </Stage>
  );
};

export const C4House: React.FC = () => {
  const t = useTime();
  return t < 8.8 ? (
    <Stage n="04" label="Je connais déjà la maison">
      <div style={{ position: "absolute", left: 120, top: 200, fontSize: 96, fontWeight: 300, letterSpacing: "-0.045em", lineHeight: 1 }}>
        <LineUp at={0.2}>Je connais déjà</LineUp>
        <LineUp at={0.6}>
          <span style={{ color: color.teal }}>la maison.</span>
        </LineUp>
      </div>
      <FadeIn at={1.2} style={{ position: "absolute", left: 120, top: 440, fontSize: 28, color: color.graphite }}>
        Administratif et archivage · Bonnefous Partners
      </FadeIn>
      <div style={{ position: "absolute", left: 120, right: 120, top: 560, display: "flex", gap: 0, borderTop: `1px solid ${color.ink}` }}>
        {known.map((k) => (
          <FadeIn key={k.text} at={k.at} style={{ flex: 1, display: "flex", gap: 12, alignItems: "baseline", padding: "30px 0", fontSize: 42, letterSpacing: "-0.02em" }}>
            <Plus size={36} />
            {k.text}
          </FadeIn>
        ))}
      </div>
      <Shown from={6.6} to={20} style={{ position: "absolute", left: 120, top: 760, fontSize: 40, letterSpacing: "-0.02em", color: color.graphite }}>
        Pas de temps perdu à découvrir la maison.
      </Shown>
    </Stage>
  ) : (
    <Independence />
  );
};
