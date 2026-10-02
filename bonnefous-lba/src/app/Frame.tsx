import React from "react";
import { color, font } from "../lib/theme";
import { Avatar, Mono } from "./ui";
import { people } from "./data";

export const APP = { left: 120, top: 150, width: 1680, height: 880, side: 248 };

type Nav = { label: string; count?: string; active?: boolean; hot?: boolean };

const officerNav: Nav[] = [
  { label: "Tableau de bord" },
  { label: "Ma file", count: "6" },
  { label: "Dossiers", count: "312" },
  { label: "Alertes", count: "3", hot: true },
  { label: "Revues périodiques" },
  { label: "Formations" },
  { label: "Journal d'audit" },
];

const staffNav: Nav[] = [{ label: "Mes clients", count: "46" }, { label: "Déposer des pièces" }, { label: "Mes demandes", count: "2" }];

export const Frame: React.FC<{
  who: "officer" | "staff";
  active: string;
  crumbs: string[];
  alertCount?: string;
  children: React.ReactNode;
  overlay?: React.ReactNode;
}> = ({ who, active, crumbs, alertCount, children, overlay }) => {
  const nav = (who === "officer" ? officerNav : staffNav).map((n) => ({
    ...n,
    active: n.label === active,
    count: n.label === "Alertes" && alertCount !== undefined ? alertCount : n.count,
  }));
  const me = who === "officer" ? people.officer : people.staff;
  return (
    <div
      className="absolute overflow-hidden rounded-[10px] bg-white"
      style={{
        left: APP.left,
        top: APP.top,
        width: APP.width,
        height: APP.height,
        border: `1px solid ${color.rule}`,
        boxShadow: "0 30px 60px -30px rgba(0,0,0,0.25), 0 2px 6px rgba(0,0,0,0.04)",
        fontFamily: font.sans,
        color: color.ink,
      }}
    >
      <div className="absolute inset-y-0 left-0 flex flex-col" style={{ width: APP.side, background: "#F7F7F6", borderRight: `1px solid ${color.rule}` }}>
        <div className="flex items-baseline gap-2 px-6 pt-6 pb-7">
          <span className="text-[24px] font-semibold tracking-[-0.03em]">vigie</span>
          <span className="h-[7px] w-[7px] rounded-[1px]" style={{ background: color.teal }} />
          <span className="ml-auto text-[12px]" style={{ color: color.stone }}>
            bf+p
          </span>
        </div>
        <div className="flex flex-col gap-[2px] px-3">
          {nav.map((n) => (
            <div
              key={n.label}
              className="flex h-[38px] items-center rounded-[6px] px-3 text-[16px]"
              style={{ background: n.active ? "#fff" : undefined, boxShadow: n.active ? `0 0 0 1px ${color.rule}` : undefined, fontWeight: n.active ? 560 : 420, color: n.active ? color.ink : "#3A3A3A" }}
            >
              {n.label}
              {n.count && (
                <span
                  className="ml-auto rounded-[4px] px-1.5 text-[13px]"
                  style={{ fontFamily: font.mono, color: n.hot ? "#fff" : color.stone, background: n.hot ? color.alert : undefined }}
                >
                  {n.count}
                </span>
              )}
            </div>
          ))}
        </div>
        <div className="mt-auto flex items-center gap-3 px-5 py-5" style={{ borderTop: `1px solid ${color.rule}` }}>
          <Avatar initials={me.initials} teal={who === "officer"} size={34} />
          <div className="leading-tight">
            <div className="text-[15px] font-medium">{me.name}</div>
            <div className="text-[13px]" style={{ color: color.stone }}>
              {me.role}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-y-0 right-0" style={{ left: APP.side }}>
        <div className="flex h-[58px] items-center gap-4 px-7" style={{ borderBottom: `1px solid ${color.rule}` }}>
          <div className="flex items-center gap-2 text-[15px]" style={{ color: color.stone }}>
            {crumbs.map((c, i) => (
              <React.Fragment key={c}>
                {i > 0 && <span>/</span>}
                <span style={{ color: i === crumbs.length - 1 ? color.ink : undefined }}>{c}</span>
              </React.Fragment>
            ))}
          </div>
          <div className="ml-auto flex h-[34px] w-[340px] items-center rounded-[6px] px-3 text-[14.5px]" style={{ background: color.mist2, color: color.stone }}>
            Rechercher un client, un dossier
            <Mono className="ml-auto rounded-[3px] border px-1 text-[12px]" style={{ borderColor: color.rule }}>
              Ctrl K
            </Mono>
          </div>
          <span className="text-[14px]" style={{ color: color.stone }}>
            ven. 2 oct. 2026
          </span>
        </div>
        <div className="absolute inset-x-0 bottom-0" style={{ top: 58 }}>
          {children}
        </div>
      </div>
      {overlay}
      <div className="absolute bottom-2 right-3 text-[11px]" style={{ color: "#B5B5B5" }}>
        Données fictives
      </div>
    </div>
  );
};
