export interface CenterSettingsData {
  name: string;
  logoUrl: string | null;
  address: string;
  phone: string;
  email: string;
  primaryColor: string;
  accentColor: string;
  currentSchoolYear: string;
}

export type CenterSettingsFormValues = Omit<CenterSettingsData, "logoUrl">;
