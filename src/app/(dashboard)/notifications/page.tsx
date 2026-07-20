"use client";

import * as React from "react";
import { CheckCheck } from "lucide-react";
import { PageHeader } from "@/components/layouts/page-header";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { useNotifications, useMarkAllAsRead } from "@/features/notifications/hooks/use-notifications";
import { NotificationItem } from "@/features/notifications/components/notification-item";

const ALL = "all";

export default function NotificationsPage() {
  const [type, setType] = React.useState<string | undefined>(undefined);
  const [unreadOnly, setUnreadOnly] = React.useState(false);
  const { data: notifications, isLoading } = useNotifications({ type, unreadOnly });
  const markAllAsRead = useMarkAllAsRead();

  const unreadCount = notifications?.filter((n) => !n.isRead).length ?? 0;

  return (
    <div className="space-y-5">
      <PageHeader
        title="Notifications"
        description={unreadCount > 0 ? `${unreadCount} non lue${unreadCount > 1 ? "s" : ""}` : "Tout est à jour"}
        action={
          <Button variant="outline" onClick={() => markAllAsRead.mutate()} disabled={unreadCount === 0}>
            <CheckCheck className="h-4 w-4" /> Tout marquer comme lu
          </Button>
        }
      />

      <div className="flex flex-wrap items-center gap-2">
        <Select value={type ?? ALL} onValueChange={(v) => setType(v === ALL ? undefined : v)}>
          <SelectTrigger className="w-44"><SelectValue placeholder="Type" /></SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>Tous les types</SelectItem>
            <SelectItem value="payment">Paiements</SelectItem>
            <SelectItem value="attendance">Présences</SelectItem>
            <SelectItem value="enrollment">Inscriptions</SelectItem>
            <SelectItem value="exam">Examens</SelectItem>
            <SelectItem value="certificate">Certificats</SelectItem>
            <SelectItem value="system">Système</SelectItem>
          </SelectContent>
        </Select>
        <Button variant={unreadOnly ? "default" : "outline"} size="sm" onClick={() => setUnreadOnly((v) => !v)}>
          Non lues uniquement
        </Button>
      </div>

      <div className="space-y-2">
        {isLoading || !notifications ? (
          Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-16 w-full" />)
        ) : notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-border py-16 text-center">
            <p className="text-sm font-medium">Aucune notification</p>
          </div>
        ) : (
          notifications.map((n) => <NotificationItem key={n.id} notification={n} />)
        )}
      </div>
    </div>
  );
}
