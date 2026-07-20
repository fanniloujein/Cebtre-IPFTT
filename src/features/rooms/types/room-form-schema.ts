import { z } from "zod";

export const roomFormSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  capacity: z.coerce.number().min(1, "La capacité doit être positive"),
  equipment: z.string().min(1, "Indiquez au moins un équipement"),
  availability: z.enum(["available", "occupied", "maintenance"]),
});

export type RoomFormSchema = z.infer<typeof roomFormSchema>;
