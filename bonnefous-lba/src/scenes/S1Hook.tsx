import React from "react";
import { Stage } from "../lib/Chrome";
import { LineUp, Rule, Shown, ramp, useTime } from "../lib/motion";
import { color } from "../lib/theme";

const Fact: React.FC<{ value: string; label: string; accent?: boolean }> = ({ value, label, accent }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
    <span style={{ fontSize: 64, fontWeight: 300, letterSpacing: "-0.03em", color: accent ? color.teal : color.ink, lineHeight: 1 }}>{value}</span>
    <span style={{ fontSize: 22, color: color.graphite }}>{label}</span>
  </div>
);

export const S1Hook: React.FC = () => {
  const t = useTime();
  const settle = ramp(t, 14.2, 1.2);
  return (
    <Stage n="01" label="Ce qui change">
      <div
        style={{
          position: "absolute",
          left: 110,
          top: 160,
          fontSize: 250,
          fontWeight: 300,
          lineHeight: 0.92,
          letterSpacing: "-0.055em",
          transform: `scale(${1 - settle * 0.18})`,
          transformOrigin: "left top",
        }}
      >
        <LineUp at={0.3} dur={1}>
          1<sup style={{ fontSize: "0.36em", verticalAlign: "1.1em", marginLeft: 4, marginRight: 22, letterSpacing: 0 }}>er</sup>octobre
        </LineUp>
        <LineUp at={0.6} dur={1}>
          <span style={{ color: color.teal }}>2026</span>
        </LineUp>
      </div>

      <div style={{ position: "absolute", left: 120, right: 120, top: 690 + settle * -90 }}>
        <Rule at={4.3} color={color.ink} />
      </div>

      <Shown from={4.6} to={10.3} style={{ position: "absolute", left: 120, top: 740, width: 1240, fontSize: 52, lineHeight: 1.16, letterSpacing: "-0.02em" }}>
        <LineUp at={4.6}>Depuis ce jour-là, une partie de notre travail</LineUp>
        <LineUp at={4.9}>de conseil peut tomber sous la loi anti-blanchiment.</LineUp>
      </Shown>

      <Shown from={10.4} to={14.3} style={{ position: "absolute", left: 120, top: 740, fontSize: 84, lineHeight: 1.05, letterSpacing: "-0.035em", fontWeight: 340 }}>
        <LineUp at={10.4}>Pas tout notre travail.</LineUp>
        <LineUp at={11.3}>
          <span style={{ color: color.teal }}>Une partie.</span>
        </LineUp>
      </Shown>

      <Shown from={14.6} to={22} style={{ position: "absolute", left: 120, right: 120, top: 650 }}>
        <div style={{ fontSize: 60, lineHeight: 1.12, letterSpacing: "-0.03em", fontWeight: 360 }}>
          <LineUp at={14.6}>Chez nous, rien n'est encore en place.</LineUp>
          <LineUp at={15.3}>
            <span style={{ color: color.teal }}>On part de zéro.</span>
          </LineUp>
        </div>
        <Shown from={16.6} to={30} rise={10} style={{ display: "flex", gap: 110, marginTop: 70 }}>
          <Fact value={"1\u00a0200"} label="clients" />
          <Fact value="40+" label="collaborateurs" />
          <Fact value="3" label="fiduciaires" />
          <Fact value="0" label="OAR, dispositif LBA" accent />
        </Shown>
      </Shown>
    </Stage>
  );
};

