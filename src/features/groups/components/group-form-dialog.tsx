"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { groupFormSchema, type GroupFormSchema } from "../types/group-form-schema";
import type { Group } from "../types";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCreateGroup, useUpdateGroup } from "../hooks/use-groups";

interface GroupFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  group?: Group | null;
}

const EMPTY_VALUES: GroupFormSchema = { name: "", level: "", specialty: "", schoolYear: "2025/2026", capacity: 25 };

export function GroupFormDialog({ open, onOpenChange, group }: GroupFormDialogProps) {
  const isEditing = !!group;
  const createGroup = useCreateGroup();
  const updateGroup = useUpdateGroup();

  const { register, handleSubmit, reset, formState: { errors } } = useForm<
    z.input<typeof groupFormSchema>,
    unknown,
    GroupFormSchema
  >({
    resolver: zodResolver(groupFormSchema),
    defaultValues: EMPTY_VALUES,
  });

  React.useEffect(() => {
    if (open) reset(group ? { name: group.name, level: group.level, specialty: group.specialty, schoolYear: group.schoolYear, capacity: group.capacity } : EMPTY_VALUES);
  }, [open, group, reset]);

  const onSubmit = (values: GroupFormSchema) => {
    if (isEditing && group) {
      updateGroup.mutate({ id: group.id, values }, { onSuccess: () => onOpenChange(false) });
    } else {
      createGroup.mutate(values, { onSuccess: () => onOpenChange(false) });
    }
  };

  const isPending = createGroup.isPending || updateGroup.isPending;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEditing ? "Modifier le groupe" : "Créer un groupe"}</DialogTitle>
          <DialogDescription>
            {isEditing ? "Mettez à jour les informations du groupe." : "Renseignez les informations du nouveau groupe."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="name">Nom du groupe</Label>
            <Input id="name" placeholder="DWA-3A" {...register("name")} />
            {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="level">Niveau</Label>
              <Input id="level" {...register("level")} />
              {errors.level && <p className="text-xs text-destructive">{errors.level.message}</p>}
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
              <Label htmlFor="capacity">Capacité</Label>
              <Input id="capacity" type="number" {...register("capacity")} />
              {errors.capacity && <p className="text-xs text-destructive">{errors.capacity.message}</p>}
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
