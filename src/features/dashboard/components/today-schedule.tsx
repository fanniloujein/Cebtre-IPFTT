import { Clock, MapPin } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useTodayCourses } from "../hooks/use-dashboard";

export function TodaySchedule() {
  const { data, isLoading } = useTodayCourses();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Cours d&apos;aujourd&apos;hui</CardTitle>
        <CardDescription>{data?.length ?? "..."} séances programmées</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {isLoading || !data
          ? Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-14 w-full" />)
          : data.map((course) => (
              <div
                key={course.id}
                className="flex items-center gap-3 rounded-lg border border-border p-3"
              >
                <div className="flex h-10 w-14 shrink-0 flex-col items-center justify-center rounded-md bg-secondary text-xs font-medium">
                  <Clock className="h-3 w-3 text-muted-foreground" />
                  {course.time}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{course.module}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {course.teacher} · {course.group}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3" />
                  {course.room}
                </div>
              </div>
            ))}
      </CardContent>
    </Card>
  );
}
