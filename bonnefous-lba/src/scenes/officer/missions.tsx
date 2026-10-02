import React from "react";
import { ramp, rampInOut, useTime } from "../../lib/motion";
import { color, font } from "../../lib/theme";

const W = "rgba(255,255,255,";
const panel: React.CSSProperties = { position: "relative", width: 860, height: 560, fontFamily: font.sans, color: "#fff" };

// Mission 1 : chaque dossier rejoint sa colonne.
export const Tracking: React.FC<{ at: number }> = ({ at }) => {
  const t = useTime();
  const cols = [
    { label: "Complets", tint: color.teal, n: 9 },
    { label: "Incomplets", tint: "#8E8E8E", n: 5 },
    { label: "En attente", tint: "#E8B54A", n: 6 },
    { label: "Bloqués", tint: "#E0705F", n: 2 },
  ];
  let k = 0;
  return (
    <div style={panel}>
      <div style={{ display: "flex", gap: 22, height: "100%" }}>
        {cols.map((c) => (
          <div key={c.label} style={{ flex: 1, borderTop: `2px solid ${c.tint}`, paddingTop: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 21, color: `${W}0.75)` }}>
              <span>{c.label}</span>
              <span style={{ fontFamily: font.mono, color: c.tint }}>{Math.round(c.n * ramp(t, at + 0.6, 2.2))}</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 18 }}>
              {Array.from({ length: c.n }).map((_, i) => {
                const p = ramp(t, at + 0.5 + (k++ % 11) * 0.16 + i * 0.05, 0.5);
                return (
                  <div
                    key={i}
                    style={{
                      height: 36,
                      borderRadius: 3,
                      background: `${W}0.06)`,
                      borderLeft: `3px solid ${c.tint}`,
                      opacity: p,
                      transform: `translateY(${(1 - p) * -30}px)`,
                      display: "flex",
                      alignItems: "center",
                      paddingLeft: 10,
                      gap: 8,
                    }}
                  >
                    <span style={{ width: 70 + ((i * 37) % 60), height: 6, borderRadius: 3, background: `${W}0.3)` }} />
                    <span style={{ width: 30, height: 6, borderRadius: 3, background: `${W}0.14)` }} />
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Mission 2 : un cycle de revue, avec ce qui peut le faire bouger.
export const Upkeep: React.FC<{ at: number }> = ({ at }) => {
  const t = useTime();
  const r = 190;
  const c = 2 * Math.PI * r;
  const p = rampInOut(t, at + 0.2, 2.6);
  const events = [
    { label: "Revue périodique", angle: -90 },
    { label: "Pièce périmée", angle: 0 },
    { label: "Changement d'ayant droit", angle: 90 },
    { label: "Profil de risque qui évolue", angle: 180 },
  ];
  return (
    <div style={panel}>
      <svg width={860} height={560} style={{ position: "absolute", inset: 0 }}>
        <circle cx={430} cy={280} r={r} fill="none" stroke={`${W}0.12)`} strokeWidth={2} />
        <circle
          cx={430}
          cy={280}
          r={r}
          fill="none"
          stroke={color.teal}
          strokeWidth={4}
          strokeDasharray={c}
          strokeDashoffset={c * (1 - p)}
          transform="rotate(-90 430 280)"
          strokeLinecap="round"
        />
      </svg>
      {events.map((e, i) => {
        const a = (e.angle * Math.PI) / 180;
        const x = 430 + Math.cos(a) * r;
        const y = 280 + Math.sin(a) * r;
        const on = ramp(t, at + 0.2 + i * 0.65, 0.4);
        const alignRight = Math.cos(a) < -0.5;
        const alignLeft = Math.cos(a) > 0.5;
        return (
          <React.Fragment key={e.label}>
            <div
              style={{
                position: "absolute",
                left: x - 9,
                top: y - 9,
                width: 18,
                height: 18,
                borderRadius: 18,
                background: on > 0.5 ? color.teal : "#000",
                border: `2px solid ${on > 0.5 ? color.teal : W + "0.3)"}`,
                boxSizing: "border-box",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: y + (Math.sin(a) < -0.5 ? -54 : Math.sin(a) > 0.5 ? 22 : -14),
                left: alignLeft ? x + 26 : alignRight ? undefined : x - 200,
                right: alignRight ? 860 - x + 26 : undefined,
                width: alignLeft || alignRight ? 220 : 400,
                textAlign: alignRight ? "right" : alignLeft ? "left" : "center",
                fontSize: 22,
                color: `${W}${0.35 + on * 0.6})`,
                lineHeight: 1.25,
              }}
            >
              {e.label}
            </div>
          </React.Fragment>
        );
      })}
      <div style={{ position: "absolute", left: 330, top: 240, width: 200, textAlign: "center", fontFamily: font.mono, fontSize: 20, color: `${W}0.55)` }}>
        dossier
        <br />à jour
      </div>
    </div>
  );
};

// Mission 3 : les alertes arrivent, il les qualifie une par une.
export const Alerts: React.FC<{ at: number }> = ({ at }) => {
  const t = useTime();
  const items = [
    { label: "Pièce manquante", who: "Atelier Lumen Sàrl", verdict: "Relance envoyée", tone: color.teal },
    { label: "Échéance de revue dépassée", who: "Arlaud & Fils SA", verdict: "Revue planifiée", tone: color.teal },
    { label: "Correspondance sanctions", who: "Brévine Holding SA", verdict: "En analyse", tone: "#E8B54A" },
    { label: "Transaction inhabituelle", who: "Calèche Participations SA", verdict: "Escaladée", tone: "#E0705F" },
  ];
  return (
    <div style={{ ...panel, display: "flex", flexDirection: "column", gap: 14, paddingTop: 40 }}>
      {items.map((it, i) => {
        const inP = ramp(t, at + i * 0.35, 0.45);
        const q = ramp(t, at + 1.4 + i * 0.45, 0.35);
        return (
          <div
            key={it.label}
            style={{
              display: "flex",
              alignItems: "center",
              height: 96,
              padding: "0 26px",
              background: `${W}0.05)`,
              borderLeft: `3px solid ${q > 0.5 ? it.tone : W + "0.4)"}`,
              opacity: inP,
              transform: `translateX(${(1 - inP) * 60}px)`,
            }}
          >
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 27 }}>{it.label}</div>
              <div style={{ fontSize: 19, color: `${W}0.5)`, marginTop: 4 }}>{it.who}</div>
            </div>
            <div
              style={{
                fontSize: 19,
                fontWeight: 560,
                color: it.tone,
                border: `1px solid ${it.tone}`,
                borderRadius: 3,
                padding: "6px 12px",
                opacity: q,
                transform: `scale(${0.9 + q * 0.1})`,
              }}
            >
              {it.verdict}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// Mission 4 : un cas limite, trois issues possibles. Il choisit.
export const Decisions: React.FC<{ at: number }> = ({ at }) => {
  const t = useTime();
  const outs = [
    { label: "Poursuivre la relation", y: 90 },
    { label: "Refuser ou arrêter la relation", y: 280 },
    { label: "Communication au MROS", sub: "s'il y a soupçon", y: 470 },
  ];
  const chosen = ramp(t, at + 2.4, 0.4);
  return (
    <div style={panel}>
      <svg width={860} height={560} style={{ position: "absolute", inset: 0 }}>
        {outs.map((o, i) => {
          const p = ramp(t, at + 0.5 + i * 0.3, 0.7);
          const len = 420;
          return (
            <path
              key={o.label}
              d={`M 250 280 C 370 280, 330 ${o.y}, 470 ${o.y}`}
              fill="none"
              stroke={i === 2 && chosen > 0.5 ? color.teal : "rgba(255,255,255,0.35)"}
              strokeWidth={i === 2 && chosen > 0.5 ? 3 : 1.5}
              strokeDasharray={len}
              strokeDashoffset={len * (1 - p)}
            />
          );
        })}
      </svg>
      <div
        style={{
          position: "absolute",
          left: 20,
          top: 236,
          width: 230,
          height: 88,
          border: "1px solid rgba(255,255,255,0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 26,
          opacity: ramp(t, at, 0.4),
        }}
      >
        Cas limite
      </div>
      {outs.map((o, i) => {
        const p = ramp(t, at + 0.9 + i * 0.3, 0.4);
        const hot = i === 2 && chosen > 0.5;
        return (
          <div
            key={o.label}
            style={{
              position: "absolute",
              left: 480,
              top: o.y - 36,
              width: 360,
              height: 72,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              paddingLeft: 22,
              borderLeft: `3px solid ${hot ? color.teal : "rgba(255,255,255,0.35)"}`,
              background: hot ? "rgba(0,155,171,0.14)" : "transparent",
              opacity: p,
            }}
          >
            <div style={{ fontSize: 25 }}>{o.label}</div>
            {o.sub && <div style={{ fontSize: 19, color: "rgba(255,255,255,0.55)", marginTop: 2 }}>{o.sub}</div>}
          </div>
        );
      })}
    </div>
  );
};

// Mission 5 : un seul interlocuteur vers l'extérieur.
export const Outside: React.FC<{ at: number }> = ({ at }) => {
  const t = useTime();
  const nodes = [
    { label: "OAR", x: 140, y: 110 },
    { label: "Société d'audit externe", x: 720, y: 110 },
    { label: "Autorités", x: 430, y: 500 },
  ];
  return (
    <div style={panel}>
      <svg width={860} height={560} style={{ position: "absolute", inset: 0 }}>
        {nodes.map((n, i) => {
          const p = ramp(t, at + 0.3 + i * 0.35, 0.6);
          return (
            <line
              key={n.label}
              x1={430}
              y1={280}
              x2={430 + (n.x - 430) * p}
              y2={280 + (n.y - 280) * p}
              stroke="rgba(255,255,255,0.4)"
              strokeWidth={1.5}
            />
          );
        })}
      </svg>
      <div
        style={{
          position: "absolute",
          left: 430 - 110,
          top: 280 - 44,
          width: 220,
          height: 88,
          background: color.teal,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 24,
          fontWeight: 560,
        }}
      >
        Compliance officer
      </div>
      {nodes.map((n, i) => {
        const p = ramp(t, at + 0.7 + i * 0.35, 0.4);
        return (
          <div
            key={n.label}
            style={{
              position: "absolute",
              left: n.x - 150,
              top: n.y - 32,
              width: 300,
              height: 64,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid rgba(255,255,255,0.45)",
              background: "#000",
              fontSize: 24,
              opacity: p,
            }}
          >
            {n.label}
          </div>
        );
      })}
    </div>
  );
};

// Mission 6 : 43 points pour plus de 40 collaborateurs, puis le contrôle qui repasse.
export const Training: React.FC<{ at: number }> = ({ at }) => {
  const t = useTime();
  const n = 43;
  const sweep = ramp(t, at + 0.2, 1.8);
  const check = ramp(t, at + 2.1, 0.9);
  return (
    <div style={{ ...panel, display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(11, 52px)", gap: 22, justifyContent: "center" }}>
        {Array.from({ length: n }).map((_, i) => {
          const on = i / n < sweep;
          const verified = i / n < check;
          return (
            <div
              key={i}
              style={{
                width: 52,
                height: 52,
                borderRadius: 52,
                boxSizing: "border-box",
                border: `2px solid ${on ? color.teal : "rgba(255,255,255,0.22)"}`,
                background: verified ? color.teal : "transparent",
              }}
            />
          );
        })}
      </div>
      <div style={{ display: "flex", justifyContent: "center", gap: 48, marginTop: 44, fontSize: 22, color: "rgba(255,255,255,0.7)" }}>
        <span>
          <span style={{ display: "inline-block", width: 14, height: 14, borderRadius: 14, border: `2px solid ${color.teal}`, marginRight: 10 }} />
          formé
        </span>
        <span>
          <span style={{ display: "inline-block", width: 14, height: 14, borderRadius: 14, background: color.teal, marginRight: 10 }} />
          vérifié dans la durée
        </span>
      </div>
    </div>
  );
};
