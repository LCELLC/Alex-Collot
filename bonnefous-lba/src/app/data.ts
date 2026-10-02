// Tout est inventé : clients, personnes, références. Aucune donnée réelle.
export type Risk = "Élevé" | "Moyen" | "Faible";
export type PieceState = "ok" | "wait" | "expiring" | "missing";

export const people = {
  officer: { name: "Nora Castella", short: "N. Castella", initials: "NC", role: "Compliance officer" },
  staff: { name: "Léa Fontannaz", short: "L. Fontannaz", initials: "LF", role: "Collaboratrice · comptabilité" },
  staff2: { short: "J. Reber" },
  staff3: { short: "M. Siffert" },
};

export const dossier = {
  client: "Les Tilleuls Immobilier SA",
  ref: "DOS-2026-0418",
  mandate: "Vente d'un immeuble · Carouge",
  opened: "23.09.2026",
  review: "14.04.2027",
  pieces: [
    { kind: "Identité du cocontractant", doc: "Extrait RC, pièce d'identité de l'administrateur", state: "ok" as PieceState, meta: "Reçu 24.09.2026" },
    { kind: "Ayant droit économique", doc: "Déclaration signée", state: "ok" as PieceState, meta: "Reçu 24.09.2026" },
    { kind: "Pièce d'identité de l'ayant droit", doc: "Passeport", state: "expiring" as PieceState, meta: "Expire le 12.11.2026" },
    { kind: "Origine des fonds", doc: "Relevé de compte, contrat de prêt", state: "wait" as PieceState, meta: "Relancé le 29.09.2026" },
    { kind: "Objet du mandat", doc: "Lettre de mission signée", state: "ok" as PieceState, meta: "Reçu 23.09.2026" },
  ],
  history: [
    { date: "02.10 · 09:14", who: "N. Castella", what: "Complément demandé : origine des fonds" },
    { date: "29.09 · 08:00", who: "Vigie", what: "Relance automatique envoyée au client" },
    { date: "24.09 · 16:41", who: "L. Fontannaz", what: "4 pièces déposées" },
    { date: "23.09 · 11:02", who: "N. Castella", what: "Mandat qualifié : dans le champ (vente d'immeuble)" },
    { date: "23.09 · 10:55", who: "L. Fontannaz", what: "Dossier ouvert" },
  ],
};

export const queue: { risk: Risk; client: string; ref: string; reason: string; since: string; owner: string; action: string }[] = [
  { risk: "Élevé", client: "Calèche Participations SA", ref: "DOS-2026-0377", reason: "Transaction inhabituelle signalée", since: "2 j", owner: "J. Reber", action: "Examiner" },
  { risk: "Élevé", client: "Marbrerie Ostinelli SA", ref: "DOS-2026-0391", reason: "Société étrangère · ayant droit à confirmer", since: "6 j", owner: "M. Siffert", action: "Examiner" },
  { risk: "Moyen", client: "Les Tilleuls Immobilier SA", ref: "DOS-2026-0418", reason: "Origine des fonds reçue", since: "auj.", owner: "L. Fontannaz", action: "Valider" },
  { risk: "Moyen", client: "Claire Duverney · domiciliation", ref: "DOS-2026-0402", reason: "Domiciliation > 6 mois · pièces complètes", since: "1 j", owner: "J. Reber", action: "Valider" },
  { risk: "Faible", client: "Atelier Lumen Sàrl", ref: "DOS-2026-0256", reason: "Revue périodique", since: "3 j", owner: "M. Siffert", action: "Valider" },
  { risk: "Faible", client: "Arlaud & Fils SA", ref: "DOS-2026-0198", reason: "Pièce renouvelée", since: "4 j", owner: "L. Fontannaz", action: "Valider" },
];

export const alerts = [
  { kind: "Pièce expirée", client: "Arlaud & Fils SA", detail: "Passeport de l'ayant droit", age: "il y a 2 h" },
  { kind: "Changement d'ayant droit", client: "Atelier Lumen Sàrl", detail: "Signalé par M. Siffert", age: "hier" },
  { kind: "Sans suivi depuis 45 jours", client: "Marbrerie Ostinelli SA", detail: "Aucune action enregistrée", age: "hier" },
];
