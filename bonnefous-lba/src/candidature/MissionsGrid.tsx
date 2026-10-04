import React from "react";
import { FadeIn } from "../lib/motion";
import { color } from "../lib/theme";
import { Alerts, Decisions, Outside, Tracking, Training, Upkeep } from "../scenes/officer/missions";

// Les six missions de la première vidéo, mêmes animations, réduites en grille.
const items = [
  { title: "Suivi des dossiers", Anim: Tracking },
  { title: "Maintien à jour", Anim: Upkeep },
  { title: "Alertes", Anim: Alerts },
  { title: "Décisions", Anim: Decisions },
  { title: "Interface OAR et MROS", Anim: Outside },
  { title: "Formation", Anim: Training },
];

const SCALE = 0.58;

export const MissionsGrid: React.FC<{ at: number; step?: number; top?: number }> = ({ at, step = 0.35, top = 300 }) => (
  <div style={{ position: "absolute", left: 120, right: 120, top, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", columnGap: 40, rowGap: 28 }}>
    {items.map((m, i) => (
      <FadeIn key={m.title} at={at + i * step} rise={10}>
        <div style={{ display: "flex", gap: 14, alignItems: "baseline", borderTop: "1px solid rgba(255,255,255,0.22)", paddingTop: 14 }}>
          <span style={{ color: color.teal, fontSize: 20, fontVariantNumeric: "tabular-nums" }}>{String(i + 1).padStart(2, "0")}</span>
          <span style={{ fontSize: 26, letterSpacing: "-0.015em" }}>{m.title}</span>
        </div>
        <div style={{ width: 860 * SCALE, height: 560 * SCALE, marginTop: 10, overflow: "hidden" }}>
          <div style={{ transform: `scale(${SCALE})`, transformOrigin: "top left" }}>
            <m.Anim at={at + i * step} />
          </div>
        </div>
      </FadeIn>
    ))}
  </div>
);
