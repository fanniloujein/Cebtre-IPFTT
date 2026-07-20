import { simulateApiDelay } from "@/services/mock-client";
import {
  mockDashboardStats,
  mockRevenueData,
  mockAttendanceData,
  mockTodayCourses,
  mockNotifications,
} from "../data/mock-dashboard";

export async function getDashboardStats() {
  return simulateApiDelay(mockDashboardStats);
}

export async function getRevenueSeries() {
  return simulateApiDelay(mockRevenueData);
}

export async function getAttendanceSeries() {
  return simulateApiDelay(mockAttendanceData);
}

export async function getTodayCourses() {
  return simulateApiDelay(mockTodayCourses);
}

export async function getDashboardNotifications() {
  return simulateApiDelay(mockNotifications);
}
