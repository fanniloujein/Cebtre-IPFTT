"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Users2, GraduationCap, CalendarClock, ClipboardCheck, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { StatCard } from "./stat-card";
import { useGroups } from "@/features/groups/hooks/use-groups";
import { useStudents } from "@/features/students/hooks/use-students";
import { useSchedule } from "@/features/schedule/hooks/use-schedule";
import { getTeacherGroupNames } from "@/utils/teacher-scope";
import { ROUTES } from "@/constants/routes";

const TODAY_INDEX = new Date().getDay(); // 0 = dimanche
const DAY_LABELS = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];

export function TeacherDashboard({ firstName, lastName }: { firstName: string; lastName: string }) {
  const router = useRouter();
  const fullName = `${firstName} ${lastName}`;
  const teacherGroupNames = React.useMemo(() => getTeacherGroupNames(fullName), [fullName]);

  const { data: allGroups, isLoading: groupsLoading } = useGroups();
  const groups = React.useMemo(
    () => (allGroups ?? []).filter((g) => teacherGroupNames.includes(g.name)),
    [allGroups, teacherGroupNames]
  );

  const { data: allStudents } = useStudents({});
  const studentsCount = React.useMemo(
    () => (allStudents ?? []).filter((s) => teacherGroupNames.includes(s.group)).length,
    [allStudents, teacherGroupNames]
  );

  const { data: allSessions, isLoading: scheduleLoading } = useSchedule();
  const todayLabel = DAY_LABELS[TODAY_INDEX];
  const todaySessions = React.useMemo(
    () => (allSessions ?? []).filter((s) => s.teacherName === fullName && s.day === todayLabel),
    [allSessions, fullName, todayLabel]
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold">Tableau de bord — Professeur</h1>
        <p className="text-sm text-muted-foreground">
          Bienvenue {firstName}, voici un aperçu de vos groupes et de votre journée.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Mes groupes" value={groups.length.toString()} icon={Users2} />
        <StatCard label="Mes étudiants" value={studentsCount.toString()} icon={GraduationCap} />
        <StatCard label={`Cours aujourd'hui (${todayLabel})`} value={todaySessions.length.toString()} icon={CalendarClock} />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Mes groupes</CardTitle>
            <CardDescription>Groupes qui vous sont attribués</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {groupsLoading ? (
              Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-14 w-full" />)
            ) : groups.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">Aucun groupe ne vous est attribué pour le moment.</p>
            ) : (
              groups.map((g) => (
                <button
                  key={g.id}
                  onClick={() => router.push(`${ROUTES.groups}/${g.id}`)}
                  className="flex w-full items-center justify-between rounded-lg border border-border p-3 text-left transition-colors hover:bg-secondary/50"
                >
                  <div>
                    <p className="text-sm font-medium">{g.name}</p>
                    <p className="text-xs text-muted-foreground">{g.specialty} · {g.level} · {g.studentCount} étudiants</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                </button>
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Mes cours aujourd&apos;hui</CardTitle>
            <CardDescription>{todayLabel}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {scheduleLoading ? (
              Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-14 w-full" />)
            ) : todaySessions.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">Aucune séance prévue aujourd&apos;hui.</p>
            ) : (
              todaySessions.map((s) => (
                <div key={s.id} className="flex items-center gap-3 rounded-lg border border-border p-3">
                  <div className="flex h-10 w-16 shrink-0 flex-col items-center justify-center rounded-md bg-secondary text-xs font-medium text-secondary-foreground">
                    {s.slot}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{s.moduleName}</p>
                    <p className="truncate text-xs text-muted-foreground">{s.groupName} · {s.roomName}</p>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="flex flex-col items-start gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
              <ClipboardCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium">Pointer les présences du jour</p>
              <p className="text-xs text-muted-foreground">Marquez présents, absents ou en retard pour vos groupes.</p>
            </div>
          </div>
          <Button onClick={() => router.push(ROUTES.attendance)}>
            Ouvrir la feuille de présence
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
