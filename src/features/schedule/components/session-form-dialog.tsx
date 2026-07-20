"use client";

import * as React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { sessionFormSchema, type SessionFormSchema } from "../types/session-form-schema";
import { SCHEDULE_DAYS, SCHEDULE_SLOTS } from "../types";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { useCreateSession } from "../hooks/use-schedule";

interface SessionFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultDay?: (typeof SCHEDULE_DAYS)[number];
  defaultSlot?: (typeof SCHEDULE_SLOTS)[number];
}

export function SessionFormDialog({ open, onOpenChange, defaultDay, defaultSlot }: SessionFormDialogProps) {
  const createSession = useCreateSession();

  const { register, control, handleSubmit, reset, formState: { errors } } = useForm<SessionFormSchema>({
    resolver: zodResolver(sessionFormSchema),
    defaultValues: {
      moduleName: "",
      teacherName: "",
      groupName: "",
      roomName: "",
      day: defaultDay ?? SCHEDULE_DAYS[0],
      slot: defaultSlot ?? SCHEDULE_SLOTS[0],
    },
  });

  React.useEffect(() => {
    if (open) {
      reset({
        moduleName: "",
        teacherName: "",
        groupName: "",
        roomName: "",
        day: defaultDay ?? SCHEDULE_DAYS[0],
        slot: defaultSlot ?? SCHEDULE_SLOTS[0],
      });
    }
  }, [open, defaultDay, defaultSlot, reset]);

  const onSubmit = (values: SessionFormSchema) => {
    createSession.mutate(values, { onSuccess: () => onOpenChange(false) });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Ajouter une séance</DialogTitle>
          <DialogDescription>
            Un conflit (salle ou professeur déjà pris sur ce créneau) sera détecté automatiquement.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="moduleName">Module</Label>
            <Input id="moduleName" placeholder="Développement Web Avancé" {...register("moduleName")} />
            {errors.moduleName && <p className="text-xs text-destructive">{errors.moduleName.message}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="teacherName">Professeur</Label>
              <Input id="teacherName" {...register("teacherName")} />
              {errors.teacherName && <p className="text-xs text-destructive">{errors.teacherName.message}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="groupName">Groupe</Label>
              <Input id="groupName" {...register("groupName")} />
              {errors.groupName && <p className="text-xs text-destructive">{errors.groupName.message}</p>}
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="roomName">Salle</Label>
            <Input id="roomName" {...register("roomName")} />
            {errors.roomName && <p className="text-xs text-destructive">{errors.roomName.message}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>Jour</Label>
              <Controller
                control={control}
                name="day"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {SCHEDULE_DAYS.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Créneau</Label>
              <Controller
                control={control}
                name="slot"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {SCHEDULE_SLOTS.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Annuler</Button>
            <Button type="submit" disabled={createSession.isPending}>Ajouter</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
