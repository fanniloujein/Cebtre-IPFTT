"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  getExams, getExamById, createExam, updateExam, deleteExam, updateGrade,
} from "../services/exams-service";
import type { ExamFormValues } from "../types";

export function useExams(search?: string) {
  return useQuery({ queryKey: ["exams", search], queryFn: () => getExams(search) });
}

export function useExam(id: string) {
  return useQuery({ queryKey: ["exams", "detail", id], queryFn: () => getExamById(id), enabled: !!id });
}

export function useCreateExam() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (values: ExamFormValues) => createExam(values),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["exams"] }); toast.success("Examen créé"); },
    onError: () => toast.error("Impossible de créer l'examen"),
  });
}

export function useUpdateExam() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, values }: { id: string; values: ExamFormValues }) => updateExam(id, values),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["exams"] }); toast.success("Examen modifié"); },
    onError: () => toast.error("Impossible de modifier l'examen"),
  });
}

export function useDeleteExam() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteExam(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["exams"] }); toast.success("Examen supprimé"); },
    onError: () => toast.error("Impossible de supprimer l'examen"),
  });
}

export function useUpdateGrade(examId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ studentId, score }: { studentId: string; score: number | null }) =>
      updateGrade(examId, studentId, score),
    onSuccess: (data) => {
      qc.setQueryData(["exams", "detail", examId], data);
      qc.invalidateQueries({ queryKey: ["exams"] });
    },
  });
}
