"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getSchedule, moveSession, createSession, deleteSession } from "../services/schedule-service";
import type { ScheduleSession } from "../types";

export function useSchedule() {
  return useQuery({ queryKey: ["schedule"], queryFn: getSchedule });
}

export function useMoveSession() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, day, slot }: { id: string; day: ScheduleSession["day"]; slot: ScheduleSession["slot"] }) =>
      moveSession(id, day, slot),
    onSuccess: (data) => {
      qc.setQueryData(["schedule"], data);
      toast.success("Séance déplacée");
    },
  });
}

export function useCreateSession() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (values: Omit<ScheduleSession, "id" | "hasConflict">) => createSession(values),
    onSuccess: (data) => {
      qc.setQueryData(["schedule"], data);
      toast.success("Séance ajoutée");
    },
    onError: () => toast.error("Impossible d'ajouter la séance"),
  });
}

export function useDeleteSession() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteSession(id),
    onSuccess: (data) => {
      qc.setQueryData(["schedule"], data);
      toast.success("Séance supprimée");
    },
  });
}
