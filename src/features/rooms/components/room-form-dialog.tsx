"use client";

import * as React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { roomFormSchema, type RoomFormSchema } from "../types/room-form-schema";
import type { Room } from "../types";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { useCreateRoom, useUpdateRoom } from "../hooks/use-rooms";

interface RoomFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  room?: Room | null;
}

const EMPTY_VALUES: RoomFormSchema = { name: "", capacity: 20, equipment: "", availability: "available" };

export function RoomFormDialog({ open, onOpenChange, room }: RoomFormDialogProps) {
  const isEditing = !!room;
  const createRoom = useCreateRoom();
  const updateRoom = useUpdateRoom();

  const { register, control, handleSubmit, reset, formState: { errors } } = useForm<
    z.input<typeof roomFormSchema>,
    unknown,
    RoomFormSchema
  >({
    resolver: zodResolver(roomFormSchema),
    defaultValues: EMPTY_VALUES,
  });

  React.useEffect(() => {
    if (open) {
      reset(room ? { name: room.name, capacity: room.capacity, equipment: room.equipment.join(", "), availability: room.availability } : EMPTY_VALUES);
    }
  }, [open, room, reset]);

  const onSubmit = (values: RoomFormSchema) => {
    if (isEditing && room) {
      updateRoom.mutate({ id: room.id, values }, { onSuccess: () => onOpenChange(false) });
    } else {
      createRoom.mutate(values, { onSuccess: () => onOpenChange(false) });
    }
  };

  const isPending = createRoom.isPending || updateRoom.isPending;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEditing ? "Modifier la salle" : "Créer une salle"}</DialogTitle>
          <DialogDescription>
            {isEditing ? "Mettez à jour les informations de la salle." : "Renseignez les informations de la nouvelle salle."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="name">Nom de la salle</Label>
            <Input id="name" {...register("name")} />
            {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="capacity">Capacité</Label>
              <Input id="capacity" type="number" {...register("capacity")} />
              {errors.capacity && <p className="text-xs text-destructive">{errors.capacity.message}</p>}
            </div>
            <div className="space-y-1.5">
              <Label>Disponibilité</Label>
              <Controller
                control={control}
                name="availability"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="available">Disponible</SelectItem>
                      <SelectItem value="occupied">Occupée</SelectItem>
                      <SelectItem value="maintenance">Maintenance</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="equipment">Équipements (séparés par des virgules)</Label>
            <Input id="equipment" placeholder="Vidéoprojecteur, Tableau blanc" {...register("equipment")} />
            {errors.equipment && <p className="text-xs text-destructive">{errors.equipment.message}</p>}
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
