"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal, Download, Trash2, FileText, IdCard, GraduationCap, FileSignature, Image as ImageIcon } from "lucide-react";
import { toast } from "sonner";
import { DOCUMENT_TYPE_LABELS, type AppDocument, type DocumentType } from "../types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { formatDate } from "@/utils/formatters";

const TYPE_ICONS: Record<DocumentType, typeof FileText> = {
  cin: IdCard,
  diploma: GraduationCap,
  contract: FileSignature,
  photo: ImageIcon,
  other: FileText,
};

interface ColumnActions {
  onDelete: (d: AppDocument) => void;
}

export function getDocumentColumns({ onDelete }: ColumnActions): ColumnDef<AppDocument>[] {
  return [
    {
      id: "name",
      header: "Document",
      accessorFn: (row) => row.name,
      cell: ({ row }) => {
        const d = row.original;
        const Icon = TYPE_ICONS[d.type];
        return (
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-secondary">
              <Icon className="h-4 w-4 text-muted-foreground" />
            </div>
            <div>
              <p className="text-sm font-medium">{d.name}</p>
              <p className="text-xs text-muted-foreground">{d.sizeKb} Ko</p>
            </div>
          </div>
        );
      },
    },
    {
      id: "owner",
      header: "Propriétaire",
      accessorFn: (row) => row.ownerName,
      cell: ({ row }) => (
        <div>
          <p className="text-sm">{row.original.ownerName}</p>
          <p className="text-xs text-muted-foreground">{row.original.ownerType === "student" ? "Étudiant" : "Professeur"}</p>
        </div>
      ),
    },
    {
      accessorKey: "type",
      header: "Type",
      cell: ({ row }) => <Badge variant="secondary">{DOCUMENT_TYPE_LABELS[row.original.type]}</Badge>,
    },
    {
      accessorKey: "uploadedAt",
      header: "Ajouté le",
      cell: ({ row }) => <span className="text-sm text-muted-foreground">{formatDate(row.original.uploadedAt)}</span>,
    },
    {
      id: "actions",
      header: "",
      enableSorting: false,
      cell: ({ row }) => {
        const d = row.original;
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => e.stopPropagation()}>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
              <DropdownMenuItem onSelect={() => toast.success(`Téléchargement de "${d.name}"`)}>
                <Download className="h-4 w-4" /> Télécharger
              </DropdownMenuItem>
              <DropdownMenuItem className="text-destructive focus:text-destructive" onSelect={() => onDelete(d)}>
                <Trash2 className="h-4 w-4" /> Supprimer
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];
}
