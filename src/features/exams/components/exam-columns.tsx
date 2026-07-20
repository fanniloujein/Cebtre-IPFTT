"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal, Pencil, Trash2, ListChecks } from "lucide-react";
import Link from "next/link";
import { getExamAverage, type Exam } from "../types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { formatDate } from "@/utils/formatters";
import { ROUTES } from "@/constants/routes";

interface ColumnActions {
  onEdit: (e: Exam) => void;
  onDelete: (e: Exam) => void;
}

export function getExamColumns({ onEdit, onDelete }: ColumnActions): ColumnDef<Exam>[] {
  return [
    {
      accessorKey: "name",
      header: "Examen",
      cell: ({ row }) => (
        <div>
          <p className="text-sm font-medium">{row.original.name}</p>
          <p className="text-xs text-muted-foreground">{row.original.moduleName}</p>
        </div>
      ),
    },
    { accessorKey: "groupName", header: "Groupe" },
    { accessorKey: "type", header: "Type", cell: ({ row }) => <Badge variant="secondary">{row.original.type}</Badge> },
    { accessorKey: "date", header: "Date", cell: ({ row }) => <span className="text-sm text-muted-foreground">{formatDate(row.original.date)}</span> },
    {
      id: "average",
      header: "Moyenne",
      cell: ({ row }) => {
        const avg = getExamAverage(row.original);
        return <span className="text-sm tabular-nums">{avg !== null ? `${avg.toFixed(1)}/${row.original.maxScore}` : "—"}</span>;
      },
    },
    {
      id: "actions",
      header: "",
      enableSorting: false,
      cell: ({ row }) => {
        const exam = row.original;
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => e.stopPropagation()}>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
              <DropdownMenuItem asChild>
                <Link href={`${ROUTES.exams}/${exam.id}`}><ListChecks className="h-4 w-4" /> Saisir les notes</Link>
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => onEdit(exam)}><Pencil className="h-4 w-4" /> Modifier</DropdownMenuItem>
              <DropdownMenuItem className="text-destructive focus:text-destructive" onSelect={() => onDelete(exam)}>
                <Trash2 className="h-4 w-4" /> Supprimer
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];
}
