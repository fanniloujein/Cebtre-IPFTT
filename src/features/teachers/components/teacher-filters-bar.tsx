"use client";

import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { TEACHER_SPECIALTIES } from "../types";
import type { TeacherFilters } from "../services/teachers-service";

const ALL = "all";

export function TeacherFiltersBar({
  filters,
  onChange,
}: {
  filters: TeacherFilters;
  onChange: (filters: TeacherFilters) => void;
}) {
  const hasActiveFilters = !!(filters.specialty || filters.contractType || filters.status || filters.search);

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
      <div className="relative flex-1 sm:max-w-xs">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Rechercher un professeur..."
          className="pl-8"
          value={filters.search ?? ""}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
        />
      </div>
      <Select value={filters.specialty ?? ALL} onValueChange={(v) => onChange({ ...filters, specialty: v === ALL ? undefined : v })}>
        <SelectTrigger className="sm:w-44"><SelectValue placeholder="Spécialité" /></SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL}>Toutes spécialités</SelectItem>
          {TEACHER_SPECIALTIES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
        </SelectContent>
      </Select>
      <Select value={filters.contractType ?? ALL} onValueChange={(v) => onChange({ ...filters, contractType: v === ALL ? undefined : v })}>
        <SelectTrigger className="sm:w-36"><SelectValue placeholder="Contrat" /></SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL}>Tous contrats</SelectItem>
          <SelectItem value="CDI">CDI</SelectItem>
          <SelectItem value="CDD">CDD</SelectItem>
          <SelectItem value="Vacataire">Vacataire</SelectItem>
        </SelectContent>
      </Select>
      {hasActiveFilters && (
        <Button variant="ghost" size="sm" onClick={() => onChange({})}>
          <X className="h-3.5 w-3.5" /> Réinitialiser
        </Button>
      )}
    </div>
  );
}
