"use client";

import * as React from "react";
import { Upload, GraduationCap, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useUpdateLogo } from "../hooks/use-settings";

export function LogoUploader({ logoUrl }: { logoUrl: string | null }) {
  const updateLogo = useUpdateLogo();
  const inputRef = React.useRef<HTMLInputElement>(null);

  function handleFile(file: File | undefined) {
    if (!file) return;
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => updateLogo.mutate(reader.result as string);
    reader.readAsDataURL(file);
  }

  return (
    <div className="flex items-center gap-4">
      <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-secondary">
        {logoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={logoUrl} alt="Logo du centre" className="h-full w-full object-cover" />
        ) : (
          <GraduationCap className="h-6 w-6 text-muted-foreground" />
        )}
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="flex gap-2">
          <Button type="button" variant="outline" size="sm" onClick={() => inputRef.current?.click()}>
            <Upload className="h-3.5 w-3.5" /> {logoUrl ? "Changer le logo" : "Importer un logo"}
          </Button>
          {logoUrl && (
            <Button type="button" variant="ghost" size="sm" onClick={() => updateLogo.mutate(null)}>
              <X className="h-3.5 w-3.5" /> Retirer
            </Button>
          )}
        </div>
        <p className="text-xs text-muted-foreground">PNG ou JPG, carré de préférence.</p>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
    </div>
  );
}
