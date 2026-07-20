export type NotificationType = "payment" | "attendance" | "system" | "enrollment" | "exam" | "certificate";

export interface AppNotification {
  id: string;
  title: string;
  description: string;
  type: NotificationType;
  createdAt: string;
  isRead: boolean;
}
