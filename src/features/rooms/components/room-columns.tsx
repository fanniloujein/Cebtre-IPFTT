"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal, Pencil, Trash2, Users } from "lucide-react";
import type { Room } from "../types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const AVAILABILITY_CONFIG: Record<Room["availability"], { label: string; variant: "success" | "warning" | "secondary" }> = {
  available: { label: "Disponible", variant: "success" },
  occupied: { label: "Occupée", variant: "warning" },
  maintenance: { label: "Maintenance", variant: "secondary" },
};

interface ColumnActions {
  onEdit: (r: Room) => void;
  onDelete: (r: Room) => void;
}

export function getRoomColumns({ onEdit, onDelete }: ColumnActions): ColumnDef<Room>[] {
  return [
    { accessorKey: "name", header: "Salle", cell: ({ row }) => <span className="text-sm font-medium">{row.original.name}</span> },
    {
      accessorKey: "capacity",
      header: "Capacité",
      cell: ({ row }) => (
        <span className="flex items-center gap-1 text-sm">
          <Users className="h-3.5 w-3.5 text-muted-foreground" /> {row.original.capacity}
        </span>
      ),
    },
    {
      id: "equipment",
      header: "Équipements",
      cell: ({ row }) => (
        <div className="flex flex-wrap gap-1">
          {row.original.equipment.map((e) => <Badge key={e} variant="secondary" className="text-[10px]">{e}</Badge>)}
        </div>
      ),
    },
    {
      accessorKey: "availability",
      header: "Statut",
      cell: ({ row }) => {
        const c = AVAILABILITY_CONFIG[row.original.availability];
        return <Badge variant={c.variant}>{c.label}</Badge>;
      },
    },
    {
      id: "actions",
      header: "",
      enableSorting: false,
      cell: ({ row }) => {
        const r = row.original;
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => e.stopPropagation()}>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
              <DropdownMenuItem onSelect={() => onEdit(r)}><Pencil className="h-4 w-4" /> Modifier</DropdownMenuItem>
              <DropdownMenuItem className="text-destructive focus:text-destructive" onSelect={() => onDelete(r)}>
                <Trash2 className="h-4 w-4" /> Supprimer
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];
}
