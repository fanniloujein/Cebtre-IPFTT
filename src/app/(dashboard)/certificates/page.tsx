"use client";

import * as React from "react";
import { Plus, Search } from "lucide-react";
import { PageHeader } from "@/components/layouts/page-header";
import { DataTable } from "@/components/shared/data-table";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCertificates, useDeleteCertificate } from "@/features/certificates/hooks/use-certificates";
import { getCertificateColumns } from "@/features/certificates/components/certificate-columns";
import { CertificateFormDialog } from "@/features/certificates/components/certificate-form-dialog";
import type { Certificate } from "@/features/certificates/types";

export default function CertificatesPage() {
  const [search, setSearch] = React.useState("");
  const { data: certificates, isLoading } = useCertificates(search);
  const deleteCertificate = useDeleteCertificate();

  const [formOpen, setFormOpen] = React.useState(false);
  const [deletingCert, setDeletingCert] = React.useState<Certificate | null>(null);

  const columns = React.useMemo(() => getCertificateColumns({ onDelete: (c) => setDeletingCert(c) }), []);

  return (
    <div className="space-y-5">
      <PageHeader
        title="Certificats"
        description={`${certificates?.length ?? "..."} documents au total`}
        action={<Button onClick={() => setFormOpen(true)}><Plus className="h-4 w-4" /> Générer un document</Button>}
      />

      <div className="relative max-w-xs">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Rechercher un étudiant..." className="pl-8" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <DataTable columns={columns} data={certificates ?? []} isLoading={isLoading} />

      <CertificateFormDialog open={formOpen} onOpenChange={setFormOpen} />

      <ConfirmDialog
        open={!!deletingCert}
        onOpenChange={(open) => !open && setDeletingCert(null)}
        title="Supprimer ce document ?"
        description={deletingCert ? `Le document "${deletingCert.type}" de ${deletingCert.studentName} sera définitivement supprimé.` : ""}
        confirmLabel="Supprimer"
        onConfirm={() => {
          if (deletingCert) deleteCertificate.mutate(deletingCert.id, { onSuccess: () => setDeletingCert(null) });
        }}
        isLoading={deleteCertificate.isPending}
      />
    </div>
  );
}
