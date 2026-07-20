"use client";

import * as React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { teacherFormSchema, type TeacherFormSchema } from "../types/teacher-form-schema";
import { TEACHER_SPECIALTIES, type Teacher } from "../types";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { useCreateTeacher, useUpdateTeacher } from "../hooks/use-teachers";

interface TeacherFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  teacher?: Teacher | null;
}

const EMPTY_VALUES: TeacherFormSchema = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  specialty: TEACHER_SPECIALTIES[0],
  modules: "",
  availability: "",
  salary: 1400,
  contractType: "CDI",
  status: "active",
};

export function TeacherFormDialog({ open, onOpenChange, teacher }: TeacherFormDialogProps) {
  const isEditing = !!teacher;
  const createTeacher = useCreateTeacher();
  const updateTeacher = useUpdateTeacher();

  const { register, control, handleSubmit, reset, formState: { errors } } = useForm<
    z.input<typeof teacherFormSchema>,
    unknown,
    TeacherFormSchema
  >({
    resolver: zodResolver(teacherFormSchema),
    defaultValues: EMPTY_VALUES,
  });

  React.useEffect(() => {
    if (open) {
      reset(
        teacher
          ? {
              firstName: teacher.firstName,
              lastName: teacher.lastName,
              email: teacher.email,
              phone: teacher.phone,
              specialty: teacher.specialty,
              modules: teacher.modules.join(", "),
              availability: teacher.availability.join(", "),
              salary: teacher.salary,
              contractType: teacher.contractType,
              status: teacher.status,
            }
          : EMPTY_VALUES
      );
    }
  }, [open, teacher, reset]);

  const onSubmit = (values: TeacherFormSchema) => {
    if (isEditing && teacher) {
      updateTeacher.mutate({ id: teacher.id, values }, { onSuccess: () => onOpenChange(false) });
    } else {
      createTeacher.mutate(values, { onSuccess: () => onOpenChange(false) });
    }
  };

  const isPending = createTeacher.isPending || updateTeacher.isPending;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{isEditing ? "Modifier le professeur" : "Ajouter un professeur"}</DialogTitle>
          <DialogDescription>
            {isEditing ? "Mettez à jour les informations du professeur." : "Renseignez les informations du nouveau professeur."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="firstName">Prénom</Label>
            <Input id="firstName" {...register("firstName")} />
            {errors.firstName && <p className="text-xs text-destructive">{errors.firstName.message}</p>}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="lastName">Nom</Label>
            <Input id="lastName" {...register("lastName")} />
            {errors.lastName && <p className="text-xs text-destructive">{errors.lastName.message}</p>}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" {...register("email")} />
            {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="phone">Téléphone</Label>
            <Input id="phone" {...register("phone")} />
            {errors.phone && <p className="text-xs text-destructive">{errors.phone.message}</p>}
          </div>
          <div className="space-y-1.5">
            <Label>Spécialité</Label>
            <Controller
              control={control}
              name="specialty"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {TEACHER_SPECIALTIES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
              )}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Type de contrat</Label>
            <Controller
              control={control}
              name="contractType"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="CDI">CDI</SelectItem>
                    <SelectItem value="CDD">CDD</SelectItem>
                    <SelectItem value="Vacataire">Vacataire</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="modules">Modules enseignés (séparés par des virgules)</Label>
            <Input id="modules" placeholder="Développement Web, Bases de données" {...register("modules")} />
            {errors.modules && <p className="text-xs text-destructive">{errors.modules.message}</p>}
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="availability">Disponibilités (séparées par des virgules)</Label>
            <Input id="availability" placeholder="Lundi, Mercredi, Vendredi" {...register("availability")} />
            {errors.availability && <p className="text-xs text-destructive">{errors.availability.message}</p>}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="salary">Salaire (TND)</Label>
            <Input id="salary" type="number" {...register("salary")} />
            {errors.salary && <p className="text-xs text-destructive">{errors.salary.message}</p>}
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
                    <SelectItem value="active">Actif</SelectItem>
                    <SelectItem value="pending">En attente</SelectItem>
                    <SelectItem value="inactive">Inactif</SelectItem>
                    <SelectItem value="archived">Archivé</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>
          <DialogFooter className="sm:col-span-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Annuler</Button>
            <Button type="submit" disabled={isPending}>{isEditing ? "Enregistrer" : "Ajouter"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
