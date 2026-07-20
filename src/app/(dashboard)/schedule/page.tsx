"use client";

import * as React from "react";
import { AlertTriangle, Plus, Eye } from "lucide-react";
import { PageHeader } from "@/components/layouts/page-header";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useSchedule } from "@/features/schedule/hooks/use-schedule";
import { WeekCalendar } from "@/features/schedule/components/week-calendar";
import { SessionFormDialog } from "@/features/schedule/components/session-form-dialog";
import { SCHEDULE_DAYS, SCHEDULE_SLOTS } from "@/features/schedule/types";
import { useAuthStore } from "@/store";
import { ROLES } from "@/constants/roles";

export default function SchedulePage() {
  const { data: allSessions, isLoading } = useSchedule();
  const currentUser = useAuthStore((s) => s.currentUser);
  const currentRole = currentUser?.role ?? ROLES.STUDENT;
  const isReadOnly = currentRole === ROLES.STUDENT || currentRole === ROLES.TEACHER;
  const isTeacher = currentRole === ROLES.TEACHER;

  const sessions = React.useMemo(() => {
    if (!allSessions) return allSessions;
    if (isTeacher && currentUser) {
      const fullName = `${currentUser.firstName} ${currentUser.lastName}`;
      return allSessions.filter((s) => s.teacherName === fullName);
    }
    return allSessions;
  }, [allSessions, isTeacher, currentUser]);

  const conflictCount = sessions?.filter((s) => s.hasConflict).length ?? 0;

  const [formOpen, setFormOpen] = React.useState(false);
  const [defaultSlot, setDefaultSlot] = React.useState<{
    day: (typeof SCHEDULE_DAYS)[number];
    slot: (typeof SCHEDULE_SLOTS)[number];
  } | null>(null);

  return (
    <div className="space-y-5">
      <PageHeader
        title="Emploi du temps"
        description={
          isTeacher
            ? "Vos séances de la semaine"
            : isReadOnly
            ? "Vue hebdomadaire — consultation uniquement"
            : "Vue hebdomadaire — glissez une séance pour la déplacer, survolez une case vide pour en ajouter une"
        }
        action={
          !isReadOnly && (
            <Button onClick={() => { setDefaultSlot(null); setFormOpen(true); }}>
              <Plus className="h-4 w-4" /> Ajouter une séance
            </Button>
          )
        }
      />

      {isReadOnly && (
        <div className="flex items-center gap-2 rounded-lg border border-border bg-secondary/40 px-3 py-2.5 text-sm text-muted-foreground">
          <Eye className="h-4 w-4 shrink-0" />
          {isTeacher
            ? "Vous consultez uniquement vos propres séances."
            : "En tant qu'étudiant, vous pouvez uniquement consulter l'emploi du temps."}
        </div>
      )}

      {conflictCount > 0 && !isReadOnly && (
        <div className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
          <AlertTriangle className="h-4 w-4 shrink-0" />
          {conflictCount} conflit{conflictCount > 1 ? "s" : ""} détecté{conflictCount > 1 ? "s" : ""} (salle ou professeur déjà occupé sur ce créneau).
        </div>
      )}

      {isLoading || !sessions ? (
        <Skeleton className="h-[500px] w-full" />
      ) : (
        <WeekCalendar
          sessions={sessions}
          readOnly={isReadOnly}
          onAddSession={(day, slot) => {
            setDefaultSlot({ day, slot });
            setFormOpen(true);
          }}
        />
      )}

      {!isReadOnly && (
        <SessionFormDialog
          open={formOpen}
          onOpenChange={setFormOpen}
          defaultDay={defaultSlot?.day}
          defaultSlot={defaultSlot?.slot}
        />
      )}
    </div>
  );
}
