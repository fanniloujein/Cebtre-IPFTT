import type { Enrollment } from "../types";
import { mockStudents } from "@/features/students/data/mock-students";

const STATUS_CYCLE: Enrollment["status"][] = ["confirmed", "confirmed", "confirmed", "pending", "cancelled"];

function buildEnrollment(index: number): Enrollment {
  const student = mockStudents[index % mockStudents.length];
  const enrollMonth = String(1 + ((index + 3) % 12)).padStart(2, "0");
  return {
    id: `enr_${String(index + 1).padStart(3, "0")}`,
    studentName: `${student.firstName} ${student.lastName}`,
    groupName: student.group,
    specialty: student.specialty,
    schoolYear: "2025/2026",
    enrollmentDate: `2025-${enrollMonth}-01`,
    status: STATUS_CYCLE[index % STATUS_CYCLE.length],
  };
}

export const mockEnrollments: Enrollment[] = Array.from({ length: 24 }, (_, i) => buildEnrollment(i));
