import React from "react";
import { ramp, useTime } from "../lib/motion";
import { color } from "../lib/theme";
import { alerts } from "./data";
import { APP, Frame } from "./Frame";
import { Badge, Button, Cursor, Mono, typed } from "./ui";

const kpis = [
  { label: "Dossiers complets", value: "78 %", bar: 0.78, note: "244 sur 312" },
  { label: "Risque élevé", value: "14", note: "dossiers suivis" },
  { label: "Revues à venir", value: "22", note: "dans les 30 jours" },
  { label: "Revues en retard", value: "3", note: "à traiter", alert: true },
  { label: "Formation LBA", value: "31 / 43", bar: 31 / 43, note: "collaborateurs formés" },
];

const reviews = [
  { client: "Marbrerie Ostinelli SA", due: "18.09.2026", late: true },
  { client: "Arlaud & Fils SA", due: "25.09.2026", late: true },
  { client: "Hôtel du Pré-Vert Sàrl", due: "30.09.2026", late: true },
  { client: "Atelier Lumen Sàrl", due: "09.10.2026" },
  { client: "Claire Duverney", due: "15.10.2026" },
];

const journalBase = [
  { at: "02.10.2026 10:42", who: "L. Fontannaz", what: "Pièce déposée · DOS-2026-0418 · origine des fonds" },
  { at: "02.10.2026 10:31", who: "N. Castella", what: "Dossier validé · DOS-2026-0418" },
  { at: "02.10.2026 10:18", who: "N. Castella", what: "Brouillon MROS enregistré · DOS-2026-0377" },
  { at: "02.10.2026 09:14", who: "N. Castella", what: "Complément demandé · DOS-2026-0418" },
];

const NOTE = "Homonyme. Date de naissance différente, vérifiée sur le passeport au dossier (reçu le 24.09.2026).";
const ALERT_X = APP.side + 28 + 960; // colonne de droite, coordonnées fenêtre
const ALERT_TOP = 58 + 306;
const DRAWER_W = 640;

export const ScreenSuivi: React.FC<{ t0: number }> = ({ t0 }) => {
  const T = useTime();
  const t = T - t0;
  const arrive = 5.0;
  const openAt = 6.4;
  const pickAt = 8.4;
  const typeAt = 8.9;
  const closeAt = 11.6;
  const arrived = ramp(t, arrive, 0.5);
  const toast = ramp(t, arrive, 0.4) * (1 - ramp(t, openAt - 0.2, 0.3));
  const drawer = ramp(t, openAt, 0.45) * (1 - ramp(t, closeAt + 0.3, 0.4));
  const resolved = t >= closeAt + 0.4;
  const logged = ramp(t, closeAt + 0.6, 0.5);
  const picked = t >= pickAt;
  const alertCount = t < arrive ? "3" : resolved ? "3" : "4";
  const drawerX = APP.width - DRAWER_W;

  const in_ = (d: number) => ({ opacity: ramp(t, d, 0.4), transform: `translateY(${(1 - ramp(t, d, 0.5)) * 10}px)` });

  const journal = logged > 0 ? [{ at: "02.10.2026 10:57", who: "N. Castella", what: "Alerte SAN-0112 close · faux positif (homonyme) · Brévine Holding SA", fresh: true }, ...journalBase] : journalBase;

  return (
    <Frame
      who="officer"
      active="Tableau de bord"
      crumbs={["Tableau de bord"]}
      alertCount={alertCount}
      overlay={
        <>
          {toast > 0 && (
            <div
              className="absolute flex items-center gap-3 rounded-[8px] bg-white px-4 py-3"
              style={{
                right: 24,
                top: 72,
                width: 430,
                zIndex: 35,
                border: `1px solid #F0C4BD`,
                boxShadow: "0 18px 40px -16px rgba(0,0,0,0.28)",
                opacity: toast,
                transform: `translateY(${(1 - ramp(t, arrive, 0.4)) * -16}px)`,
              }}
            >
              <span className="h-[10px] w-[10px] flex-none rounded-full" style={{ background: color.alert }} />
              <div className="leading-tight">
                <div className="text-[15px] font-semibold">Nouvelle alerte · sanctions</div>
                <div className="text-[14px]" style={{ color: color.graphite }}>
                  Correspondance possible pour l'ayant droit de Brévine Holding SA
                </div>
              </div>
            </div>
          )}
          {drawer > 0 && (
            <div
              className="absolute bottom-0 bg-white"
              style={{ top: 58, left: drawerX, width: DRAWER_W, zIndex: 30, borderLeft: `1px solid ${color.rule}`, boxShadow: "-20px 0 40px -20px rgba(0,0,0,0.18)", transform: `translateX(${(1 - drawer) * DRAWER_W}px)` }}
            >
              <div className="px-6 py-6">
                <div className="flex items-center gap-2">
                  <Badge t="alert">Correspondance possible</Badge>
                  <Mono style={{ color: color.stone, fontSize: 14 }}>SAN-0112</Mono>
                </div>
                <div className="mt-3 text-[24px] font-semibold tracking-[-0.02em]">Liste de sanctions · Brévine Holding SA</div>
                <div className="mt-1 text-[15px]" style={{ color: color.graphite }}>
                  Ayant droit économique contrôlé lors du passage quotidien des listes.
                </div>
                <div className="mt-5 overflow-hidden rounded-[8px] border text-[15px]" style={{ borderColor: color.rule }}>
                  <div className="grid px-4 py-2 text-[13px] uppercase tracking-[0.05em]" style={{ gridTemplateColumns: "170px 1fr 1fr", background: color.mist2, color: color.stone }}>
                    <span />
                    <span>Notre dossier</span>
                    <span>Liste</span>
                  </div>
                  {[
                    ["Nom", "Miklós Varga", "VARGA, Miklos", false],
                    ["Date de naissance", "14.03.1971", "02.08.1958", true],
                    ["Nationalité", "Suisse", "Non précisée", false],
                  ].map(([k, a, b, diff]) => (
                    <div key={k as string} className="grid px-4 py-[10px]" style={{ gridTemplateColumns: "170px 1fr 1fr", borderTop: `1px solid ${color.rule}` }}>
                      <span style={{ color: color.stone }}>{k}</span>
                      <span>{a}</span>
                      <span style={{ color: diff && picked ? color.alert : undefined, fontWeight: diff && picked ? 600 : 400 }}>{b}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-5 text-[13px] uppercase tracking-[0.05em]" style={{ color: color.stone }}>
                  Qualification
                </div>
                <div className="mt-2 flex gap-2">
                  {["Faux positif · homonyme", "À approfondir", "Correspondance confirmée"].map((q, i) => {
                    const on = picked && i === 0;
                    return (
                      <span
                        key={q}
                        className="rounded-[5px] border px-3 py-[7px] text-[14.5px]"
                        style={{ borderColor: on ? color.teal : color.rule, background: on ? color.tealSoft : "#fff", color: on ? color.tealDeep : color.ink, fontWeight: on ? 600 : 400 }}
                      >
                        {q}
                      </span>
                    );
                  })}
                </div>
                <div className="mt-4 min-h-[78px] rounded-[6px] border px-3 py-2 text-[15px] leading-relaxed" style={{ borderColor: picked ? color.teal : color.rule }}>
                  {typed(NOTE, t, typeAt, 40) || <span style={{ color: color.stone }}>Motif de la décision, obligatoire</span>}
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <Button kind="primary" pressed={ramp(t, closeAt - 0.05, 0.08) - ramp(t, closeAt + 0.08, 0.1)}>
                    Clore l'alerte
                  </Button>
                  <Button>Escalader</Button>
                  <span className="ml-auto text-[13px]" style={{ color: color.stone }}>
                    Enregistré au journal d'audit
                  </span>
                </div>
              </div>
            </div>
          )}
          <Cursor
            path={[
              { t: t0 + 0.8, x: 760, y: 640 },
              { t: t0 + 4.4, x: 900, y: 560 },
              { t: t0 + openAt - 0.05, x: ALERT_X + 160, y: ALERT_TOP + 36, click: true },
              { t: t0 + pickAt, x: drawerX + 120, y: 58 + 383, click: true },
              { t: t0 + typeAt + 0.4, x: drawerX + 300, y: 58 + 470 },
              { t: t0 + closeAt - 0.05, x: drawerX + 80, y: 58 + 518, click: true },
              { t: t0 + 14, x: ALERT_X + 120, y: ALERT_TOP + 120 },
            ]}
          />
        </>
      }
    >
      <div className="px-7 pt-6">
        <div className="flex items-end">
          <div>
            <div className="text-[28px] font-semibold tracking-[-0.025em]">Tableau de bord</div>
            <div className="mt-1 text-[15px]" style={{ color: color.graphite }}>
              Dispositif LBA · données de démonstration
            </div>
          </div>
          <div className="ml-auto">
            <Button>Exporter le journal pour l'OAR · PDF, CSV</Button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-5 gap-3">
          {kpis.map((k, i) => (
            <div key={k.label} className="rounded-[8px] border px-4 py-3" style={{ borderColor: k.alert ? "#F0C4BD" : color.rule, background: k.alert ? color.alertSoft : "#fff", ...in_(0.1 + i * 0.1) }}>
              <div className="text-[14px]" style={{ color: color.graphite }}>
                {k.label}
              </div>
              <div className="mt-1 text-[32px] font-semibold tracking-[-0.03em]" style={{ color: k.alert ? color.alert : color.ink }}>
                {k.value}
              </div>
              {k.bar !== undefined ? (
                <div className="mt-1 h-[4px] rounded-full" style={{ background: color.mist }}>
                  <div className="h-full rounded-full" style={{ width: `${k.bar * 100 * ramp(t, 0.4 + i * 0.1, 1)}%`, background: color.teal }} />
                </div>
              ) : null}
              <div className="mt-1 text-[13px]" style={{ color: color.stone }}>
                {k.note}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex gap-5">
          <div className="flex flex-col gap-5" style={{ width: 940 }}>
            <div className="rounded-[8px] border" style={{ borderColor: color.rule, ...in_(0.5) }}>
              <div className="flex items-center px-5 py-3 text-[16px] font-semibold" style={{ borderBottom: `1px solid ${color.rule}` }}>
                Revues périodiques
                <span className="ml-auto text-[14px] font-normal" style={{ color: color.stone }}>
                  Prochaines et en retard
                </span>
              </div>
              {reviews.map((r) => (
                <div key={r.client} className="flex items-center px-5 py-[9px] text-[15.5px]" style={{ borderBottom: `1px solid ${color.rule}` }}>
                  <span className="w-[380px]">{r.client}</span>
                  <Mono style={{ color: color.graphite }}>{r.due}</Mono>
                  <span className="ml-auto">{r.late ? <Badge t="alert">En retard</Badge> : <Badge t="neutral">Planifiée</Badge>}</span>
                </div>
              ))}
            </div>
            <div className="rounded-[8px] border" style={{ borderColor: color.rule, ...in_(0.7) }}>
              <div className="flex items-center px-5 py-3 text-[16px] font-semibold" style={{ borderBottom: `1px solid ${color.rule}` }}>
                Journal d'audit
                <span className="ml-auto text-[14px] font-normal" style={{ color: color.stone }}>
                  Horodaté, non modifiable
                </span>
              </div>
              {journal.slice(0, 4).map((j, i) => {
                const fresh = "fresh" in j && j.fresh;
                return (
                  <div
                    key={j.at + j.what}
                    className="flex items-center gap-4 px-5 py-[8px] text-[14.5px]"
                    style={{ borderBottom: i < 3 ? `1px solid ${color.rule}` : undefined, background: fresh ? `rgba(230,245,247,${logged})` : undefined }}
                  >
                    <Mono style={{ color: color.stone, width: 150, flex: "none" }}>{j.at}</Mono>
                    <span className="w-[110px] flex-none" style={{ color: color.graphite }}>
                      {j.who}
                    </span>
                    <span className="truncate">{j.what}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex-1 rounded-[8px] border" style={{ borderColor: color.rule, ...in_(0.6) }}>
            <div className="flex items-center px-5 py-3 text-[16px] font-semibold" style={{ borderBottom: `1px solid ${color.rule}` }}>
              Centre d'alertes
              <span className="ml-auto rounded-[4px] px-1.5 text-[13px] text-white" style={{ background: color.alert }}>
                {alertCount}
              </span>
            </div>
            {arrived > 0 && (
              <div
                className="px-5 py-3"
                style={{
                  borderBottom: `1px solid ${color.rule}`,
                  background: resolved ? undefined : `rgba(251,236,234,${arrived})`,
                  boxShadow: resolved ? undefined : `inset 3px 0 0 ${color.alert}`,
                  opacity: arrived,
                }}
              >
                <div className="flex items-center">
                  <span className="text-[15.5px] font-semibold">Correspondance sanctions</span>
                  <span className="ml-auto">{resolved ? <Badge t="ok">Résolue · faux positif</Badge> : drawer > 0 ? <Badge t="wait">En cours</Badge> : <Badge t="alert">Nouvelle</Badge>}</span>
                </div>
                <div className="mt-1 text-[14px]" style={{ color: color.graphite }}>
                  Brévine Holding SA · ayant droit
                </div>
              </div>
            )}
            {alerts.map((a) => (
              <div key={a.kind} className="px-5 py-3" style={{ borderBottom: `1px solid ${color.rule}` }}>
                <div className="flex items-center">
                  <span className="text-[15.5px] font-medium">{a.kind}</span>
                  <span className="ml-auto text-[13px]" style={{ color: color.stone }}>
                    {a.age}
                  </span>
                </div>
                <div className="mt-1 text-[14px]" style={{ color: color.graphite }}>
                  {a.client} · {a.detail}
                </div>
              </div>
            ))}
            <div className="px-5 py-3 text-[13.5px]" style={{ color: color.stone }}>
              Listes de sanctions contrôlées chaque nuit sur tous les ayants droit.
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
