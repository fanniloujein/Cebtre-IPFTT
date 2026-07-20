"use client";

import * as React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { examFormSchema, type ExamFormSchema } from "../types/exam-form-schema";
import type { Exam } from "../types";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { useCreateExam, useUpdateExam } from "../hooks/use-exams";

interface ExamFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  exam?: Exam | null;
}

const EMPTY_VALUES: ExamFormSchema = { name: "", moduleName: "", groupName: "", date: "", type: "Contrôle continu", maxScore: 20 };

export function ExamFormDialog({ open, onOpenChange, exam }: ExamFormDialogProps) {
  const isEditing = !!exam;
  const createExam = useCreateExam();
  const updateExam = useUpdateExam();

  const { register, control, handleSubmit, reset, formState: { errors } } = useForm<
    z.input<typeof examFormSchema>,
    unknown,
    ExamFormSchema
  >({
    resolver: zodResolver(examFormSchema),
    defaultValues: EMPTY_VALUES,
  });

  React.useEffect(() => {
    if (open) {
      reset(exam ? { name: exam.name, moduleName: exam.moduleName, groupName: exam.groupName, date: exam.date, type: exam.type, maxScore: exam.maxScore } : EMPTY_VALUES);
    }
  }, [open, exam, reset]);

  const onSubmit = (values: ExamFormSchema) => {
    if (isEditing && exam) {
      updateExam.mutate({ id: exam.id, values }, { onSuccess: () => onOpenChange(false) });
    } else {
      createExam.mutate(values, { onSuccess: () => onOpenChange(false) });
    }
  };

  const isPending = createExam.isPending || updateExam.isPending;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEditing ? "Modifier l'examen" : "Créer un examen"}</DialogTitle>
          <DialogDescription>
            {isEditing ? "Mettez à jour les informations de l'examen." : "Renseignez les informations du nouvel examen."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="name">Nom de l'examen</Label>
            <Input id="name" {...register("name")} />
            {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="moduleName">Module</Label>
              <Input id="moduleName" {...register("moduleName")} />
              {errors.moduleName && <p className="text-xs text-destructive">{errors.moduleName.message}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="groupName">Groupe</Label>
              <Input id="groupName" {...register("groupName")} />
              {errors.groupName && <p className="text-xs text-destructive">{errors.groupName.message}</p>}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>Type</Label>
              <Controller
                control={control}
                name="type"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Contrôle continu">Contrôle continu</SelectItem>
                      <SelectItem value="Examen final">Examen final</SelectItem>
                      <SelectItem value="Rattrapage">Rattrapage</SelectItem>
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
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="maxScore">Barème (/points)</Label>
            <Input id="maxScore" type="number" {...register("maxScore")} />
            {errors.maxScore && <p className="text-xs text-destructive">{errors.maxScore.message}</p>}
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
