"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/layouts/page-header";
import { DataTable } from "@/components/shared/data-table";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Button } from "@/components/ui/button";
import { useTeachers, useDeleteTeacher } from "@/features/teachers/hooks/use-teachers";
import { getTeacherColumns } from "@/features/teachers/components/teacher-columns";
import { TeacherFormDialog } from "@/features/teachers/components/teacher-form-dialog";
import { TeacherFiltersBar } from "@/features/teachers/components/teacher-filters-bar";
import type { Teacher } from "@/features/teachers/types";
import type { TeacherFilters } from "@/features/teachers/services/teachers-service";
import { ROUTES } from "@/constants/routes";

export default function TeachersPage() {
  const router = useRouter();
  const [filters, setFilters] = React.useState<TeacherFilters>({});
  const { data: teachers, isLoading } = useTeachers(filters);
  const deleteTeacher = useDeleteTeacher();

  const [formOpen, setFormOpen] = React.useState(false);
  const [editingTeacher, setEditingTeacher] = React.useState<Teacher | null>(null);
  const [deletingTeacher, setDeletingTeacher] = React.useState<Teacher | null>(null);

  const columns = React.useMemo(
    () =>
      getTeacherColumns({
        onEdit: (teacher) => { setEditingTeacher(teacher); setFormOpen(true); },
        onDelete: (teacher) => setDeletingTeacher(teacher),
      }),
    []
  );

  return (
    <div className="space-y-5">
      <PageHeader
        title="Professeurs"
        description={`${teachers?.length ?? "..."} professeurs au total`}
        action={
          <Button onClick={() => { setEditingTeacher(null); setFormOpen(true); }}>
            <Plus className="h-4 w-4" /> Ajouter un professeur
          </Button>
        }
      />

      <TeacherFiltersBar filters={filters} onChange={setFilters} />

      <DataTable
        columns={columns}
        data={teachers ?? []}
        isLoading={isLoading}
        onRowClick={(teacher) => router.push(`${ROUTES.teachers}/${teacher.id}`)}
      />

      <TeacherFormDialog open={formOpen} onOpenChange={setFormOpen} teacher={editingTeacher} />

      <ConfirmDialog
        open={!!deletingTeacher}
        onOpenChange={(open) => !open && setDeletingTeacher(null)}
        title="Supprimer ce professeur ?"
        description={
          deletingTeacher
            ? `${deletingTeacher.firstName} ${deletingTeacher.lastName} sera définitivement supprimé(e). Cette action est irréversible.`
            : ""
        }
        confirmLabel="Supprimer"
        onConfirm={() => {
          if (deletingTeacher) {
            deleteTeacher.mutate(deletingTeacher.id, { onSuccess: () => setDeletingTeacher(null) });
          }
        }}
        isLoading={deleteTeacher.isPending}
      />
    </div>
  );
}
