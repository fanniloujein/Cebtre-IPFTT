"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getSettings, updateSettings, updateLogo } from "../services/settings-service";
import type { CenterSettingsFormValues } from "../types";

export function useSettings() {
  return useQuery({ queryKey: ["settings"], queryFn: getSettings });
}

export function useUpdateSettings() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (values: CenterSettingsFormValues) => updateSettings(values),
    onSuccess: (data) => {
      qc.setQueryData(["settings"], data);
      toast.success("Paramètres enregistrés");
    },
    onError: () => toast.error("Impossible d'enregistrer les paramètres"),
  });
}

export function useUpdateLogo() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (logoUrl: string | null) => updateLogo(logoUrl),
    onSuccess: (data) => {
      qc.setQueryData(["settings"], data);
      toast.success("Logo mis à jour");
    },
  });
}
