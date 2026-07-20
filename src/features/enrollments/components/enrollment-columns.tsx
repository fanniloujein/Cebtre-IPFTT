"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import type { Enrollment } from "../types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { formatDate } from "@/utils/formatters";

const STATUS_CONFIG: Record<Enrollment["status"], { label: string; variant: "success" | "warning" | "destructive" }> = {
  confirmed: { label: "Confirmée", variant: "success" },
  pending: { label: "En attente", variant: "warning" },
  cancelled: { label: "Annulée", variant: "destructive" },
};

interface ColumnActions {
  onEdit: (e: Enrollment) => void;
  onDelete: (e: Enrollment) => void;
}

export function getEnrollmentColumns({ onEdit, onDelete }: ColumnActions): ColumnDef<Enrollment>[] {
  return [
    { accessorKey: "studentName", header: "Étudiant", cell: ({ row }) => <span className="text-sm font-medium">{row.original.studentName}</span> },
    { accessorKey: "groupName", header: "Groupe" },
    { accessorKey: "specialty", header: "Spécialité" },
    { accessorKey: "schoolYear", header: "Année scolaire" },
    {
      accessorKey: "enrollmentDate",
      header: "Date d'inscription",
      cell: ({ row }) => <span className="text-sm text-muted-foreground">{formatDate(row.original.enrollmentDate)}</span>,
    },
    {
      accessorKey: "status",
      header: "Statut",
      cell: ({ row }) => {
        const c = STATUS_CONFIG[row.original.status];
        return <Badge variant={c.variant}>{c.label}</Badge>;
      },
    },
    {
      id: "actions",
      header: "",
      enableSorting: false,
      cell: ({ row }) => {
        const e = row.original;
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(ev) => ev.stopPropagation()}>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" onClick={(ev) => ev.stopPropagation()}>
              <DropdownMenuItem onSelect={() => onEdit(e)}><Pencil className="h-4 w-4" /> Modifier</DropdownMenuItem>
              <DropdownMenuItem className="text-destructive focus:text-destructive" onSelect={() => onDelete(e)}>
                <Trash2 className="h-4 w-4" /> Supprimer
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];
}
