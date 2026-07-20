"use client";

import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { STUDENT_LEVELS, STUDENT_GROUPS } from "../types";
import type { StudentFilters } from "../services/students-service";

interface StudentFiltersBarProps {
  filters: StudentFilters;
  onChange: (filters: StudentFilters) => void;
}

const ALL = "all";

export function StudentFiltersBar({ filters, onChange }: StudentFiltersBarProps) {
  const hasActiveFilters = !!(filters.level || filters.group || filters.status || filters.search);

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
      <div className="relative flex-1 sm:max-w-xs">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Rechercher nom, email, CIN..."
          className="pl-8"
          value={filters.search ?? ""}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
        />
      </div>

      <Select
        value={filters.level ?? ALL}
        onValueChange={(v) => onChange({ ...filters, level: v === ALL ? undefined : v })}
      >
        <SelectTrigger className="sm:w-40"><SelectValue placeholder="Niveau" /></SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL}>Tous les niveaux</SelectItem>
          {STUDENT_LEVELS.map((l) => (
            <SelectItem key={l} value={l}>{l}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={filters.group ?? ALL}
        onValueChange={(v) => onChange({ ...filters, group: v === ALL ? undefined : v })}
      >
        <SelectTrigger className="sm:w-36"><SelectValue placeholder="Groupe" /></SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL}>Tous les groupes</SelectItem>
          {STUDENT_GROUPS.map((g) => (
            <SelectItem key={g} value={g}>{g}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={filters.status ?? ALL}
        onValueChange={(v) => onChange({ ...filters, status: v === ALL ? undefined : v })}
      >
        <SelectTrigger className="sm:w-40"><SelectValue placeholder="Statut" /></SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL}>Tous les statuts</SelectItem>
          <SelectItem value="active">Actif</SelectItem>
          <SelectItem value="pending">En attente</SelectItem>
          <SelectItem value="inactive">Inactif</SelectItem>
          <SelectItem value="archived">Archivé</SelectItem>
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
