"use client";

import { useQuery } from "@tanstack/react-query";
import {
  getDashboardStats,
  getRevenueSeries,
  getAttendanceSeries,
  getTodayCourses,
  getDashboardNotifications,
} from "../services/dashboard-service";

export function useDashboardStats() {
  return useQuery({ queryKey: ["dashboard", "stats"], queryFn: getDashboardStats });
}

export function useRevenueSeries() {
  return useQuery({ queryKey: ["dashboard", "revenue"], queryFn: getRevenueSeries });
}

export function useAttendanceSeries() {
  return useQuery({
    queryKey: ["dashboard", "attendance"],
    queryFn: getAttendanceSeries,
  });
}

export function useTodayCourses() {
  return useQuery({ queryKey: ["dashboard", "today-courses"], queryFn: getTodayCourses });
}

export function useDashboardNotifications() {
  return useQuery({
    queryKey: ["dashboard", "notifications"],
    queryFn: getDashboardNotifications,
  });
}
