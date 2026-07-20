"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal, Pencil, Trash2, Eye } from "lucide-react";
import Link from "next/link";
import type { Student } from "../types";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getInitials, formatDate } from "@/utils/formatters";
import { ROUTES } from "@/constants/routes";

interface ColumnActions {
  onEdit: (student: Student) => void;
  onDelete: (student: Student) => void;
  readOnly?: boolean;
}

export function getStudentColumns({ onEdit, onDelete, readOnly = false }: ColumnActions): ColumnDef<Student>[] {
  return [
    {
      id: "name",
      header: "Étudiant",
      accessorFn: (row) => `${row.firstName} ${row.lastName}`,
      cell: ({ row }) => {
        const s = row.original;
        return (
          <div className="flex items-center gap-2.5">
            <Avatar className="h-8 w-8">
              <AvatarFallback>{getInitials(s.firstName, s.lastName)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">
                {s.firstName} {s.lastName}
              </p>
              <p className="truncate text-xs text-muted-foreground">{s.email}</p>
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "group",
      header: "Groupe",
      cell: ({ row }) => <span className="text-sm">{row.original.group}</span>,
    },
    {
      accessorKey: "specialty",
      header: "Spécialité",
      cell: ({ row }) => <span className="text-sm">{row.original.specialty}</span>,
    },
    {
      accessorKey: "enrollmentDate",
      header: "Inscription",
      cell: ({ row }) => (
        <span className="text-sm text-muted-foreground">
          {formatDate(row.original.enrollmentDate)}
        </span>
      ),
    },
    {
      accessorKey: "status",
      header: "Statut",
      cell: ({ row }) => <StatusBadge status={row.original.status} />,
    },
    {
      id: "actions",
      header: "",
      enableSorting: false,
      cell: ({ row }) => {
        const student = row.original;
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={(e) => e.stopPropagation()}
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
              <DropdownMenuItem asChild>
                <Link href={`${ROUTES.students}/${student.id}`}>
                  <Eye className="h-4 w-4" /> Voir la fiche
                </Link>
              </DropdownMenuItem>
              {!readOnly && (
                <>
                  <DropdownMenuItem onSelect={() => onEdit(student)}>
                    <Pencil className="h-4 w-4" /> Modifier
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="text-destructive focus:text-destructive"
                    onSelect={() => onDelete(student)}
                  >
                    <Trash2 className="h-4 w-4" /> Supprimer
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];
}
