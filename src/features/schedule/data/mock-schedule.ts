import type { ScheduleSession } from "../types";

export const mockSchedule: ScheduleSession[] = [
  { id: "ses_1", day: "Lundi", slot: "08:30", moduleName: "Développement Web Avancé", teacherName: "Karim Jaziri", groupName: "DWA-3A", roomName: "Salle 204" },
  { id: "ses_2", day: "Lundi", slot: "10:30", moduleName: "Comptabilité Générale", teacherName: "Sana Trabelsi", groupName: "CG-2B", roomName: "Salle 101" },
  { id: "ses_3", day: "Lundi", slot: "13:30", moduleName: "Anglais Professionnel", teacherName: "Nadia Ferjani", groupName: "ANG-1A", roomName: "Salle 305" },
  { id: "ses_4", day: "Mardi", slot: "08:30", moduleName: "Réseaux & Sécurité", teacherName: "Yassine Gharbi", groupName: "RSI-3A", roomName: "Labo 2" },
  { id: "ses_5", day: "Mardi", slot: "10:30", moduleName: "Design Graphique", teacherName: "Sami Belaid", groupName: "DG-1B", roomName: "Salle 305" },
  { id: "ses_6", day: "Mardi", slot: "15:30", moduleName: "Bases de données", teacherName: "Karim Jaziri", groupName: "DWA-3A", roomName: "Labo 1" },
  { id: "ses_7", day: "Mercredi", slot: "08:30", moduleName: "Développement Web Avancé", teacherName: "Karim Jaziri", groupName: "DWA-3A", roomName: "Salle 204" },
  { id: "ses_8", day: "Mercredi", slot: "10:30", moduleName: "Comptabilité Générale", teacherName: "Sana Trabelsi", groupName: "CG-2B", roomName: "Salle 101" },
  { id: "ses_9", day: "Mercredi", slot: "13:30", moduleName: "Réunion pédagogique", teacherName: "Yassine Gharbi", groupName: "RSI-3A", roomName: "Salle 101", hasConflict: true },
  { id: "ses_10", day: "Mercredi", slot: "13:30", moduleName: "Anglais Professionnel", teacherName: "Nadia Ferjani", groupName: "ANG-1A", roomName: "Salle 101", hasConflict: true },
  { id: "ses_11", day: "Jeudi", slot: "10:30", moduleName: "Design Graphique", teacherName: "Sami Belaid", groupName: "DG-1B", roomName: "Salle 305" },
  { id: "ses_12", day: "Jeudi", slot: "13:30", moduleName: "Réseaux & Sécurité", teacherName: "Yassine Gharbi", groupName: "RSI-3A", roomName: "Labo 2" },
  { id: "ses_13", day: "Vendredi", slot: "08:30", moduleName: "Bases de données", teacherName: "Karim Jaziri", groupName: "DWA-3A", roomName: "Labo 1" },
  { id: "ses_14", day: "Vendredi", slot: "10:30", moduleName: "Comptabilité Générale", teacherName: "Sana Trabelsi", groupName: "CG-2B", roomName: "Salle 101" },
];
