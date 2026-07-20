import type { AppNotification } from "../types";

const DEFS: Omit<AppNotification, "id" | "isRead">[] = [
  { title: "Paiement reçu", description: "Ines Chaabane a réglé la 3e tranche (450 TND).", type: "payment", createdAt: "2026-07-17T08:00:00Z" },
  { title: "Taux d'absence élevé", description: "Le groupe RSI-3A dépasse 20% d'absence ce mois-ci.", type: "attendance", createdAt: "2026-07-17T06:30:00Z" },
  { title: "Nouvelle inscription", description: "Mohamed Aziz Nefzi vient de s'inscrire au module CG-2B.", type: "enrollment", createdAt: "2026-07-16T15:00:00Z" },
  { title: "Sauvegarde effectuée", description: "Sauvegarde automatique des données terminée.", type: "system", createdAt: "2026-07-16T23:00:00Z" },
  { title: "Notes saisies", description: "Les notes de l'examen final DWA-3A ont été complétées.", type: "exam", createdAt: "2026-07-15T11:20:00Z" },
  { title: "Certificat délivré", description: "Attestation de scolarité générée pour Sana Trabelsi.", type: "certificate", createdAt: "2026-07-15T09:10:00Z" },
  { title: "Paiement en retard", description: "Le paiement de Karim Bensalah est en retard de 5 jours.", type: "payment", createdAt: "2026-07-14T10:00:00Z" },
  { title: "Conflit d'emploi du temps", description: "Deux séances se chevauchent le mercredi 13:30 en Salle 101.", type: "system", createdAt: "2026-07-14T08:45:00Z" },
  { title: "Absence justifiée", description: "L'absence de Yasmine Sassi du 12/07 a été justifiée.", type: "attendance", createdAt: "2026-07-13T14:00:00Z" },
  { title: "Nouvelle inscription", description: "Firas Guesmi vient de s'inscrire au module RSI-3A.", type: "enrollment", createdAt: "2026-07-12T09:30:00Z" },
];

export const mockNotifications: AppNotification[] = DEFS.map((d, i) => ({
  id: `ntf_${String(i + 1).padStart(3, "0")}`,
  isRead: i > 4,
  ...d,
}));
