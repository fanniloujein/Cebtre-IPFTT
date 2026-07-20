import { z } from "zod";

const hexColor = z
  .string()
  .regex(/^#([0-9a-fA-F]{6})$/, "Couleur invalide (format hexadécimal, ex: #1D4ED8)");

export const settingsFormSchema = z.object({
  name: z.string().min(2, "Le nom du centre est requis"),
  address: z.string().min(5, "Adresse trop courte"),
  phone: z.string().min(8, "Numéro de téléphone invalide"),
  email: z.string().email("Adresse email invalide"),
  primaryColor: hexColor,
  accentColor: hexColor,
  currentSchoolYear: z.string().min(4, "Année scolaire requise"),
});

export type SettingsFormSchema = z.infer<typeof settingsFormSchema>;
