import React from "react";
import { ScreenDepot } from "../app/ScreenDepot";
import { ScreenDossier } from "../app/ScreenDossier";
import { ScreenQueue } from "../app/ScreenQueue";
import { ScreenSuivi } from "../app/ScreenSuivi";
import { Stage } from "../lib/Chrome";
import { FadeIn, LineUp, Rule, Shown, ramp, useTime } from "../lib/motion";
import { color } from "../lib/theme";

const screens = [
  { n: "1/4", name: "Dossier client", who: "Vu par le compliance officer", from: 10.0, to: 18.0, C: ScreenDossier },
  { n: "2/4", name: "Dépôt", who: "Vu par la collaboratrice", from: 18.0, to: 27.0, C: ScreenDepot },
  { n: "3/4", name: "File du compliance officer", who: "Valider, compléter, escalader", from: 27.0, to: 36.0, C: ScreenQueue },
  { n: "4/4", name: "Suivi et alertes", who: "Une alerte, du début à la fin", from: 36.0, to: 60, C: ScreenSuivi },
];

const Flow: React.FC = () => {
  const steps = [
    { who: "Les collaborateurs", what: "déposent les documents", at: 5.3 },
    { who: "Vigie", what: "reconnaît, signale, relance", at: 6.4 },
    { who: "Le compliance officer", what: "valide, suit, maintient", at: 7.5, strong: true },
  ];
  return (
    <div style={{ position: "absolute", left: 120, right: 120, top: 640, display: "flex", alignItems: "flex-start" }}>
      {steps.map((s, i) => (
        <React.Fragment key={s.who}>
          {i > 0 && (
            <div style={{ width: 150, paddingTop: 30 }}>
              <Rule at={s.at - 0.3} dur={0.4} color={color.ink} width={150} />
            </div>
          )}
          <FadeIn at={s.at} style={{ flex: 1, paddingLeft: i > 0 ? 28 : 0 }}>
            <div style={{ fontSize: 40, letterSpacing: "-0.025em", color: s.strong ? color.teal : color.ink }}>{s.who}</div>
            <div style={{ fontSize: 28, color: color.graphite, marginTop: 8 }}>{s.what}</div>
          </FadeIn>
        </React.Fragment>
      ))}
    </div>
  );
};

export const S8Software: React.FC = () => {
  const t = useTime();
  return (
    <Stage n="08" label="Le logiciel · concept" bg={t > 9.8 ? "#F4F4F3" : undefined}>
      <Shown from={0} to={10.0}>
        <div style={{ position: "absolute", left: 120, top: 190 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 26 }}>
            <div style={{ fontSize: 200, fontWeight: 560, letterSpacing: "-0.06em", lineHeight: 0.9 }}>
              <LineUp at={0.4}>
                vigie<span style={{ display: "inline-block", width: 26, height: 26, background: color.teal, marginLeft: 10 }} />
              </LineUp>
            </div>
            <FadeIn at={1.4} style={{ fontSize: 26, color: color.graphite }}>
              nom de travail
            </FadeIn>
          </div>
          <FadeIn at={2.0} style={{ fontSize: 40, letterSpacing: "-0.02em", marginTop: 50, maxWidth: 1300, lineHeight: 1.2 }}>
            Les collaborateurs ne font pas de compliance.
            <span style={{ color: color.graphite }}> Ils déposent. Le reste, c'est le travail du compliance officer.</span>
          </FadeIn>
        </div>
        <Flow />
      </Shown>

      {screens.map((s) => {
        const enter = ramp(t, s.from, 0.6);
        return (
          <Shown key={s.name} from={s.from} to={s.to} fade={0.4}>
            <div style={{ position: "absolute", inset: 0, transform: `scale(${0.985 + enter * 0.015})`, transformOrigin: "50% 60%" }}>
              <s.C t0={s.from} />
            </div>
            <div style={{ position: "absolute", left: 120, top: 104, display: "flex", gap: 18, alignItems: "baseline" }}>
              <span style={{ fontSize: 19, color: color.teal, fontVariantNumeric: "tabular-nums" }}>{s.n}</span>
              <span style={{ fontSize: 24, fontWeight: 520, letterSpacing: "-0.01em" }}>{s.name}</span>
              <span style={{ fontSize: 19, color: color.graphite }}>{s.who}</span>
            </div>
          </Shown>
        );
      })}
    </Stage>
  );
};
