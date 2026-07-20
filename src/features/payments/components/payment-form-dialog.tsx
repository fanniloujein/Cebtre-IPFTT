"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { paymentFormSchema, type PaymentFormSchema } from "../types/payment-form-schema";
import type { Payment } from "../types";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCreatePayment, useUpdatePayment } from "../hooks/use-payments";

interface PaymentFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  payment?: Payment | null;
}

const EMPTY_VALUES: PaymentFormSchema = { studentName: "", groupName: "", totalAmount: 1200, discount: 0, dueDate: "" };

export function PaymentFormDialog({ open, onOpenChange, payment }: PaymentFormDialogProps) {
  const isEditing = !!payment;
  const createPayment = useCreatePayment();
  const updatePayment = useUpdatePayment();

  const { register, handleSubmit, reset, formState: { errors } } = useForm<
    z.input<typeof paymentFormSchema>,
    unknown,
    PaymentFormSchema
  >({
    resolver: zodResolver(paymentFormSchema),
    defaultValues: EMPTY_VALUES,
  });

  React.useEffect(() => {
    if (open) {
      reset(
        payment
          ? { studentName: payment.studentName, groupName: payment.groupName, totalAmount: payment.totalAmount, discount: payment.discount, dueDate: payment.dueDate }
          : EMPTY_VALUES
      );
    }
  }, [open, payment, reset]);

  const onSubmit = (values: PaymentFormSchema) => {
    if (isEditing && payment) {
      updatePayment.mutate({ id: payment.id, values }, { onSuccess: () => onOpenChange(false) });
    } else {
      createPayment.mutate(values, { onSuccess: () => onOpenChange(false) });
    }
  };

  const isPending = createPayment.isPending || updatePayment.isPending;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEditing ? "Modifier le plan de paiement" : "Créer un plan de paiement"}</DialogTitle>
          <DialogDescription>
            {isEditing ? "Mettez à jour le montant, la réduction ou l'échéance." : "Renseignez le montant total dû par l'étudiant."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="studentName">Étudiant</Label>
              <Input id="studentName" {...register("studentName")} />
              {errors.studentName && <p className="text-xs text-destructive">{errors.studentName.message}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="groupName">Groupe</Label>
              <Input id="groupName" {...register("groupName")} />
              {errors.groupName && <p className="text-xs text-destructive">{errors.groupName.message}</p>}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="totalAmount">Montant total (TND)</Label>
              <Input id="totalAmount" type="number" {...register("totalAmount")} />
              {errors.totalAmount && <p className="text-xs text-destructive">{errors.totalAmount.message}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="discount">Réduction (TND)</Label>
              <Input id="discount" type="number" {...register("discount")} />
              {errors.discount && <p className="text-xs text-destructive">{errors.discount.message}</p>}
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="dueDate">Date d'échéance</Label>
            <Input id="dueDate" type="date" {...register("dueDate")} />
            {errors.dueDate && <p className="text-xs text-destructive">{errors.dueDate.message}</p>}
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Annuler</Button>
            <Button type="submit" disabled={isPending}>{isEditing ? "Enregistrer" : "Créer"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
