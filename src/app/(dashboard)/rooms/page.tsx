"use client";

import * as React from "react";
import { Plus, Search } from "lucide-react";
import { PageHeader } from "@/components/layouts/page-header";
import { DataTable } from "@/components/shared/data-table";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRooms, useDeleteRoom } from "@/features/rooms/hooks/use-rooms";
import { getRoomColumns } from "@/features/rooms/components/room-columns";
import { RoomFormDialog } from "@/features/rooms/components/room-form-dialog";
import type { Room } from "@/features/rooms/types";

export default function RoomsPage() {
  const [search, setSearch] = React.useState("");
  const { data: rooms, isLoading } = useRooms(search);
  const deleteRoom = useDeleteRoom();

  const [formOpen, setFormOpen] = React.useState(false);
  const [editingRoom, setEditingRoom] = React.useState<Room | null>(null);
  const [deletingRoom, setDeletingRoom] = React.useState<Room | null>(null);

  const columns = React.useMemo(
    () =>
      getRoomColumns({
        onEdit: (r) => { setEditingRoom(r); setFormOpen(true); },
        onDelete: (r) => setDeletingRoom(r),
      }),
    []
  );

  return (
    <div className="space-y-5">
      <PageHeader
        title="Salles"
        description={`${rooms?.length ?? "..."} salles au total`}
        action={
          <Button onClick={() => { setEditingRoom(null); setFormOpen(true); }}>
            <Plus className="h-4 w-4" /> Créer une salle
          </Button>
        }
      />

      <div className="relative max-w-xs">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Rechercher une salle..." className="pl-8" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <DataTable columns={columns} data={rooms ?? []} isLoading={isLoading} />

      <RoomFormDialog open={formOpen} onOpenChange={setFormOpen} room={editingRoom} />

      <ConfirmDialog
        open={!!deletingRoom}
        onOpenChange={(open) => !open && setDeletingRoom(null)}
        title="Supprimer cette salle ?"
        description={deletingRoom ? `"${deletingRoom.name}" sera définitivement supprimée. Cette action est irréversible.` : ""}
        confirmLabel="Supprimer"
        onConfirm={() => {
          if (deletingRoom) deleteRoom.mutate(deletingRoom.id, { onSuccess: () => setDeletingRoom(null) });
        }}
        isLoading={deleteRoom.isPending}
      />
    </div>
  );
}
