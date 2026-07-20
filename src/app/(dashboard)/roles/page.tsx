"use client";

import { ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/layouts/page-header";
import { PermissionMatrix } from "@/features/roles-permissions/components/permission-matrix";

export default function RolesPermissionsPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Rôles & permissions"
        description="Autorisations d'accès par module et par rôle"
      />

      <div className="flex items-start gap-2 rounded-lg border border-border bg-secondary/40 px-3 py-2.5 text-sm text-muted-foreground">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
        Cliquez une case pour activer ou désactiver l&apos;accès d&apos;un rôle à un module. L&apos;Administrateur
        garde toujours accès à tout et n&apos;est pas modifiable.
      </div>

      <PermissionMatrix />
    </div>
  );
}
