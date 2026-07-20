"use client";

import * as React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { installmentFormSchema, type InstallmentFormSchema } from "../types/payment-form-schema";
import { getRemainingAmount, type Payment } from "../types";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { useAddInstallment } from "../hooks/use-payments";
import { formatCurrency } from "@/utils/formatters";

interface AddInstallmentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  payment: Payment | null;
}

export function AddInstallmentDialog({ open, onOpenChange, payment }: AddInstallmentDialogProps) {
  const addInstallment = useAddInstallment();
  const remaining = payment ? getRemainingAmount(payment) : 0;

  const { register, control, handleSubmit, reset, formState: { errors } } = useForm<
    z.input<typeof installmentFormSchema>,
    unknown,
    InstallmentFormSchema
  >({
    resolver: zodResolver(installmentFormSchema),
    defaultValues: { amount: 0, method: "Espèces", date: new Date().toISOString().slice(0, 10) },
  });

  React.useEffect(() => {
    if (open) reset({ amount: remaining, method: "Espèces", date: new Date().toISOString().slice(0, 10) });
  }, [open, remaining, reset]);

  const onSubmit = (values: InstallmentFormSchema) => {
    if (!payment) return;
    addInstallment.mutate({ paymentId: payment.id, values }, { onSuccess: () => onOpenChange(false) });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>Enregistrer un paiement</DialogTitle>
          <DialogDescription>
            {payment ? `${payment.studentName} · reste ${formatCurrency(remaining)}` : ""}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="amount">Montant (TND)</Label>
            <Input id="amount" type="number" {...register("amount")} />
            {errors.amount && <p className="text-xs text-destructive">{errors.amount.message}</p>}
          </div>
          <div className="space-y-1.5">
            <Label>Moyen de paiement</Label>
            <Controller
              control={control}
              name="method"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Espèces">Espèces</SelectItem>
                    <SelectItem value="Chèque">Chèque</SelectItem>
                    <SelectItem value="Virement">Virement</SelectItem>
                    <SelectItem value="Carte">Carte</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="date">Date</Label>
            <Input id="date" type="date" {...register("date")} />
            {errors.date && <p className="text-xs text-destructive">{errors.date.message}</p>}
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Annuler</Button>
            <Button type="submit" disabled={addInstallment.isPending}>Enregistrer</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
