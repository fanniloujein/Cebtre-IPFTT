import { Badge } from "@/components/ui/badge";
import type { Status } from "@/types";

const STATUS_CONFIG: Record<Status, { label: string; variant: "success" | "warning" | "secondary" | "destructive" }> = {
  active: { label: "Actif", variant: "success" },
  pending: { label: "En attente", variant: "warning" },
  inactive: { label: "Inactif", variant: "secondary" },
  archived: { label: "Archivé", variant: "destructive" },
};

export function StatusBadge({ status }: { status: Status }) {
  const config = STATUS_CONFIG[status];
  return <Badge variant={config.variant}>{config.label}</Badge>;
}
