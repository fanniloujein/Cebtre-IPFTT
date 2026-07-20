"use client";

import { Check, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";
import { usePermissionMatrix, useTogglePermission } from "../hooks/use-permissions";
import { ROLES, ROLE_LABELS, PERMISSION_MODULES, type Role } from "@/constants/roles";

const MODULE_LABELS: Record<string, string> = {
  dashboard: "Dashboard",
  students: "Étudiants",
  teachers: "Professeurs",
  modules: "Modules",
  groups: "Groupes",
  schedule: "Emploi du temps",
  rooms: "Salles",
  attendance: "Présences",
  payments: "Paiements",
  enrollments: "Inscriptions",
  exams: "Examens",
  grades: "Notes",
  certificates: "Certificats",
  users: "Utilisateurs",
  roles: "Rôles & permissions",
  notifications: "Notifications",
  documents: "Documents",
  settings: "Paramètres",
};

const ROLE_ORDER: Role[] = [ROLES.ADMIN, ROLES.DIRECTOR, ROLES.SECRETARY, ROLES.ACCOUNTANT, ROLES.TEACHER, ROLES.STUDENT];

export function PermissionMatrix() {
  const { data: matrix, isLoading } = usePermissionMatrix();
  const toggle = useTogglePermission();

  if (isLoading || !matrix) {
    return <Skeleton className="h-[600px] w-full" />;
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full text-sm">
        <thead className="border-b border-border bg-secondary/60">
          <tr>
            <th className="px-4 py-2.5 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Module
            </th>
            {ROLE_ORDER.map((role) => (
              <th key={role} className="px-3 py-2.5 text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {ROLE_LABELS[role]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {PERMISSION_MODULES.map((mod) => (
            <tr key={mod} className="border-b border-border last:border-0">
              <td className="px-4 py-2 text-sm font-medium">{MODULE_LABELS[mod] ?? mod}</td>
              {ROLE_ORDER.map((role) => {
                const isAdmin = role === ROLES.ADMIN;
                const checked = matrix[role]?.[mod] ?? false;
                return (
                  <td key={role} className="px-3 py-2 text-center">
                    <button
                      disabled={isAdmin}
                      onClick={() => toggle.mutate({ role, moduleKey: mod })}
                      className={cn(
                        "inline-flex h-6 w-6 items-center justify-center rounded-md border transition-colors",
                        checked
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background text-transparent hover:border-primary/40",
                        isAdmin && "cursor-not-allowed opacity-70"
                      )}
                      aria-label={`${MODULE_LABELS[mod]} — ${ROLE_LABELS[role]}`}
                    >
                      {isAdmin ? <Lock className="h-3 w-3" /> : checked ? <Check className="h-3.5 w-3.5" /> : null}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
