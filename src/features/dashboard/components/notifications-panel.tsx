import { Wallet, ClipboardCheck, UserPlus, Server } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useDashboardNotifications } from "../hooks/use-dashboard";
import type { DashboardNotification } from "../types";

const ICONS: Record<DashboardNotification["type"], typeof Wallet> = {
  payment: Wallet,
  attendance: ClipboardCheck,
  enrollment: UserPlus,
  system: Server,
};

const TONE: Record<DashboardNotification["type"], string> = {
  payment: "bg-success/15 text-success",
  attendance: "bg-warning/15 text-warning",
  enrollment: "bg-primary/10 text-primary",
  system: "bg-secondary text-muted-foreground",
};

export function NotificationsPanel() {
  const { data, isLoading } = useDashboardNotifications();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Notifications récentes</CardTitle>
        <CardDescription>Activité du centre</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {isLoading || !data
          ? Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-12 w-full" />)
          : data.map((n) => {
              const Icon = ICONS[n.type];
              return (
                <div key={n.id} className="flex items-start gap-3">
                  <div
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                      TONE[n.type]
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{n.title}</p>
                    <p className="truncate text-xs text-muted-foreground">{n.description}</p>
                  </div>
                  <span className="shrink-0 text-[11px] text-muted-foreground">{n.time}</span>
                </div>
              );
            })}
      </CardContent>
    </Card>
  );
}
