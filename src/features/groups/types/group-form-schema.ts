import { z } from "zod";

export const groupFormSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  level: z.string().min(1, "Niveau requis"),
  specialty: z.string().min(1, "Spécialité requise"),
  schoolYear: z.string().min(4, "Année scolaire requise"),
  capacity: z.coerce.number().min(1, "La capacité doit être positive"),
});

export type GroupFormSchema = z.infer<typeof groupFormSchema>;
