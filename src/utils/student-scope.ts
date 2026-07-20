import { mockStudents } from "@/features/students/data/mock-students";

/**
 * Retrouve la fiche étudiant correspondant au compte connecté (par email).
 * Utilisé pour cloisonner les données côté "Étudiant / Parent" : il ne doit
 * consulter que son propre groupe, son propre professeur et sa propre
 * présence — jamais celles des autres étudiants.
 */
export function getStudentSelfRecord(email: string) {
  return mockStudents.find((s) => s.email.toLowerCase() === email.toLowerCase()) ?? null;
}

export function getStudentGroupName(email: string): string | null {
  return getStudentSelfRecord(email)?.group ?? null;
}
