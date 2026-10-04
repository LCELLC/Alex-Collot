import React from "react";
import { Stage } from "../lib/Chrome";
import { FadeIn, LineUp, Rule, Shown, ramp, useTime } from "../lib/motion";
import { color } from "../lib/theme";

const Er: React.FC = () => <sup style={{ fontSize: "0.4em", verticalAlign: "1.05em", lineHeight: 0, marginLeft: 3, marginRight: 16, letterSpacing: 0 }}>er</sup>;

export const C1Hook: React.FC = () => {
  const t = useTime();
  const lift = ramp(t, 4.8, 0.9);
  return (
    <Stage n="01" label="Candidature · compliance officer LBA">
      <Shown from={0} to={9.8}>
        <div style={{ position: "absolute", left: 120, right: 120, top: 210 - lift * 40, display: "flex", gap: 120, alignItems: "flex-start" }}>
          <div>
            <FadeIn at={0.3} style={{ fontSize: 22, letterSpacing: "0.06em", textTransform: "uppercase", color: color.graphite, fontWeight: 520 }}>
              En vigueur
            </FadeIn>
            <div style={{ fontSize: 150, fontWeight: 300, letterSpacing: "-0.05em", lineHeight: 0.95, marginTop: 18 }}>
              <LineUp at={0.4} dur={0.9}>
                1<Er />oct.
              </LineUp>
            </div>
            <FadeIn at={1.2} style={{ fontSize: 30, color: color.graphite, marginTop: 16 }}>
              LBA révisée
            </FadeIn>
          </div>
          <div style={{ paddingTop: 140, width: 220 }}>
            <Rule at={2.4} dur={1.2} color={color.ink} width={220} />
          </div>
          <div>
            <FadeIn at={2.8} style={{ fontSize: 22, letterSpacing: "0.06em", textTransform: "uppercase", color: color.graphite, fontWeight: 520 }}>
              Affiliation à un OAR
            </FadeIn>
            <div style={{ fontSize: 150, fontWeight: 300, letterSpacing: "-0.05em", lineHeight: 0.95, marginTop: 18, color: color.teal }}>
              <LineUp at={2.9} dur={0.9}>
                1<Er />déc.
              </LineUp>
            </div>
            <FadeIn at={3.6} style={{ fontSize: 30, color: color.graphite, marginTop: 16 }}>
              2026
            </FadeIn>
          </div>
        </div>
        <div style={{ position: "absolute", left: 120, top: 660, fontSize: 64, fontWeight: 340, letterSpacing: "-0.035em", lineHeight: 1.1 }}>
          <LineUp at={5.0}>La question n'est plus de savoir si on s'en occupe.</LineUp>
          <LineUp at={7.0}>
            <span style={{ color: color.teal }}>C'est de savoir qui.</span>
          </LineUp>
        </div>
      </Shown>

      <Shown from={9.9} to={30} fade={0.5}>
        <div style={{ position: "absolute", left: 120, top: 330, fontSize: 132, fontWeight: 300, letterSpacing: "-0.05em", lineHeight: 1 }}>
          <LineUp at={10.0} dur={0.9}>Je suis candidat</LineUp>
          <LineUp at={10.5} dur={0.9}>
            <span style={{ color: color.teal }}>à ce poste.</span>
          </LineUp>
        </div>
        <FadeIn at={11.8} style={{ position: "absolute", left: 120, top: 700, display: "flex", gap: 28, alignItems: "baseline", fontSize: 30 }}>
          <span style={{ fontWeight: 520 }}>Lucas</span>
          <span style={{ color: color.graphite }}>Compliance officer dédié · CDI</span>
        </FadeIn>
      </Shown>
    </Stage>
  );
};
