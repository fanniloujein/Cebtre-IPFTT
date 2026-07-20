"use client";

import * as React from "react";
import { PageHeader } from "@/components/layouts/page-header";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { AttendanceSheet } from "@/features/attendance/components/attendance-sheet";
import { ATTENDANCE_GROUPS } from "@/features/attendance/data/mock-attendance";
import { useAttendanceSheet } from "@/features/attendance/hooks/use-attendance";
import { useAuthStore } from "@/store";
import { ROLES } from "@/constants/roles";
import { getTeacherGroupNames } from "@/utils/teacher-scope";
import { getStudentGroupName, getStudentSelfRecord } from "@/utils/student-scope";

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

export default function AttendancePage() {
  const currentUser = useAuthStore((s) => s.currentUser);
  const isTeacher = currentUser?.role === ROLES.TEACHER;
  const isStudent = currentUser?.role === ROLES.STUDENT;

  const studentGroupName = React.useMemo(
    () => (isStudent && currentUser ? getStudentGroupName(currentUser.email) : null),
    [isStudent, currentUser]
  );

  const availableGroups: string[] = React.useMemo(() => {
    if (isTeacher && currentUser) {
      const groups = getTeacherGroupNames(`${currentUser.firstName} ${currentUser.lastName}`);
      return groups.length > 0 ? groups : [...ATTENDANCE_GROUPS];
    }
    if (isStudent) {
      return studentGroupName ? [studentGroupName] : [];
    }
    return [...ATTENDANCE_GROUPS];
  }, [isTeacher, isStudent, currentUser, studentGroupName]);

  const [groupName, setGroupName] = React.useState<string>(availableGroups[0] ?? "");
  const [date, setDate] = React.useState(todayIso());

  React.useEffect(() => {
    if (availableGroups.length && !availableGroups.includes(groupName)) {
      setGroupName(availableGroups[0]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [availableGroups]);

  const { data: records } = useAttendanceSheet(groupName, date);

  const stats = React.useMemo(() => {
    if (!records) return null;
    return {
      total: records.length,
      present: records.filter((r) => r.status === "present").length,
      late: records.filter((r) => r.status === "late").length,
      absent: records.filter((r) => r.status === "absent").length,
      justified: records.filter((r) => r.status === "justified").length,
    };
  }, [records]);

  return (
    <div className="space-y-5">
      <PageHeader
        title="Présences"
        description={
          isTeacher
            ? "Pointage — vos groupes uniquement"
            : isStudent
            ? "Historique de vos présences — consultation uniquement"
            : "Pointage par groupe et par date"
        }
      />

      <Card>
        <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <Label>Groupe</Label>
            <Select value={groupName} onValueChange={setGroupName} disabled={isStudent}>
              <SelectTrigger className="sm:w-48"><SelectValue /></SelectTrigger>
              <SelectContent>
                {availableGroups.map((g) => <SelectItem key={g} value={g}>{g}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="date">Date</Label>
            <Input id="date" type="date" className="sm:w-44" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>

          {stats && (
            <div className="flex flex-1 flex-wrap gap-4 sm:justify-end">
              <Stat label="Présents" value={stats.present} tone="text-success" />
              <Stat label="Retards" value={stats.late} tone="text-warning" />
              <Stat label="Absents" value={stats.absent} tone="text-destructive" />
              <Stat label="Justifiés" value={stats.justified} tone="text-muted-foreground" />
            </div>
          )}
        </CardContent>
      </Card>

      <AttendanceSheet
        groupName={groupName}
        date={date}
        readOnly={isStudent}
        onlyStudentId={isStudent && currentUser ? getStudentSelfRecord(currentUser.email)?.id : undefined}
      />
    </div>
  );
}

function Stat({ label, value, tone }: { label: string; value: number; tone: string }) {
  return (
    <div className="text-center">
      <p className={`text-lg font-semibold tabular-nums ${tone}`}>{value}</p>
      <p className="text-[11px] text-muted-foreground">{label}</p>
    </div>
  );
}
