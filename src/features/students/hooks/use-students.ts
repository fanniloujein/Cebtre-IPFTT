"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
  type StudentFilters,
} from "../services/students-service";
import type { StudentFormValues } from "../types";

export function useStudents(filters: StudentFilters) {
  return useQuery({
    queryKey: ["students", filters],
    queryFn: () => getStudents(filters),
  });
}

export function useStudent(id: string) {
  return useQuery({
    queryKey: ["students", "detail", id],
    queryFn: () => getStudentById(id),
    enabled: !!id,
  });
}

export function useCreateStudent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (values: StudentFormValues) => createStudent(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["students"] });
      toast.success("Étudiant ajouté");
    },
    onError: () => toast.error("Impossible d'ajouter l'étudiant"),
  });
}

export function useUpdateStudent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, values }: { id: string; values: StudentFormValues }) =>
      updateStudent(id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["students"] });
      toast.success("Étudiant modifié");
    },
    onError: () => toast.error("Impossible de modifier l'étudiant"),
  });
}

export function useDeleteStudent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteStudent(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["students"] });
      toast.success("Étudiant supprimé");
    },
    onError: () => toast.error("Impossible de supprimer l'étudiant"),
  });
}
