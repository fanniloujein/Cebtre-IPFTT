"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  getEnrollments, createEnrollment, updateEnrollment, deleteEnrollment, type EnrollmentFilters,
} from "../services/enrollments-service";
import type { EnrollmentFormValues } from "../types";

export function useEnrollments(filters: EnrollmentFilters) {
  return useQuery({ queryKey: ["enrollments", filters], queryFn: () => getEnrollments(filters) });
}

export function useCreateEnrollment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (values: EnrollmentFormValues) => createEnrollment(values),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["enrollments"] }); toast.success("Inscription créée"); },
    onError: () => toast.error("Impossible de créer l'inscription"),
  });
}

export function useUpdateEnrollment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, values }: { id: string; values: EnrollmentFormValues }) => updateEnrollment(id, values),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["enrollments"] }); toast.success("Inscription modifiée"); },
    onError: () => toast.error("Impossible de modifier l'inscription"),
  });
}

export function useDeleteEnrollment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteEnrollment(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["enrollments"] }); toast.success("Inscription supprimée"); },
    onError: () => toast.error("Impossible de supprimer l'inscription"),
  });
}
