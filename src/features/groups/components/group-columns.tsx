"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import type { Group } from "../types";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

interface ColumnActions {
  onEdit: (g: Group) => void;
  onDelete: (g: Group) => void;
  /** Masque la colonne d'actions (édition/suppression) pour les rôles non-gestionnaires. */
  readOnly?: boolean;
}

export function getGroupColumns({ onEdit, onDelete, readOnly }: ColumnActions): ColumnDef<Group>[] {
  const columns: ColumnDef<Group>[] = [
    { accessorKey: "name", header: "Groupe", cell: ({ row }) => <span className="text-sm font-medium">{row.original.name}</span> },
    { accessorKey: "specialty", header: "Spécialité" },
    { accessorKey: "level", header: "Niveau" },
    {
      id: "teacherNames",
      header: "Professeur(s)",
      cell: ({ row }) => {
        const names = row.original.teacherNames;
        return <span className="text-sm text-muted-foreground">{names.length ? names.join(", ") : "—"}</span>;
      },
    },
    { accessorKey: "schoolYear", header: "Année" },
    {
      id: "occupancy",
      header: "Effectif",
      cell: ({ row }) => {
        const g = row.original;
        const ratio = g.studentCount / g.capacity;
        return (
          <div className="flex items-center gap-2">
            <span className="text-sm tabular-nums">{g.studentCount}/{g.capacity}</span>
            <div className="h-1.5 w-16 overflow-hidden rounded-full bg-secondary/20">
              <div
                className={cn("h-full rounded-full", ratio >= 0.9 ? "bg-destructive" : "bg-primary")}
                style={{ width: `${Math.min(ratio * 100, 100)}%` }}
              />
            </div>
          </div>
        );
      },
    },
  ];

  if (!readOnly) {
    columns.push({
      id: "actions",
      header: "",
      enableSorting: false,
      cell: ({ row }) => {
        const g = row.original;
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => e.stopPropagation()}>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
              <DropdownMenuItem onSelect={() => onEdit(g)}><Pencil className="h-4 w-4" /> Modifier</DropdownMenuItem>
              <DropdownMenuItem className="text-destructive focus:text-destructive" onSelect={() => onDelete(g)}>
                <Trash2 className="h-4 w-4" /> Supprimer
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    });
  }

  return columns;
}
