import { z } from "zod";
import { SCHEDULE_DAYS, SCHEDULE_SLOTS } from "./index";

export const sessionFormSchema = z.object({
  moduleName: z.string().min(2, "Le module est requis"),
  teacherName: z.string().min(2, "Le professeur est requis"),
  groupName: z.string().min(1, "Le groupe est requis"),
  roomName: z.string().min(1, "La salle est requise"),
  day: z.enum(SCHEDULE_DAYS),
  slot: z.enum(SCHEDULE_SLOTS),
});

export type SessionFormSchema = z.infer<typeof sessionFormSchema>;
