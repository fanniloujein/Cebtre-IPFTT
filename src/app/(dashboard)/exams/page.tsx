"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Plus, Search } from "lucide-react";
import { PageHeader } from "@/components/layouts/page-header";
import { DataTable } from "@/components/shared/data-table";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useExams, useDeleteExam } from "@/features/exams/hooks/use-exams";
import { getExamColumns } from "@/features/exams/components/exam-columns";
import { ExamFormDialog } from "@/features/exams/components/exam-form-dialog";
import type { Exam } from "@/features/exams/types";
import { ROUTES } from "@/constants/routes";
import { useAuthStore } from "@/store";
import { ROLES } from "@/constants/roles";
import { getTeacherModuleNames } from "@/utils/teacher-scope";

export default function ExamsPage() {
  const router = useRouter();
  const currentUser = useAuthStore((s) => s.currentUser);
  const isTeacher = currentUser?.role === ROLES.TEACHER;
  const teacherModules = React.useMemo(
    () => (isTeacher && currentUser ? getTeacherModuleNames(`${currentUser.firstName} ${currentUser.lastName}`) : null),
    [isTeacher, currentUser]
  );

  const [search, setSearch] = React.useState("");
  const { data: allExams, isLoading } = useExams(search);
  const exams = React.useMemo(() => {
    if (!allExams) return allExams;
    if (!teacherModules) return allExams;
    return allExams.filter((e) => teacherModules.includes(e.moduleName));
  }, [allExams, teacherModules]);

  const deleteExam = useDeleteExam();

  const [formOpen, setFormOpen] = React.useState(false);
  const [editingExam, setEditingExam] = React.useState<Exam | null>(null);
  const [deletingExam, setDeletingExam] = React.useState<Exam | null>(null);

  const columns = React.useMemo(
    () =>
      getExamColumns({
        onEdit: (e) => { setEditingExam(e); setFormOpen(true); },
        onDelete: (e) => setDeletingExam(e),
      }),
    []
  );

  return (
    <div className="space-y-5">
      <PageHeader
        title="Examens"
        description={
          isTeacher ? `${exams?.length ?? "..."} examens de vos modules` : `${exams?.length ?? "..."} examens au total`
        }
        action={
          <Button onClick={() => { setEditingExam(null); setFormOpen(true); }}>
            <Plus className="h-4 w-4" /> Créer un examen
          </Button>
        }
      />

      <div className="relative max-w-xs">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Rechercher un examen..." className="pl-8" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <DataTable
        columns={columns}
        data={exams ?? []}
        isLoading={isLoading}
        onRowClick={(exam) => router.push(`${ROUTES.exams}/${exam.id}`)}
      />

      <ExamFormDialog open={formOpen} onOpenChange={setFormOpen} exam={editingExam} />

      <ConfirmDialog
        open={!!deletingExam}
        onOpenChange={(open) => !open && setDeletingExam(null)}
        title="Supprimer cet examen ?"
        description={deletingExam ? `"${deletingExam.name}" et toutes ses notes seront définitivement supprimés.` : ""}
        confirmLabel="Supprimer"
        onConfirm={() => {
          if (deletingExam) deleteExam.mutate(deletingExam.id, { onSuccess: () => setDeletingExam(null) });
        }}
        isLoading={deleteExam.isPending}
      />
    </div>
  );
}
