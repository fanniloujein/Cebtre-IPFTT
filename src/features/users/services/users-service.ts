import { simulateApiDelay } from "@/services/mock-client";
import { mockUsers } from "../data/mock-users";
import type { AppUser, UserFormValues } from "../types";

let usersDb: AppUser[] = [...mockUsers];

export interface UserFilters {
  search?: string;
  role?: string;
  status?: string;
}

export async function getUsers(filters: UserFilters = {}) {
  let result = usersDb;
  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(
      (u) => `${u.firstName} ${u.lastName}`.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
    );
  }
  if (filters.role) result = result.filter((u) => u.role === filters.role);
  if (filters.status) result = result.filter((u) => u.status === filters.status);
  return simulateApiDelay(result);
}

export async function createUser(values: UserFormValues) {
  const newUser: AppUser = { id: `usr_${Date.now()}`, lastLoginAt: null, createdAt: new Date().toISOString().slice(0, 10), ...values };
  usersDb = [newUser, ...usersDb];
  return simulateApiDelay(newUser);
}

export async function updateUser(id: string, values: UserFormValues) {
  usersDb = usersDb.map((u) => (u.id === id ? { ...u, ...values } : u));
  return simulateApiDelay(usersDb.find((u) => u.id === id)!);
}

export async function deleteUser(id: string) {
  usersDb = usersDb.filter((u) => u.id !== id);
  return simulateApiDelay({ id });
}
