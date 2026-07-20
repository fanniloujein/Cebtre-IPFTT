import type { Certificate } from "../types";
import { mockStudents } from "@/features/students/data/mock-students";

const TYPES: Certificate["type"][] = ["Attestation de scolarité", "Attestation de réussite", "Certificat de fin de formation"];
const STATUS_CYCLE: Certificate["status"][] = ["issued", "issued", "issued", "draft"];

function buildCertificate(index: number): Certificate {
  const student = mockStudents[index % mockStudents.length];
  const issueMonth = String(1 + ((index + 5) % 12)).padStart(2, "0");
  return {
    id: `cert_${String(index + 1).padStart(3, "0")}`,
    studentName: `${student.firstName} ${student.lastName}`,
    groupName: student.group,
    type: TYPES[index % TYPES.length],
    issueDate: `2026-${issueMonth}-05`,
    status: STATUS_CYCLE[index % STATUS_CYCLE.length],
  };
}

export const mockCertificates: Certificate[] = Array.from({ length: 16 }, (_, i) => buildCertificate(i));
