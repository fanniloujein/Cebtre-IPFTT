"use client";

import { Receipt } from "lucide-react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from "@/components/ui/dialog";
import { getPaidAmount, getRemainingAmount, type Payment } from "../types";
import { formatCurrency, formatDate } from "@/utils/formatters";

export function PaymentHistoryDialog({
  open,
  onOpenChange,
  payment,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  payment: Payment | null;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Historique des paiements</DialogTitle>
          <DialogDescription>{payment?.studentName}</DialogDescription>
        </DialogHeader>

        {payment && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-2 rounded-lg border border-border p-3 text-center text-sm">
              <div>
                <p className="text-xs text-muted-foreground">Total dû</p>
                <p className="font-medium">{formatCurrency(payment.totalAmount - payment.discount)}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Payé</p>
                <p className="font-medium text-success">{formatCurrency(getPaidAmount(payment))}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Reste</p>
                <p className="font-medium text-destructive">{formatCurrency(getRemainingAmount(payment))}</p>
              </div>
            </div>

            <div className="space-y-2">
              {payment.installments.length === 0 ? (
                <p className="py-6 text-center text-sm text-muted-foreground">Aucun paiement enregistré pour le moment.</p>
              ) : (
                payment.installments.map((ins) => (
                  <div key={ins.id} className="flex items-center gap-3 rounded-lg border border-border p-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-md bg-secondary">
                      <Receipt className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium">{formatCurrency(ins.amount)} · {ins.method}</p>
                      <p className="text-xs text-muted-foreground">{formatDate(ins.date)} · Reçu {ins.receiptNumber}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
