import { z } from "zod";

export const userFormSchema = z.object({
  firstName: z.string().min(2, "Le prénom doit contenir au moins 2 caractères"),
  lastName: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  email: z.string().email("Adresse email invalide"),
  role: z.enum(["admin", "director", "secretary", "accountant", "teacher", "student"]),
  status: z.enum(["active", "inactive", "pending", "archived"]),
});

export type UserFormSchema = z.infer<typeof userFormSchema>;
