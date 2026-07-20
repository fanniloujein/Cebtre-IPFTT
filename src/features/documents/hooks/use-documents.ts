"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getDocuments, createDocument, deleteDocument, type DocumentFilters } from "../services/documents-service";
import type { DocumentFormValues } from "../types";

export function useDocuments(filters: DocumentFilters) {
  return useQuery({ queryKey: ["documents", filters], queryFn: () => getDocuments(filters) });
}

export function useCreateDocument() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (values: DocumentFormValues) => createDocument(values),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["documents"] }); toast.success("Document ajouté"); },
    onError: () => toast.error("Impossible d'ajouter le document"),
  });
}

export function useDeleteDocument() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteDocument(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["documents"] }); toast.success("Document supprimé"); },
    onError: () => toast.error("Impossible de supprimer le document"),
  });
}
