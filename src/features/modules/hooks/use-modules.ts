"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getModules, createModule, updateModule, deleteModule } from "../services/modules-service";
import type { ModuleFormValues } from "../types";

export function useModules(search?: string) {
  return useQuery({ queryKey: ["modules", search], queryFn: () => getModules(search) });
}

export function useCreateModule() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (values: ModuleFormValues) => createModule(values),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["modules"] }); toast.success("Module ajouté"); },
    onError: () => toast.error("Impossible d'ajouter le module"),
  });
}

export function useUpdateModule() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, values }: { id: string; values: ModuleFormValues }) => updateModule(id, values),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["modules"] }); toast.success("Module modifié"); },
    onError: () => toast.error("Impossible de modifier le module"),
  });
}

export function useDeleteModule() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteModule(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["modules"] }); toast.success("Module supprimé"); },
    onError: () => toast.error("Impossible de supprimer le module"),
  });
}
