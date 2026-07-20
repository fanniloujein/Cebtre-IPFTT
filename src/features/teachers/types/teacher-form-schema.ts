import { z } from "zod";

export const teacherFormSchema = z.object({
  firstName: z.string().min(2, "Le prénom doit contenir au moins 2 caractères"),
  lastName: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  email: z.string().email("Adresse email invalide"),
  phone: z.string().min(8, "Numéro de téléphone invalide"),
  specialty: z.string().min(1, "Spécialité requise"),
  modules: z.string().min(1, "Indiquez au moins un module"),
  availability: z.string().min(1, "Indiquez les disponibilités"),
  salary: z.coerce.number().min(0, "Le salaire doit être positif"),
  contractType: z.enum(["CDI", "CDD", "Vacataire"]),
  status: z.enum(["active", "inactive", "pending", "archived"]),
});

export type TeacherFormSchema = z.infer<typeof teacherFormSchema>;
