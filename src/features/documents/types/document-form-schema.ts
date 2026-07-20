import { z } from "zod";

export const documentFormSchema = z.object({
  name: z.string().min(2, "Le nom du fichier est requis"),
  type: z.enum(["cin", "diploma", "photo", "contract", "other"]),
  ownerName: z.string().min(2, "Le nom du propriétaire est requis"),
  ownerType: z.enum(["student", "teacher"]),
});

export type DocumentFormSchema = z.infer<typeof documentFormSchema>;
