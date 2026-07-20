import { z } from "zod";

export const examFormSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  moduleName: z.string().min(1, "Module requis"),
  groupName: z.string().min(1, "Groupe requis"),
  date: z.string().min(1, "Date requise"),
  type: z.enum(["Contrôle continu", "Examen final", "Rattrapage"]),
  maxScore: z.coerce.number().min(1, "Le barème doit être positif"),
});

export type ExamFormSchema = z.infer<typeof examFormSchema>;
