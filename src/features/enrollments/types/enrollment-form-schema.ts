import { z } from "zod";

export const enrollmentFormSchema = z.object({
  studentName: z.string().min(2, "Le nom de l'étudiant est requis"),
  groupName: z.string().min(1, "Groupe requis"),
  specialty: z.string().min(1, "Spécialité requise"),
  schoolYear: z.string().min(4, "Année scolaire requise"),
  status: z.enum(["confirmed", "pending", "cancelled"]),
});

export type EnrollmentFormSchema = z.infer<typeof enrollmentFormSchema>;
