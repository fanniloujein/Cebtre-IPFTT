"use client";

import * as React from "react";
import { Plus, Search } from "lucide-react";
import { PageHeader } from "@/components/layouts/page-header";
import { DataTable } from "@/components/shared/data-table";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { useEnrollments, useDeleteEnrollment } from "@/features/enrollments/hooks/use-enrollments";
import { getEnrollmentColumns } from "@/features/enrollments/components/enrollment-columns";
import { EnrollmentFormDialog } from "@/features/enrollments/components/enrollment-form-dialog";
import type { Enrollment } from "@/features/enrollments/types";
import type { EnrollmentFilters } from "@/features/enrollments/services/enrollments-service";

const ALL = "all";

export default function EnrollmentsPage() {
  const [filters, setFilters] = React.useState<EnrollmentFilters>({});
  const { data: enrollments, isLoading } = useEnrollments(filters);
  const deleteEnrollment = useDeleteEnrollment();

  const [formOpen, setFormOpen] = React.useState(false);
  const [editingEnrollment, setEditingEnrollment] = React.useState<Enrollment | null>(null);
  const [deletingEnrollment, setDeletingEnrollment] = React.useState<Enrollment | null>(null);

  const columns = React.useMemo(
    () =>
      getEnrollmentColumns({
        onEdit: (e) => { setEditingEnrollment(e); setFormOpen(true); },
        onDelete: (e) => setDeletingEnrollment(e),
      }),
    []
  );

  return (
    <div className="space-y-5">
      <PageHeader
        title="Inscriptions"
        description={`${enrollments?.length ?? "..."} inscriptions au total`}
        action={
          <Button onClick={() => { setEditingEnrollment(null); setFormOpen(true); }}>
            <Plus className="h-4 w-4" /> Créer une inscription
          </Button>
        }
      />

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Rechercher un étudiant..."
            className="pl-8"
            value={filters.search ?? ""}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
        </div>
        <Select
          value={filters.status ?? ALL}
          onValueChange={(v) => setFilters({ ...filters, status: v === ALL ? undefined : v })}
        >
          <SelectTrigger className="sm:w-44"><SelectValue placeholder="Statut" /></SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>Tous les statuts</SelectItem>
            <SelectItem value="confirmed">Confirmée</SelectItem>
            <SelectItem value="pending">En attente</SelectItem>
            <SelectItem value="cancelled">Annulée</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <DataTable columns={columns} data={enrollments ?? []} isLoading={isLoading} />

      <EnrollmentFormDialog open={formOpen} onOpenChange={setFormOpen} enrollment={editingEnrollment} />

      <ConfirmDialog
        open={!!deletingEnrollment}
        onOpenChange={(open) => !open && setDeletingEnrollment(null)}
        title="Supprimer cette inscription ?"
        description={deletingEnrollment ? `L'inscription de ${deletingEnrollment.studentName} sera définitivement supprimée. Cette action est irréversible.` : ""}
        confirmLabel="Supprimer"
        onConfirm={() => {
          if (deletingEnrollment) deleteEnrollment.mutate(deletingEnrollment.id, { onSuccess: () => setDeletingEnrollment(null) });
        }}
        isLoading={deleteEnrollment.isPending}
      />
    </div>
  );
}
