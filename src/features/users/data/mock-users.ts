import type { AppUser } from "../types";
import type { Role } from "@/constants/roles";

const USERS: { firstName: string; lastName: string; role: Role; status: AppUser["status"]; lastLogin: string | null }[] = [
  { firstName: "Amine", lastName: "Bensalah", role: "admin", status: "active", lastLogin: "2026-07-17T08:12:00Z" },
  { firstName: "Sonia", lastName: "Khelifi", role: "director", status: "active", lastLogin: "2026-07-16T14:03:00Z" },
  { firstName: "Mouna", lastName: "Saidi", role: "secretary", status: "active", lastLogin: "2026-07-17T07:40:00Z" },
  { firstName: "Riadh", lastName: "Zayani", role: "accountant", status: "active", lastLogin: "2026-07-15T09:22:00Z" },
  { firstName: "Karim", lastName: "Jaziri", role: "teacher", status: "active", lastLogin: "2026-07-17T06:55:00Z" },
  { firstName: "Sana", lastName: "Trabelsi", role: "teacher", status: "active", lastLogin: "2026-07-14T11:10:00Z" },
  { firstName: "Nadia", lastName: "Ferjani", role: "teacher", status: "pending", lastLogin: null },
  { firstName: "Yassine", lastName: "Gharbi", role: "teacher", status: "active", lastLogin: "2026-07-16T16:45:00Z" },
  { firstName: "Ines", lastName: "Chaabane", role: "student", status: "active", lastLogin: "2026-07-17T09:02:00Z" },
  { firstName: "Mohamed Aziz", lastName: "Nefzi", role: "student", status: "inactive", lastLogin: "2026-06-02T10:00:00Z" },
];

export const mockUsers: AppUser[] = USERS.map((u, i) => ({
  id: `usr_${String(i + 1).padStart(3, "0")}`,
  firstName: u.firstName,
  lastName: u.lastName,
  email: `${u.firstName}.${u.lastName}`.toLowerCase().replace(/\s+/g, "-") + "@ipftt.tn",
  role: u.role,
  status: u.status,
  lastLoginAt: u.lastLogin,
  createdAt: "2025-09-01",
}));
