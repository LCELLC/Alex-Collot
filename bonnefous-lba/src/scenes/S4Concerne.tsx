import React from "react";
import { Caveat, Stage } from "../lib/Chrome";
import { FadeIn, LineUp, Shown, useTime } from "../lib/motion";
import { color } from "../lib/theme";

const COLS = 50;
const ROWS = 24;

// 1 200 points, un par client. Le balayage n'attribue aucun résultat : il montre l'examen, pas une proportion.
const ClientGrid: React.FC<{ start: number; dur: number }> = ({ start, dur }) => {
  const t = useTime();
  const swept = Math.max(0, Math.min(1, (t - start) / dur)) * COLS * ROWS;
  const dots = [];
  for (let i = 0; i < COLS * ROWS; i++) {
    const seen = i < swept;
    const head = seen && swept - i < 40;
    dots.push(
      <div
        key={i}
        style={{
          width: 11,
          height: 11,
          borderRadius: 11,
          boxSizing: "border-box",
          background: head ? color.teal : seen ? "transparent" : "#D6D6D6",
          border: seen && !head ? `1.5px solid ${color.teal}` : "none",
        }}
      />,
    );
  }
  return <div style={{ display: "grid", gridTemplateColumns: `repeat(${COLS}, 11px)`, gap: 7 }}>{dots}</div>;
};

export const S4Concerne: React.FC = () => (
  <Stage n="04" label="Est-ce que ça nous concerne ?">
    <Shown from={0} to={7.5}>
      <div style={{ position: "absolute", left: 120, top: 300, fontSize: 120, fontWeight: 320, letterSpacing: "-0.045em", lineHeight: 1 }}>
        <LineUp at={0.4}>Est-ce que ça</LineUp>
        <LineUp at={0.8}>nous concerne ?</LineUp>
      </div>
      <FadeIn at={3.2} style={{ position: "absolute", left: 120, top: 620, fontSize: 32, color: color.graphite, lineHeight: 1.4 }}>
        Le caractère <span style={{ color: color.ink }}>professionnel</span> est défini
        <br />à l'<span style={{ color: color.tealDeep }}>art. 12f de l'ordonnance révisée (OBA)</span>.
      </FadeIn>
    </Shown>

    <Shown from={7.5} to={19.1}>
      <FadeIn at={7.7} style={{ position: "absolute", left: 120, top: 190, fontSize: 22, letterSpacing: "0.06em", textTransform: "uppercase", color: color.graphite, fontWeight: 520 }}>
        Les repères qui circulent
      </FadeIn>
      <div style={{ position: "absolute", left: 120, right: 120, top: 280, display: "flex", alignItems: "flex-end", gap: 70 }}>
        <FadeIn at={7.9}>
          <div style={{ fontSize: 30, color: color.graphite }}>plus de</div>
          <div style={{ fontSize: 230, fontWeight: 280, letterSpacing: "-0.06em", lineHeight: 0.9, fontVariantNumeric: "tabular-nums" }}>
            {"50 000"}
            <span style={{ fontSize: 60, letterSpacing: 0, marginLeft: 16, color: color.graphite }}>CHF</span>
          </div>
          <div style={{ fontSize: 30, marginTop: 18 }}>de produit brut par an</div>
        </FadeIn>
        <FadeIn at={10.6} rise={0} style={{ fontSize: 44, color: color.teal, paddingBottom: 60 }}>
          ou
        </FadeIn>
        <FadeIn at={11.2}>
          <div style={{ fontSize: 30, color: color.graphite }}>plus de</div>
          <div style={{ fontSize: 230, fontWeight: 280, letterSpacing: "-0.06em", lineHeight: 0.9 }}>20</div>
          <div style={{ fontSize: 30, marginTop: 18 }}>clients ou actes juridiques par an</div>
        </FadeIn>
      </div>
      <FadeIn at={8.6} style={{ position: "absolute", left: 120, top: 760 }}>
        <Caveat>Seuils d'orientation, à confirmer dans le texte de l'ordonnance et avec notre OAR</Caveat>
      </FadeIn>
    </Shown>

    <Shown from={19.1} to={40}>
      <div style={{ position: "absolute", left: 120, top: 250, width: 640 }}>
        <div style={{ fontSize: 110, fontWeight: 300, letterSpacing: "-0.05em", lineHeight: 1 }}>
          <LineUp at={19.2}>{"1 200"}</LineUp>
        </div>
        <FadeIn at={19.5} style={{ fontSize: 30, color: color.graphite, marginTop: 8 }}>
          clients, trois fiduciaires
        </FadeIn>
        <div style={{ fontSize: 46, letterSpacing: "-0.025em", lineHeight: 1.15, marginTop: 70 }}>
          <LineUp at={20.3}>Probablement oui,</LineUp>
          <LineUp at={20.6}>pour une partie des mandats.</LineUp>
        </div>
        <FadeIn at={22.0} style={{ fontSize: 46, letterSpacing: "-0.025em", lineHeight: 1.15, color: color.teal, marginTop: 34 }}>
          Ça se vérifie mandat par mandat.
        </FadeIn>
      </div>
      <FadeIn at={19.3} style={{ position: "absolute", left: 830, top: 262 }}>
        <ClientGrid start={20.4} dur={9} />
      </FadeIn>
    </Shown>
  </Stage>
);
