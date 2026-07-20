import { z } from "zod";

export const paymentFormSchema = z.object({
  studentName: z.string().min(2, "Le nom de l'étudiant est requis"),
  groupName: z.string().min(1, "Groupe requis"),
  totalAmount: z.coerce.number().min(1, "Le montant doit être positif"),
  discount: z.coerce.number().min(0, "La réduction ne peut pas être négative"),
  dueDate: z.string().min(1, "Date d'échéance requise"),
});

export type PaymentFormSchema = z.infer<typeof paymentFormSchema>;

export const installmentFormSchema = z.object({
  amount: z.coerce.number().min(1, "Le montant doit être positif"),
  method: z.enum(["Espèces", "Chèque", "Virement", "Carte"]),
  date: z.string().min(1, "Date requise"),
});

export type InstallmentFormSchema = z.infer<typeof installmentFormSchema>;
