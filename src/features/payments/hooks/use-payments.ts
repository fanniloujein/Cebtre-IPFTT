"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  getPayments,
  createPayment,
  updatePayment,
  deletePayment,
  addInstallment,
  type PaymentFilters,
} from "../services/payments-service";
import type { PaymentFormValues, InstallmentFormValues } from "../types";

export function usePayments(filters: PaymentFilters) {
  return useQuery({ queryKey: ["payments", filters], queryFn: () => getPayments(filters) });
}

export function useCreatePayment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (values: PaymentFormValues) => createPayment(values),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["payments"] }); toast.success("Plan de paiement créé"); },
    onError: () => toast.error("Impossible de créer le plan de paiement"),
  });
}

export function useUpdatePayment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, values }: { id: string; values: PaymentFormValues }) => updatePayment(id, values),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["payments"] }); toast.success("Plan de paiement modifié"); },
    onError: () => toast.error("Impossible de modifier le plan de paiement"),
  });
}

export function useDeletePayment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deletePayment(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["payments"] }); toast.success("Plan de paiement supprimé"); },
    onError: () => toast.error("Impossible de supprimer le plan de paiement"),
  });
}

export function useAddInstallment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ paymentId, values }: { paymentId: string; values: InstallmentFormValues }) =>
      addInstallment(paymentId, values),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["payments"] }); toast.success("Paiement enregistré, reçu généré"); },
    onError: () => toast.error("Impossible d'enregistrer le paiement"),
  });
}
