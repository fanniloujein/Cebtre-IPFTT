import { simulateApiDelay } from "@/services/mock-client";
import { mockDocuments } from "../data/mock-documents";
import type { AppDocument, DocumentFormValues } from "../types";

let documentsDb: AppDocument[] = [...mockDocuments];

export interface DocumentFilters {
  search?: string;
  type?: string;
  ownerType?: string;
}

export async function getDocuments(filters: DocumentFilters = {}) {
  let result = documentsDb;
  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter((d) => d.name.toLowerCase().includes(q) || d.ownerName.toLowerCase().includes(q));
  }
  if (filters.type) result = result.filter((d) => d.type === filters.type);
  if (filters.ownerType) result = result.filter((d) => d.ownerType === filters.ownerType);
  return simulateApiDelay(result);
}

export async function createDocument(values: DocumentFormValues) {
  const newDoc: AppDocument = { id: `doc_${Date.now()}`, uploadedAt: new Date().toISOString().slice(0, 10), sizeKb: 250, ...values };
  documentsDb = [newDoc, ...documentsDb];
  return simulateApiDelay(newDoc);
}

export async function deleteDocument(id: string) {
  documentsDb = documentsDb.filter((d) => d.id !== id);
  return simulateApiDelay({ id });
}
