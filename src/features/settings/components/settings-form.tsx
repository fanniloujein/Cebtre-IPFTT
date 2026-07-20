"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Save } from "lucide-react";
import { settingsFormSchema, type SettingsFormSchema } from "../types/settings-form-schema";
import { useSettings, useUpdateSettings } from "../hooks/use-settings";
import { LogoUploader } from "./logo-uploader";
import { ColorField } from "./color-field";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

/** Applique les couleurs choisies en direct sur les tokens CSS, pour un aperçu immédiat. */
function previewColors(primary: string, accent: string) {
  const root = document.documentElement;
  if (/^#([0-9a-fA-F]{6})$/.test(primary)) root.style.setProperty("--primary", primary);
  if (/^#([0-9a-fA-F]{6})$/.test(accent)) root.style.setProperty("--accent", accent);
}

export function SettingsForm() {
  const { data: settings, isLoading } = useSettings();
  const updateSettings = useUpdateSettings();

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<SettingsFormSchema>({
    resolver: zodResolver(settingsFormSchema),
    values: settings
      ? {
          name: settings.name,
          address: settings.address,
          phone: settings.phone,
          email: settings.email,
          primaryColor: settings.primaryColor,
          accentColor: settings.accentColor,
          currentSchoolYear: settings.currentSchoolYear,
        }
      : undefined,
  });

  const primaryColor = watch("primaryColor");
  const accentColor = watch("accentColor");

  React.useEffect(() => {
    if (primaryColor && accentColor) previewColors(primaryColor, accentColor);
  }, [primaryColor, accentColor]);

  const onSubmit = (values: SettingsFormSchema) => {
    updateSettings.mutate(values);
  };

  if (isLoading || !settings) {
    return <Skeleton className="h-[500px] w-full" />;
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <Card>
        <CardHeader>
          <CardTitle>Informations du centre</CardTitle>
          <CardDescription>Affichées dans la Sidebar, la page de connexion et les documents générés.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <LogoUploader logoUrl={settings.logoUrl} />

          <div className="space-y-1.5">
            <Label htmlFor="name">Nom du centre</Label>
            <Input id="name" {...register("name")} />
            {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="address">Adresse</Label>
            <Input id="address" {...register("address")} />
            {errors.address && <p className="text-xs text-destructive">{errors.address.message}</p>}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="phone">Téléphone</Label>
              <Input id="phone" {...register("phone")} />
              {errors.phone && <p className="text-xs text-destructive">{errors.phone.message}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" {...register("email")} />
              {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Année scolaire</CardTitle>
          <CardDescription>Année active affichée dans toute la plateforme.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-1.5 sm:max-w-xs">
            <Label htmlFor="currentSchoolYear">Année en cours</Label>
            <Input id="currentSchoolYear" placeholder="2025/2026" {...register("currentSchoolYear")} />
            {errors.currentSchoolYear && <p className="text-xs text-destructive">{errors.currentSchoolYear.message}</p>}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Couleurs</CardTitle>
          <CardDescription>Aperçu appliqué immédiatement à l&apos;interface — enregistrez pour le conserver.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <ColorField
            label="Couleur principale"
            value={primaryColor}
            onChange={(v) => setValue("primaryColor", v, { shouldDirty: true })}
            error={errors.primaryColor?.message}
          />
          <ColorField
            label="Couleur d'accent"
            value={accentColor}
            onChange={(v) => setValue("accentColor", v, { shouldDirty: true })}
            error={errors.accentColor?.message}
          />
        </CardContent>
        <CardFooter>
          <Button type="submit" disabled={updateSettings.isPending}>
            <Save className="h-4 w-4" /> Enregistrer les paramètres
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}
