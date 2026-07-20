"use client";

import * as React from "react";
import { Trophy } from "lucide-react";
import { getRankedGrades, type Exam } from "../types";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { useUpdateGrade } from "../hooks/use-exams";
import { getInitials } from "@/utils/formatters";
import { cn } from "@/lib/utils";

export function GradeEntryTable({ exam }: { exam: Exam }) {
  const updateGrade = useUpdateGrade(exam.id);
  const ranked = getRankedGrades(exam);

  return (
    <div className="space-y-2">
      {ranked.map((grade, index) => {
        const [firstName, ...rest] = grade.studentName.split(" ");
        const lastName = rest.join(" ") || firstName;
        const isPassing = grade.score !== null && grade.score >= exam.maxScore / 2;

        return (
          <div key={grade.studentId} className="flex items-center gap-3 rounded-lg border border-border p-3">
            <div className="flex w-6 shrink-0 items-center justify-center text-xs font-medium text-muted-foreground">
              {grade.score !== null ? (
                index === 0 ? <Trophy className="h-4 w-4 text-accent" /> : `#${index + 1}`
              ) : (
                "—"
              )}
            </div>
            <Avatar className="h-8 w-8">
              <AvatarFallback>{getInitials(firstName, lastName)}</AvatarFallback>
            </Avatar>
            <p className="flex-1 truncate text-sm font-medium">{grade.studentName}</p>
            <div className="flex items-center gap-1.5">
              <Input
                type="number"
                min={0}
                max={exam.maxScore}
                step={0.5}
                placeholder="—"
                defaultValue={grade.score ?? ""}
                className={cn("h-8 w-20 text-center", grade.score !== null && !isPassing && "border-destructive text-destructive")}
                onBlur={(e) => {
                  const value = e.target.value === "" ? null : Number(e.target.value);
                  if (value !== grade.score) {
                    updateGrade.mutate({ studentId: grade.studentId, score: value });
                  }
                }}
              />
              <span className="text-xs text-muted-foreground">/ {exam.maxScore}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
