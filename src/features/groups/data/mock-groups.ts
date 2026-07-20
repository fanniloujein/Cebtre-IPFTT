import type { Group } from "../types";
import { mockModules } from "@/features/modules/data/mock-modules";

/** Professeur(s) enseignant réellement dans un groupe, déduit des modules assignés. */
function teachersOf(groupName: string): string[] {
  return Array.from(new Set(mockModules.filter((m) => m.groupName === groupName).map((m) => m.teacherName)));
}

export const mockGroups: Group[] = [
  { id: "grp_001", name: "DWA-3A", level: "Avancé", specialty: "Développement Web", schoolYear: "2025/2026", studentCount: 24, capacity: 28, teacherNames: teachersOf("DWA-3A") },
  { id: "grp_002", name: "CG-2B", level: "Intermédiaire", specialty: "Comptabilité", schoolYear: "2025/2026", studentCount: 19, capacity: 25, teacherNames: teachersOf("CG-2B") },
  { id: "grp_003", name: "ANG-1A", level: "Débutant", specialty: "Langues", schoolYear: "2025/2026", studentCount: 22, capacity: 25, teacherNames: teachersOf("ANG-1A") },
  { id: "grp_004", name: "RSI-3A", level: "Avancé", specialty: "Réseaux & Sécurité", schoolYear: "2025/2026", studentCount: 20, capacity: 22, teacherNames: teachersOf("RSI-3A") },
  { id: "grp_005", name: "DG-1B", level: "Débutant", specialty: "Design Graphique", schoolYear: "2025/2026", studentCount: 18, capacity: 24, teacherNames: teachersOf("DG-1B") },
];
