import React from "react";
import { Logo, Stage } from "../lib/Chrome";
import { FadeIn, Shown } from "../lib/motion";
import { color } from "../lib/theme";

const points = [
  { n: "01", kicker: "Déjà en vigueur", text: "Les obligations de diligence s'appliquent depuis le 1er octobre 2026.", at: 0.4 },
  { n: "02", kicker: "1er décembre 2026", text: "Dépôt de la demande d'affiliation à un OAR reconnu.", at: 4.4 },
  { n: "03", kicker: "La décision à prendre", text: "Nommer un compliance officer dédié.", at: 8.0, strong: true },
];

export const S9End: React.FC = () => (
  <Stage n="09" label="À retenir">
    <Shown from={0} to={12.4}>
      <div style={{ position: "absolute", left: 120, right: 120, top: 250, display: "flex", gap: 32 }}>
        {points.map((p) => (
          <FadeIn
            key={p.n}
            at={p.at}
            style={{ flex: 1, height: 520, background: p.strong ? color.teal : color.mist, color: p.strong ? "#fff" : color.ink, padding: "44px 44px", boxSizing: "border-box", display: "flex", flexDirection: "column" }}
          >
            <div style={{ fontSize: 60, fontWeight: 300, color: p.strong ? "#fff" : color.teal }}>{p.n}</div>
            <div style={{ flex: 1 }} />
            <div style={{ fontSize: 22, letterSpacing: "0.06em", textTransform: "uppercase", fontWeight: 540, opacity: 0.75 }}>{p.kicker}</div>
            <div style={{ fontSize: p.strong ? 50 : 40, letterSpacing: "-0.025em", lineHeight: 1.12, marginTop: 16 }}>{p.text}</div>
          </FadeIn>
        ))}
      </div>
    </Shown>

    <Shown from={12.4} to={30} fade={0.7} style={{ position: "absolute", inset: 0, background: "#fff" }}>
      <div style={{ position: "absolute", left: 120, top: 330 }}>
        <Logo size={90} />
      </div>
      <div style={{ position: "absolute", left: 120, top: 500, fontSize: 52, letterSpacing: "-0.025em", lineHeight: 1.18, maxWidth: 1400 }}>
        Présentation interne. Ne constitue pas un avis juridique.
        <br />
        <span style={{ color: color.teal }}>À valider avec notre OAR et notre conseil.</span>
      </div>
      <FadeIn at={13.2} style={{ position: "absolute", left: 120, bottom: 90, fontSize: 19, color: color.stone, lineHeight: 1.6, maxWidth: 1500 }}>
        Sources : communiqué du Conseil fédéral du 12 juin 2026 · SIF (sif.admin.ch) · publications des OAR et d'EXPERTsuisse.
        <br />
        Le logiciel présenté est un concept. Les noms de clients et les données affichées sont fictifs.
      </FadeIn>
    </Shown>
  </Stage>
);
