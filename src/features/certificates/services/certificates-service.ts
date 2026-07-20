import { simulateApiDelay } from "@/services/mock-client";
import { mockCertificates } from "../data/mock-certificates";
import type { Certificate, CertificateFormValues } from "../types";

let certificatesDb: Certificate[] = [...mockCertificates];

export async function getCertificates(search?: string) {
  let result = certificatesDb;
  if (search) {
    const q = search.toLowerCase();
    result = result.filter((c) => c.studentName.toLowerCase().includes(q));
  }
  return simulateApiDelay(result);
}

export async function createCertificate(values: CertificateFormValues) {
  const newCert: Certificate = { id: `cert_${Date.now()}`, issueDate: new Date().toISOString().slice(0, 10), ...values };
  certificatesDb = [newCert, ...certificatesDb];
  return simulateApiDelay(newCert);
}

export async function deleteCertificate(id: string) {
  certificatesDb = certificatesDb.filter((c) => c.id !== id);
  return simulateApiDelay({ id });
}
