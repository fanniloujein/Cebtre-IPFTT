"use client";

import * as React from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Mail, Phone, Wallet, FileText, Pencil } from "lucide-react";
import { useTeacher } from "@/features/teachers/hooks/use-teachers";
import { TeacherFormDialog } from "@/features/teachers/components/teacher-form-dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { getInitials, formatCurrency, formatDate } from "@/utils/formatters";

export default function TeacherDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { data: teacher, isLoading } = useTeacher(params.id);
  const [editOpen, setEditOpen] = React.useState(false);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }

  if (!teacher) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 py-24 text-center">
        <p className="text-sm font-medium">Professeur introuvable</p>
        <Button variant="outline" size="sm" onClick={() => router.push("/teachers")}>Retour à la liste</Button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <Button variant="ghost" size="sm" className="-ml-2" onClick={() => router.push("/teachers")}>
        <ArrowLeft className="h-4 w-4" /> Retour aux professeurs
      </Button>

      <Card>
        <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="h-14 w-14">
              <AvatarFallback className="text-base">{getInitials(teacher.firstName, teacher.lastName)}</AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-semibold">{teacher.firstName} {teacher.lastName}</h1>
                <StatusBadge status={teacher.status} />
              </div>
              <p className="text-sm text-muted-foreground">{teacher.specialty} · {teacher.contractType}</p>
            </div>
          </div>
          <Button variant="outline" onClick={() => setEditOpen(true)}>
            <Pencil className="h-4 w-4" /> Modifier
          </Button>
        </CardContent>
      </Card>

      <Tabs defaultValue="info">
        <TabsList>
          <TabsTrigger value="info">Informations</TabsTrigger>
          <TabsTrigger value="modules">Modules & disponibilités</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
        </TabsList>

        <TabsContent value="info">
          <Card>
            <CardContent className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
              <InfoRow icon={Mail} label="Email" value={teacher.email} />
              <InfoRow icon={Phone} label="Téléphone" value={teacher.phone} />
              <InfoRow icon={Wallet} label="Salaire" value={formatCurrency(teacher.salary)} />
              <InfoRow label="Date d'embauche" value={formatDate(teacher.hireDate)} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="modules">
          <Card>
            <CardContent className="space-y-4 p-5">
              <div>
                <p className="mb-2 text-xs text-muted-foreground">Modules enseignés</p>
                <div className="flex flex-wrap gap-1.5">
                  {teacher.modules.map((m) => <Badge key={m} variant="secondary">{m}</Badge>)}
                </div>
              </div>
              <div>
                <p className="mb-2 text-xs text-muted-foreground">Disponibilités</p>
                <div className="flex flex-wrap gap-1.5">
                  {teacher.availability.map((d) => <Badge key={d} variant="outline">{d}</Badge>)}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents">
          <Card>
            <CardContent className="space-y-2 p-5">
              {teacher.documents.map((doc) => (
                <div key={doc.id} className="flex items-center gap-3 rounded-lg border border-border p-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-md bg-secondary">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{doc.name}</p>
                    <p className="text-xs text-muted-foreground">{formatDate(doc.uploadedAt)} · {doc.sizeKb} Ko</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <TeacherFormDialog open={editOpen} onOpenChange={setEditOpen} teacher={teacher} />
    </div>
  );
}

function InfoRow({ icon: Icon, label, value }: { icon?: React.ElementType; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2.5">
      {Icon && <Icon className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />}
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm">{value}</p>
      </div>
    </div>
  );
}
