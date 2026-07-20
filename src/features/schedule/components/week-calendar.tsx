"use client";

import * as React from "react";
import { AlertTriangle, User, DoorOpen, Plus, X } from "lucide-react";
import { SCHEDULE_DAYS, SCHEDULE_SLOTS, type ScheduleSession } from "../types";
import { cn } from "@/lib/utils";
import { useMoveSession, useDeleteSession } from "../hooks/use-schedule";

const MODULE_COLORS: Record<string, string> = {};
const PALETTE = [
  "bg-primary/10 border-primary/30 text-primary",
  "bg-accent/15 border-accent/40 text-accent",
  "bg-success/15 border-success/30 text-success",
  "bg-[#8B5CF6]/10 border-[#8B5CF6]/30 text-[#8B5CF6]",
];

function colorFor(moduleName: string) {
  if (!MODULE_COLORS[moduleName]) {
    const idx = Object.keys(MODULE_COLORS).length % PALETTE.length;
    MODULE_COLORS[moduleName] = PALETTE[idx];
  }
  return MODULE_COLORS[moduleName];
}

interface WeekCalendarProps {
  sessions: ScheduleSession[];
  onAddSession: (day: (typeof SCHEDULE_DAYS)[number], slot: (typeof SCHEDULE_SLOTS)[number]) => void;
  readOnly?: boolean;
}

export function WeekCalendar({ sessions, onAddSession, readOnly = false }: WeekCalendarProps) {
  const moveSession = useMoveSession();
  const deleteSession = useDeleteSession();
  const [dragId, setDragId] = React.useState<string | null>(null);

  function sessionsFor(day: (typeof SCHEDULE_DAYS)[number], slot: (typeof SCHEDULE_SLOTS)[number]) {
    return sessions.filter((s) => s.day === day && s.slot === slot);
  }

  function handleDrop(day: (typeof SCHEDULE_DAYS)[number], slot: (typeof SCHEDULE_SLOTS)[number]) {
    if (dragId) {
      moveSession.mutate({ id: dragId, day, slot });
      setDragId(null);
    }
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <div className="grid min-w-[760px] grid-cols-[80px_repeat(5,1fr)]">
        <div className="border-b border-r border-border bg-secondary/60" />
        {SCHEDULE_DAYS.map((day) => (
          <div
            key={day}
            className="border-b border-r border-border bg-secondary/60 p-2 text-center text-xs font-medium uppercase tracking-wide text-muted-foreground last:border-r-0"
          >
            {day}
          </div>
        ))}

        {SCHEDULE_SLOTS.map((slot) => (
          <React.Fragment key={slot}>
            <div className="flex items-start border-b border-r border-border p-2 text-xs text-muted-foreground">
              {slot}
            </div>
            {SCHEDULE_DAYS.map((day) => {
              const cellSessions = sessionsFor(day, slot);
              return (
                <div
                  key={`${day}-${slot}`}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => handleDrop(day, slot)}
                  className="group relative min-h-[86px] space-y-1 border-b border-r border-border p-1.5 last:border-r-0"
                >
                  {cellSessions.map((session) => (
                    <div
                      key={session.id}
                      draggable={!readOnly}
                      onDragStart={() => !readOnly && setDragId(session.id)}
                      className={cn(
                        "group/card relative space-y-0.5 rounded-md border px-2 py-1.5 text-[11px] leading-tight",
                        !readOnly && "cursor-grab active:cursor-grabbing",
                        session.hasConflict
                          ? "border-destructive/40 bg-destructive/10 text-destructive"
                          : colorFor(session.moduleName)
                      )}
                    >
                      {!readOnly && (
                        <button
                          onClick={() => deleteSession.mutate(session.id)}
                          className="absolute right-1 top-1 rounded p-0.5 opacity-0 transition-opacity hover:bg-black/10 group-hover/card:opacity-100"
                          aria-label="Supprimer la séance"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      )}
                      <div className={cn("flex items-center gap-1 font-medium", !readOnly && "pr-3")}>
                        {session.hasConflict && <AlertTriangle className="h-3 w-3 shrink-0" />}
                        <span className="truncate">{session.moduleName}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[10px] opacity-80">
                        <User className="h-2.5 w-2.5 shrink-0" />
                        <span className="truncate">{session.teacherName} · {session.groupName}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[10px] opacity-80">
                        <DoorOpen className="h-2.5 w-2.5 shrink-0" />
                        {session.roomName}
                      </div>
                    </div>
                  ))}

                  {!readOnly && (
                    <button
                      onClick={() => onAddSession(day, slot)}
                      className="flex w-full items-center justify-center rounded-md border border-dashed border-border py-1.5 text-muted-foreground opacity-0 transition-opacity hover:border-primary hover:text-primary group-hover:opacity-100"
                      aria-label="Ajouter une séance"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
