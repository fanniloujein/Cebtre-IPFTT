import { simulateApiDelay } from "@/services/mock-client";
import { mockTeachers } from "../data/mock-teachers";
import type { Teacher, TeacherFormValues } from "../types";

let teachersDb: Teacher[] = [...mockTeachers];

export interface TeacherFilters {
  search?: string;
  specialty?: string;
  contractType?: string;
  status?: string;
}

function toArray(value: string): string[] {
  return value.split(",").map((v) => v.trim()).filter(Boolean);
}

export async function getTeachers(filters: TeacherFilters = {}) {
  let result = teachersDb;
  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(
      (t) =>
        `${t.firstName} ${t.lastName}`.toLowerCase().includes(q) ||
        t.email.toLowerCase().includes(q)
    );
  }
  if (filters.specialty) result = result.filter((t) => t.specialty === filters.specialty);
  if (filters.contractType) result = result.filter((t) => t.contractType === filters.contractType);
  if (filters.status) result = result.filter((t) => t.status === filters.status);
  return simulateApiDelay(result);
}

export async function getTeacherById(id: string) {
  return simulateApiDelay(teachersDb.find((t) => t.id === id) ?? null);
}

export async function createTeacher(values: TeacherFormValues) {
  const newTeacher: Teacher = {
    id: `tch_${Date.now()}`,
    firstName: values.firstName,
    lastName: values.lastName,
    email: values.email,
    phone: values.phone,
    specialty: values.specialty,
    modules: toArray(values.modules),
    availability: toArray(values.availability),
    salary: values.salary,
    contractType: values.contractType,
    hireDate: new Date().toISOString().slice(0, 10),
    status: values.status,
    documents: [],
  };
  teachersDb = [newTeacher, ...teachersDb];
  return simulateApiDelay(newTeacher);
}

export async function updateTeacher(id: string, values: TeacherFormValues) {
  teachersDb = teachersDb.map((t) =>
    t.id === id
      ? { ...t, ...values, modules: toArray(values.modules), availability: toArray(values.availability) }
      : t
  );
  return simulateApiDelay(teachersDb.find((t) => t.id === id)!);
}

export async function deleteTeacher(id: string) {
  teachersDb = teachersDb.filter((t) => t.id !== id);
  return simulateApiDelay({ id });
}
