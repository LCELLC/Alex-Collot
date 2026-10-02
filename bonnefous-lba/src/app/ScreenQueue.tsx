import React from "react";
import { interpolate } from "remotion";
import { ramp, useTime } from "../lib/motion";
import { color } from "../lib/theme";
import { queue } from "./data";
import { APP, Frame } from "./Frame";
import { Badge, Button, Cursor, Mono, RiskPill, typed } from "./ui";

const COLS = "150px 360px 1fr 80px 150px 170px";
const ROW_H = 64;
const TABLE_TOP = 58 + 150; // première ligne, coordonnées fenêtre
const ACTION_X = APP.width - 28 - 85;
const PANEL_W = 600;

const facts =
  "Virement entrant de CHF 1,8 mio depuis un tiers sans lien apparent avec l'activité déclarée. Signalé par J. Reber le 30.09.2026. Justificatif demandé, pas de réponse à ce jour.";

export const ScreenQueue: React.FC<{ t0: number }> = ({ t0 }) => {
  const T = useTime();
  const t = T - t0;
  const validateAt = 2.4;
  const validated = t >= validateAt;
  const collapse = ramp(t, 3.0, 0.5);
  const openAt = 4.2;
  const panel = ramp(t, openAt, 0.5);
  const mrosAt = 5.8;
  const draft = t >= mrosAt + 0.15;

  const rowY = (i: number) => TABLE_TOP + i * ROW_H + ROW_H / 2;
  const panelX = APP.width - PANEL_W;

  return (
    <Frame
      who="officer"
      active="Ma file"
      crumbs={["Ma file"]}
      overlay={
        <>
          {panel > 0 && (
            <div
              className="absolute bottom-0 bg-white"
              style={{
                top: 58,
                left: panelX,
                width: PANEL_W,
                transform: `translateX(${(1 - panel) * PANEL_W}px)`,
                borderLeft: `1px solid ${color.rule}`,
                boxShadow: "-20px 0 40px -20px rgba(0,0,0,0.18)",
                zIndex: 30,
              }}
            >
              {!draft ? (
                <div className="px-6 py-6">
                  <div className="flex items-center gap-2">
                    <Badge t="alert">Risque élevé</Badge>
                    <Mono style={{ color: color.stone, fontSize: 14 }}>DOS-2026-0377</Mono>
                  </div>
                  <div className="mt-3 text-[26px] font-semibold tracking-[-0.02em]">Calèche Participations SA</div>
                  <div className="mt-1 text-[15px]" style={{ color: color.graphite }}>
                    Société non opérationnelle · administration par nos soins
                  </div>
                  <div className="mt-5 rounded-[8px] px-4 py-3 text-[15.5px] leading-relaxed" style={{ background: color.alertSoft, border: `1px solid #F0C4BD` }}>
                    <div className="mb-1 text-[13px] font-semibold uppercase tracking-[0.05em]" style={{ color: color.alert }}>
                      Signalement
                    </div>
                    {facts}
                  </div>
                  <div className="mt-6 text-[13px] uppercase tracking-[0.05em]" style={{ color: color.stone }}>
                    Décision
                  </div>
                  <div className="mt-3 flex flex-col gap-2">
                    <Button style={{ justifyContent: "flex-start", height: 44 }}>Demander un complément</Button>
                    <Button style={{ justifyContent: "flex-start", height: 44 }}>Escalader à la direction</Button>
                    <Button kind="danger" pressed={ramp(T, t0 + mrosAt - 0.05, 0.1) - ramp(T, t0 + mrosAt + 0.08, 0.1)} style={{ justifyContent: "flex-start", height: 44 }}>
                      Préparer une communication au MROS
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="px-6 py-6">
                  <div className="flex items-center gap-2">
                    <Badge t="wait">Brouillon · non transmis</Badge>
                  </div>
                  <div className="mt-3 text-[24px] font-semibold tracking-[-0.02em]">Communication au MROS</div>
                  <div className="mt-1 text-[15px]" style={{ color: color.graphite }}>
                    Préparée à partir du dossier. Rien ne part sans décision.
                  </div>
                  <div className="mt-5 flex flex-col gap-3 text-[15px]">
                    {[
                      ["Relation d'affaires", "Calèche Participations SA"],
                      ["Dossier", "DOS-2026-0377"],
                      ["Pièces jointes", "4 documents du dossier"],
                    ].map(([k, v]) => (
                      <div key={k} className="flex border-b pb-2" style={{ borderColor: color.rule }}>
                        <span className="w-[170px]" style={{ color: color.stone }}>
                          {k}
                        </span>
                        <span>{v}</span>
                      </div>
                    ))}
                    <div>
                      <div className="mb-1" style={{ color: color.stone }}>
                        Faits
                      </div>
                      <div className="min-h-[96px] rounded-[6px] border px-3 py-2 leading-relaxed" style={{ borderColor: color.rule }}>
                        {typed(facts, t, mrosAt + 0.3, 70)}
                      </div>
                    </div>
                  </div>
                  <div className="mt-5 rounded-[6px] px-3 py-2 text-[14.5px]" style={{ background: color.tealSoft, color: color.tealDeep }}>
                    La décision de transmettre appartient au compliance officer.
                  </div>
                  <div className="mt-4 flex gap-2">
                    <Button>Enregistrer le brouillon</Button>
                    <Button>Demander un second avis</Button>
                  </div>
                </div>
              )}
            </div>
          )}
          <Cursor
            path={[
              { t: t0 + 0.6, x: 900, y: 700 },
              { t: t0 + validateAt, x: ACTION_X, y: rowY(2), click: true },
              { t: t0 + 3.4, x: ACTION_X - 40, y: rowY(2) + 60 },
              { t: t0 + openAt - 0.05, x: 520, y: rowY(0), click: true },
              { t: t0 + mrosAt, x: panelX + 200, y: 58 + 446, click: true },
              { t: t0 + 9.5, x: panelX + 260, y: 58 + 520 },
            ]}
          />
        </>
      }
    >
      <div className="px-7 pt-6">
        <div className="flex items-end">
          <div>
            <div className="text-[28px] font-semibold tracking-[-0.025em]">Ma file</div>
            <div className="mt-1 text-[15px]" style={{ color: color.graphite }}>
              {validated ? 5 : 6} dossiers à traiter · triés par risque, puis par ancienneté
            </div>
          </div>
          <div className="ml-auto flex gap-2">
            {["Tous", "Élevé · 2", "Moyen · 2", "Faible · 2"].map((f, i) => (
              <span
                key={f}
                className="rounded-[5px] border px-3 py-[5px] text-[14px]"
                style={{ borderColor: i === 0 ? color.ink : color.rule, background: i === 0 ? color.ink : "#fff", color: i === 0 ? "#fff" : color.ink }}
              >
                {f}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <div className="grid px-4 pb-2 text-[13px] uppercase tracking-[0.05em]" style={{ gridTemplateColumns: COLS, color: color.stone, borderBottom: `1px solid ${color.rule}` }}>
            <span>Risque</span>
            <span>Client</span>
            <span>Motif</span>
            <span>Depuis</span>
            <span>Responsable</span>
            <span />
          </div>
          {queue.map((r, i) => {
            const isTarget = i === 2;
            const h = isTarget ? ROW_H * (1 - collapse) : ROW_H;
            const appear = ramp(t, 0.15 + i * 0.1, 0.4);
            return (
              <div
                key={r.ref}
                className="grid items-center overflow-hidden px-4 text-[16px]"
                style={{
                  gridTemplateColumns: COLS,
                  height: h,
                  opacity: appear * (isTarget ? 1 - collapse : 1),
                  borderBottom: h > 1 ? `1px solid ${color.rule}` : "none",
                  background: isTarget && validated ? color.okSoft : i === 0 && panel > 0 ? color.mist2 : undefined,
                }}
              >
                <RiskPill risk={r.risk} />
                <div className="leading-tight">
                  <div className="font-medium">{r.client}</div>
                  <Mono style={{ color: color.stone, fontSize: 13 }}>{r.ref}</Mono>
                </div>
                <span style={{ color: color.graphite }}>{r.reason}</span>
                <span style={{ color: color.stone }}>{r.since}</span>
                <span style={{ color: color.graphite }}>{r.owner}</span>
                <span className="flex justify-end">
                  {isTarget && validated ? (
                    <Badge t="ok">Validé</Badge>
                  ) : (
                    <Button kind={r.action === "Valider" ? "primary" : "ghost"} pressed={isTarget ? interpolate(t, [validateAt - 0.08, validateAt, validateAt + 0.1], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0}>
                      {r.action}
                    </Button>
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </Frame>
  );
};
