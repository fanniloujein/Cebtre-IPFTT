"use client";

import * as React from "react";
import { Plus, Search } from "lucide-react";
import { PageHeader } from "@/components/layouts/page-header";
import { DataTable } from "@/components/shared/data-table";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { useUsers, useDeleteUser } from "@/features/users/hooks/use-users";
import { getUserColumns } from "@/features/users/components/user-columns";
import { UserFormDialog } from "@/features/users/components/user-form-dialog";
import type { AppUser } from "@/features/users/types";
import type { UserFilters } from "@/features/users/services/users-service";
import { ROLES, ROLE_LABELS, type Role } from "@/constants/roles";

const ALL = "all";

export default function UsersPage() {
  const [filters, setFilters] = React.useState<UserFilters>({});
  const { data: users, isLoading } = useUsers(filters);
  const deleteUser = useDeleteUser();

  const [formOpen, setFormOpen] = React.useState(false);
  const [editingUser, setEditingUser] = React.useState<AppUser | null>(null);
  const [deletingUser, setDeletingUser] = React.useState<AppUser | null>(null);

  const columns = React.useMemo(
    () =>
      getUserColumns({
        onEdit: (u) => { setEditingUser(u); setFormOpen(true); },
        onDelete: (u) => setDeletingUser(u),
      }),
    []
  );

  return (
    <div className="space-y-5">
      <PageHeader
        title="Utilisateurs"
        description={`${users?.length ?? "..."} comptes au total`}
        action={
          <Button onClick={() => { setEditingUser(null); setFormOpen(true); }}>
            <Plus className="h-4 w-4" /> Créer un utilisateur
          </Button>
        }
      />

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Rechercher un utilisateur..."
            className="pl-8"
            value={filters.search ?? ""}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
        </div>
        <Select value={filters.role ?? ALL} onValueChange={(v) => setFilters({ ...filters, role: v === ALL ? undefined : v })}>
          <SelectTrigger className="sm:w-44"><SelectValue placeholder="Rôle" /></SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>Tous les rôles</SelectItem>
            {(Object.values(ROLES) as Role[]).map((r) => (
              <SelectItem key={r} value={r}>{ROLE_LABELS[r]}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <DataTable columns={columns} data={users ?? []} isLoading={isLoading} />

      <UserFormDialog open={formOpen} onOpenChange={setFormOpen} user={editingUser} />

      <ConfirmDialog
        open={!!deletingUser}
        onOpenChange={(open) => !open && setDeletingUser(null)}
        title="Supprimer cet utilisateur ?"
        description={deletingUser ? `Le compte de ${deletingUser.firstName} ${deletingUser.lastName} sera définitivement supprimé.` : ""}
        confirmLabel="Supprimer"
        onConfirm={() => {
          if (deletingUser) deleteUser.mutate(deletingUser.id, { onSuccess: () => setDeletingUser(null) });
        }}
        isLoading={deleteUser.isPending}
      />
    </div>
  );
}
