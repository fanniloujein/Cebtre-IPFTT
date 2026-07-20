"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { certificateFormSchema, type CertificateFormSchema } from "../types/certificate-form-schema";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { useCreateCertificate } from "../hooks/use-certificates";

export function CertificateFormDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const createCertificate = useCreateCertificate();

  const { register, control, handleSubmit, reset, formState: { errors } } = useForm<CertificateFormSchema>({
    resolver: zodResolver(certificateFormSchema),
    defaultValues: { studentName: "", groupName: "", type: "Attestation de scolarité", status: "issued" },
  });

  const onSubmit = (values: CertificateFormSchema) => {
    createCertificate.mutate(values, {
      onSuccess: () => {
        onOpenChange(false);
        reset();
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Générer un document</DialogTitle>
          <DialogDescription>Créez une attestation ou un certificat pour un étudiant.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="studentName">Étudiant</Label>
              <Input id="studentName" {...register("studentName")} />
              {errors.studentName && <p className="text-xs text-destructive">{errors.studentName.message}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="groupName">Groupe</Label>
              <Input id="groupName" {...register("groupName")} />
              {errors.groupName && <p className="text-xs text-destructive">{errors.groupName.message}</p>}
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Type de document</Label>
            <Controller
              control={control}
              name="type"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Attestation de scolarité">Attestation de scolarité</SelectItem>
                    <SelectItem value="Attestation de réussite">Attestation de réussite</SelectItem>
                    <SelectItem value="Certificat de fin de formation">Certificat de fin de formation</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Statut</Label>
            <Controller
              control={control}
              name="status"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="issued">Délivré</SelectItem>
                    <SelectItem value="draft">Brouillon</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Annuler</Button>
            <Button type="submit" disabled={createCertificate.isPending}>Générer</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
