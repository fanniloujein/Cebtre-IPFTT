import { simulateApiDelay } from "@/services/mock-client";
import { mockEnrollments } from "../data/mock-enrollments";
import type { Enrollment, EnrollmentFormValues } from "../types";

let enrollmentsDb: Enrollment[] = [...mockEnrollments];

export interface EnrollmentFilters {
  search?: string;
  status?: string;
}

export async function getEnrollments(filters: EnrollmentFilters = {}) {
  let result = enrollmentsDb;
  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter((e) => e.studentName.toLowerCase().includes(q));
  }
  if (filters.status) result = result.filter((e) => e.status === filters.status);
  return simulateApiDelay(result);
}

export async function createEnrollment(values: EnrollmentFormValues) {
  const newEnrollment: Enrollment = {
    id: `enr_${Date.now()}`,
    enrollmentDate: new Date().toISOString().slice(0, 10),
    ...values,
  };
  enrollmentsDb = [newEnrollment, ...enrollmentsDb];
  return simulateApiDelay(newEnrollment);
}

export async function updateEnrollment(id: string, values: EnrollmentFormValues) {
  enrollmentsDb = enrollmentsDb.map((e) => (e.id === id ? { ...e, ...values } : e));
  return simulateApiDelay(enrollmentsDb.find((e) => e.id === id)!);
}

export async function deleteEnrollment(id: string) {
  enrollmentsDb = enrollmentsDb.filter((e) => e.id !== id);
  return simulateApiDelay({ id });
}
