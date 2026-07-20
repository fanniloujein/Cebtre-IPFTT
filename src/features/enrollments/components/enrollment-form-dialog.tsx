"use client";

import * as React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { enrollmentFormSchema, type EnrollmentFormSchema } from "../types/enrollment-form-schema";
import type { Enrollment } from "../types";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { useCreateEnrollment, useUpdateEnrollment } from "../hooks/use-enrollments";

interface EnrollmentFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  enrollment?: Enrollment | null;
}

const EMPTY_VALUES: EnrollmentFormSchema = { studentName: "", groupName: "", specialty: "", schoolYear: "2025/2026", status: "pending" };

export function EnrollmentFormDialog({ open, onOpenChange, enrollment }: EnrollmentFormDialogProps) {
  const isEditing = !!enrollment;
  const createEnrollment = useCreateEnrollment();
  const updateEnrollment = useUpdateEnrollment();

  const { register, control, handleSubmit, reset, formState: { errors } } = useForm<EnrollmentFormSchema>({
    resolver: zodResolver(enrollmentFormSchema),
    defaultValues: EMPTY_VALUES,
  });

  React.useEffect(() => {
    if (open) {
      reset(
        enrollment
          ? { studentName: enrollment.studentName, groupName: enrollment.groupName, specialty: enrollment.specialty, schoolYear: enrollment.schoolYear, status: enrollment.status }
          : EMPTY_VALUES
      );
    }
  }, [open, enrollment, reset]);

  const onSubmit = (values: EnrollmentFormSchema) => {
    if (isEditing && enrollment) {
      updateEnrollment.mutate({ id: enrollment.id, values }, { onSuccess: () => onOpenChange(false) });
    } else {
      createEnrollment.mutate(values, { onSuccess: () => onOpenChange(false) });
    }
  };

  const isPending = createEnrollment.isPending || updateEnrollment.isPending;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEditing ? "Modifier l'inscription" : "Créer une inscription"}</DialogTitle>
          <DialogDescription>
            {isEditing ? "Mettez à jour les informations de l'inscription." : "Inscrivez un étudiant à un groupe."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="studentName">Étudiant</Label>
            <Input id="studentName" {...register("studentName")} />
            {errors.studentName && <p className="text-xs text-destructive">{errors.studentName.message}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="groupName">Groupe</Label>
              <Input id="groupName" {...register("groupName")} />
              {errors.groupName && <p className="text-xs text-destructive">{errors.groupName.message}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="specialty">Spécialité</Label>
              <Input id="specialty" {...register("specialty")} />
              {errors.specialty && <p className="text-xs text-destructive">{errors.specialty.message}</p>}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="schoolYear">Année scolaire</Label>
              <Input id="schoolYear" {...register("schoolYear")} />
              {errors.schoolYear && <p className="text-xs text-destructive">{errors.schoolYear.message}</p>}
            </div>
            <div className="space-y-1.5">
              <Label>Statut</Label>
              <Controller
                control={control}
                name="status"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="confirmed">Confirmée</SelectItem>
                      <SelectItem value="pending">En attente</SelectItem>
                      <SelectItem value="cancelled">Annulée</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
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
