import { simulateApiDelay } from "@/services/mock-client";
import { mockNotifications } from "../data/mock-notifications";
import type { AppNotification } from "../types";

let notificationsDb: AppNotification[] = [...mockNotifications];

export async function getNotifications(filter?: { type?: string; unreadOnly?: boolean }) {
  let result = notificationsDb;
  if (filter?.type) result = result.filter((n) => n.type === filter.type);
  if (filter?.unreadOnly) result = result.filter((n) => !n.isRead);
  return simulateApiDelay([...result].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1)));
}

export async function markAsRead(id: string) {
  notificationsDb = notificationsDb.map((n) => (n.id === id ? { ...n, isRead: true } : n));
  return simulateApiDelay(notificationsDb, 100);
}

export async function markAllAsRead() {
  notificationsDb = notificationsDb.map((n) => ({ ...n, isRead: true }));
  return simulateApiDelay(notificationsDb, 150);
}

export async function deleteNotification(id: string) {
  notificationsDb = notificationsDb.filter((n) => n.id !== id);
  return simulateApiDelay(notificationsDb, 100);
}
