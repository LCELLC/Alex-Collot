import React from "react";
import { Plus, Stage } from "../lib/Chrome";
import { FadeIn, LineUp, Rule, Shown, ramp, useTime } from "../lib/motion";
import { color } from "../lib/theme";

const conditions = ["À titre professionnel", "Pour le compte de tiers", "En lien avec des transactions financières"];

const services: { text: string; at: number }[] = [
  { text: "Achat ou vente d'immeubles", at: 10.0 },
  { text: "Création ou fondation de sociétés non opérationnelles en Suisse, ou de sociétés étrangères", at: 11.8 },
  { text: "Gestion ou administration de sociétés non opérationnelles", at: 14.6 },
  { text: "Apports et distributions en faveur de ces sociétés", at: 16.4 },
  { text: "Achat ou vente de sociétés via une société non opérationnelle", at: 18.0 },
  { text: "Mise à disposition d'une adresse ou de locaux de domicile, pour plus de 6 mois", at: 20.6 },
];

export const S3Metier: React.FC = () => {
  const t = useTime();
  return (
    <Stage n="03" label="Ce qui change dans notre métier">
      <Shown from={0} to={24.5} fade={0.5}>
        <div style={{ position: "absolute", left: 120, top: 165, fontSize: 80, fontWeight: 340, letterSpacing: "-0.04em", lineHeight: 1.02 }}>
          <LineUp at={0.4}>Une nouvelle catégorie :</LineUp>
          <LineUp at={0.9}>
            <span style={{ color: color.teal }}>les conseillers.</span>
          </LineUp>
        </div>

        <div style={{ position: "absolute", left: 120, right: 120, top: 395, display: "flex", alignItems: "center", gap: 18 }}>
          {conditions.map((c, i) => (
            <React.Fragment key={c}>
              {i > 0 && (
                <FadeIn at={4.0 + i * 1.3} rise={0} style={{ fontSize: 24, color: color.graphite }}>
                  et
                </FadeIn>
              )}
              <FadeIn
                at={4.0 + i * 1.3}
                style={{ border: `1px solid ${color.teal}`, color: color.tealDeep, borderRadius: 40, padding: "12px 26px", fontSize: 27, letterSpacing: "-0.01em" }}
              >
                {c}
              </FadeIn>
            </React.Fragment>
          ))}
        </div>

        <div style={{ position: "absolute", left: 120, right: 120, top: 505 }}>
          <Rule at={9.6} color={color.rule} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 80, rowGap: 0 }}>
            {services.map((s, i) => {
              const last = i === services.length - 1;
              return (
                <FadeIn
                  key={s.text}
                  at={s.at}
                  style={{
                    display: "flex",
                    gap: 14,
                    alignItems: "baseline",
                    padding: "26px 0",
                    borderBottom: `1px solid ${color.rule}`,
                    fontSize: 31,
                    lineHeight: 1.25,
                    letterSpacing: "-0.01em",
                    color: last ? color.tealDeep : color.ink,
                  }}
                >
                  <Plus size={30} />
                  <span>{s.text}</span>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </Shown>

      <Shown from={24.6} to={40} fade={0.6} style={{ position: "absolute", left: 120, right: 120, top: 210 }}>
        <div style={{ fontSize: 20, letterSpacing: "0.06em", textTransform: "uppercase", color: color.graphite, fontWeight: 520 }}>Deux choses à retenir</div>
        <div style={{ fontSize: 86, fontWeight: 340, letterSpacing: "-0.04em", lineHeight: 1.04, marginTop: 34, maxWidth: 1500 }}>
          <LineUp at={25.2}>On peut être concerné sans jamais</LineUp>
          <LineUp at={25.6}>toucher à l'argent du client.</LineUp>
        </div>
        <div style={{ marginTop: 70, opacity: 0.3 + ramp(t, 29.2, 0.4) * 0.7 }}>
          <Rule at={29.0} color={color.ink} />
        </div>
        <div style={{ display: "flex", gap: 80, marginTop: 50, alignItems: "baseline" }}>
          <div style={{ fontSize: 56, fontWeight: 360, letterSpacing: "-0.03em", lineHeight: 1.1, width: 900 }}>
            <LineUp at={29.3}>Être fiduciaire ne suffit pas</LineUp>
            <LineUp at={29.6}>à être assujetti.</LineUp>
          </div>
          <FadeIn at={31.0} style={{ fontSize: 34, lineHeight: 1.3, color: color.tealDeep, maxWidth: 560 }}>
            Ce qui compte, ce sont les prestations réellement fournies. Mandat par mandat.
          </FadeIn>
        </div>
      </Shown>
    </Stage>
  );
};
