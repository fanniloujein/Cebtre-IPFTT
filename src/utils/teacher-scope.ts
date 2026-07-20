import { mockModules } from "@/features/modules/data/mock-modules";

/**
 * Retourne les noms de groupes qu'un professeur enseigne réellement,
 * déduits des modules qui lui sont assignés (features/modules).
 * Utilisé pour cloisonner les données (Étudiants, Présences, Examens)
 * quand le rôle connecté est "Professeur" : il ne doit consulter que ce
 * qui concerne SES groupes, pas l'ensemble du centre.
 */
export function getTeacherGroupNames(teacherFullName: string): string[] {
  const names = mockModules
    .filter((m) => m.teacherName === teacherFullName)
    .map((m) => m.groupName);
  return Array.from(new Set(names));
}

export function getTeacherModuleNames(teacherFullName: string): string[] {
  const names = mockModules
    .filter((m) => m.teacherName === teacherFullName)
    .map((m) => m.name);
  return Array.from(new Set(names));
}
