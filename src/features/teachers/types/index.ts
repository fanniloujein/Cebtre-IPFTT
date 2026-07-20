import type { Status } from "@/types";

export type ContractType = "CDI" | "CDD" | "Vacataire";

export interface TeacherDocument {
  id: string;
  name: string;
  type: "cin" | "diploma" | "contract" | "other";
  uploadedAt: string;
  sizeKb: number;
}

export interface Teacher {
  id: string;
  photoUrl?: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  specialty: string;
  modules: string[];
  availability: string[];
  salary: number;
  contractType: ContractType;
  hireDate: string;
  status: Status;
  documents: TeacherDocument[];
}

export interface TeacherFormValues {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  specialty: string;
  modules: string;
  availability: string;
  salary: number;
  contractType: ContractType;
  status: Status;
}

export const TEACHER_SPECIALTIES = [
  "Développement Web",
  "Réseaux & Sécurité",
  "Comptabilité",
  "Langues",
  "Design Graphique",
] as const;

export const WEEK_DAYS = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"] as const;
