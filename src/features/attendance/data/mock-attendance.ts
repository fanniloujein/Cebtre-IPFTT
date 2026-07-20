import { mockStudents } from "@/features/students/data/mock-students";
import { STUDENT_GROUPS } from "@/features/students/types";
import type { AttendanceRecord, AttendanceStatus } from "../types";

const STATUS_CYCLE: AttendanceStatus[] = ["present", "present", "present", "present", "late", "absent", "justified"];

export function buildAttendanceSheet(groupName: string): AttendanceRecord[] {
  return mockStudents
    .filter((s) => s.group === groupName)
    .map((s, i) => ({
      studentId: s.id,
      studentName: `${s.firstName} ${s.lastName}`,
      status: STATUS_CYCLE[i % STATUS_CYCLE.length],
    }));
}

export { STUDENT_GROUPS as ATTENDANCE_GROUPS };
