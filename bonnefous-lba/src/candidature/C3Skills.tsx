import React from "react";
import { Stage } from "../lib/Chrome";
import { FadeIn, LineUp, Rule, ramp, useTime } from "../lib/motion";
import { color } from "../lib/theme";

const rows = [
  { from: "Basel Institute on Governance", kind: "Certification", what: "Lutte contre le blanchiment et le financement du terrorisme (AML/CTF)", task: "Directive interne, analyse des risques, formation des équipes", at: 0.3 },
  { from: "Basel Institute on Governance", kind: "Certification", what: "Analyse de SAR", task: "Qualifier une alerte, préparer une communication au MROS", at: 5.2 },
  { from: "Basel Institute on Governance", kind: "Certification", what: "Analyse de l'origine des fonds", task: "Vérifier les pièces d'origine des fonds d'un dossier", at: 8.3 },
  { from: "Bank of America", kind: "Formation · 2026", what: "Private banking et analyse de fonds", task: "Lire un profil client et ses flux", at: 11.1 },
  { from: "Nova Southeastern University", kind: "Diplôme", what: "BBA", task: "Comprendre l'organisation d'une société cliente", at: 15.3 },
];

const Row: React.FC<(typeof rows)[number]> = ({ from, kind, what, task, at }) => {
  const t = useTime();
  const linked = ramp(t, at + 0.6, 0.5);
  return (
    <div style={{ display: "grid", gridTemplateColumns: "760px 140px 1fr", alignItems: "center", borderBottom: `1px solid ${color.rule}`, minHeight: 106 }}>
      <FadeIn at={at} rise={8}>
        <div style={{ fontSize: 18, color: color.graphite, letterSpacing: "0.04em", textTransform: "uppercase", fontWeight: 520 }}>
          {from} <span style={{ color: color.stone, fontWeight: 400 }}>· {kind}</span>
        </div>
        <div style={{ fontSize: 30, letterSpacing: "-0.015em", marginTop: 6, lineHeight: 1.2 }}>{what}</div>
      </FadeIn>
      <div style={{ paddingRight: 24 }}>
        <Rule at={at + 0.4} dur={0.4} color={color.teal} width={116} thickness={2} />
      </div>
      <div style={{ opacity: linked, transform: `translateX(${(1 - linked) * 16}px)`, fontSize: 28, color: color.tealDeep, lineHeight: 1.25 }}>{task}</div>
    </div>
  );
};

export const C3Skills: React.FC = () => (
  <Stage n="03" label="Ce que je sais faire">
    <div style={{ position: "absolute", left: 120, right: 120, top: 165, display: "grid", gridTemplateColumns: "760px 140px 1fr", fontSize: 18, letterSpacing: "0.06em", textTransform: "uppercase", color: color.graphite, fontWeight: 520 }}>
      <FadeIn at={0.1} rise={0}>Acquis</FadeIn>
      <span />
      <FadeIn at={0.1} rise={0}>Dans le poste</FadeIn>
    </div>
    <div style={{ position: "absolute", left: 120, right: 120, top: 210, borderTop: `1px solid ${color.ink}` }}>
      {rows.map((r) => (
        <Row key={r.what} {...r} />
      ))}
    </div>
    <FadeIn at={17.7} style={{ position: "absolute", left: 120, right: 120, top: 830, background: color.mist, padding: "26px 34px", display: "flex", gap: 60, alignItems: "baseline" }}>
      <span style={{ fontSize: 18, letterSpacing: "0.06em", textTransform: "uppercase", color: color.graphite, fontWeight: 520, flex: "none" }}>Encore à acquérir</span>
      <span style={{ fontSize: 32, letterSpacing: "-0.015em", lineHeight: 1.25 }}>
        <LineUp at={17.9}>La pratique d'un OAR suisse, et celle d'une fiduciaire de cette taille.</LineUp>
      </span>
    </FadeIn>
  </Stage>
);
