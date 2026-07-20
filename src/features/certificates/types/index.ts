export type CertificateType = "Attestation de scolarité" | "Attestation de réussite" | "Certificat de fin de formation";
export type CertificateStatus = "issued" | "draft";

export interface Certificate {
  id: string;
  studentName: string;
  groupName: string;
  type: CertificateType;
  issueDate: string;
  status: CertificateStatus;
}

export interface CertificateFormValues {
  studentName: string;
  groupName: string;
  type: CertificateType;
  status: CertificateStatus;
}
