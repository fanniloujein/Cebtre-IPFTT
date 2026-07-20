"use client";

import * as React from "react";
import { Plus, Search } from "lucide-react";
import { PageHeader } from "@/components/layouts/page-header";
import { DataTable } from "@/components/shared/data-table";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { useDocuments, useDeleteDocument } from "@/features/documents/hooks/use-documents";
import { getDocumentColumns } from "@/features/documents/components/document-columns";
import { DocumentFormDialog } from "@/features/documents/components/document-form-dialog";
import { DOCUMENT_TYPE_LABELS, type AppDocument } from "@/features/documents/types";
import type { DocumentFilters } from "@/features/documents/services/documents-service";

const ALL = "all";

export default function DocumentsPage() {
  const [filters, setFilters] = React.useState<DocumentFilters>({});
  const { data: documents, isLoading } = useDocuments(filters);
  const deleteDocument = useDeleteDocument();

  const [formOpen, setFormOpen] = React.useState(false);
  const [deletingDoc, setDeletingDoc] = React.useState<AppDocument | null>(null);

  const columns = React.useMemo(() => getDocumentColumns({ onDelete: (d) => setDeletingDoc(d) }), []);

  return (
    <div className="space-y-5">
      <PageHeader
        title="Documents"
        description={`${documents?.length ?? "..."} documents au total`}
        action={<Button onClick={() => setFormOpen(true)}><Plus className="h-4 w-4" /> Ajouter un document</Button>}
      />

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Rechercher un document..."
            className="pl-8"
            value={filters.search ?? ""}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
        </div>
        <Select value={filters.type ?? ALL} onValueChange={(v) => setFilters({ ...filters, type: v === ALL ? undefined : v })}>
          <SelectTrigger className="sm:w-40"><SelectValue placeholder="Type" /></SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>Tous les types</SelectItem>
            {Object.entries(DOCUMENT_TYPE_LABELS).map(([value, label]) => (
              <SelectItem key={value} value={value}>{label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={filters.ownerType ?? ALL} onValueChange={(v) => setFilters({ ...filters, ownerType: v === ALL ? undefined : v })}>
          <SelectTrigger className="sm:w-40"><SelectValue placeholder="Propriétaire" /></SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>Tous</SelectItem>
            <SelectItem value="student">Étudiants</SelectItem>
            <SelectItem value="teacher">Professeurs</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <DataTable columns={columns} data={documents ?? []} isLoading={isLoading} />

      <DocumentFormDialog open={formOpen} onOpenChange={setFormOpen} />

      <ConfirmDialog
        open={!!deletingDoc}
        onOpenChange={(open) => !open && setDeletingDoc(null)}
        title="Supprimer ce document ?"
        description={deletingDoc ? `"${deletingDoc.name}" (${deletingDoc.ownerName}) sera définitivement supprimé.` : ""}
        confirmLabel="Supprimer"
        onConfirm={() => {
          if (deletingDoc) deleteDocument.mutate(deletingDoc.id, { onSuccess: () => setDeletingDoc(null) });
        }}
        isLoading={deleteDocument.isPending}
      />
    </div>
  );
}
