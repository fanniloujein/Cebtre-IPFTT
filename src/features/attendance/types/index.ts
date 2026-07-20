export type AttendanceStatus = "present" | "absent" | "late" | "justified";

export interface AttendanceRecord {
  studentId: string;
  studentName: string;
  status: AttendanceStatus;
  note?: string;
}

export interface AttendanceSheet {
  groupName: string;
  date: string;
  records: AttendanceRecord[];
}
