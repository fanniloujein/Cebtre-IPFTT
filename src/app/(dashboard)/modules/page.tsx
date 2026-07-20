"use client";

import * as React from "react";
import { Plus, Search } from "lucide-react";
import { PageHeader } from "@/components/layouts/page-header";
import { DataTable } from "@/components/shared/data-table";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useModules, useDeleteModule } from "@/features/modules/hooks/use-modules";
import { getModuleColumns } from "@/features/modules/components/module-columns";
import { ModuleFormDialog } from "@/features/modules/components/module-form-dialog";
import type { CourseModule } from "@/features/modules/types";

export default function ModulesPage() {
  const [search, setSearch] = React.useState("");
  const { data: modules, isLoading } = useModules(search);
  const deleteModule = useDeleteModule();

  const [formOpen, setFormOpen] = React.useState(false);
  const [editingModule, setEditingModule] = React.useState<CourseModule | null>(null);
  const [deletingModule, setDeletingModule] = React.useState<CourseModule | null>(null);

  const columns = React.useMemo(
    () =>
      getModuleColumns({
        onEdit: (m) => { setEditingModule(m); setFormOpen(true); },
        onDelete: (m) => setDeletingModule(m),
      }),
    []
  );

  return (
    <div className="space-y-5">
      <PageHeader
        title="Modules"
        description={`${modules?.length ?? "..."} modules au total`}
        action={
          <Button onClick={() => { setEditingModule(null); setFormOpen(true); }}>
            <Plus className="h-4 w-4" /> Créer un module
          </Button>
        }
      />

      <div className="relative max-w-xs">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Rechercher un module..." className="pl-8" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <DataTable columns={columns} data={modules ?? []} isLoading={isLoading} />

      <ModuleFormDialog open={formOpen} onOpenChange={setFormOpen} module={editingModule} />

      <ConfirmDialog
        open={!!deletingModule}
        onOpenChange={(open) => !open && setDeletingModule(null)}
        title="Supprimer ce module ?"
        description={deletingModule ? `"${deletingModule.name}" sera définitivement supprimé. Cette action est irréversible.` : ""}
        confirmLabel="Supprimer"
        onConfirm={() => {
          if (deletingModule) deleteModule.mutate(deletingModule.id, { onSuccess: () => setDeletingModule(null) });
        }}
        isLoading={deleteModule.isPending}
      />
    </div>
  );
}
