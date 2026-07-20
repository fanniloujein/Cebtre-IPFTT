import { z } from "zod";

export const moduleFormSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  description: z.string().min(5, "Description trop courte"),
  hoursVolume: z.coerce.number().min(1, "Le volume horaire doit être positif"),
  teacherName: z.string().min(1, "Professeur requis"),
  groupName: z.string().min(1, "Classe requise"),
});

export type ModuleFormSchema = z.infer<typeof moduleFormSchema>;
