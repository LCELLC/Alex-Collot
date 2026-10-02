import React from "react";
import { AbsoluteFill } from "remotion";
import { Wordmark } from "../lib/Chrome";
import { color, font } from "../lib/theme";

const swatches: { name: string; hex: string; use: string; dark?: boolean }[] = [
  { name: "Papier", hex: color.paper, use: "Fond principal" },
  { name: "Encre", hex: color.ink, use: "Texte, chiffres", dark: true },
  { name: "Marine", hex: color.navy, use: "Scènes clés, compliance officer", dark: true },
  { name: "Pierre", hex: color.stone, use: "Texte secondaire, sources" },
  { name: "Filet", hex: color.rule, use: "Lignes, bordures d'interface" },
  { name: "Brique", hex: color.signal, use: "Dates, alertes. Avec parcimonie", dark: true },
  { name: "Sapin", hex: color.ok, use: "Statut complet, validé", dark: true },
  { name: "Ocre", hex: color.wait, use: "En attente, à revoir", dark: true },
];

export const DirectionBoard: React.FC = () => (
  <AbsoluteFill style={{ background: color.paper, padding: "72px 96px", color: color.ink, fontFamily: font.sans }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
      <div style={{ fontFamily: font.mono, fontSize: 16, color: color.stone, letterSpacing: "0.04em", textTransform: "uppercase" }}>
        Direction visuelle · proposition · v0
      </div>
      <Wordmark size={20} />
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "1.15fr 1fr", gap: 88, marginTop: 56 }}>
      <div>
        <div style={{ fontFamily: font.serif, fontSize: 200, lineHeight: 0.85, letterSpacing: "-0.035em" }}>
          1<sup style={{ fontSize: "0.38em", verticalAlign: "0.95em", marginRight: 14 }}>er</sup> déc.
        </div>
        <div style={{ fontFamily: font.mono, fontSize: 15, color: color.stone, marginTop: 18 }}>
          Instrument Serif · titres, dates, grands chiffres
        </div>

        <div style={{ fontSize: 40, lineHeight: 1.18, letterSpacing: "-0.018em", fontWeight: 430, marginTop: 52, maxWidth: 740 }}>
          On peut être concerné sans jamais toucher à l'argent du client.
        </div>
        <div style={{ fontFamily: font.mono, fontSize: 15, color: color.stone, marginTop: 14 }}>
          Geist · texte à l'écran, interface
        </div>

        <div style={{ fontFamily: font.mono, fontSize: 22, marginTop: 44, display: "flex", gap: 28, alignItems: "center" }}>
          <span>DOS-2026-0418</span>
          <span style={{ color: color.stone }}>revue 14.11.2026</span>
          <span
            style={{
              fontFamily: font.sans,
              fontSize: 15,
              fontWeight: 560,
              color: color.wait,
              border: `1px solid ${color.wait}`,
              borderRadius: 4,
              padding: "3px 8px",
            }}
          >
            Pièce manquante
          </span>
        </div>
        <div style={{ fontFamily: font.mono, fontSize: 15, color: color.stone, marginTop: 14 }}>
          Geist Mono · références, dates, données d'interface
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, alignContent: "start" }}>
        {swatches.map((s) => (
          <div key={s.name} style={{ border: `1px solid ${color.rule}`, borderRadius: 6, overflow: "hidden", background: "#FBFAF6" }}>
            <div style={{ height: 112, background: s.hex, borderBottom: `1px solid ${color.rule}` }} />
            <div style={{ padding: "12px 14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, fontWeight: 560 }}>
                <span>{s.name}</span>
                <span style={{ fontFamily: font.mono, fontWeight: 400, color: color.stone, fontSize: 15 }}>{s.hex}</span>
              </div>
              <div style={{ fontSize: 14, color: color.stone, marginTop: 4 }}>{s.use}</div>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div style={{ position: "absolute", left: 96, bottom: 56, fontSize: 15, color: color.stone, maxWidth: 1200 }}>
      Palette proposée faute d'accès à bonnefouspartners.ch depuis l'environnement de production. Le wordmark est provisoire.
    </div>
  </AbsoluteFill>
);
