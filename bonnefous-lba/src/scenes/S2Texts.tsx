import React from "react";
import { Stage } from "../lib/Chrome";
import { FadeIn, LineUp, Rule, Shown, ramp, useTime } from "../lib/motion";
import { color } from "../lib/theme";

const milestones = [
  { date: "26.09.2025", text: "Adoptés par le Parlement", at: 6.6 },
  { date: "12.06.2026", text: "Le Conseil fédéral fixe l'entrée en vigueur", at: 9.0 },
  { date: "01.10.2026", text: "Entrée en vigueur", at: 10.6, strong: true },
];

const Card: React.FC<{
  n: string;
  name: string;
  full: string;
  target: string;
  who: string;
  at: number;
  dim: number;
  focus: number;
}> = ({ n, name, full, target, who, at, dim, focus }) => {
  const t = useTime();
  const p = ramp(t, at, 0.8);
  return (
    <div
      style={{
        flex: 1,
        background: color.mist,
        padding: "48px 56px 52px",
        opacity: p * (1 - dim * 0.62),
        transform: `translateY(${(1 - p) * 40}px)`,
        position: "relative",
        boxShadow: focus > 0 ? `inset 0 ${5 * focus}px 0 ${color.teal}` : undefined,
      }}
    >
      <div style={{ fontSize: 60, fontWeight: 300, color: color.teal, letterSpacing: "-0.02em" }}>{n}</div>
      <div style={{ fontSize: 72, fontWeight: 420, letterSpacing: "-0.035em", marginTop: 34, lineHeight: 1 }}>{name}</div>
      <div style={{ fontSize: 24, color: color.graphite, marginTop: 14 }}>{full}</div>
      <div style={{ height: 1, background: "#D4D4D4", margin: "48px 0 30px" }} />
      <div style={{ fontSize: 18, letterSpacing: "0.06em", textTransform: "uppercase", color: color.graphite, fontWeight: 520 }}>Touche</div>
      <div style={{ fontSize: 46, letterSpacing: "-0.025em", marginTop: 10, lineHeight: 1.1 }}>{target}</div>
      <div style={{ fontSize: 22, color: color.graphite, marginTop: 12 }}>{who}</div>
    </div>
  );
};

export const S2Texts: React.FC = () => {
  const t = useTime();
  const narrow = ramp(t, 25.4, 0.9);
  return (
    <Stage n="02" label="Deux textes, deux sujets">
      <div style={{ position: "absolute", left: 120, top: 170, fontSize: 88, fontWeight: 340, letterSpacing: "-0.04em", lineHeight: 1.02 }}>
        <LineUp at={0.4}>Deux textes.</LineUp>
        <LineUp at={1.0}>
          <span style={{ color: color.teal }}>Le même jour.</span>
        </LineUp>
      </div>

      <Shown from={2.4} to={6.3} style={{ position: "absolute", left: 120, top: 560, fontSize: 44, letterSpacing: "-0.02em", color: color.graphite, lineHeight: 1.25 }}>
        <LineUp at={2.4}>Ils arrivent ensemble.</LineUp>
        <LineUp at={3.4}>Ils ne parlent pas de la même chose.</LineUp>
      </Shown>

      <Shown from={6.2} to={12.2} style={{ position: "absolute", left: 120, right: 120, top: 560 }}>
        <Rule at={6.3} dur={4.6} color={color.ink} />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: -9 }}>
          {milestones.map((m) => (
            <FadeIn key={m.date} at={m.at} style={{ width: 460 }}>
              <div style={{ width: 17, height: 17, borderRadius: 17, background: m.strong ? color.teal : color.ink }} />
              <div style={{ fontSize: 50, fontWeight: 340, letterSpacing: "-0.03em", marginTop: 30, color: m.strong ? color.teal : color.ink, fontVariantNumeric: "tabular-nums" }}>
                {m.date}
              </div>
              <div style={{ fontSize: 26, color: color.graphite, marginTop: 10, lineHeight: 1.3 }}>{m.text}</div>
            </FadeIn>
          ))}
        </div>
      </Shown>

      <Shown from={12.2} to={40} fade={0.6} style={{ position: "absolute", left: 120, right: 120, top: 400, display: "flex", gap: 40 }}>
        <Card
          n="01"
          name="LBA révisée"
          full="Loi sur le blanchiment d'argent"
          target="Notre métier de conseil"
          who="Ce qu'on fait pour nos clients."
          at={12.2}
          dim={0}
          focus={narrow}
        />
        <Card
          n="02"
          name="LTPM"
          full="Loi sur la transparence des personnes morales"
          target="Nos clients : les sociétés"
          who="Ce qu'elles doivent faire, elles."
          at={18.4}
          dim={narrow}
          focus={0}
        />
      </Shown>

      <Shown from={25.6} to={40} style={{ position: "absolute", left: 1120, right: 120, top: 250, textAlign: "right", fontSize: 40, letterSpacing: "-0.02em" }}>
        On commence par le nôtre.
      </Shown>
    </Stage>
  );
};
