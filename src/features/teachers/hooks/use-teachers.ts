"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  getTeachers,
  getTeacherById,
  createTeacher,
  updateTeacher,
  deleteTeacher,
  type TeacherFilters,
} from "../services/teachers-service";
import type { TeacherFormValues } from "../types";

export function useTeachers(filters: TeacherFilters) {
  return useQuery({ queryKey: ["teachers", filters], queryFn: () => getTeachers(filters) });
}

export function useTeacher(id: string) {
  return useQuery({
    queryKey: ["teachers", "detail", id],
    queryFn: () => getTeacherById(id),
    enabled: !!id,
  });
}

export function useCreateTeacher() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (values: TeacherFormValues) => createTeacher(values),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["teachers"] });
      toast.success("Professeur ajouté");
    },
    onError: () => toast.error("Impossible d'ajouter le professeur"),
  });
}

export function useUpdateTeacher() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, values }: { id: string; values: TeacherFormValues }) =>
      updateTeacher(id, values),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["teachers"] });
      toast.success("Professeur modifié");
    },
    onError: () => toast.error("Impossible de modifier le professeur"),
  });
}

export function useDeleteTeacher() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteTeacher(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["teachers"] });
      toast.success("Professeur supprimé");
    },
    onError: () => toast.error("Impossible de supprimer le professeur"),
  });
}
