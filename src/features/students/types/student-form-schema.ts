import { z } from "zod";

export const studentFormSchema = z.object({
  firstName: z.string().min(2, "Le prénom doit contenir au moins 2 caractères"),
  lastName: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  gender: z.enum(["male", "female"]),
  birthDate: z.string().min(1, "Date de naissance requise"),
  address: z.string().min(5, "Adresse trop courte"),
  phone: z.string().min(8, "Numéro de téléphone invalide"),
  email: z.string().email("Adresse email invalide"),
  cin: z.string().min(8, "CIN invalide").max(8, "CIN invalide"),
  level: z.string().min(1, "Niveau requis"),
  specialty: z.string().min(1, "Spécialité requise"),
  group: z.string().min(1, "Groupe requis"),
  status: z.enum(["active", "inactive", "pending", "archived"]),
});

export type StudentFormSchema = z.infer<typeof studentFormSchema>;
