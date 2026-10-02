import React from "react";
import { ramp, useTime } from "../lib/motion";
import { color } from "../lib/theme";
import { dossier, people } from "./data";
import { Frame } from "./Frame";
import { Avatar, Badge, Button, Mono, type Tone } from "./ui";

const stateBadge: Record<string, { t: Tone; label: string }> = {
  ok: { t: "ok", label: "Valide" },
  wait: { t: "wait", label: "En attente" },
  expiring: { t: "wait", label: "Expire bientôt" },
  missing: { t: "alert", label: "Manquante" },
};

const factors = [
  { sign: "+", text: "Transaction immobilière" },
  { sign: "+", text: "Financement par un prêt de tiers, à documenter" },
  { sign: "−", text: "Client depuis 2014, activité stable" },
  { sign: "−", text: "Aucune correspondance sanctions" },
];

export const ScreenDossier: React.FC<{ t0: number }> = ({ t0 }) => {
  const t = useTime() - t0;
  const valid = dossier.pieces.filter((p) => p.state === "ok").length;
  const focusRow = ramp(t, 3.4, 0.4);
  const in_ = (d: number) => ({ opacity: ramp(t, d, 0.4), transform: `translateY(${(1 - ramp(t, d, 0.5)) * 10}px)` });

  return (
    <Frame who="officer" active="Dossiers" crumbs={["Dossiers", dossier.client]}>
      <div className="px-7 pt-6">
        <div className="flex items-start">
          <div>
            <div className="flex items-center gap-3">
              <span className="text-[30px] font-semibold tracking-[-0.025em]">{dossier.client}</span>
              <Mono style={{ color: color.stone, fontSize: 15 }}>{dossier.ref}</Mono>
            </div>
            <div className="mt-2 flex items-center gap-2 text-[15px]" style={{ color: color.graphite }}>
              {dossier.mandate} · ouvert le {dossier.opened} · responsable {people.staff.short}
            </div>
            <div className="mt-3 flex gap-2">
              <Badge t="teal">Dans le champ LBA</Badge>
              <Badge t="wait">Risque moyen</Badge>
              <Badge t="neutral" dot={false}>
                Prochaine revue {dossier.review}
              </Badge>
            </div>
          </div>
          <div className="ml-auto flex gap-2">
            <Button>Demander un complément</Button>
            <Button kind="primary" style={{ opacity: 0.45 }}>
              Valider le dossier
            </Button>
          </div>
        </div>

        <div className="mt-6 flex gap-5">
          <div className="flex-1 rounded-[8px] border" style={{ borderColor: color.rule, ...in_(0.2) }}>
            <div className="flex items-center px-5 py-4" style={{ borderBottom: `1px solid ${color.rule}` }}>
              <span className="text-[17px] font-semibold">Pièces</span>
              <span className="ml-3 text-[14px]" style={{ color: color.stone }}>
                {valid} sur {dossier.pieces.length} valides
              </span>
              <div className="ml-4 h-[5px] w-[160px] rounded-full" style={{ background: color.mist }}>
                <div className="h-full rounded-full" style={{ width: `${(valid / dossier.pieces.length) * 100 * ramp(t, 0.6, 1)}%`, background: color.teal }} />
              </div>
              <span className="ml-auto text-[14px]" style={{ color: color.stone }}>
                Mis à jour le 02.10.2026
              </span>
            </div>
            <div className="grid px-5 py-2 text-[13px] uppercase tracking-[0.05em]" style={{ gridTemplateColumns: "250px 1fr 150px 180px", color: color.stone }}>
              <span>Pièce</span>
              <span>Document</span>
              <span>État</span>
              <span />
            </div>
            {dossier.pieces.map((p, i) => {
              const isFocus = p.kind === "Origine des fonds";
              const b = stateBadge[p.state];
              return (
                <div
                  key={p.kind}
                  className="grid items-center px-5 text-[16px]"
                  style={{
                    gridTemplateColumns: "250px 1fr 150px 180px",
                    height: 62,
                    borderTop: `1px solid ${color.rule}`,
                    background: isFocus ? `rgba(251,243,226,${focusRow})` : undefined,
                    boxShadow: isFocus ? `inset 3px 0 0 rgba(185,128,15,${focusRow})` : undefined,
                    ...in_(0.4 + i * 0.12),
                  }}
                >
                  <span className="font-medium">{p.kind}</span>
                  <span style={{ color: color.graphite }}>{p.doc}</span>
                  <span>
                    <Badge t={b.t}>{b.label}</Badge>
                  </span>
                  <span className="text-right text-[14px]" style={{ color: p.state === "ok" ? color.stone : color.wait }}>
                    {p.meta}
                  </span>
                </div>
              );
            })}
            <div className="flex items-center gap-2 px-5 py-4 text-[14px]" style={{ borderTop: `1px solid ${color.rule}`, color: color.stone }}>
              Les pièces sont déposées par l'équipe du mandat. Le compliance officer les valide.
            </div>
          </div>

          <div className="flex w-[470px] flex-col gap-5">
            <div className="rounded-[8px] border px-5 py-4" style={{ borderColor: color.rule, ...in_(0.5) }}>
              <div className="text-[14px] uppercase tracking-[0.05em]" style={{ color: color.stone }}>
                Niveau de risque
              </div>
              <div className="mt-2 flex items-end gap-4">
                <span className="text-[34px] font-semibold tracking-[-0.02em]" style={{ color: color.wait }}>
                  Moyen
                </span>
                <div className="mb-3 flex flex-1 gap-1">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="h-[6px] flex-1 rounded-full" style={{ background: i < 2 && ramp(t, 0.9 + i * 0.25, 0.3) > 0.5 ? color.wait : color.mist }} />
                  ))}
                </div>
              </div>
              <div className="mt-2 flex flex-col">
                {factors.map((f, i) => (
                  <div key={f.text} className="flex gap-3 py-[5px] text-[15px]" style={in_(1.0 + i * 0.12)}>
                    <Mono style={{ color: f.sign === "+" ? color.wait : color.ok, width: 12 }}>{f.sign}</Mono>
                    <span>{f.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1 rounded-[8px] border px-5 py-4" style={{ borderColor: color.rule, ...in_(0.7) }}>
              <div className="flex items-center text-[14px] uppercase tracking-[0.05em]" style={{ color: color.stone }}>
                Historique des décisions
              </div>
              <div className="mt-3 flex flex-col">
                {dossier.history.map((h, i) => (
                  <div key={h.date} className="flex gap-3 py-[7px]" style={in_(1.3 + i * 0.12)}>
                    <Avatar initials={h.who === "Vigie" ? "V" : h.who.split(" ").map((s) => s[0]).join("").replace(".", "")} size={24} teal={h.who === "N. Castella"} />
                    <div className="leading-tight">
                      <div className="text-[15px]">{h.what}</div>
                      <div className="mt-[3px] text-[13px]" style={{ color: color.stone }}>
                        <Mono>{h.date}</Mono> · {h.who}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
