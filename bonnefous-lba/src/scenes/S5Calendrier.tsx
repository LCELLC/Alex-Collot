import React from "react";
import { Plus, Stage } from "../lib/Chrome";
import { daysBetween, formatCh } from "../lib/dates";
import { Count, FadeIn, LineUp, Rule, Shown, ramp, useTime } from "../lib/motion";
import { color } from "../lib/theme";

const IN_FORCE = "2026-10-01";
const DEADLINE = "2026-12-01";

const diligence = [
  { text: "Identifier le client", at: 7.6 },
  { text: "Identifier l'ayant droit économique", at: 8.6 },
  { text: "Documenter et conserver les pièces", at: 10.0 },
  { text: "Communiquer au MROS en cas de soupçon", note: "Bureau de communication en matière de blanchiment d'argent", at: 11.6 },
];
const around = [
  { text: "Formation", at: 15.2 },
  { text: "Contrôles internes", at: 16.0 },
  { text: "Respect des sanctions (loi sur les embargos)", at: 16.8 },
];

const chantier = [
  { text: "Choisir l'OAR", meta: "avant le dépôt du 1er décembre", at: 26.6 },
  { text: "Trier les mandats concernés", meta: "parmi nos 1 200 clients", at: 28.4, first: true },
  { text: "Écrire la directive interne et l'analyse des risques", meta: "", at: 30.8 },
  { text: "Former les collaborateurs", meta: "plus de 40 personnes", at: 33.4 },
  { text: "Préparer le contrôle par une société d'audit externe", meta: "à nos frais", at: 35.2 },
];

const Timeline: React.FC<{ asOf: string }> = ({ asOf }) => {
  const t = useTime();
  const total = daysBetween(IN_FORCE, DEADLINE);
  const left = Math.max(0, daysBetween(asOf, DEADLINE));
  const elapsed = Math.min(1, Math.max(0, (total - left) / total));
  const x0 = 0;
  const x1 = 1160;
  const todayX = x0 + (x1 - x0) * elapsed * ramp(t, 21.2, 1.4);
  const weeks = Math.floor(left / 7);
  const rest = left % 7;

  return (
    <div style={{ position: "absolute", left: 120, right: 120, top: 300 }}>
      <Rule at={2.8} dur={1.4} color={color.ink} width={x1 + 20} />
      <div style={{ position: "absolute", left: x0, top: -9, width: 19, height: 19, borderRadius: 19, background: color.teal, opacity: ramp(t, 2.9, 0.4) }} />
      <div style={{ position: "absolute", left: x1, top: -9, width: 19, height: 19, borderRadius: 19, border: `2px solid ${color.ink}`, background: "#fff", boxSizing: "border-box", opacity: ramp(t, 20.4, 0.4) }} />
      <div style={{ position: "absolute", left: x0, top: 0, height: 4, marginTop: -2, width: todayX, background: color.teal, opacity: 0.35 }} />
      <Shown from={21.3} to={40} style={{ position: "absolute", left: todayX - 1, top: -36 }}>
        <div style={{ width: 2, height: 72, background: color.teal }} />
        <div style={{ position: "absolute", top: -34, left: -60, width: 120, textAlign: "center", fontSize: 18, color: color.tealDeep, fontWeight: 520, letterSpacing: "0.04em", textTransform: "uppercase" }}>
          Aujourd'hui
        </div>
      </Shown>

      <FadeIn at={2.9} style={{ position: "absolute", left: 0, top: 44, width: 1040 }}>
        <div style={{ fontSize: 58, fontWeight: 340, letterSpacing: "-0.035em", color: color.teal }}>
          1<sup style={{ fontSize: "0.5em", marginLeft: 2, marginRight: 10 }}>er</sup>octobre 2026
        </div>
        <div style={{ fontSize: 30, marginTop: 6 }}>Les obligations de diligence s'appliquent.</div>
        <div style={{ fontSize: 30, color: color.alert, marginTop: 2 }}>Aucun délai transitoire.</div>
      </FadeIn>

      <div style={{ position: "absolute", left: 0, top: 270, width: 1060, display: "grid", gridTemplateColumns: "1fr", rowGap: 0 }}>
        {diligence.map((d) => (
          <FadeIn key={d.text} at={d.at} style={{ display: "flex", gap: 12, alignItems: "baseline", padding: "14px 0", borderBottom: `1px solid ${color.rule}`, fontSize: 30 }}>
            <Plus size={28} />
            <span>
              {d.text}
              {d.note && <span style={{ display: "block", fontSize: 21, color: color.graphite, marginTop: 4 }}>{d.note}</span>}
            </span>
          </FadeIn>
        ))}
        <div style={{ display: "flex", gap: 36, paddingTop: 22, fontSize: 25, color: color.graphite }}>
          {around.map((a) => (
            <FadeIn key={a.text} at={a.at} style={{ display: "flex", gap: 10, alignItems: "baseline" }}>
              <Plus size={24} tone={color.graphite} />
              {a.text}
            </FadeIn>
          ))}
        </div>
      </div>

      <FadeIn at={20.6} style={{ position: "absolute", left: x1 - 4, top: 44, width: 520 }}>
        <div style={{ fontSize: 58, fontWeight: 340, letterSpacing: "-0.035em" }}>
          1<sup style={{ fontSize: "0.5em", marginLeft: 2, marginRight: 10 }}>er</sup>décembre 2026
        </div>
        <div style={{ fontSize: 30, marginTop: 6, lineHeight: 1.3 }}>Dépôt de la demande d'affiliation à un OAR reconnu.</div>
      </FadeIn>

      <FadeIn at={21.6} style={{ position: "absolute", left: x1 - 4, top: 300, width: 540 }}>
        <div style={{ fontSize: 20, letterSpacing: "0.06em", textTransform: "uppercase", color: color.graphite, fontWeight: 520 }}>Il reste</div>
        <div style={{ fontSize: 210, fontWeight: 260, letterSpacing: "-0.06em", lineHeight: 0.95, fontVariantNumeric: "tabular-nums", color: color.ink }}>
          <Count to={left} at={21.7} dur={1.6} />
          <span style={{ fontSize: 54, letterSpacing: "-0.02em", marginLeft: 18, fontWeight: 340 }}>jours</span>
        </div>
        <div style={{ fontSize: 24, color: color.graphite, marginTop: 6 }}>
          {weeks} semaines{rest ? ` et ${rest} jour${rest > 1 ? "s" : ""}` : ""}, au {formatCh(asOf)}
        </div>
      </FadeIn>
    </div>
  );
};

const Chantier: React.FC = () => {
  const t = useTime();
  const focus = ramp(t, 38.2, 0.8);
  return (
    <>
      <div style={{ position: "absolute", left: 120, right: 120, top: 170, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <div style={{ fontSize: 72, fontWeight: 340, letterSpacing: "-0.04em" }}>
          <LineUp at={25.6}>Le chantier, pour nous.</LineUp>
        </div>
        <FadeIn at={26.2} style={{ fontSize: 26, color: color.graphite, fontVariantNumeric: "tabular-nums" }}>
          0 / 5 fait
        </FadeIn>
      </div>
      <div style={{ position: "absolute", left: 120, right: 120, top: 300, borderTop: `1px solid ${color.ink}` }}>
        {chantier.map((c, i) => {
          const isFirst = Boolean(c.first);
          const fade = isFirst ? 1 : 1 - focus * 0.7;
          return (
            <FadeIn key={c.text} at={c.at} rise={18}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 30,
                  height: 92,
                  borderBottom: `1px solid ${color.rule}`,
                  opacity: fade,
                  background: isFirst ? `rgba(230,245,247,${focus})` : undefined,
                  paddingLeft: 18,
                  paddingRight: 18,
                }}
              >
                <span style={{ fontSize: 22, color: color.teal, width: 36, fontVariantNumeric: "tabular-nums" }}>{String(i + 1).padStart(2, "0")}</span>
                <span
                  style={{
                    width: 30,
                    height: 30,
                    border: `2px solid ${isFirst && focus > 0.5 ? color.teal : color.ink}`,
                    borderRadius: 3,
                    boxSizing: "border-box",
                    flex: "none",
                  }}
                />
                <span style={{ fontSize: 36, letterSpacing: "-0.015em", flex: 1 }}>{c.text}</span>
                <span style={{ fontSize: 24, color: color.graphite }}>{c.meta}</span>
                {isFirst && (
                  <span
                    style={{
                      opacity: focus,
                      fontSize: 18,
                      fontWeight: 600,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      color: "#fff",
                      background: color.teal,
                      padding: "7px 12px",
                      borderRadius: 3,
                    }}
                  >
                    D'abord
                  </span>
                )}
              </div>
            </FadeIn>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 120, right: 120, top: 830, fontSize: 52, letterSpacing: "-0.03em", lineHeight: 1.15, fontWeight: 360 }}>
        <LineUp at={38.6}>Le premier travail n'est pas de tout mettre en conformité.</LineUp>
        <LineUp at={40.4}>
          <span style={{ color: color.teal }}>C'est de savoir quels mandats sont dans le champ.</span>
        </LineUp>
      </div>
    </>
  );
};

export const S5Calendrier: React.FC<{ asOf: string }> = ({ asOf }) => (
  <Stage n="05" label="Ce qu'on doit faire, et quand">
    <Shown from={0} to={25.3}>
      <div style={{ position: "absolute", left: 120, top: 160, fontSize: 40, letterSpacing: "-0.02em", color: color.graphite }}>
        <LineUp at={0.4}>Le calendrier.</LineUp>
      </div>
      <Timeline asOf={asOf} />
    </Shown>
    <Shown from={25.4} to={60}>
      <Chantier />
    </Shown>
  </Stage>
);
