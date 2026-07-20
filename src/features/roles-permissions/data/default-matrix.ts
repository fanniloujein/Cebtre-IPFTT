import { NAV_SECTIONS } from "@/config/nav-config";
import { ROLES, PERMISSION_MODULES, type Role, type PermissionModule } from "@/constants/roles";
import { ROUTES } from "@/constants/routes";

/** Table module ⇄ route, pour retrouver le PermissionModule associé à un item de nav. */
const ROUTE_TO_MODULE: Record<string, PermissionModule> = Object.fromEntries(
  PERMISSION_MODULES.map((m) => [ROUTES[m as keyof typeof ROUTES], m])
) as Record<string, PermissionModule>;

/**
 * Matrice de départ : dérivée du menu (nav-config.ts) pour rester cohérente
 * avec ce que chaque rôle voit déjà dans la Sidebar. true = accès autorisé.
 */
export function buildDefaultMatrix(): Record<Role, Record<PermissionModule, boolean>> {
  const matrix = {} as Record<Role, Record<PermissionModule, boolean>>;

  for (const role of Object.values(ROLES) as Role[]) {
    matrix[role] = {} as Record<PermissionModule, boolean>;
    for (const mod of PERMISSION_MODULES) {
      matrix[role][mod] = false;
    }
  }

  for (const section of NAV_SECTIONS) {
    for (const item of section.items) {
      const mod = ROUTE_TO_MODULE[item.href];
      if (!mod) continue;
      const allowedRoles = item.roles ?? (Object.values(ROLES) as Role[]);
      for (const role of allowedRoles) {
        matrix[role][mod] = true;
      }
    }
  }

  // L'administrateur a toujours accès à tout.
  for (const mod of PERMISSION_MODULES) {
    matrix[ROLES.ADMIN][mod] = true;
  }

  return matrix;
}
