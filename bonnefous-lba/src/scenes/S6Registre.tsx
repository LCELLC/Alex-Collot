import React from "react";
import { Stage } from "../lib/Chrome";
import { FadeIn, LineUp, Shown } from "../lib/motion";
import { color } from "../lib/theme";

const three = [
  { title: "Déclaration UBO", sub: "Signée par le client", note: "Un document qu'il nous remet.", at: 12.6 },
  { title: "Inscription au registre", sub: "LTPM", note: "Une démarche de la société.", at: 14.2 },
  { title: "Analyse de risque", sub: "LBA", note: "Notre travail, si le mandat est dans le champ.", at: 15.8 },
];

export const S6Registre: React.FC = () => (
  <Stage n="06" label="Le registre de transparence">
    <Shown from={0} to={12.1}>
      <div style={{ position: "absolute", left: 120, top: 170, width: 1500 }}>
        <FadeIn at={0.3} style={{ fontSize: 22, letterSpacing: "0.06em", textTransform: "uppercase", color: color.graphite, fontWeight: 520 }}>
          LTPM · côté clients
        </FadeIn>
        <div style={{ fontSize: 80, fontWeight: 340, letterSpacing: "-0.04em", lineHeight: 1.04, marginTop: 24 }}>
          <LineUp at={0.5}>Un registre des</LineUp>
          <LineUp at={0.9}>
            <span style={{ color: color.teal }}>ayants droit économiques.</span>
          </LineUp>
        </div>
      </div>

      <div style={{ position: "absolute", left: 120, right: 120, top: 560, borderTop: `1px solid ${color.ink}` }}>
        <FadeIn at={5.0} style={{ display: "flex", alignItems: "baseline", gap: 60, padding: "34px 0", borderBottom: `1px solid ${color.rule}` }}>
          <span style={{ fontSize: 110, fontWeight: 280, letterSpacing: "-0.05em", width: 420, lineHeight: 1 }}>2 ans</span>
          <span style={{ fontSize: 32, lineHeight: 1.3 }}>
            si les ayants droit sont déjà inscrits au registre du commerce
            <br />
            <span style={{ color: color.graphite }}>comme associés ou organes.</span>
          </span>
        </FadeIn>
        <FadeIn at={8.4} style={{ display: "flex", alignItems: "baseline", gap: 60, padding: "34px 0", borderBottom: `1px solid ${color.rule}` }}>
          <span style={{ fontSize: 76, fontWeight: 300, letterSpacing: "-0.04em", width: 420, lineHeight: 1 }}>Échelonnés</span>
          <span style={{ fontSize: 32 }}>pour les autres sociétés.</span>
        </FadeIn>
      </div>
    </Shown>

    <Shown from={12.0} to={40}>
      <div style={{ position: "absolute", left: 120, top: 180, fontSize: 64, fontWeight: 340, letterSpacing: "-0.035em" }}>
        <LineUp at={12.1}>Trois choses différentes.</LineUp>
      </div>
      <div style={{ position: "absolute", left: 120, right: 120, top: 360, display: "flex", alignItems: "stretch", gap: 0 }}>
        {three.map((c, i) => (
          <React.Fragment key={c.title}>
            {i > 0 && (
              <FadeIn at={c.at} rise={0} style={{ width: 120, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 90, fontWeight: 200, color: color.teal }}>
                ≠
              </FadeIn>
            )}
            <FadeIn at={c.at} style={{ flex: 1, background: color.mist, padding: "48px 44px", height: 420, boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 22, letterSpacing: "0.06em", textTransform: "uppercase", color: color.teal, fontWeight: 560 }}>{c.sub}</div>
              <div style={{ fontSize: 50, letterSpacing: "-0.03em", lineHeight: 1.05, marginTop: 20 }}>{c.title}</div>
              <div style={{ flex: 1 }} />
              <div style={{ fontSize: 27, color: color.graphite, lineHeight: 1.3 }}>{c.note}</div>
            </FadeIn>
          </React.Fragment>
        ))}
      </div>
      <FadeIn at={17.4} style={{ position: "absolute", left: 120, top: 830, fontSize: 30, color: color.graphite, maxWidth: 1400, lineHeight: 1.35 }}>
        Une déclaration signée ne remplace ni l'inscription au registre, ni notre analyse de risque.
      </FadeIn>
    </Shown>
  </Stage>
);
