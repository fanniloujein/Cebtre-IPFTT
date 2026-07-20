"use client";

import { PageHeader } from "@/components/layouts/page-header";
import { SettingsForm } from "@/features/settings/components/settings-form";

export default function SettingsPage() {
  return (
    <div className="space-y-5">
      <PageHeader title="Paramètres" description="Informations générales, année scolaire et identité visuelle du centre" />
      <SettingsForm />
    </div>
  );
}
