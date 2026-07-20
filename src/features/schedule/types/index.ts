export const SCHEDULE_DAYS = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi"] as const;
export const SCHEDULE_SLOTS = ["08:30", "10:30", "13:30", "15:30"] as const;

export interface ScheduleSession {
  id: string;
  day: (typeof SCHEDULE_DAYS)[number];
  slot: (typeof SCHEDULE_SLOTS)[number];
  moduleName: string;
  teacherName: string;
  groupName: string;
  roomName: string;
  hasConflict?: boolean;
}
