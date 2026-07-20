"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getPermissionMatrix, togglePermission } from "../services/permissions-service";
import type { Role, PermissionModule } from "@/constants/roles";

export function usePermissionMatrix() {
  return useQuery({ queryKey: ["permissions-matrix"], queryFn: getPermissionMatrix });
}

export function useTogglePermission() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ role, moduleKey }: { role: Role; moduleKey: PermissionModule }) =>
      togglePermission(role, moduleKey),
    onMutate: async ({ role, moduleKey }) => {
      await qc.cancelQueries({ queryKey: ["permissions-matrix"] });
      const previous = qc.getQueryData(["permissions-matrix"]);
      qc.setQueryData(["permissions-matrix"], (old: any) =>
        old ? { ...old, [role]: { ...old[role], [moduleKey]: !old[role][moduleKey] } } : old
      );
      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) qc.setQueryData(["permissions-matrix"], context.previous);
      toast.error("Impossible de modifier la permission");
    },
    onSuccess: () => toast.success("Permissions mises à jour"),
  });
}
