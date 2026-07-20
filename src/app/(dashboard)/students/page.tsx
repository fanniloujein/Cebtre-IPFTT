"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Plus, Users } from "lucide-react";
import { PageHeader } from "@/components/layouts/page-header";
import { DataTable } from "@/components/shared/data-table";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Button } from "@/components/ui/button";
import { useStudents, useDeleteStudent } from "@/features/students/hooks/use-students";
import { getStudentColumns } from "@/features/students/components/student-columns";
import { StudentFormDialog } from "@/features/students/components/student-form-dialog";
import { StudentFiltersBar } from "@/features/students/components/student-filters-bar";
import type { Student } from "@/features/students/types";
import type { StudentFilters } from "@/features/students/services/students-service";
import { ROUTES } from "@/constants/routes";
import { useAuthStore } from "@/store";
import { ROLES } from "@/constants/roles";
import { getTeacherGroupNames } from "@/utils/teacher-scope";

export default function StudentsPage() {
  const router = useRouter();
  const currentUser = useAuthStore((s) => s.currentUser);
  const isTeacher = currentUser?.role === ROLES.TEACHER;
  const teacherGroups = React.useMemo(
    () => (isTeacher && currentUser ? getTeacherGroupNames(`${currentUser.firstName} ${currentUser.lastName}`) : null),
    [isTeacher, currentUser]
  );

  const [filters, setFilters] = React.useState<StudentFilters>({});
  const { data: allStudents, isLoading } = useStudents(filters);
  const students = React.useMemo(() => {
    if (!allStudents) return allStudents;
    if (!teacherGroups) return allStudents;
    return allStudents.filter((s) => teacherGroups.includes(s.group));
  }, [allStudents, teacherGroups]);

  const deleteStudent = useDeleteStudent();

  const [formOpen, setFormOpen] = React.useState(false);
  const [editingStudent, setEditingStudent] = React.useState<Student | null>(null);
  const [deletingStudent, setDeletingStudent] = React.useState<Student | null>(null);

  const columns = React.useMemo(
    () =>
      getStudentColumns({
        onEdit: (student) => {
          setEditingStudent(student);
          setFormOpen(true);
        },
        onDelete: (student) => setDeletingStudent(student),
        readOnly: isTeacher,
      }),
    [isTeacher]
  );

  return (
    <div className="space-y-5">
      <PageHeader
        title="Étudiants"
        description={
          isTeacher
            ? `${students?.length ?? "..."} étudiants dans vos groupes`
            : `${students?.length ?? "..."} étudiants au total`
        }
        action={
          !isTeacher && (
            <Button
              onClick={() => {
                setEditingStudent(null);
                setFormOpen(true);
              }}
            >
              <Plus className="h-4 w-4" /> Ajouter un étudiant
            </Button>
          )
        }
      />

      {isTeacher && (
        <div className="flex items-center gap-2 rounded-lg border border-border bg-secondary/40 px-3 py-2.5 text-sm text-muted-foreground">
          <Users className="h-4 w-4 shrink-0" />
          Vous consultez uniquement les étudiants de vos groupes ({teacherGroups?.join(", ") || "aucun groupe assigné"}).
        </div>
      )}

      <StudentFiltersBar filters={filters} onChange={setFilters} />

      <DataTable
        columns={columns}
        data={students ?? []}
        isLoading={isLoading}
        onRowClick={(student) => router.push(`${ROUTES.students}/${student.id}`)}
      />

      {!isTeacher && (
        <StudentFormDialog open={formOpen} onOpenChange={setFormOpen} student={editingStudent} />
      )}

      {!isTeacher && (
        <ConfirmDialog
          open={!!deletingStudent}
          onOpenChange={(open) => !open && setDeletingStudent(null)}
          title="Supprimer cet étudiant ?"
          description={
            deletingStudent
              ? `${deletingStudent.firstName} ${deletingStudent.lastName} sera définitivement supprimé(e). Cette action est irréversible.`
              : ""
          }
          confirmLabel="Supprimer"
          onConfirm={() => {
            if (deletingStudent) {
              deleteStudent.mutate(deletingStudent.id, {
                onSuccess: () => setDeletingStudent(null),
              });
            }
          }}
          isLoading={deleteStudent.isPending}
        />
      )}
    </div>
  );
}
