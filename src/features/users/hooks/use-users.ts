"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getUsers, createUser, updateUser, deleteUser, type UserFilters } from "../services/users-service";
import type { UserFormValues } from "../types";

export function useUsers(filters: UserFilters) {
  return useQuery({ queryKey: ["users", filters], queryFn: () => getUsers(filters) });
}

export function useCreateUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (values: UserFormValues) => createUser(values),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["users"] }); toast.success("Utilisateur créé"); },
    onError: () => toast.error("Impossible de créer l'utilisateur"),
  });
}

export function useUpdateUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, values }: { id: string; values: UserFormValues }) => updateUser(id, values),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["users"] }); toast.success("Utilisateur modifié"); },
    onError: () => toast.error("Impossible de modifier l'utilisateur"),
  });
}

export function useDeleteUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteUser(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["users"] }); toast.success("Utilisateur supprimé"); },
    onError: () => toast.error("Impossible de supprimer l'utilisateur"),
  });
}
