import React from "react";
import { Stage } from "../lib/Chrome";
import { FadeIn, LineUp, Shown, ramp, useTime, visible } from "../lib/motion";
import { color, font } from "../lib/theme";
import { Alerts, Decisions, Outside, Tracking, Training, Upkeep } from "./officer/missions";

const W = (a: number) => `rgba(255,255,255,${a})`;

const missions = [
  {
    title: "Suivi des dossiers",
    text: "Il sait à tout moment quels dossiers sont complets, incomplets, en attente de pièces ou bloqués.",
    from: 15.6,
    to: 20.0,
    Anim: Tracking,
  },
  {
    title: "Maintien à jour",
    text: "Revue périodique, pièces périmées, changement d'ayant droit économique, profil de risque qui évolue.",
    from: 20.0,
    to: 24.4,
    Anim: Upkeep,
  },
  {
    title: "Alertes",
    text: "Il reçoit, qualifie et traite les alertes. Et il décide de l'escalade.",
    from: 24.4,
    to: 28.4,
    Anim: Alerts,
  },
  {
    title: "Décisions",
    text: "Cas limites, refus ou arrêt d'une relation, communication au MROS quand il y a soupçon.",
    from: 28.4,
    to: 32.8,
    Anim: Decisions,
  },
  {
    title: "Interface avec l'extérieur",
    text: "L'OAR, la société d'audit externe, les autorités. Un seul interlocuteur.",
    from: 32.8,
    to: 36.0,
    Anim: Outside,
  },
  {
    title: "Formation et contrôle interne",
    text: "Il forme les 40+ collaborateurs, puis vérifie que ça tient dans la durée.",
    from: 36.0,
    to: 39.6,
    Anim: Training,
  },
];

const Missions: React.FC = () => {
  const t = useTime();
  return (
    <>
      {missions.map((m, i) => (
        <Shown key={m.title} from={m.from} to={m.to} fade={0.35}>
          <div style={{ position: "absolute", left: 120, top: 250, width: 720 }}>
            <div style={{ fontSize: 170, fontWeight: 250, color: color.teal, letterSpacing: "-0.05em", lineHeight: 0.9, fontVariantNumeric: "tabular-nums" }}>
              {String(i + 1).padStart(2, "0")}
            </div>
            <div style={{ fontSize: 62, fontWeight: 380, letterSpacing: "-0.035em", lineHeight: 1.05, marginTop: 40 }}>
              <LineUp at={m.from + 0.1}>{m.title}</LineUp>
            </div>
            <FadeIn at={m.from + 0.35} style={{ fontSize: 30, color: W(0.68), lineHeight: 1.35, marginTop: 26 }}>
              {m.text}
            </FadeIn>
          </div>
          <div style={{ position: "absolute", left: 940, top: 250 }}>
            <m.Anim at={m.from + 0.2} />
          </div>
        </Shown>
      ))}
      <Shown from={15.6} to={39.7} style={{ position: "absolute", left: 120, top: 180, fontSize: 20, letterSpacing: "0.06em", textTransform: "uppercase", color: W(0.5), fontWeight: 520 }}>
        Ce qu'il fait, concrètement
      </Shown>
      <Shown from={15.6} to={39.7} style={{ position: "absolute", left: 120, top: 950, display: "flex", gap: 10 }}>
        {missions.map((m) => {
          const active = t >= m.from && t < m.to;
          const done = t >= m.to;
          return <div key={m.title} style={{ width: 64, height: 3, background: active ? color.teal : done ? W(0.55) : W(0.18) }} />;
        })}
      </Shown>
    </>
  );
};

const Nobody: React.FC = () => {
  const t = useTime();
  const at = 39.8;
  const pile = Math.floor(ramp(t, at + 0.3, 4.4) * 14);
  const alerts = Math.floor(ramp(t, at + 1.2, 3.6) * 9);
  const blink = Math.floor(t * 2) % 2 === 0;
  const box: React.CSSProperties = { flex: 1, borderTop: `1px solid ${W(0.3)}`, paddingTop: 24, height: 430, position: "relative" };
  const label: React.CSSProperties = { fontSize: 30, letterSpacing: "-0.015em", lineHeight: 1.2 };
  return (
    <>
      <div style={{ position: "absolute", left: 120, top: 190, fontSize: 84, fontWeight: 330, letterSpacing: "-0.04em" }}>
        <LineUp at={at}>Sans personne à ce poste.</LineUp>
      </div>
      <div style={{ position: "absolute", left: 120, right: 120, top: 420, display: "flex", gap: 40 }}>
        <FadeIn at={at + 0.4} style={box}>
          <div style={label}>Les dossiers s'accumulent</div>
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 40, display: "flex", flexDirection: "column-reverse", gap: 6 }}>
            {Array.from({ length: pile }).map((_, i) => (
              <div key={i} style={{ height: 14, background: W(0.14 + (i % 3) * 0.05), transform: `translateX(${((i * 13) % 17) - 8}px) rotate(${((i * 7) % 5) - 2}deg)` }} />
            ))}
          </div>
        </FadeIn>
        <FadeIn at={at + 1.0} style={box}>
          <div style={label}>Personne ne tranche</div>
          <div style={{ position: "absolute", bottom: 40, left: 0, display: "flex", flexDirection: "column", gap: 12 }}>
            {["Cas limite · Marbrerie Ostinelli SA", "Cas limite · Calèche Participations SA"].map((x) => (
              <div key={x} style={{ fontSize: 20, color: W(0.75), border: `1px dashed ${W(0.4)}`, padding: "10px 14px" }}>
                {x}
                <span style={{ display: "block", fontSize: 17, color: "#E8B54A", marginTop: 6 }}>Décision en attente{blink ? " ·" : ""}</span>
              </div>
            ))}
          </div>
        </FadeIn>
        <FadeIn at={at + 1.6} style={box}>
          <div style={label}>L'audit attend sa réponse</div>
          <div style={{ position: "absolute", bottom: 40, left: 0, right: 20, fontSize: 20, color: W(0.75), background: W(0.06), padding: "16px 18px", lineHeight: 1.4 }}>
            <span style={{ fontFamily: font.mono, fontSize: 16, color: W(0.45) }}>Société d'audit externe</span>
            <br />
            Merci de nous transmettre la directive interne et l'analyse des risques.
            <span style={{ display: "block", marginTop: 10, color: "#E0705F", fontSize: 17 }}>Sans réponse</span>
          </div>
        </FadeIn>
        <FadeIn at={at + 2.2} style={box}>
          <div style={label}>Les alertes restent sans suite</div>
          <div style={{ position: "absolute", bottom: 40, left: 0, display: "flex", flexWrap: "wrap", gap: 8, width: 360 }}>
            {Array.from({ length: alerts }).map((_, i) => (
              <span key={i} style={{ fontSize: 16, color: W(0.6), border: `1px solid ${W(0.3)}`, padding: "5px 9px", borderRadius: 3 }}>
                Non traitée
              </span>
            ))}
          </div>
        </FadeIn>
      </div>
    </>
  );
};

type Level = 1 | 2 | 3;
type Option = {
  key: string;
  title: string;
  verdict: string;
  rows: { label: string; level: Level; text: string; bad: boolean }[];
  at: number;
  recommended?: boolean;
};

const options: Option[] = [
  {
    key: "a",
    title: "Un associé ou fiduciaire senior, en plus de son poste",
    verdict: "À écarter pour démarrer à cette échelle",
    at: 45.4,
    rows: [
      { label: "Charge de travail", level: 3, text: "Ne tient pas", bad: true },
      { label: "Coût relatif", level: 1, text: "Faible en apparence", bad: false },
      { label: "Risque", level: 3, text: "Élevé", bad: true },
    ],
  },
  {
    key: "b",
    title: "Un compliance officer interne dédié",
    verdict: "Porte le dispositif au quotidien",
    at: 50.2,
    recommended: true,
    rows: [
      { label: "Charge de travail", level: 1, text: "Absorbée par un poste", bad: false },
      { label: "Coût relatif", level: 3, text: "Un poste à part entière", bad: false },
      { label: "Risque", level: 1, text: "Le plus bas", bad: false },
    ],
  },
  {
    key: "c",
    title: "Une fonction externalisée ou mixte",
    verdict: "Pour démarrer ou en renfort, pas seule",
    at: 47.8,
    rows: [
      { label: "Charge de travail", level: 2, text: "Couverte en partie", bad: true },
      { label: "Coût relatif", level: 2, text: "Variable, au volume", bad: false },
      { label: "Risque", level: 2, text: "Moyen si elle porte tout", bad: true },
    ],
  },
];

const Meter: React.FC<{ level: Level; bad: boolean; hot: boolean }> = ({ level, bad, hot }) => (
  <div style={{ display: "flex", gap: 4 }}>
    {[1, 2, 3].map((i) => (
      <span
        key={i}
        style={{ width: 26, height: 8, background: i <= level ? (bad && level >= 2 ? "#E0705F" : hot ? color.teal : W(0.75)) : W(0.14) }}
      />
    ))}
  </div>
);

const Options: React.FC = () => {
  const t = useTime();
  const pick = ramp(t, 51.0, 0.7);
  return (
    <>
      <div style={{ position: "absolute", left: 120, top: 175, fontSize: 64, fontWeight: 340, letterSpacing: "-0.035em" }}>
        <LineUp at={44.9}>Trois façons de tenir le poste.</LineUp>
      </div>
      <div style={{ position: "absolute", left: 120, right: 120, top: 320, display: "flex", gap: 28, alignItems: "flex-start" }}>
        {options.map((o) => {
          const p = ramp(t, o.at, 0.6);
          const hot = Boolean(o.recommended);
          const dim = hot ? 0 : pick * 0.45;
          return (
            <div
              key={o.key}
              style={{
                flex: 1,
                padding: "34px 34px 30px",
                background: hot ? `rgba(0,155,171,${0.06 + pick * 0.1})` : W(0.04),
                border: `${hot ? 2 : 1}px solid ${hot ? (pick > 0 ? color.teal : W(0.2)) : W(0.16)}`,
                opacity: p * (1 - dim),
                transform: `translateY(${(1 - p) * 30 - (hot ? pick * 16 : 0)}px)`,
                position: "relative",
                height: 610,
                boxSizing: "border-box",
              }}
            >
              {hot && (
                <div
                  style={{
                    position: "absolute",
                    top: -18,
                    left: 32,
                    background: color.teal,
                    color: "#fff",
                    fontSize: 17,
                    fontWeight: 620,
                    letterSpacing: "0.07em",
                    textTransform: "uppercase",
                    padding: "7px 12px",
                    opacity: pick,
                  }}
                >
                  Notre recommandation
                </div>
              )}
              <div style={{ fontFamily: font.mono, fontSize: 20, color: hot ? color.teal : W(0.5) }}>({o.key})</div>
              <div style={{ fontSize: 34, letterSpacing: "-0.02em", lineHeight: 1.15, marginTop: 14, height: 120 }}>{o.title}</div>
              <div style={{ borderTop: `1px solid ${W(0.16)}`, marginTop: 10 }}>
                {o.rows.map((r) => (
                  <div key={r.label} style={{ padding: "18px 0", borderBottom: `1px solid ${W(0.1)}` }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 18, color: W(0.5), letterSpacing: "0.04em", textTransform: "uppercase" }}>{r.label}</span>
                      <Meter level={r.level} bad={r.bad} hot={hot} />
                    </div>
                    <div style={{ fontSize: 25, marginTop: 6 }}>{r.text}</div>
                  </div>
                ))}
              </div>
              <div style={{ fontSize: 22, marginTop: 22, color: hot ? color.teal : W(0.7), fontWeight: hot ? 560 : 400 }}>{o.verdict}</div>
            </div>
          );
        })}
      </div>
      <FadeIn at={53.8} style={{ position: "absolute", left: 120, right: 120, top: 960, fontSize: 22, color: W(0.72), lineHeight: 1.45 }}>
        Les attentes précises dépendront de l'OAR choisi, à valider avec lui et notre conseil juridique.
        <br />
        <span style={{ color: W(0.5) }}>Recommandation de pratique et de gestion du risque, pas une obligation légale.</span>
      </FadeIn>
    </>
  );
};

export const S7Officer: React.FC = () => {
  const t = useTime();
  const strike = ramp(t, 13.0, 0.5);
  return (
    <Stage n="07" label="Le compliance officer" tone="dark">
      <Shown from={0} to={4.3}>
        <div style={{ position: "absolute", left: 120, top: 330, fontSize: 120, fontWeight: 300, letterSpacing: "-0.05em", lineHeight: 1 }}>
          <LineUp at={0.4}>Qui fait tourner</LineUp>
          <LineUp at={0.8}>
            <span style={{ color: color.teal }}>tout ça ?</span>
          </LineUp>
        </div>
      </Shown>

      <Shown from={4.4} to={15.6}>
        <div style={{ position: "absolute", left: 120, top: 220, fontSize: 40, color: W(0.6), letterSpacing: "-0.015em" }}>
          <LineUp at={4.5}>La loi ne l'impose pas en toutes lettres.</LineUp>
        </div>
        <div style={{ position: "absolute", left: 120, top: 330, fontSize: 104, fontWeight: 320, letterSpacing: "-0.048em", lineHeight: 1.02 }}>
          <LineUp at={6.6}>À notre taille, en partant de zéro,</LineUp>
          <LineUp at={7.6}>
            un compliance officer <span style={{ color: color.teal }}>dédié</span>
          </LineUp>
          <LineUp at={8.4}>est primordial.</LineUp>
        </div>
        <div style={{ position: "absolute", left: 120, top: 760, display: "flex", gap: 60, alignItems: "baseline", opacity: visible(t, 12.0, 15.7) }}>
          <span style={{ position: "relative", fontSize: 38, color: W(0.55) }}>
            Pas quelqu'un en plus de son travail.
            <span style={{ position: "absolute", left: 0, top: "55%", height: 2, width: `${strike * 100}%`, background: W(0.7) }} />
          </span>
          <FadeIn at={13.4} style={{ fontSize: 38 }}>
            Quelqu'un dont c'est <span style={{ color: color.teal }}>le poste</span>.
          </FadeIn>
        </div>
      </Shown>

      <Missions />

      <Shown from={39.7} to={44.7}>
        <Nobody />
      </Shown>

      <Shown from={44.8} to={70}>
        <Options />
      </Shown>

      <Shown from={4.4} to={44.7} style={{ position: "absolute", right: 120, bottom: 64, fontSize: 19, color: W(0.45) }}>
        Argument de pratique et de gestion du risque, pas une obligation légale.
      </Shown>
    </Stage>
  );
};
