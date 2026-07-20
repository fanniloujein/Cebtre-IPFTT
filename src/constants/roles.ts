/**
 * Modèle des rôles et permissions.
 * Ce fichier définit la "forme" du système de droits d'accès.
 * Les données mock (utilisateurs, attribution des permissions) viendront
 * dans src/features/users et src/features/roles-permissions/data.
 */

export const ROLES = {
  ADMIN: "admin",
  DIRECTOR: "director",
  SECRETARY: "secretary",
  ACCOUNTANT: "accountant",
  TEACHER: "teacher",
  STUDENT: "student",
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];

export const ROLE_LABELS: Record<Role, string> = {
  [ROLES.ADMIN]: "Administrateur",
  [ROLES.DIRECTOR]: "Directeur",
  [ROLES.SECRETARY]: "Secrétaire",
  [ROLES.ACCOUNTANT]: "Comptable",
  [ROLES.TEACHER]: "Professeur",
  [ROLES.STUDENT]: "Étudiant",
};

/** Modules fonctionnels de la plateforme, utilisés comme clés de permission. */
export const PERMISSION_MODULES = [
  "dashboard",
  "students",
  "teachers",
  "modules",
  "groups",
  "schedule",
  "rooms",
  "attendance",
  "payments",
  "enrollments",
  "exams",
  "grades",
  "certificates",
  "users",
  "roles",
  "notifications",
  "documents",
  "settings",
] as const;

export type PermissionModule = (typeof PERMISSION_MODULES)[number];

export type PermissionAction = "view" | "create" | "edit" | "delete" | "export";

/** Table de permissions par défaut, par rôle. Ajustable via roles-permissions. */
export type PermissionMatrix = Record<
  Role,
  Partial<Record<PermissionModule, PermissionAction[]>>
>;
