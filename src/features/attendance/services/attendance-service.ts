import { simulateApiDelay } from "@/services/mock-client";
import { buildAttendanceSheet } from "../data/mock-attendance";
import type { AttendanceRecord, AttendanceStatus } from "../types";

const sheetsCache = new Map<string, AttendanceRecord[]>();

function keyFor(groupName: string, date: string) {
  return `${groupName}__${date}`;
}

export async function getAttendanceSheet(groupName: string, date: string) {
  const key = keyFor(groupName, date);
  if (!sheetsCache.has(key)) {
    sheetsCache.set(key, buildAttendanceSheet(groupName));
  }
  return simulateApiDelay(sheetsCache.get(key)!);
}

export async function updateAttendanceStatus(
  groupName: string,
  date: string,
  studentId: string,
  status: AttendanceStatus
) {
  const key = keyFor(groupName, date);
  const sheet = sheetsCache.get(key) ?? buildAttendanceSheet(groupName);
  const updated = sheet.map((r) => (r.studentId === studentId ? { ...r, status } : r));
  sheetsCache.set(key, updated);
  return simulateApiDelay(updated, 150);
}
