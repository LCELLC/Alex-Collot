import React from "react";
import { Stage } from "../lib/Chrome";
import { FadeIn, LineUp, ramp, useTime } from "../lib/motion";
import { color } from "../lib/theme";

type Level = 1 | 2 | 3;

// Pictos géométriques : la fiduciaire est le carré, les personnes sont les ronds.
const Glyph: React.FC<{ kind: "out" | "two" | "one"; hot?: boolean }> = ({ kind, hot }) => {
  const c = hot ? color.teal : color.ink;
  const dot = (x: number, y: number) => <circle cx={x} cy={y} r={9} fill={c} />;
  return (
    <svg width={110} height={70} viewBox="0 0 110 70">
      <rect x={1} y={6} width={66} height={58} fill="none" stroke={c} strokeWidth={2} />
      {kind === "out" && (
        <>
          <line x1={67} y1={35} x2={88} y2={35} stroke={c} strokeWidth={2} strokeDasharray="4 4" />
          {dot(98, 35)}
        </>
      )}
      {kind === "two" && (
        <>
          {dot(22, 35)}
          {dot(46, 35)}
        </>
      )}
      {kind === "one" && dot(34, 35)}
    </svg>
  );
};

const Gauge: React.FC<{ label: string; level: Level; at: number; hot?: boolean }> = ({ label, level, at, hot }) => {
  const p = ramp(useTime(), at, 0.8);
  return (
    <div style={{ padding: "12px 0", borderTop: `1px solid ${color.rule}` }}>
      <div style={{ fontSize: 17, letterSpacing: "0.04em", textTransform: "uppercase", color: color.graphite }}>{label}</div>
      <div style={{ height: 10, background: color.mist, marginTop: 10, position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, width: `${(level / 3) * 100 * p}%`, background: hot ? color.teal : "#8E8E8E" }} />
      </div>
    </div>
  );
};

const options = [
  {
    kind: "out" as const,
    title: "Mandat externe",
    points: ["Facturation à l'heure", "Périmètre qui grossit", "Peu de continuité", "Ne connaît ni les clients ni les équipes", "Peu de suivi et de communication interne"],
    levels: [1, 1, 1] as Level[],
    at: 4.3,
  },
  {
    kind: "two" as const,
    title: "Deux temps partiels ou deux embauches",
    points: ["Double charge salariale", "Risque d'inadéquation avec la maison", "Coordination en plus"],
    levels: [2, 2, 1] as Level[],
    at: 9.7,
  },
  {
    kind: "one" as const,
    title: "Un compliance officer dédié, en interne",
    points: ["Coût fixe et prévisible", "Un seul propriétaire du dossier", "Mémoire de la maison", "Communication directe avec les équipes"],
    levels: [3, 3, 3] as Level[],
    at: 13.7,
    hot: true,
  },
];

const gauges = ["Prévisibilité", "Continuité", "Connaissance du terrain"];

export const C6bCost: React.FC = () => (
  <Stage n="07" label="Ce que coûte chaque option">
    <div style={{ position: "absolute", left: 120, top: 150, display: "flex", alignItems: "baseline", gap: 30 }}>
      <span style={{ fontSize: 60, fontWeight: 330, letterSpacing: "-0.035em" }}>
        <LineUp at={0.3}>Ce poste est un coût réel.</LineUp>
      </span>
      <FadeIn at={1.8} rise={0} style={{ fontSize: 34, color: color.graphite, letterSpacing: "-0.02em" }}>
        Ce n'est pas un détail.
      </FadeIn>
    </div>

    <div style={{ position: "absolute", left: 120, right: 120, top: 270, display: "flex", gap: 28 }}>
      {options.map((o) => (
        <FadeIn
          key={o.title}
          at={o.at}
          style={{ flex: 1, height: 560, boxSizing: "border-box", padding: "26px 30px", background: o.hot ? color.tealSoft : color.mist2, border: `${o.hot ? 2 : 1}px solid ${o.hot ? color.teal : color.rule}`, display: "flex", flexDirection: "column" }}
        >
          <Glyph kind={o.kind} hot={o.hot} />
          <div style={{ fontSize: 30, letterSpacing: "-0.02em", lineHeight: 1.15, marginTop: 14, minHeight: 70 }}>{o.title}</div>
          <div style={{ marginTop: 8, flex: 1 }}>
            {o.points.map((p) => (
              <div key={p} style={{ fontSize: 21, lineHeight: 1.35, color: color.graphite, padding: "2px 0" }}>
                {p}
              </div>
            ))}
          </div>
          {gauges.map((g, i) => (
            <Gauge key={g} label={g} level={o.levels[i]} at={o.at + 0.6 + i * 0.2} hot={o.hot} />
          ))}
        </FadeIn>
      ))}
    </div>

    <FadeIn at={17.5} style={{ position: "absolute", left: 120, right: 120, top: 860, display: "flex", gap: 40, alignItems: "baseline", fontSize: 25, lineHeight: 1.35 }}>
      <span style={{ flex: "none", color: color.ink }}>Seul, on dépend d'une personne. Donc :</span>
      <span style={{ color: color.tealDeep }}>un suppléant désigné parmi les associés · des procédures documentées · l'externe en renfort ponctuel</span>
    </FadeIn>
    <FadeIn at={22.6} style={{ position: "absolute", left: 120, top: 950, fontSize: 21, color: color.graphite }}>
      L'audit annuel par une société externe, à la charge de la fiduciaire, existe de toute façon.
    </FadeIn>
    <div style={{ position: "absolute", right: 120, top: 950, fontSize: 17, color: color.stone }}>Comparaison qualitative, sans montants</div>
  </Stage>
);
