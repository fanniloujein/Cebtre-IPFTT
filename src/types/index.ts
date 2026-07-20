import type { Role } from "@/constants/roles";

/** Enveloppe standard imitant la future réponse API (facilite le passage Mock -> API réelle). */
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

/** Identité minimale commune à toute entité "personne" (étudiant, professeur, utilisateur). */
export interface Person {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  avatarUrl?: string;
}

export interface AuthUser extends Person {
  role: Role;
}

export type Status = "active" | "inactive" | "pending" | "archived";
