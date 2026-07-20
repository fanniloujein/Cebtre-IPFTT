import { simulateApiDelay } from "@/services/mock-client";
import { mockSchedule } from "../data/mock-schedule";
import type { ScheduleSession } from "../types";

let scheduleDb: ScheduleSession[] = [...mockSchedule];

/** Recalcule les conflits : deux séances sur le même jour + créneau qui partagent
 * la même salle OU le même professeur sont marquées en conflit. */
function recomputeConflicts(sessions: ScheduleSession[]): ScheduleSession[] {
  return sessions.map((s) => {
    const clashes = sessions.some(
      (other) =>
        other.id !== s.id &&
        other.day === s.day &&
        other.slot === s.slot &&
        (other.roomName === s.roomName || other.teacherName === s.teacherName)
    );
    return { ...s, hasConflict: clashes };
  });
}

export async function getSchedule() {
  return simulateApiDelay(scheduleDb);
}

/** Déplace une séance vers un nouveau créneau (jour + heure) — utilisé par le glisser-déposer. */
export async function moveSession(id: string, day: ScheduleSession["day"], slot: ScheduleSession["slot"]) {
  scheduleDb = recomputeConflicts(scheduleDb.map((s) => (s.id === id ? { ...s, day, slot } : s)));
  return simulateApiDelay(scheduleDb);
}

export async function createSession(values: Omit<ScheduleSession, "id" | "hasConflict">) {
  const newSession: ScheduleSession = { id: `ses_${Date.now()}`, ...values };
  scheduleDb = recomputeConflicts([...scheduleDb, newSession]);
  return simulateApiDelay(scheduleDb);
}

export async function deleteSession(id: string) {
  scheduleDb = recomputeConflicts(scheduleDb.filter((s) => s.id !== id));
  return simulateApiDelay(scheduleDb);
}
