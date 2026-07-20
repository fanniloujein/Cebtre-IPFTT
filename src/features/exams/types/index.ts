export type ExamType = "Contrôle continu" | "Examen final" | "Rattrapage";

export interface ExamGrade {
  studentId: string;
  studentName: string;
  score: number | null;
}

export interface Exam {
  id: string;
  name: string;
  moduleName: string;
  groupName: string;
  date: string;
  type: ExamType;
  maxScore: number;
  grades: ExamGrade[];
}

export interface ExamFormValues {
  name: string;
  moduleName: string;
  groupName: string;
  date: string;
  type: ExamType;
  maxScore: number;
}

export function getExamAverage(exam: Exam): number | null {
  const scored = exam.grades.filter((g): g is ExamGrade & { score: number } => g.score !== null);
  if (scored.length === 0) return null;
  return scored.reduce((sum, g) => sum + g.score, 0) / scored.length;
}

export function getRankedGrades(exam: Exam): ExamGrade[] {
  return [...exam.grades].sort((a, b) => (b.score ?? -1) - (a.score ?? -1));
}
