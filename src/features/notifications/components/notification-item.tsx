"use client";

import { Wallet, ClipboardCheck, UserPlus, Server, GraduationCap, FileBadge, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useMarkAsRead, useDeleteNotification } from "../hooks/use-notifications";
import type { AppNotification, NotificationType } from "../types";

const ICONS: Record<NotificationType, typeof Wallet> = {
  payment: Wallet,
  attendance: ClipboardCheck,
  enrollment: UserPlus,
  system: Server,
  exam: GraduationCap,
  certificate: FileBadge,
};

const TONE: Record<NotificationType, string> = {
  payment: "bg-success/15 text-success",
  attendance: "bg-warning/15 text-warning",
  enrollment: "bg-primary/10 text-primary",
  system: "bg-secondary text-muted-foreground",
  exam: "bg-[#8B5CF6]/10 text-[#8B5CF6]",
  certificate: "bg-accent/15 text-accent",
};

function formatRelative(iso: string) {
  const diffMs = Date.now() - new Date(iso).getTime();
  const hours = Math.floor(diffMs / 3600000);
  if (hours < 1) return "à l'instant";
  if (hours < 24) return `il y a ${hours} h`;
  return `il y a ${Math.floor(hours / 24)} j`;
}

export function NotificationItem({ notification }: { notification: AppNotification }) {
  const markAsRead = useMarkAsRead();
  const deleteNotification = useDeleteNotification();
  const Icon = ICONS[notification.type];

  return (
    <div
      className={cn(
        "group flex items-start gap-3 rounded-lg border p-3 transition-colors",
        notification.isRead ? "border-border" : "border-primary/30 bg-primary/5"
      )}
      onClick={() => !notification.isRead && markAsRead.mutate(notification.id)}
      role="button"
    >
      <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-full", TONE[notification.type])}>
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="text-sm font-medium">{notification.title}</p>
          {!notification.isRead && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />}
        </div>
        <p className="text-xs text-muted-foreground">{notification.description}</p>
        <p className="mt-1 text-[11px] text-muted-foreground">{formatRelative(notification.createdAt)}</p>
      </div>
      <Button
        variant="ghost"
        size="icon"
        className="h-7 w-7 shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
        onClick={(e) => { e.stopPropagation(); deleteNotification.mutate(notification.id); }}
        aria-label="Supprimer"
      >
        <X className="h-3.5 w-3.5" />
      </Button>
    </div>
  );
}
