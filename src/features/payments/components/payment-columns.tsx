"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal, Pencil, Trash2, Receipt, PlusCircle } from "lucide-react";
import { getPaidAmount, getRemainingAmount, getPaymentStatus, type Payment } from "../types";
import { PaymentStatusBadge } from "./payment-status-badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { formatCurrency, formatDate } from "@/utils/formatters";

interface ColumnActions {
  onEdit: (p: Payment) => void;
  onDelete: (p: Payment) => void;
  onAddInstallment: (p: Payment) => void;
  onViewHistory: (p: Payment) => void;
}

export function getPaymentColumns({ onEdit, onDelete, onAddInstallment, onViewHistory }: ColumnActions): ColumnDef<Payment>[] {
  return [
    {
      id: "student",
      header: "Étudiant",
      accessorFn: (row) => row.studentName,
      cell: ({ row }) => (
        <div>
          <p className="text-sm font-medium">{row.original.studentName}</p>
          <p className="text-xs text-muted-foreground">{row.original.groupName}</p>
        </div>
      ),
    },
    {
      accessorKey: "totalAmount",
      header: "Montant total",
      cell: ({ row }) => (
        <span className="text-sm">
          {formatCurrency(row.original.totalAmount)}
          {row.original.discount > 0 && (
            <span className="ml-1 text-xs text-muted-foreground">(-{formatCurrency(row.original.discount)})</span>
          )}
        </span>
      ),
    },
    {
      id: "paid",
      header: "Payé",
      cell: ({ row }) => <span className="text-sm text-success">{formatCurrency(getPaidAmount(row.original))}</span>,
    },
    {
      id: "remaining",
      header: "Reste",
      cell: ({ row }) => {
        const remaining = getRemainingAmount(row.original);
        return <span className={`text-sm ${remaining > 0 ? "text-destructive" : "text-muted-foreground"}`}>{formatCurrency(remaining)}</span>;
      },
    },
    {
      accessorKey: "dueDate",
      header: "Échéance",
      cell: ({ row }) => <span className="text-sm text-muted-foreground">{formatDate(row.original.dueDate)}</span>,
    },
    {
      id: "status",
      header: "Statut",
      cell: ({ row }) => <PaymentStatusBadge status={getPaymentStatus(row.original)} />,
    },
    {
      id: "actions",
      header: "",
      enableSorting: false,
      cell: ({ row }) => {
        const p = row.original;
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => e.stopPropagation()}>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
              <DropdownMenuItem onSelect={() => onAddInstallment(p)}>
                <PlusCircle className="h-4 w-4" /> Enregistrer un paiement
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => onViewHistory(p)}>
                <Receipt className="h-4 w-4" /> Historique & reçus
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => onEdit(p)}><Pencil className="h-4 w-4" /> Modifier le plan</DropdownMenuItem>
              <DropdownMenuItem className="text-destructive focus:text-destructive" onSelect={() => onDelete(p)}>
                <Trash2 className="h-4 w-4" /> Supprimer
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];
}
