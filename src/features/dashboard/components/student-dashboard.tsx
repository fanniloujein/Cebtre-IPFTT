"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Users2, BookOpen, CalendarClock, ClipboardCheck, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useGroups } from "@/features/groups/hooks/use-groups";
import { useSchedule } from "@/features/schedule/hooks/use-schedule";
import { getInitials } from "@/utils/formatters";
import { getStudentSelfRecord } from "@/utils/student-scope";
import { ROUTES } from "@/constants/routes";

export function StudentDashboard({ firstName, lastName, email }: { firstName: string; lastName: string; email: string }) {
  const router = useRouter();
  const record = React.useMemo(() => getStudentSelfRecord(email), [email]);

  const { data: allGroups, isLoading: groupLoading } = useGroups();
  const group = React.useMemo(() => allGroups?.find((g) => g.name === record?.group) ?? null, [allGroups, record]);

  const { data: allSessions, isLoading: scheduleLoading } = useSchedule();
  const sessions = React.useMemo(
    () => (allSessions ?? []).filter((s) => s.groupName === record?.group),
    [allSessions, record]
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold">Tableau de bord — Étudiant</h1>
        <p className="text-sm text-muted-foreground">Bienvenue {firstName}, voici les informations de votre parcours.</p>
      </div>

      <Card>
        <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="h-12 w-12">
              <AvatarFallback>{getInitials(firstName, lastName)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-semibold">{firstName} {lastName}</p>
              <p className="text-xs text-muted-foreground">
                {record ? `${record.specialty} · Niveau ${record.level}` : "Fiche non trouvée"}
              </p>
            </div>
          </div>
          {group && (
            <Button variant="outline" onClick={() => router.push(`${ROUTES.groups}/${group.id}`)}>
              Voir mon groupe <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Users2 className="h-4 w-4" /> Mon groupe</CardTitle>
            <CardDescription>Groupe, professeur et effectif</CardDescription>
          </CardHeader>
          <CardContent>
            {groupLoading ? (
              <Skeleton className="h-20 w-full" />
            ) : !group ? (
              <p className="py-6 text-center text-sm text-muted-foreground">Aucun groupe assigné pour le moment.</p>
            ) : (
              <div className="space-y-3 text-sm">
                <Row icon={Users2} label="Groupe" value={group.name} />
                <Row icon={BookOpen} label="Professeur" value={group.teacherNames.join(", ") || "Non assigné"} />
                <Row icon={CalendarClock} label="Année scolaire" value={group.schoolYear} />
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><CalendarClock className="h-4 w-4" /> Mon planning</CardTitle>
            <CardDescription>Séances de la semaine de mon groupe</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {scheduleLoading ? (
              Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-12 w-full" />)
            ) : sessions.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">Aucune séance planifiée.</p>
            ) : (
              sessions
                .sort((a, b) => a.day.localeCompare(b.day) || a.slot.localeCompare(b.slot))
                .map((s) => (
                  <div key={s.id} className="flex items-center gap-3 rounded-lg border border-border p-2.5">
                    <div className="flex h-9 w-16 shrink-0 flex-col items-center justify-center rounded-md bg-secondary text-[11px] font-medium text-secondary-foreground">
                      {s.day.slice(0, 3)}<span className="opacity-80">{s.slot}</span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{s.moduleName}</p>
                      <p className="truncate text-xs text-muted-foreground">{s.roomName}</p>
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
              <p className="text-sm font-medium">Mon historique de présence</p>
              <p className="text-xs text-muted-foreground">Consultez vos présences, absences et retards.</p>
            </div>
          </div>
          <Button onClick={() => router.push(ROUTES.attendance)}>
            Voir mes présences
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

function Row({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <p className="text-[11px] text-muted-foreground">{label}</p>
        <p className="font-medium">{value}</p>
      </div>
    </div>
  );
}
