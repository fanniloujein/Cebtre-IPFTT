import { z } from "zod";

export const certificateFormSchema = z.object({
  studentName: z.string().min(2, "Le nom de l'étudiant est requis"),
  groupName: z.string().min(1, "Groupe requis"),
  type: z.enum(["Attestation de scolarité", "Attestation de réussite", "Certificat de fin de formation"]),
  status: z.enum(["issued", "draft"]),
});

export type CertificateFormSchema = z.infer<typeof certificateFormSchema>;
