"use client";

import { GraduationCap, UsersRound, Wallet, CalendarClock } from "lucide-react";
import { StatCard } from "@/features/dashboard/components/stat-card";
import { RevenueChart } from "@/features/dashboard/components/revenue-chart";
import { AttendanceChart } from "@/features/dashboard/components/attendance-chart";
import { TodaySchedule } from "@/features/dashboard/components/today-schedule";
import { NotificationsPanel } from "@/features/dashboard/components/notifications-panel";
import { TeacherDashboard } from "@/features/dashboard/components/teacher-dashboard";
import { StudentDashboard } from "@/features/dashboard/components/student-dashboard";
import { useDashboardStats } from "@/features/dashboard/hooks/use-dashboard";
import { Skeleton } from "@/components/ui/skeleton";
import { formatCurrency } from "@/utils/formatters";
import { useAuthStore } from "@/store";
import { ROLES } from "@/constants/roles";

export default function DashboardPage() {
  const currentUser = useAuthStore((s) => s.currentUser);

  // Cloisonnement strict des tableaux de bord : chaque rôle ne voit que ce
  // qui le concerne. Les données financières et les statistiques globales du
  // centre restent réservées à l'équipe d'administration.
  if (currentUser?.role === ROLES.TEACHER) {
    return <TeacherDashboard firstName={currentUser.firstName} lastName={currentUser.lastName} />;
  }

  if (currentUser?.role === ROLES.STUDENT) {
    return <StudentDashboard firstName={currentUser.firstName} lastName={currentUser.lastName} email={currentUser.email} />;
  }

  return <AdminDashboard />;
}

function AdminDashboard() {
  const { data: stats, isLoading } = useDashboardStats();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold">Tableau de bord</h1>
        <p className="text-sm text-muted-foreground">
          Aperçu général du centre de formation
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {isLoading || !stats ? (
          Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-[104px] w-full" />)
        ) : (
          <>
            <StatCard
              label="Étudiants"
              value={stats.studentsCount.toString()}
              delta={stats.studentsDelta}
              icon={GraduationCap}
            />
            <StatCard
              label="Professeurs"
              value={stats.teachersCount.toString()}
              delta={stats.teachersDelta}
              icon={UsersRound}
            />
            <StatCard
              label="Revenus du mois"
              value={formatCurrency(stats.monthlyRevenue)}
              delta={stats.revenueDelta}
              icon={Wallet}
              tone="accent"
            />
            <StatCard
              label="Cours aujourd'hui"
              value={stats.coursesToday.toString()}
              icon={CalendarClock}
            />
          </>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <RevenueChart />
        <AttendanceChart />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <TodaySchedule />
        <NotificationsPanel />
      </div>
    </div>
  );
}
