import type { AppDocument } from "../types";
import { mockStudents } from "@/features/students/data/mock-students";
import { mockTeachers } from "@/features/teachers/data/mock-teachers";

const TYPES: AppDocument["type"][] = ["cin", "diploma", "contract", "photo", "other"];

function buildFromStudents(): AppDocument[] {
  return mockStudents.slice(0, 14).flatMap((s, i) => [
    { id: `doc_std_${i}_1`, name: "CIN.pdf", type: "cin" as const, ownerName: `${s.firstName} ${s.lastName}`, ownerType: "student" as const, uploadedAt: s.enrollmentDate, sizeKb: 320 + (i % 5) * 20 },
    { id: `doc_std_${i}_2`, name: "Diplome_Bac.pdf", type: "diploma" as const, ownerName: `${s.firstName} ${s.lastName}`, ownerType: "student" as const, uploadedAt: s.enrollmentDate, sizeKb: 480 + (i % 5) * 30 },
  ]);
}

function buildFromTeachers(): AppDocument[] {
  return mockTeachers.slice(0, 8).flatMap((t, i) => [
    { id: `doc_tch_${i}_1`, name: "CIN.pdf", type: "cin" as const, ownerName: `${t.firstName} ${t.lastName}`, ownerType: "teacher" as const, uploadedAt: t.hireDate, sizeKb: 300 + (i % 5) * 15 },
    { id: `doc_tch_${i}_2`, name: "Contrat.pdf", type: "contract" as const, ownerName: `${t.firstName} ${t.lastName}`, ownerType: "teacher" as const, uploadedAt: t.hireDate, sizeKb: 500 + (i % 5) * 25 },
  ]);
}

export const mockDocuments: AppDocument[] = [...buildFromStudents(), ...buildFromTeachers()];
export { TYPES as DOCUMENT_TYPES };
