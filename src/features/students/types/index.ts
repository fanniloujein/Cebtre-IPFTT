import type { Status } from "@/types";

export type Gender = "male" | "female";

export interface StudentDocument {
  id: string;
  name: string;
  type: "cin" | "diploma" | "photo" | "contract" | "other";
  uploadedAt: string;
  sizeKb: number;
}

export interface StudentHistoryEntry {
  id: string;
  date: string;
  label: string;
  description: string;
}

export interface Student {
  id: string;
  photoUrl?: string;
  firstName: string;
  lastName: string;
  gender: Gender;
  birthDate: string;
  address: string;
  phone: string;
  email: string;
  cin: string;
  level: string;
  specialty: string;
  group: string;
  enrollmentDate: string;
  status: Status;
  documents: StudentDocument[];
  history: StudentHistoryEntry[];
}

/** Valeurs du formulaire d'ajout/modification (sans les champs calculés). */
export interface StudentFormValues {
  firstName: string;
  lastName: string;
  gender: Gender;
  birthDate: string;
  address: string;
  phone: string;
  email: string;
  cin: string;
  level: string;
  specialty: string;
  group: string;
  status: Status;
}

export const STUDENT_LEVELS = ["Débutant", "Intermédiaire", "Avancé"] as const;
export const STUDENT_SPECIALTIES = [
  "Développement Web",
  "Réseaux & Sécurité",
  "Comptabilité",
  "Langues",
  "Design Graphique",
] as const;
export const STUDENT_GROUPS = [
  "DWA-3A",
  "CG-2B",
  "ANG-1A",
  "RSI-3A",
  "DG-1B",
] as const;
