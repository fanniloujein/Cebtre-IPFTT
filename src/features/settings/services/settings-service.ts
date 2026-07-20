import { simulateApiDelay } from "@/services/mock-client";
import { mockCenterSettings } from "../data/mock-settings";
import type { CenterSettingsData, CenterSettingsFormValues } from "../types";

let settingsDb: CenterSettingsData = { ...mockCenterSettings };

export async function getSettings() {
  return simulateApiDelay(settingsDb);
}

export async function updateSettings(values: CenterSettingsFormValues) {
  settingsDb = { ...settingsDb, ...values };
  return simulateApiDelay(settingsDb);
}

export async function updateLogo(logoUrl: string | null) {
  settingsDb = { ...settingsDb, logoUrl };
  return simulateApiDelay(settingsDb, 150);
}
