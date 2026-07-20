"use client";

import * as React from "react";
import { Plus, Search } from "lucide-react";
import { PageHeader } from "@/components/layouts/page-header";
import { DataTable } from "@/components/shared/data-table";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { usePayments, useDeletePayment } from "@/features/payments/hooks/use-payments";
import { getPaymentColumns } from "@/features/payments/components/payment-columns";
import { PaymentFormDialog } from "@/features/payments/components/payment-form-dialog";
import { AddInstallmentDialog } from "@/features/payments/components/add-installment-dialog";
import { PaymentHistoryDialog } from "@/features/payments/components/payment-history-dialog";
import type { Payment } from "@/features/payments/types";
import type { PaymentFilters } from "@/features/payments/services/payments-service";

const ALL = "all";

export default function PaymentsPage() {
  const [filters, setFilters] = React.useState<PaymentFilters>({});
  const { data: payments, isLoading } = usePayments(filters);
  const deletePayment = useDeletePayment();

  const [formOpen, setFormOpen] = React.useState(false);
  const [editingPayment, setEditingPayment] = React.useState<Payment | null>(null);
  const [deletingPayment, setDeletingPayment] = React.useState<Payment | null>(null);
  const [installmentPayment, setInstallmentPayment] = React.useState<Payment | null>(null);
  const [historyPayment, setHistoryPayment] = React.useState<Payment | null>(null);

  const columns = React.useMemo(
    () =>
      getPaymentColumns({
        onEdit: (p) => { setEditingPayment(p); setFormOpen(true); },
        onDelete: (p) => setDeletingPayment(p),
        onAddInstallment: (p) => setInstallmentPayment(p),
        onViewHistory: (p) => setHistoryPayment(p),
      }),
    []
  );

  return (
    <div className="space-y-5">
      <PageHeader
        title="Paiements"
        description={`${payments?.length ?? "..."} plans de paiement au total`}
        action={
          <Button onClick={() => { setEditingPayment(null); setFormOpen(true); }}>
            <Plus className="h-4 w-4" /> Créer un plan de paiement
          </Button>
        }
      />

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Rechercher un étudiant..."
            className="pl-8"
            value={filters.search ?? ""}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
        </div>
        <Select
          value={filters.status ?? ALL}
          onValueChange={(v) => setFilters({ ...filters, status: v === ALL ? undefined : v })}
        >
          <SelectTrigger className="sm:w-44"><SelectValue placeholder="Statut" /></SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>Tous les statuts</SelectItem>
            <SelectItem value="paid">Payé</SelectItem>
            <SelectItem value="partial">Partiel</SelectItem>
            <SelectItem value="late">En retard</SelectItem>
            <SelectItem value="pending">En attente</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <DataTable columns={columns} data={payments ?? []} isLoading={isLoading} />

      <PaymentFormDialog open={formOpen} onOpenChange={setFormOpen} payment={editingPayment} />
      <AddInstallmentDialog open={!!installmentPayment} onOpenChange={(open) => !open && setInstallmentPayment(null)} payment={installmentPayment} />
      <PaymentHistoryDialog open={!!historyPayment} onOpenChange={(open) => !open && setHistoryPayment(null)} payment={historyPayment} />

      <ConfirmDialog
        open={!!deletingPayment}
        onOpenChange={(open) => !open && setDeletingPayment(null)}
        title="Supprimer ce plan de paiement ?"
        description={deletingPayment ? `Le plan de paiement de ${deletingPayment.studentName} sera définitivement supprimé. Cette action est irréversible.` : ""}
        confirmLabel="Supprimer"
        onConfirm={() => {
          if (deletingPayment) deletePayment.mutate(deletingPayment.id, { onSuccess: () => setDeletingPayment(null) });
        }}
        isLoading={deletePayment.isPending}
      />
    </div>
  );
}
