"use client";

import * as React from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Users2, GraduationCap, BookOpen, CalendarClock, ClipboardCheck, ShieldAlert } from "lucide-react";
import { useGroup } from "@/features/groups/hooks/use-groups";
import { useStudents } from "@/features/students/hooks/use-students";
import { useSchedule } from "@/features/schedule/hooks/use-schedule";
import { AttendanceSheet } from "@/features/attendance/components/attendance-sheet";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { StatusBadge } from "@/components/shared/status-badge";
import { getInitials } from "@/utils/formatters";
import { useAuthStore } from "@/store";
import { ROLES } from "@/constants/roles";
import { getTeacherGroupNames } from "@/utils/teacher-scope";
import { getStudentGroupName } from "@/utils/student-scope";
import { ROUTES } from "@/constants/routes";

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

export default function GroupDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const currentUser = useAuthStore((s) => s.currentUser);
  const { data: group, isLoading } = useGroup(params.id);

  const isAdmin = !!currentUser && ([ROLES.ADMIN, ROLES.DIRECTOR, ROLES.SECRETARY] as string[]).includes(currentUser.role);
  const isTeacher = currentUser?.role === ROLES.TEACHER;
  const isStudent = currentUser?.role === ROLES.STUDENT;

  const teacherGroupNames = React.useMemo(
    () => (isTeacher && currentUser ? getTeacherGroupNames(`${currentUser.firstName} ${currentUser.lastName}`) : null),
    [isTeacher, currentUser]
  );
  const studentGroupName = React.useMemo(
    () => (isStudent && currentUser ? getStudentGroupName(currentUser.email) : null),
    [isStudent, currentUser]
  );

  // Cloisonnement strict : un professeur ne peut ouvrir que ses groupes,
  // un étudiant uniquement le sien. L'administration voit tout.
  const isAllowed =
    isAdmin ||
    (isTeacher && !!group && !!teacherGroupNames?.includes(group.name)) ||
    (isStudent && !!group && group.name === studentGroupName);

  const { data: allStudents } = useStudents({ group: group?.name });
  const { data: allSessions } = useSchedule();
  const [date, setDate] = React.useState(todayIso());

  if (isLoading || !currentUser) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }

  if (!group) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 py-24 text-center">
        <p className="text-sm font-medium">Groupe introuvable</p>
        <Button variant="outline" size="sm" onClick={() => router.push(ROUTES.groups)}>
          Retour à la liste
        </Button>
      </div>
    );
  }

  if (!isAllowed) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 py-24 text-center">
        <ShieldAlert className="h-8 w-8 text-destructive" />
        <p className="text-sm font-medium">Accès non autorisé</p>
        <p className="max-w-sm text-sm text-muted-foreground">
          Ce groupe ne vous est pas attribué. Vous ne pouvez consulter que les groupes dont vous êtes responsable.
        </p>
        <Button variant="outline" size="sm" onClick={() => router.push(ROUTES.groups)}>
          Retour à mes groupes
        </Button>
      </div>
    );
  }

  const sessions = (allSessions ?? []).filter((s) => s.groupName === group.name);
  const students = allStudents ?? [];

  return (
    <div className="space-y-5">
      <Button variant="ghost" size="sm" className="-ml-2" onClick={() => router.push(ROUTES.groups)}>
        <ArrowLeft className="h-4 w-4" /> Retour aux groupes
      </Button>

      <Card>
        <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <Users2 className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-lg font-semibold">{group.name}</h1>
              <p className="text-sm text-muted-foreground">
                {group.specialty} · Niveau {group.level} · {group.schoolYear}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm sm:flex sm:items-center sm:gap-6">
            <InfoBlock icon={GraduationCap} label="Effectif" value={`${group.studentCount}/${group.capacity}`} />
            <InfoBlock icon={BookOpen} label="Professeur(s)" value={group.teacherNames.length ? group.teacherNames.join(", ") : "Non assigné"} />
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="students">
        <TabsList>
          <TabsTrigger value="students"><Users2 className="h-3.5 w-3.5" /> Étudiants</TabsTrigger>
          <TabsTrigger value="schedule"><CalendarClock className="h-3.5 w-3.5" /> Planning</TabsTrigger>
          <TabsTrigger value="attendance"><ClipboardCheck className="h-3.5 w-3.5" /> Présence</TabsTrigger>
        </TabsList>

        <TabsContent value="students">
          <Card>
            <CardContent className="space-y-2 p-4">
              {students.length === 0 ? (
                <p className="p-4 text-center text-sm text-muted-foreground">Aucun étudiant dans ce groupe pour le moment.</p>
              ) : (
                students.map((s) => (
                  <div
                    key={s.id}
                    className={
                      "flex items-center gap-3 rounded-lg border border-border p-3" +
                      (isAdmin ? " cursor-pointer hover:bg-secondary/50" : "")
                    }
                    onClick={() => isAdmin && router.push(`${ROUTES.students}/${s.id}`)}
                  >
                    <Avatar className="h-9 w-9">
                      <AvatarFallback>{getInitials(s.firstName, s.lastName)}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{s.firstName} {s.lastName}</p>
                      <p className="truncate text-xs text-muted-foreground">{s.email}</p>
                    </div>
                    <StatusBadge status={s.status} />
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="schedule">
          <Card>
            <CardContent className="space-y-2 p-4">
              {sessions.length === 0 ? (
                <p className="p-4 text-center text-sm text-muted-foreground">Aucune séance planifiée pour ce groupe.</p>
              ) : (
                sessions
                  .sort((a, b) => a.day.localeCompare(b.day) || a.slot.localeCompare(b.slot))
                  .map((s) => (
                    <div key={s.id} className="flex items-center gap-3 rounded-lg border border-border p-3">
                      <div className="flex h-10 w-20 shrink-0 flex-col items-center justify-center rounded-md bg-secondary text-xs font-medium text-secondary-foreground">
                        {s.day}<span className="text-[10px] opacity-80">{s.slot}</span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{s.moduleName}</p>
                        <p className="truncate text-xs text-muted-foreground">{s.teacherName} · {s.roomName}</p>
                      </div>
                    </div>
                  ))
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="attendance" className="space-y-4">
          <Card>
            <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-end">
              <div className="space-y-1.5">
                <Label htmlFor="attendance-date">Date</Label>
                <Input id="attendance-date" type="date" className="sm:w-44" value={date} onChange={(e) => setDate(e.target.value)} disabled={isStudent} />
              </div>
              {isStudent && (
                <p className="text-sm text-muted-foreground">Vous consultez uniquement votre propre présence.</p>
              )}
            </CardContent>
          </Card>
          <AttendanceSheet
            groupName={group.name}
            date={date}
            readOnly={isStudent}
            onlyStudentId={isStudent && currentUser ? students.find((s) => s.email.toLowerCase() === currentUser.email.toLowerCase())?.id : undefined}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function InfoBlock({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <p className="text-[11px] text-muted-foreground">{label}</p>
        <p className="text-sm font-medium">{value}</p>
      </div>
    </div>
  );
}
