"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Plus, Search, Users2 } from "lucide-react";
import { PageHeader } from "@/components/layouts/page-header";
import { DataTable } from "@/components/shared/data-table";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useGroups, useDeleteGroup } from "@/features/groups/hooks/use-groups";
import { getGroupColumns } from "@/features/groups/components/group-columns";
import { GroupFormDialog } from "@/features/groups/components/group-form-dialog";
import type { Group } from "@/features/groups/types";
import { useAuthStore } from "@/store";
import { ROLES } from "@/constants/roles";
import { ROUTES } from "@/constants/routes";
import { getTeacherGroupNames } from "@/utils/teacher-scope";
import { getStudentGroupName } from "@/utils/student-scope";

export default function GroupsPage() {
  const router = useRouter();
  const currentUser = useAuthStore((s) => s.currentUser);
  const isTeacher = currentUser?.role === ROLES.TEACHER;
  const isStudent = currentUser?.role === ROLES.STUDENT;
  const canManage = !!currentUser && ([ROLES.ADMIN, ROLES.DIRECTOR, ROLES.SECRETARY] as string[]).includes(currentUser.role);

  const teacherGroupNames = React.useMemo(
    () => (isTeacher && currentUser ? getTeacherGroupNames(`${currentUser.firstName} ${currentUser.lastName}`) : null),
    [isTeacher, currentUser]
  );

  const [search, setSearch] = React.useState("");
  const { data: allGroups, isLoading } = useGroups(search);

  const studentGroupName = React.useMemo(
    () => (isStudent && currentUser ? getStudentGroupName(currentUser.email) : null),
    [isStudent, currentUser]
  );

  const groups = React.useMemo(() => {
    if (!allGroups) return allGroups;
    if (isTeacher) return allGroups.filter((g) => teacherGroupNames?.includes(g.name));
    if (isStudent) return allGroups.filter((g) => g.name === studentGroupName);
    return allGroups;
  }, [allGroups, isTeacher, isStudent, teacherGroupNames, studentGroupName]);

  const deleteGroup = useDeleteGroup();

  const [formOpen, setFormOpen] = React.useState(false);
  const [editingGroup, setEditingGroup] = React.useState<Group | null>(null);
  const [deletingGroup, setDeletingGroup] = React.useState<Group | null>(null);

  const columns = React.useMemo(
    () =>
      getGroupColumns({
        onEdit: (g) => { setEditingGroup(g); setFormOpen(true); },
        onDelete: (g) => setDeletingGroup(g),
        readOnly: !canManage,
      }),
    [canManage]
  );

  return (
    <div className="space-y-5">
      <PageHeader
        title="Groupes"
        description={
          isTeacher
            ? `${groups?.length ?? "..."} groupe(s) qui vous sont attribués`
            : isStudent
            ? "Votre groupe"
            : `${groups?.length ?? "..."} groupes au total`
        }
        action={
          canManage && (
            <Button onClick={() => { setEditingGroup(null); setFormOpen(true); }}>
              <Plus className="h-4 w-4" /> Créer un groupe
            </Button>
          )
        }
      />

      {(isTeacher || isStudent) && (
        <div className="flex items-center gap-2 rounded-lg border border-border bg-secondary/10 px-3 py-2.5 text-sm text-muted-foreground">
          <Users2 className="h-4 w-4 shrink-0" />
          {isTeacher
            ? `Vous ne voyez que les groupes qui vous sont attribués (${teacherGroupNames?.join(", ") || "aucun groupe assigné"}).`
            : "Vous ne pouvez consulter que les informations de votre propre groupe."}
        </div>
      )}

      {!isStudent && (
        <div className="relative max-w-xs">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Rechercher un groupe..." className="pl-8" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      )}

      <DataTable
        columns={columns}
        data={groups ?? []}
        isLoading={isLoading}
        onRowClick={(group) => router.push(`${ROUTES.groups}/${group.id}`)}
      />

      {canManage && (
        <>
          <GroupFormDialog open={formOpen} onOpenChange={setFormOpen} group={editingGroup} />

          <ConfirmDialog
            open={!!deletingGroup}
            onOpenChange={(open) => !open && setDeletingGroup(null)}
            title="Supprimer ce groupe ?"
            description={deletingGroup ? `Le groupe "${deletingGroup.name}" sera définitivement supprimé. Cette action est irréversible.` : ""}
            confirmLabel="Supprimer"
            onConfirm={() => {
              if (deletingGroup) deleteGroup.mutate(deletingGroup.id, { onSuccess: () => setDeletingGroup(null) });
            }}
            isLoading={deleteGroup.isPending}
          />
        </>
      )}
    </div>
  );
}
