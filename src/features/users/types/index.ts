import type { Status } from "@/types";
import type { Role } from "@/constants/roles";

export interface AppUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: Role;
  status: Status;
  lastLoginAt: string | null;
  createdAt: string;
}

export interface UserFormValues {
  firstName: string;
  lastName: string;
  email: string;
  role: Role;
  status: Status;
}
