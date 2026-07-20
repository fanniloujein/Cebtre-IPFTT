import { simulateApiDelay } from "@/services/mock-client";
import { mockPayments } from "../data/mock-payments";
import { getPaymentStatus } from "../types";
import type { Payment, PaymentFormValues, InstallmentFormValues } from "../types";

let paymentsDb: Payment[] = [...mockPayments];

export interface PaymentFilters {
  search?: string;
  status?: string;
}

export async function getPayments(filters: PaymentFilters = {}) {
  let result = paymentsDb;
  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter((p) => p.studentName.toLowerCase().includes(q));
  }
  if (filters.status) {
    result = result.filter((p) => getPaymentStatus(p) === filters.status);
  }
  return simulateApiDelay(result);
}

export async function createPayment(values: PaymentFormValues) {
  const newPayment: Payment = {
    id: `pay_${Date.now()}`,
    studentId: `std_manual_${Date.now()}`,
    installments: [],
    ...values,
  };
  paymentsDb = [newPayment, ...paymentsDb];
  return simulateApiDelay(newPayment);
}

export async function updatePayment(id: string, values: PaymentFormValues) {
  paymentsDb = paymentsDb.map((p) => (p.id === id ? { ...p, ...values } : p));
  return simulateApiDelay(paymentsDb.find((p) => p.id === id)!);
}

export async function deletePayment(id: string) {
  paymentsDb = paymentsDb.filter((p) => p.id !== id);
  return simulateApiDelay({ id });
}

export async function addInstallment(paymentId: string, values: InstallmentFormValues) {
  paymentsDb = paymentsDb.map((p) =>
    p.id === paymentId
      ? {
          ...p,
          installments: [
            ...p.installments,
            {
              id: `ins_${Date.now()}`,
              amount: values.amount,
              date: values.date,
              method: values.method,
              receiptNumber: `REC-${new Date().getFullYear()}-${1000 + p.installments.length + Math.floor(Math.random() * 900)}`,
            },
          ],
        }
      : p
  );
  return simulateApiDelay(paymentsDb.find((p) => p.id === paymentId)!);
}
