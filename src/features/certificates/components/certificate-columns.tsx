"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal, Download, Trash2, FileBadge } from "lucide-react";
import { toast } from "sonner";
import type { Certificate } from "../types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { formatDate } from "@/utils/formatters";

interface ColumnActions {
  onDelete: (c: Certificate) => void;
}

export function getCertificateColumns({ onDelete }: ColumnActions): ColumnDef<Certificate>[] {
  return [
    {
      id: "student",
      header: "Étudiant",
      accessorFn: (row) => row.studentName,
      cell: ({ row }) => (
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-accent/15 text-accent">
            <FileBadge className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-medium">{row.original.studentName}</p>
            <p className="text-xs text-muted-foreground">{row.original.groupName}</p>
          </div>
        </div>
      ),
    },
    { accessorKey: "type", header: "Type de document" },
    {
      accessorKey: "issueDate",
      header: "Date de délivrance",
      cell: ({ row }) => <span className="text-sm text-muted-foreground">{formatDate(row.original.issueDate)}</span>,
    },
    {
      accessorKey: "status",
      header: "Statut",
      cell: ({ row }) => (
        <Badge variant={row.original.status === "issued" ? "success" : "secondary"}>
          {row.original.status === "issued" ? "Délivré" : "Brouillon"}
        </Badge>
      ),
    },
    {
      id: "actions",
      header: "",
      enableSorting: false,
      cell: ({ row }) => {
        const c = row.original;
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => e.stopPropagation()}>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
              <DropdownMenuItem onSelect={() => toast.success(`PDF de "${c.type}" généré pour ${c.studentName}`)}>
                <Download className="h-4 w-4" /> Télécharger PDF
              </DropdownMenuItem>
              <DropdownMenuItem className="text-destructive focus:text-destructive" onSelect={() => onDelete(c)}>
                <Trash2 className="h-4 w-4" /> Supprimer
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];
}
