import React from "react";
import { interpolate } from "remotion";
import { ramp, useTime } from "../lib/motion";
import { color } from "../lib/theme";
import { dossier, people } from "./data";
import { APP, Frame } from "./Frame";
import { Badge, Button, Cursor, Mono } from "./ui";

// Repères en coordonnées de la fenêtre.
const DROP = { x: APP.side + 28, y: 58 + 118, w: 880, h: 280 };
const DROP_CENTER = { x: DROP.x + DROP.w / 2, y: DROP.y + DROP.h / 2 };

const FileChip: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <div className="flex items-center gap-3 rounded-[6px] border bg-white px-3 py-2" style={{ borderColor: color.rule, boxShadow: "0 8px 20px -8px rgba(0,0,0,0.3)", ...style }}>
    <span className="flex h-[34px] w-[28px] items-end justify-center rounded-[3px] pb-[3px] text-[9px] font-bold text-white" style={{ background: "#B6403A" }}>
      PDF
    </span>
    <div className="leading-tight">
      <div className="text-[15px] font-medium">releve_compte_sept.pdf</div>
      <div className="text-[13px]" style={{ color: color.stone }}>
        2 pages · 184 Ko
      </div>
    </div>
  </div>
);

export const ScreenDepot: React.FC<{ t0: number }> = ({ t0 }) => {
  const T = useTime();
  const t = T - t0;
  const dragStart = 0.8;
  const dragEnd = 2.3;
  const dropped = t >= dragEnd;
  const reading = ramp(t, dragEnd, 0.9);
  const recognised = t >= dragEnd + 1.0;
  const relance = ramp(t, 5.2, 0.4);
  const sent = ramp(t, 6.2, 0.5);
  const hover = t > dragStart + 0.9 && !dropped;

  const fx = interpolate(t, [dragStart, dragEnd], [470, DROP_CENTER.x - 120], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (v) => 1 - Math.pow(1 - v, 3) });
  const fy = interpolate(t, [dragStart, dragEnd], [790, DROP_CENTER.y - 30], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (v) => 1 - Math.pow(1 - v, 3) });

  return (
    <Frame
      who="staff"
      active="Déposer des pièces"
      crumbs={["Mes clients", dossier.client, "Déposer"]}
      overlay={
        <>
          {!dropped && t > dragStart - 0.3 && <FileChip style={{ position: "absolute", left: fx, top: fy, transform: "rotate(-2deg)", zIndex: 40 }} />}
          <Cursor
            path={[
              { t: t0 + 0.2, x: 520, y: 840 },
              { t: t0 + dragStart, x: 480, y: 800 },
              { t: t0 + dragEnd, x: DROP_CENTER.x - 110, y: DROP_CENTER.y - 20, click: true },
              { t: t0 + 4.0, x: DROP_CENTER.x - 60, y: DROP_CENTER.y + 120 },
              { t: t0 + 9, x: DROP_CENTER.x - 40, y: DROP_CENTER.y + 160 },
            ]}
          />
        </>
      }
    >
      <div className="px-7 pt-6">
        <div className="flex items-end">
          <div>
            <div className="text-[28px] font-semibold tracking-[-0.025em]">Déposer des pièces</div>
            <div className="mt-1 text-[15px]" style={{ color: color.graphite }}>
              {dossier.client} · <Mono>{dossier.ref}</Mono>
            </div>
          </div>
        </div>

        <div className="mt-5 flex gap-6">
          <div style={{ width: DROP.w }}>
            <div
              className="flex flex-col items-center justify-center rounded-[10px] text-center"
              style={{
                height: DROP.h,
                border: `2px dashed ${hover ? color.teal : "#CFCFCF"}`,
                background: hover ? color.tealSoft : "#FAFAFA",
              }}
            >
              <div className="text-[22px] font-medium">Glissez vos documents ici</div>
              <div className="mt-2 text-[15px]" style={{ color: color.stone }}>
                PDF, photo ou scan. Vigie reconnaît le type de pièce, vous n'avez rien à classer.
              </div>
            </div>

            <div className="mt-6 text-[14px] uppercase tracking-[0.05em]" style={{ color: color.stone }}>
              Déposé maintenant
            </div>
            <div className="mt-2 rounded-[8px] border" style={{ borderColor: color.rule, opacity: dropped ? 1 : 0.0 }}>
              <div className="flex items-center gap-4 px-4 py-3">
                <FileChip style={{ boxShadow: "none", border: "none", padding: 0 }} />
                <div className="ml-auto flex items-center gap-3 text-[15px]">
                  {!recognised && (
                    <>
                      <span style={{ color: color.stone }}>Lecture du document</span>
                      <div className="h-[4px] w-[120px] rounded-full" style={{ background: color.mist }}>
                        <div className="h-full rounded-full" style={{ width: `${reading * 100}%`, background: color.teal }} />
                      </div>
                    </>
                  )}
                  {recognised && (
                    <>
                      <span style={{ color: color.stone }}>Type reconnu</span>
                      <Badge t="teal">Origine des fonds · relevé de compte</Badge>
                      <span className="text-[14px] underline" style={{ color: color.stone }}>
                        Modifier
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div
              className="mt-6 flex items-center gap-4 rounded-[8px] px-5 py-4"
              style={{ background: color.okSoft, border: `1px solid #BFDCCB`, opacity: sent, transform: `translateY(${(1 - sent) * 12}px)` }}
            >
              <span className="h-[10px] w-[10px] rounded-full" style={{ background: color.ok }} />
              <div className="leading-snug">
                <div className="text-[18px] font-semibold" style={{ color: color.ok }}>
                  Transmis au compliance
                </div>
                <div className="text-[15px]" style={{ color: color.graphite }}>
                  En attente de validation par {people.officer.name}. Vous n'avez rien d'autre à faire.
                </div>
              </div>
              <Mono className="ml-auto" style={{ color: color.stone, fontSize: 14 }}>
                02.10.2026 · 10:42
              </Mono>
            </div>
          </div>

          <div className="flex-1 rounded-[8px] border" style={{ borderColor: color.rule }}>
            <div className="px-5 py-4 text-[17px] font-semibold" style={{ borderBottom: `1px solid ${color.rule}` }}>
              Ce qui manque pour ce dossier
            </div>
            <div className="px-5 py-4" style={{ borderBottom: `1px solid ${color.rule}` }}>
              <div className="flex items-center">
                <span className="text-[16px] font-medium">Origine des fonds</span>
                <span className="ml-auto">{recognised ? <Badge t="ok">Reçue</Badge> : <Badge t="wait">Manquante</Badge>}</span>
              </div>
              <div className="mt-1 text-[14px]" style={{ color: color.stone }}>
                {recognised ? "Déposée à l'instant" : "Demandée le 02.10.2026 par N. Castella"}
              </div>
            </div>
            <div className="px-5 py-4" style={{ borderBottom: `1px solid ${color.rule}` }}>
              <div className="flex items-center">
                <span className="text-[16px] font-medium">Passeport de l'ayant droit</span>
                <span className="ml-auto">
                  <Badge t="wait">Expire le 12.11.2026</Badge>
                </span>
              </div>
              <div className="mt-2 rounded-[6px] px-3 py-2 text-[14px]" style={{ background: color.mist2, opacity: relance }}>
                Relance automatique au client programmée le <Mono>05.10.2026</Mono>
              </div>
            </div>
            <div className="px-5 py-4 text-[14px]" style={{ color: color.stone }}>
              Tout le reste est complet.
            </div>
            <div className="px-5">
              <Button style={{ opacity: 0.6 }}>Voir le dossier</Button>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
