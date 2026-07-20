"use client";

import { useParams, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useExam } from "@/features/exams/hooks/use-exams";
import { getExamAverage } from "@/features/exams/types";
import { GradeEntryTable } from "@/features/exams/components/grade-entry-table";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate } from "@/utils/formatters";

export default function ExamDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { data: exam, isLoading } = useExam(params.id);

  if (isLoading || !exam) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }

  const average = getExamAverage(exam);

  return (
    <div className="space-y-5">
      <Button variant="ghost" size="sm" className="-ml-2" onClick={() => router.push("/exams")}>
        <ArrowLeft className="h-4 w-4" /> Retour aux examens
      </Button>

      <Card>
        <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-lg font-semibold">{exam.name}</h1>
            <p className="text-sm text-muted-foreground">
              {exam.moduleName} · {exam.groupName} · {formatDate(exam.date)}
            </p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-semibold tabular-nums">
              {average !== null ? average.toFixed(1) : "—"}
              <span className="text-sm font-normal text-muted-foreground">/{exam.maxScore}</span>
            </p>
            <p className="text-xs text-muted-foreground">Moyenne de la classe</p>
          </div>
        </CardContent>
      </Card>

      <div>
        <h2 className="mb-3 text-sm font-medium">Saisie des notes & classement</h2>
        <GradeEntryTable exam={exam} />
      </div>
    </div>
  );
}
