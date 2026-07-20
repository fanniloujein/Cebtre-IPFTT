import {
  LayoutDashboard,
  GraduationCap,
  UsersRound,
  BookOpen,
  Users2,
  CalendarClock,
  DoorOpen,
  ClipboardCheck,
  Wallet,
  FileSignature,
  FileBadge,
  ShieldCheck,
  UserCog,
  Bell,
  FolderOpen,
  Settings,
  type LucideIcon,
} from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { ROLES, type Role } from "@/constants/roles";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  /** Rôles autorisés à voir cet item. Si absent : visible par tous. */
  roles?: Role[];
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

const { ADMIN, DIRECTOR, SECRETARY, ACCOUNTANT, TEACHER, STUDENT } = ROLES;

export const NAV_SECTIONS: NavSection[] = [
  {
    title: "Aperçu",
    items: [
      { label: "Dashboard", href: ROUTES.dashboard, icon: LayoutDashboard },
    ],
  },
  {
    title: "Pédagogie",
    items: [
      {
        label: "Étudiants",
        href: ROUTES.students,
        icon: GraduationCap,
        roles: [ADMIN, DIRECTOR, SECRETARY, TEACHER],
      },
      {
        label: "Professeurs",
        href: ROUTES.teachers,
        icon: UsersRound,
        roles: [ADMIN, DIRECTOR, SECRETARY],
      },
      {
        label: "Modules",
        href: ROUTES.modules,
        icon: BookOpen,
        roles: [ADMIN, DIRECTOR, SECRETARY, TEACHER],
      },
      {
        label: "Groupes",
        href: ROUTES.groups,
        icon: Users2,
        roles: [ADMIN, DIRECTOR, SECRETARY, TEACHER, STUDENT],
      },
    ],
  },
  {
    title: "Organisation",
    items: [
      {
        label: "Emploi du temps",
        href: ROUTES.schedule,
        icon: CalendarClock,
      },
      {
        label: "Salles",
        href: ROUTES.rooms,
        icon: DoorOpen,
        roles: [ADMIN, DIRECTOR, SECRETARY],
      },
      {
        label: "Présences",
        href: ROUTES.attendance,
        icon: ClipboardCheck,
        roles: [ADMIN, DIRECTOR, SECRETARY, TEACHER, STUDENT],
      },
    ],
  },
  {
    title: "Finance",
    items: [
      {
        label: "Paiements",
        href: ROUTES.payments,
        icon: Wallet,
        roles: [ADMIN, DIRECTOR, ACCOUNTANT],
      },
      {
        label: "Inscriptions",
        href: ROUTES.enrollments,
        icon: FileSignature,
        roles: [ADMIN, DIRECTOR, SECRETARY, ACCOUNTANT],
      },
    ],
  },
  {
    title: "Évaluation",
    items: [
      {
        label: "Examens",
        href: ROUTES.exams,
        icon: ClipboardCheck,
        roles: [ADMIN, DIRECTOR, SECRETARY, TEACHER],
      },
      {
        label: "Certificats",
        href: ROUTES.certificates,
        icon: FileBadge,
        roles: [ADMIN, DIRECTOR, SECRETARY],
      },
    ],
  },
  {
    title: "Administration",
    items: [
      {
        label: "Utilisateurs",
        href: ROUTES.users,
        icon: UserCog,
        roles: [ADMIN, DIRECTOR],
      },
      {
        label: "Rôles & permissions",
        href: ROUTES.roles,
        icon: ShieldCheck,
        roles: [ADMIN],
      },
      { label: "Notifications", href: ROUTES.notifications, icon: Bell },
      { label: "Documents", href: ROUTES.documents, icon: FolderOpen },
      {
        label: "Paramètres",
        href: ROUTES.settings,
        icon: Settings,
        roles: [ADMIN, DIRECTOR],
      },
    ],
  },
];

/** Filtre le menu complet pour un rôle donné, et retire les sections vides. */
export function getNavForRole(role: Role): NavSection[] {
  return NAV_SECTIONS.map((section) => ({
    ...section,
    items: section.items.filter((item) => !item.roles || item.roles.includes(role)),
  })).filter((section) => section.items.length > 0);
}
