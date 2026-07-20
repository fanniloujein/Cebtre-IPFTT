"use client";

import type { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { MoreHorizontal, Pencil, Trash2, Eye } from "lucide-react";
import type { Teacher } from "../types";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getInitials, formatCurrency } from "@/utils/formatters";
import { ROUTES } from "@/constants/routes";

interface ColumnActions {
  onEdit: (teacher: Teacher) => void;
  onDelete: (teacher: Teacher) => void;
}

export function getTeacherColumns({ onEdit, onDelete }: ColumnActions): ColumnDef<Teacher>[] {
  return [
    {
      id: "name",
      header: "Professeur",
      accessorFn: (row) => `${row.firstName} ${row.lastName}`,
      cell: ({ row }) => {
        const t = row.original;
        return (
          <div className="flex items-center gap-2.5">
            <Avatar className="h-8 w-8">
              <AvatarFallback>{getInitials(t.firstName, t.lastName)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{t.firstName} {t.lastName}</p>
              <p className="truncate text-xs text-muted-foreground">{t.email}</p>
            </div>
          </div>
        );
      },
    },
    { accessorKey: "specialty", header: "Spécialité", cell: ({ row }) => <span className="text-sm">{row.original.specialty}</span> },
    {
      id: "modules",
      header: "Modules",
      cell: ({ row }) => (
        <div className="flex flex-wrap gap-1">
          {row.original.modules.slice(0, 2).map((m) => (
            <Badge key={m} variant="secondary" className="text-[10px]">{m}</Badge>
          ))}
        </div>
      ),
    },
    { accessorKey: "contractType", header: "Contrat" },
    {
      accessorKey: "salary",
      header: "Salaire",
      cell: ({ row }) => <span className="text-sm">{formatCurrency(row.original.salary)}</span>,
    },
    { accessorKey: "status", header: "Statut", cell: ({ row }) => <StatusBadge status={row.original.status} /> },
    {
      id: "actions",
      header: "",
      enableSorting: false,
      cell: ({ row }) => {
        const teacher = row.original;
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => e.stopPropagation()}>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
              <DropdownMenuItem asChild>
                <Link href={`${ROUTES.teachers}/${teacher.id}`}><Eye className="h-4 w-4" /> Voir la fiche</Link>
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => onEdit(teacher)}><Pencil className="h-4 w-4" /> Modifier</DropdownMenuItem>
              <DropdownMenuItem className="text-destructive focus:text-destructive" onSelect={() => onDelete(teacher)}>
                <Trash2 className="h-4 w-4" /> Supprimer
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];
}
