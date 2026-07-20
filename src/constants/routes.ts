/**
 * Chemins centralisés de l'application.
 * Toute navigation (sidebar, breadcrumb, redirections) doit utiliser ces
 * constantes plutôt que des chaînes en dur.
 */
export const ROUTES = {
  login: "/login",

  dashboard: "/dashboard",

  students: "/students",
  teachers: "/teachers",
  modules: "/modules",
  groups: "/groups",

  schedule: "/schedule",
  rooms: "/rooms",

  attendance: "/attendance",
  payments: "/payments",
  enrollments: "/enrollments",

  exams: "/exams",
  grades: "/grades",
  certificates: "/certificates",

  users: "/users",
  roles: "/roles",
  notifications: "/notifications",
  documents: "/documents",
  settings: "/settings",
} as const;

export type RouteKey = keyof typeof ROUTES;
