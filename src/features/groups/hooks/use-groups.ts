"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getGroups, getGroupById, createGroup, updateGroup, deleteGroup } from "../services/groups-service";
import type { GroupFormValues } from "../types";

export function useGroups(search?: string) {
  return useQuery({ queryKey: ["groups", search], queryFn: () => getGroups(search) });
}

export function useGroup(id: string) {
  return useQuery({ queryKey: ["groups", "detail", id], queryFn: () => getGroupById(id), enabled: !!id });
}

export function useCreateGroup() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (values: GroupFormValues) => createGroup(values),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["groups"] }); toast.success("Groupe créé"); },
    onError: () => toast.error("Impossible de créer le groupe"),
  });
}

export function useUpdateGroup() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, values }: { id: string; values: GroupFormValues }) => updateGroup(id, values),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["groups"] }); toast.success("Groupe modifié"); },
    onError: () => toast.error("Impossible de modifier le groupe"),
  });
}

export function useDeleteGroup() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteGroup(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["groups"] }); toast.success("Groupe supprimé"); },
    onError: () => toast.error("Impossible de supprimer le groupe"),
  });
}
