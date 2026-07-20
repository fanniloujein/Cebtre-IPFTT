import { ROLES, type Role } from "@/constants/roles";

export interface DemoAccount {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: Role;
  /** Mot de passe factice, identique pour tous les comptes de démo. */
  password: string;
}

const DEMO_PASSWORD = "demo1234";

/**
 * Un compte par rôle. Les noms des professeurs et étudiants correspondent
 * volontairement à des personnes déjà présentes dans les autres Mock Data
 * (emploi du temps, étudiants...) pour que les filtrages "mes séances",
 * "ma fiche"... fonctionnent de façon cohérente une fois connecté.
 */
export const DEMO_ACCOUNTS: DemoAccount[] = [
  { id: "demo_admin", firstName: "Amine", lastName: "Bensalah", email: "admin@ipftt.tn", role: ROLES.ADMIN, password: DEMO_PASSWORD },
  { id: "demo_director", firstName: "Sonia", lastName: "Khelifi", email: "directeur@ipftt.tn", role: ROLES.DIRECTOR, password: DEMO_PASSWORD },
  { id: "demo_secretary", firstName: "Mouna", lastName: "Saidi", email: "secretaire@ipftt.tn", role: ROLES.SECRETARY, password: DEMO_PASSWORD },
  { id: "demo_accountant", firstName: "Riadh", lastName: "Zayani", email: "comptable@ipftt.tn", role: ROLES.ACCOUNTANT, password: DEMO_PASSWORD },
  { id: "demo_teacher", firstName: "Karim", lastName: "Jaziri", email: "karim.jaziri@ipftt.tn", role: ROLES.TEACHER, password: DEMO_PASSWORD },
  { id: "demo_student", firstName: "Ines", lastName: "Chaabane", email: "ines.chaabane@etudiant.ipftt.tn", role: ROLES.STUDENT, password: DEMO_PASSWORD },
];

export function findDemoAccount(email: string, password: string): DemoAccount | null {
  const account = DEMO_ACCOUNTS.find((a) => a.email.toLowerCase() === email.trim().toLowerCase());
  if (!account || account.password !== password) return null;
  return account;
}
