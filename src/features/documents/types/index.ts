export type DocumentType = "cin" | "diploma" | "photo" | "contract" | "other";
export type DocumentOwnerType = "student" | "teacher";

export interface AppDocument {
  id: string;
  name: string;
  type: DocumentType;
  ownerName: string;
  ownerType: DocumentOwnerType;
  uploadedAt: string;
  sizeKb: number;
}

export interface DocumentFormValues {
  name: string;
  type: DocumentType;
  ownerName: string;
  ownerType: DocumentOwnerType;
}

export const DOCUMENT_TYPE_LABELS: Record<DocumentType, string> = {
  cin: "CIN",
  diploma: "Diplôme",
  photo: "Photo",
  contract: "Contrat",
  other: "Autre",
};
