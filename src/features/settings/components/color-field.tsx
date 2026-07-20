"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

interface ColorFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export function ColorField({ label, value, onChange, error }: ColorFieldProps) {
  const isValidHex = /^#([0-9a-fA-F]{6})$/.test(value);

  return (
    <div className="space-y-1.5">
      <Label>{label}</Label>
      <div className="flex items-center gap-2">
        <label className="relative h-9 w-9 shrink-0 cursor-pointer overflow-hidden rounded-md border border-input">
          <input
            type="color"
            value={isValidHex ? value : "#000000"}
            onChange={(e) => onChange(e.target.value)}
            className="absolute -left-1 -top-1 h-11 w-11 cursor-pointer border-0 p-0"
          />
        </label>
        <Input value={value} onChange={(e) => onChange(e.target.value)} className="font-mono uppercase" />
      </div>
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
