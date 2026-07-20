import { simulateApiDelay } from "@/services/mock-client";
import { mockExams } from "../data/mock-exams";
import type { Exam, ExamFormValues } from "../types";

let examsDb: Exam[] = [...mockExams];

export async function getExams(search?: string) {
  let result = examsDb;
  if (search) {
    const q = search.toLowerCase();
    result = result.filter((e) => e.name.toLowerCase().includes(q) || e.moduleName.toLowerCase().includes(q));
  }
  return simulateApiDelay(result);
}

export async function getExamById(id: string) {
  return simulateApiDelay(examsDb.find((e) => e.id === id) ?? null);
}

export async function createExam(values: ExamFormValues) {
  const newExam: Exam = { id: `exam_${Date.now()}`, grades: [], ...values };
  examsDb = [newExam, ...examsDb];
  return simulateApiDelay(newExam);
}

export async function updateExam(id: string, values: ExamFormValues) {
  examsDb = examsDb.map((e) => (e.id === id ? { ...e, ...values } : e));
  return simulateApiDelay(examsDb.find((e) => e.id === id)!);
}

export async function deleteExam(id: string) {
  examsDb = examsDb.filter((e) => e.id !== id);
  return simulateApiDelay({ id });
}

export async function updateGrade(examId: string, studentId: string, score: number | null) {
  examsDb = examsDb.map((e) =>
    e.id === examId
      ? { ...e, grades: e.grades.map((g) => (g.studentId === studentId ? { ...g, score } : g)) }
      : e
  );
  return simulateApiDelay(examsDb.find((e) => e.id === examId)!, 150);
}
