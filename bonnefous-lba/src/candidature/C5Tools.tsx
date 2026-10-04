import React from "react";
import { APP } from "../app/Frame";
import { ScreenDepot } from "../app/ScreenDepot";
import { ScreenDossier } from "../app/ScreenDossier";
import { ScreenQueue } from "../app/ScreenQueue";
import { ScreenSuivi } from "../app/ScreenSuivi";
import { Plus, Stage } from "../lib/Chrome";
import { FadeIn, LineUp, Rule, Shown, ramp, useTime } from "../lib/motion";
import { color, font } from "../lib/theme";

const S = 0.34;

// Un écran de Vigie réduit, recadré sur sa fenêtre.
const Mini: React.FC<{ children: React.ReactNode; label: string }> = ({ children, label }) => (
  <div>
    <div style={{ fontSize: 18, color: color.graphite, marginBottom: 8 }}>{label}</div>
    <div style={{ width: APP.width * S, height: APP.height * S, overflow: "hidden", position: "relative", borderRadius: 6 }}>
      <div style={{ position: "absolute", left: -APP.left * S, top: -APP.top * S, width: 1920, height: 1080, transform: `scale(${S})`, transformOrigin: "top left" }}>{children}</div>
    </div>
  </div>
);

const terms = [
  { text: "Construit hors de mon temps de travail", at: 9.2 },
  { text: "Accord écrit : il fixe à qui le logiciel appartient", at: 10.6 },
  { text: "Documenté, pour que d'autres puissent le maintenir", at: 13.0 },
];

const Software: React.FC = () => (
  <>
    <div style={{ position: "absolute", left: 120, top: 165, display: "flex", gap: 18, alignItems: "baseline" }}>
      <span style={{ color: color.teal, fontSize: 22 }}>1/2</span>
      <span style={{ fontSize: 40, letterSpacing: "-0.02em" }}>
        <LineUp at={0.3}>Le logiciel de suivi</LineUp>
      </span>
      <FadeIn at={0.9} rise={0} style={{ fontSize: 22, color: color.graphite }}>
        celui de la vidéo sur la LBA
      </FadeIn>
    </div>
    <FadeIn at={0.6} style={{ position: "absolute", left: 120, top: 250, display: "grid", gridTemplateColumns: "repeat(2, auto)", gap: "22px 24px" }}>
      <Mini label="Dossiers">
        <ScreenDossier t0={0.8} />
      </Mini>
      <Mini label="Dépôt par les collaborateurs">
        <ScreenDepot t0={1.2} />
      </Mini>
      <Mini label="File de validation">
        <ScreenQueue t0={1.6} />
      </Mini>
      <Mini label="Alertes">
        <ScreenSuivi t0={1.0} />
      </Mini>
    </FadeIn>
    <div style={{ position: "absolute", left: 1380, right: 120, top: 280 }}>
      <FadeIn at={9.1} style={{ fontSize: 18, letterSpacing: "0.06em", textTransform: "uppercase", color: color.graphite, fontWeight: 520 }}>
        Le cadre
      </FadeIn>
      <div style={{ marginTop: 14, borderTop: `1px solid ${color.ink}` }}>
        {terms.map((x) => (
          <FadeIn key={x.text} at={x.at} style={{ display: "flex", gap: 12, alignItems: "baseline", padding: "20px 0", borderBottom: `1px solid ${color.rule}`, fontSize: 27, lineHeight: 1.25 }}>
            <Plus size={24} />
            <span>{x.text}</span>
          </FadeIn>
        ))}
      </div>
    </div>
  </>
);

const Doc: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 88, height: 112, background: "#fff", border: `1.5px solid ${color.ink}`, transform: `rotate(${r}deg)`, padding: "14px 12px", boxSizing: "border-box" }}>
    {[60, 48, 56, 34].map((w, i) => (
      <div key={i} style={{ width: w, height: 4, background: color.rule, marginBottom: 10 }} />
    ))}
  </div>
);

const Local: React.FC = () => {
  const t = useTime();
  const out = ramp(t, 17.2, 1.2);
  const risk = ramp(t, 21.3, 0.4);
  const local = ramp(t, 25.2, 0.6);
  const cloudFade = 1 - local * 0.75;
  return (
    <>
      <div style={{ position: "absolute", left: 120, top: 165, display: "flex", gap: 18, alignItems: "baseline" }}>
        <span style={{ color: color.teal, fontSize: 22 }}>2/2</span>
        <span style={{ fontSize: 40, letterSpacing: "-0.02em" }}>
          <LineUp at={16.7}>Une IA locale pour les collaborateurs</LineUp>
        </span>
      </div>

      <Shown from={16.6} to={30.7} fade={0.15}>
        <div style={{ position: "absolute", left: 120, top: 300, width: 760, height: 520, border: `2px solid ${local > 0 ? color.teal : color.ink}`, boxSizing: "border-box" }}>
          <div style={{ position: "absolute", left: 24, top: 18, fontSize: 20, letterSpacing: "0.06em", textTransform: "uppercase", fontWeight: 560, color: local > 0 ? color.tealDeep : color.graphite }}>
            L'étude
          </div>
          <Doc x={70} y={190} r={-4} />
          <Doc x={110} y={176} r={3} />
          <div style={{ position: "absolute", left: 60, top: 330, fontSize: 22, color: color.graphite }}>Documents clients</div>
          <div
            style={{
              position: "absolute",
              left: 400,
              top: 150,
              width: 300,
              height: 220,
              background: color.tealSoft,
              border: `1.5px solid ${color.teal}`,
              opacity: local,
              transform: `scale(${0.94 + local * 0.06})`,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "0 26px",
              boxSizing: "border-box",
            }}
          >
            <div style={{ fontSize: 26, letterSpacing: "-0.015em" }}>Machine locale</div>
            <div style={{ fontSize: 19, color: color.graphite, marginTop: 6, fontFamily: font.mono }}>modèles open source</div>
          </div>
          <div style={{ position: "absolute", left: 230, top: 258, height: 2, width: 160 * local, background: color.teal }} />
        </div>

        <div style={{ position: "absolute", left: 880, top: 548, height: 2, width: 260 * out, borderTop: `2px dashed ${color.alert}`, opacity: cloudFade }} />
        <div
          style={{
            position: "absolute",
            left: 1150,
            top: 440,
            width: 340,
            height: 210,
            border: `2px dashed ${color.alert}`,
            boxSizing: "border-box",
            opacity: out * cloudFade,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 30px",
          }}
        >
          <div style={{ fontSize: 30 }}>Outils cloud</div>
          <div style={{ fontSize: 21, color: color.alert, marginTop: 6 }}>hors de l'étude</div>
        </div>
        <div style={{ position: "absolute", left: 1150, top: 690, display: "flex", gap: 12, opacity: risk * cloudFade }}>
          {["Secret professionnel", "Protection des données"].map((x) => (
            <span key={x} style={{ fontSize: 21, color: color.alert, background: color.alertSoft, border: "1px solid #F0C4BD", padding: "8px 14px", borderRadius: 4 }}>
              {x}
            </span>
          ))}
        </div>
        <FadeIn at={26.6} style={{ position: "absolute", left: 120, top: 860, fontSize: 44, letterSpacing: "-0.025em" }}>
          Les documents ne sortent pas de la maison.
        </FadeIn>
      </Shown>

      <Shown from={30.7} to={42.0} fade={0.15}>
        <div style={{ position: "absolute", left: 120, top: 270, display: "flex", gap: 12 }}>
          {["Comptabilité", "TVA", "Fiscalité", "Juridique", "RH"].map((x, i) => (
            <FadeIn key={x} at={30.8 + i * 0.35} style={{ fontSize: 26, border: `1px solid ${color.teal}`, color: color.tealDeep, borderRadius: 40, padding: "10px 24px" }}>
              {x}
            </FadeIn>
          ))}
        </div>
        <FadeIn at={34.3} style={{ position: "absolute", left: 120, top: 380, width: 1000, border: `1px solid ${color.rule}`, borderRadius: 10, background: "#fff", boxShadow: "0 24px 50px -30px rgba(0,0,0,0.25)" }}>
          <div style={{ padding: "22px 28px", borderBottom: `1px solid ${color.rule}` }}>
            <div style={{ fontSize: 16, color: color.stone, letterSpacing: "0.05em", textTransform: "uppercase" }}>Question</div>
            <div style={{ fontSize: 25, marginTop: 6, lineHeight: 1.3 }}>Comment traiter la TVA sur une prestation facturée à un client établi à l'étranger ?</div>
          </div>
          <div style={{ padding: "22px 28px" }}>
            <div style={{ fontSize: 16, color: color.stone, letterSpacing: "0.05em", textTransform: "uppercase" }}>Réponse proposée</div>
            {[880, 820, 860, 520].map((w, i) => (
              <div key={i} style={{ width: w * ramp(t, 34.8 + i * 0.25, 0.4), height: 12, background: color.mist, borderRadius: 3, marginTop: 14 }} />
            ))}
            <div style={{ display: "flex", gap: 10, marginTop: 22, alignItems: "center", fontSize: 19 }}>
              <span style={{ color: color.graphite }}>Sources citées :</span>
              {["Texte suisse 1", "Texte suisse 2"].map((x) => (
                <span key={x} style={{ fontFamily: font.mono, fontSize: 16, background: color.mist2, border: `1px solid ${color.rule}`, padding: "4px 8px", borderRadius: 3 }}>
                  {x}
                </span>
              ))}
              <span style={{ marginLeft: "auto", color: color.wait, background: color.waitSoft, border: "1px solid #EAD3A2", padding: "5px 10px", borderRadius: 4, fontSize: 17 }}>
                À vérifier par un collaborateur
              </span>
            </div>
          </div>
        </FadeIn>
        <div style={{ position: "absolute", left: 1220, right: 120, top: 400, fontSize: 34, lineHeight: 1.25, letterSpacing: "-0.02em" }}>
          <LineUp at={34.6}>Elle cite ses sources.</LineUp>
          <LineUp at={35.6}>Un humain vérifie.</LineUp>
          <div style={{ height: 40 }} />
          <FadeIn at={37.9} style={{ fontSize: 28, color: color.graphite, lineHeight: 1.35 }}>
            Ce n'est pas un oracle. Elle ne vaudra pas toujours les meilleurs modèles cloud.
          </FadeIn>
        </div>
      </Shown>

      <Shown from={42.0} to={60} fade={0.15}>
        <div style={{ position: "absolute", left: 120, top: 290, fontSize: 90, fontWeight: 300, letterSpacing: "-0.045em", lineHeight: 1 }}>
          <LineUp at={42.1}>Mac Studio</LineUp>
        </div>
        <FadeIn at={42.5} style={{ position: "absolute", left: 120, top: 410, fontSize: 32, color: color.graphite, lineHeight: 1.35 }}>
          Financé par moi. Mis à disposition de la fiduciaire
          <br />
          dans le cadre d'un accord écrit.
        </FadeIn>
        <div style={{ position: "absolute", left: 120, right: 120, top: 600 }}>
          <Rule at={44.0} color={color.ink} />
          <div style={{ display: "flex" }}>
            {["Accès contrôlé", "Chiffrement", "Sauvegardes"].map((x, i) => (
              <FadeIn key={x} at={44.6 + i * 0.6} style={{ flex: 1, display: "flex", gap: 12, alignItems: "baseline", paddingTop: 30, fontSize: 42, letterSpacing: "-0.02em" }}>
                <Plus size={34} />
                {x}
              </FadeIn>
            ))}
          </div>
        </div>
      </Shown>
    </>
  );
};

export const C5Tools: React.FC = () => {
  const t = useTime();
  return (
    <Stage n="05" label="Les outils">
      {t < 16.6 ? <Software /> : <Local />}
    </Stage>
  );
};
