import { simulateApiDelay } from "@/services/mock-client";
import { mockStudents } from "../data/mock-students";
import type { Student, StudentFormValues } from "../types";

/** Copie mutable en mémoire — simule une base de données tant qu'il n'y a pas de backend. */
let studentsDb: Student[] = [...mockStudents];

export interface StudentFilters {
  search?: string;
  level?: string;
  group?: string;
  status?: string;
}

export async function getStudents(filters: StudentFilters = {}) {
  let result = studentsDb;

  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(
      (s) =>
        `${s.firstName} ${s.lastName}`.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.cin.includes(q)
    );
  }
  if (filters.level) result = result.filter((s) => s.level === filters.level);
  if (filters.group) result = result.filter((s) => s.group === filters.group);
  if (filters.status) result = result.filter((s) => s.status === filters.status);

  return simulateApiDelay(result);
}

export async function getStudentById(id: string) {
  const student = studentsDb.find((s) => s.id === id) ?? null;
  return simulateApiDelay(student);
}

export async function createStudent(values: StudentFormValues) {
  const newStudent: Student = {
    ...values,
    id: `std_${Date.now()}`,
    enrollmentDate: new Date().toISOString().slice(0, 10),
    documents: [],
    history: [
      {
        id: `hist_${Date.now()}`,
        date: new Date().toISOString().slice(0, 10),
        label: "Inscription",
        description: `Inscrit(e) au groupe ${values.group}.`,
      },
    ],
  };
  studentsDb = [newStudent, ...studentsDb];
  return simulateApiDelay(newStudent);
}

export async function updateStudent(id: string, values: StudentFormValues) {
  studentsDb = studentsDb.map((s) => (s.id === id ? { ...s, ...values } : s));
  const updated = studentsDb.find((s) => s.id === id)!;
  return simulateApiDelay(updated);
}

export async function deleteStudent(id: string) {
  studentsDb = studentsDb.filter((s) => s.id !== id);
  return simulateApiDelay({ id });
}
