"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { moduleFormSchema, type ModuleFormSchema } from "../types/module-form-schema";
import type { CourseModule } from "../types";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCreateModule, useUpdateModule } from "../hooks/use-modules";

interface ModuleFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  module?: CourseModule | null;
}

const EMPTY_VALUES: ModuleFormSchema = { name: "", description: "", hoursVolume: 30, teacherName: "", groupName: "" };

export function ModuleFormDialog({ open, onOpenChange, module }: ModuleFormDialogProps) {
  const isEditing = !!module;
  const createModule = useCreateModule();
  const updateModule = useUpdateModule();

  const { register, handleSubmit, reset, formState: { errors } } = useForm<
    z.input<typeof moduleFormSchema>,
    unknown,
    ModuleFormSchema
  >({
    resolver: zodResolver(moduleFormSchema),
    defaultValues: EMPTY_VALUES,
  });

  React.useEffect(() => {
    if (open) reset(module ? { ...module } : EMPTY_VALUES);
  }, [open, module, reset]);

  const onSubmit = (values: ModuleFormSchema) => {
    if (isEditing && module) {
      updateModule.mutate({ id: module.id, values }, { onSuccess: () => onOpenChange(false) });
    } else {
      createModule.mutate(values, { onSuccess: () => onOpenChange(false) });
    }
  };

  const isPending = createModule.isPending || updateModule.isPending;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEditing ? "Modifier le module" : "Créer un module"}</DialogTitle>
          <DialogDescription>
            {isEditing ? "Mettez à jour les informations du module." : "Renseignez les informations du nouveau module."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="name">Nom du module</Label>
            <Input id="name" {...register("name")} />
            {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" rows={3} {...register("description")} />
            {errors.description && <p className="text-xs text-destructive">{errors.description.message}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="teacherName">Professeur</Label>
              <Input id="teacherName" {...register("teacherName")} />
              {errors.teacherName && <p className="text-xs text-destructive">{errors.teacherName.message}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="groupName">Classe</Label>
              <Input id="groupName" {...register("groupName")} />
              {errors.groupName && <p className="text-xs text-destructive">{errors.groupName.message}</p>}
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="hoursVolume">Volume horaire (heures)</Label>
            <Input id="hoursVolume" type="number" {...register("hoursVolume")} />
            {errors.hoursVolume && <p className="text-xs text-destructive">{errors.hoursVolume.message}</p>}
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
