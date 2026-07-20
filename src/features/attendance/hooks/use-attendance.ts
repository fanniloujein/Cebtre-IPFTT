"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAttendanceSheet, updateAttendanceStatus } from "../services/attendance-service";
import type { AttendanceStatus } from "../types";

export function useAttendanceSheet(groupName: string, date: string) {
  return useQuery({
    queryKey: ["attendance", groupName, date],
    queryFn: () => getAttendanceSheet(groupName, date),
    enabled: !!groupName && !!date,
  });
}

export function useUpdateAttendance(groupName: string, date: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ studentId, status }: { studentId: string; status: AttendanceStatus }) =>
      updateAttendanceStatus(groupName, date, studentId, status),
    onSuccess: (data) => {
      qc.setQueryData(["attendance", groupName, date], data);
    },
  });
}
