"use client";

import { Check, X, Clock, FileCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { getInitials } from "@/utils/formatters";
import { useAttendanceSheet, useUpdateAttendance } from "../hooks/use-attendance";
import type { AttendanceStatus } from "../types";

const STATUS_OPTIONS: { value: AttendanceStatus; label: string; icon: typeof Check }[] = [
  { value: "present", label: "Présent", icon: Check },
  { value: "late", label: "Retard", icon: Clock },
  { value: "absent", label: "Absent", icon: X },
  { value: "justified", label: "Justifié", icon: FileCheck },
];

const STATUS_STYLES: Record<AttendanceStatus, string> = {
  present: "bg-success text-white border-success",
  late: "bg-warning text-white border-warning",
  absent: "bg-destructive text-white border-destructive",
  justified: "bg-secondary text-foreground border-border",
};

export function AttendanceSheet({
  groupName,
  date,
  readOnly,
  onlyStudentId,
}: {
  groupName: string;
  date: string;
  readOnly?: boolean;
  /** Si fourni, n'affiche que la ligne de cet étudiant (vue "Étudiant/Parent"). */
  onlyStudentId?: string;
}) {
  const { data: allRecords, isLoading } = useAttendanceSheet(groupName, date);
  const updateAttendance = useUpdateAttendance(groupName, date);
  const records = onlyStudentId ? allRecords?.filter((r) => r.studentId === onlyStudentId) : allRecords;

  if (isLoading || !records) {
    return (
      <div className="space-y-2">
        {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-14 w-full" />)}
      </div>
    );
  }

  if (records.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-border py-16 text-center">
        <p className="text-sm font-medium">Aucun étudiant dans ce groupe</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {records.map((record) => (
        <div
          key={record.studentId}
          className="flex flex-col gap-3 rounded-lg border border-border p-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-2.5">
            <Avatar className="h-8 w-8">
              <AvatarFallback>{getInitials(...(record.studentName.split(" ") as [string, string]))}</AvatarFallback>
            </Avatar>
            <p className="text-sm font-medium">{record.studentName}</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {STATUS_OPTIONS.filter((opt) => !readOnly || record.status === opt.value).map((opt) => {
              const Icon = opt.icon;
              const isActive = record.status === opt.value;
              if (readOnly) {
                return (
                  <span
                    key={opt.value}
                    className={cn("flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium", STATUS_STYLES[opt.value])}
                  >
                    <Icon className="h-3 w-3" /> {opt.label}
                  </span>
                );
              }
              return (
                <button
                  key={opt.value}
                  onClick={() => updateAttendance.mutate({ studentId: record.studentId, status: opt.value })}
                  className={cn(
                    "flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors",
                    isActive ? STATUS_STYLES[opt.value] : "border-border text-muted-foreground hover:bg-secondary"
                  )}
                >
                  <Icon className="h-3 w-3" /> {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
