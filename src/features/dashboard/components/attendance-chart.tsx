"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAttendanceSeries } from "../hooks/use-dashboard";

export function AttendanceChart() {
  const { data, isLoading } = useAttendanceSeries();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Présences de la semaine</CardTitle>
        <CardDescription>Tous groupes confondus</CardDescription>
      </CardHeader>
      <CardContent className="pl-2">
        {isLoading || !data ? (
          <Skeleton className="h-[260px] w-full" />
        ) : (
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={data} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} className="stroke-border" />
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                fontSize={12}
                className="fill-muted-foreground"
              />
              <YAxis axisLine={false} tickLine={false} fontSize={12} className="fill-muted-foreground" />
              <Tooltip
                contentStyle={{
                  borderRadius: 8,
                  border: "1px solid var(--border)",
                  background: "var(--card)",
                  fontSize: 12,
                }}
              />
              <Bar dataKey="present" name="Présents" fill="#1D4ED8" radius={[4, 4, 0, 0]} />
              <Bar dataKey="absent" name="Absents" fill="#D1453D" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}
