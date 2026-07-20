import type {
  DashboardStats,
  RevenuePoint,
  AttendancePoint,
  TodayCourse,
  DashboardNotification,
} from "../types";

export const mockDashboardStats: DashboardStats = {
  studentsCount: 486,
  studentsDelta: 4.2,
  teachersCount: 32,
  teachersDelta: 1.1,
  monthlyRevenue: 128450,
  revenueDelta: 7.8,
  coursesToday: 18,
  absencesToday: 11,
};

export const mockRevenueData: RevenuePoint[] = [
  { month: "Fév", revenue: 98000, expenses: 61000 },
  { month: "Mar", revenue: 104500, expenses: 63500 },
  { month: "Avr", revenue: 111200, expenses: 65000 },
  { month: "Mai", revenue: 108700, expenses: 64200 },
  { month: "Jun", revenue: 119300, expenses: 67800 },
  { month: "Jul", revenue: 128450, expenses: 70100 },
];

export const mockAttendanceData: AttendancePoint[] = [
  { day: "Lun", present: 452, absent: 34 },
  { day: "Mar", present: 460, absent: 26 },
  { day: "Mer", present: 441, absent: 45 },
  { day: "Jeu", present: 468, absent: 18 },
  { day: "Ven", present: 475, absent: 11 },
];

export const mockTodayCourses: TodayCourse[] = [
  {
    id: "crs_1",
    time: "08:30",
    module: "Développement Web Avancé",
    teacher: "Karim Jaziri",
    group: "DWA-3A",
    room: "Salle 204",
  },
  {
    id: "crs_2",
    time: "10:30",
    module: "Comptabilité Générale",
    teacher: "Sana Trabelsi",
    group: "CG-2B",
    room: "Salle 101",
  },
  {
    id: "crs_3",
    time: "13:30",
    module: "Anglais Professionnel",
    teacher: "Nadia Ferjani",
    group: "ANG-1A",
    room: "Salle 305",
  },
  {
    id: "crs_4",
    time: "15:30",
    module: "Réseaux & Sécurité",
    teacher: "Yassine Gharbi",
    group: "RSI-3A",
    room: "Labo 2",
  },
];

export const mockNotifications: DashboardNotification[] = [
  {
    id: "ntf_1",
    title: "Paiement reçu",
    description: "Ines Chaabane a réglé la 3e tranche (450 TND).",
    time: "il y a 12 min",
    type: "payment",
  },
  {
    id: "ntf_2",
    title: "Taux d'absence élevé",
    description: "Le groupe RSI-3A dépasse 20% d'absence ce mois-ci.",
    time: "il y a 1 h",
    type: "attendance",
  },
  {
    id: "ntf_3",
    title: "Nouvelle inscription",
    description: "Mohamed Aziz Nefzi vient de s'inscrire au module CG-2B.",
    time: "il y a 3 h",
    type: "enrollment",
  },
  {
    id: "ntf_4",
    title: "Sauvegarde effectuée",
    description: "Sauvegarde automatique des données terminée.",
    time: "hier, 23:00",
    type: "system",
  },
];
