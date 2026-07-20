import { Badge } from "@/components/ui/badge";
import type { PaymentStatus } from "../types";

const CONFIG: Record<PaymentStatus, { label: string; variant: "success" | "warning" | "destructive" | "secondary" }> = {
  paid: { label: "Payé", variant: "success" },
  partial: { label: "Partiel", variant: "warning" },
  late: { label: "En retard", variant: "destructive" },
  pending: { label: "En attente", variant: "secondary" },
};

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  const c = CONFIG[status];
  return <Badge variant={c.variant}>{c.label}</Badge>;
}
