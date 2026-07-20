import type { Payment } from "../types";
import { mockStudents } from "@/features/students/data/mock-students";

const METHODS: Payment["installments"][number]["method"][] = ["Espèces", "Chèque", "Virement", "Carte"];

function buildPayment(index: number): Payment {
  const student = mockStudents[index % mockStudents.length];
  const totalAmount = 1200 + (index % 4) * 300;
  const discount = index % 5 === 0 ? 100 : 0;
  const dueMonth = String(1 + ((index + 2) % 12)).padStart(2, "0");
  const dueDate = `2026-${dueMonth}-15`;

  // Répartit les étudiants entre différents scénarios de paiement.
  const scenario = index % 4;
  const installments =
    scenario === 0
      ? [
          { id: `ins_${index}_1`, amount: totalAmount - discount, date: `2025-09-0${1 + (index % 8)}`, method: METHODS[index % METHODS.length], receiptNumber: `REC-2025-${1000 + index}` },
        ]
      : scenario === 1
      ? [
          { id: `ins_${index}_1`, amount: Math.round((totalAmount - discount) * 0.5), date: `2025-09-0${1 + (index % 8)}`, method: METHODS[index % METHODS.length], receiptNumber: `REC-2025-${1000 + index}` },
        ]
      : scenario === 2
      ? []
      : [
          { id: `ins_${index}_1`, amount: Math.round((totalAmount - discount) * 0.4), date: `2025-09-0${1 + (index % 8)}`, method: METHODS[index % METHODS.length], receiptNumber: `REC-2025-${1000 + index}` },
          { id: `ins_${index}_2`, amount: Math.round((totalAmount - discount) * 0.3), date: `2025-10-1${index % 8}`, method: METHODS[(index + 1) % METHODS.length], receiptNumber: `REC-2025-${2000 + index}` },
        ];

  return {
    id: `pay_${String(index + 1).padStart(3, "0")}`,
    studentId: student.id,
    studentName: `${student.firstName} ${student.lastName}`,
    groupName: student.group,
    totalAmount,
    discount,
    dueDate,
    installments,
  };
}

export const mockPayments: Payment[] = Array.from({ length: 22 }, (_, i) => buildPayment(i));
