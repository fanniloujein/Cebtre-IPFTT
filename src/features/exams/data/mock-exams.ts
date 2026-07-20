import type { Exam } from "../types";
import { mockStudents } from "@/features/students/data/mock-students";

const EXAM_DEFS: { name: string; moduleName: string; groupName: string; type: Exam["type"]; date: string }[] = [
  { name: "Contrôle N°1", moduleName: "Développement Web Avancé", groupName: "DWA-3A", type: "Contrôle continu", date: "2025-11-10" },
  { name: "Examen final", moduleName: "Développement Web Avancé", groupName: "DWA-3A", type: "Examen final", date: "2026-01-15" },
  { name: "Contrôle N°1", moduleName: "Comptabilité Générale", groupName: "CG-2B", type: "Contrôle continu", date: "2025-11-12" },
  { name: "Examen final", moduleName: "Comptabilité Générale", groupName: "CG-2B", type: "Examen final", date: "2026-01-18" },
  { name: "Test oral", moduleName: "Anglais Professionnel", groupName: "ANG-1A", type: "Contrôle continu", date: "2025-11-20" },
  { name: "Examen final", moduleName: "Réseaux & Sécurité", groupName: "RSI-3A", type: "Examen final", date: "2026-01-20" },
];

function scoreFor(index: number, studentIndex: number): number | null {
  if ((studentIndex + index) % 9 === 0) return null; // absent
  return Math.round((8 + ((studentIndex * 3 + index * 7) % 12)) * 10) / 10;
}

function buildExam(index: number): Exam {
  const def = EXAM_DEFS[index % EXAM_DEFS.length];
  const groupStudents = mockStudents.filter((s) => s.group === def.groupName);
  return {
    id: `exam_${String(index + 1).padStart(3, "0")}`,
    name: def.name,
    moduleName: def.moduleName,
    groupName: def.groupName,
    date: def.date,
    type: def.type,
    maxScore: 20,
    grades: groupStudents.map((s, i) => ({
      studentId: s.id,
      studentName: `${s.firstName} ${s.lastName}`,
      score: scoreFor(index, i),
    })),
  };
}

export const mockExams: Exam[] = EXAM_DEFS.map((_, i) => buildExam(i));
