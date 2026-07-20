export type EnrollmentStatus = "confirmed" | "pending" | "cancelled";

export interface Enrollment {
  id: string;
  studentName: string;
  groupName: string;
  specialty: string;
  schoolYear: string;
  enrollmentDate: string;
  status: EnrollmentStatus;
}

export interface EnrollmentFormValues {
  studentName: string;
  groupName: string;
  specialty: string;
  schoolYear: string;
  status: EnrollmentStatus;
}
