export type PaymentMethod = "Espèces" | "Chèque" | "Virement" | "Carte";
export type PaymentStatus = "paid" | "partial" | "late" | "pending";

export interface PaymentInstallment {
  id: string;
  amount: number;
  date: string;
  method: PaymentMethod;
  receiptNumber: string;
}

export interface Payment {
  id: string;
  studentId: string;
  studentName: string;
  groupName: string;
  totalAmount: number;
  discount: number;
  dueDate: string;
  installments: PaymentInstallment[];
}

export interface PaymentFormValues {
  studentName: string;
  groupName: string;
  totalAmount: number;
  discount: number;
  dueDate: string;
}

export interface InstallmentFormValues {
  amount: number;
  method: PaymentMethod;
  date: string;
}

export function getPaidAmount(payment: Payment): number {
  return payment.installments.reduce((sum, i) => sum + i.amount, 0);
}

export function getRemainingAmount(payment: Payment): number {
  return Math.max(payment.totalAmount - payment.discount - getPaidAmount(payment), 0);
}

export function getPaymentStatus(payment: Payment): PaymentStatus {
  const remaining = getRemainingAmount(payment);
  const paid = getPaidAmount(payment);
  if (remaining <= 0) return "paid";
  if (paid > 0) return "partial";
  if (new Date(payment.dueDate) < new Date()) return "late";
  return "pending";
}
