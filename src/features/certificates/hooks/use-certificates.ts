"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getCertificates, createCertificate, deleteCertificate } from "../services/certificates-service";
import type { CertificateFormValues } from "../types";

export function useCertificates(search?: string) {
  return useQuery({ queryKey: ["certificates", search], queryFn: () => getCertificates(search) });
}

export function useCreateCertificate() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (values: CertificateFormValues) => createCertificate(values),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["certificates"] }); toast.success("Certificat généré"); },
    onError: () => toast.error("Impossible de générer le certificat"),
  });
}

export function useDeleteCertificate() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteCertificate(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["certificates"] }); toast.success("Certificat supprimé"); },
    onError: () => toast.error("Impossible de supprimer le certificat"),
  });
}
