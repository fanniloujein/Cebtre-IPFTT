export interface DashboardStats {
  studentsCount: number;
  studentsDelta: number;
  teachersCount: number;
  teachersDelta: number;
  monthlyRevenue: number;
  revenueDelta: number;
  coursesToday: number;
  absencesToday: number;
}

export interface RevenuePoint {
  month: string;
  revenue: number;
  expenses: number;
}

export interface AttendancePoint {
  day: string;
  present: number;
  absent: number;
}

export interface TodayCourse {
  id: string;
  time: string;
  module: string;
  teacher: string;
  group: string;
  room: string;
}

export interface DashboardNotification {
  id: string;
  title: string;
  description: string;
  time: string;
  type: "payment" | "attendance" | "system" | "enrollment";
}
