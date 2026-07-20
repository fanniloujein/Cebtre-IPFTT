import type { Teacher } from "../types";
import { TEACHER_SPECIALTIES, WEEK_DAYS } from "../types";

const FIRST_NAMES = [
  "Karim", "Sana", "Nadia", "Yassine", "Ines", "Wael", "Rania", "Firas",
  "Emna", "Anis", "Salma", "Hamza",
];
const LAST_NAMES = [
  "Jaziri", "Trabelsi", "Ferjani", "Gharbi", "Chaabane", "Bensalah",
  "Mansouri", "Sassi", "Khemiri", "Cherif", "Guesmi", "Zouari",
];
const CONTRACTS: Teacher["contractType"][] = ["CDI", "CDI", "CDD", "Vacataire"];
const STATUS_CYCLE: Teacher["status"][] = ["active", "active", "active", "pending"];

function buildTeacher(index: number): Teacher {
  const firstName = FIRST_NAMES[index % FIRST_NAMES.length];
  const lastName = LAST_NAMES[index % LAST_NAMES.length];
  const specialty = TEACHER_SPECIALTIES[index % TEACHER_SPECIALTIES.length];
  const contractType = CONTRACTS[index % CONTRACTS.length];
  const status = STATUS_CYCLE[index % STATUS_CYCLE.length];
  const hireMonth = String(1 + (index % 12)).padStart(2, "0");
  const availabilityDays = WEEK_DAYS.slice(index % 2, 3 + (index % 3));
  const slug = `${firstName}.${lastName}`.toLowerCase().replace(/\s+/g, "-");

  return {
    id: `tch_${String(index + 1).padStart(3, "0")}`,
    firstName,
    lastName,
    email: `${slug}@ipftt.tn`,
    phone: `+216 ${22 + (index % 6)} ${300 + index * 2} ${400 + index}`,
    specialty,
    modules: [
      `Introduction à ${specialty}`,
      `${specialty} avancé`,
    ],
    availability: [...availabilityDays],
    salary: 1400 + (index % 6) * 150,
    contractType,
    hireDate: `202${2 + (index % 4)}-${hireMonth}-01`,
    status,
    documents: [
      { id: `tdoc_${index}_1`, name: "CIN.pdf", type: "cin", uploadedAt: `2024-${hireMonth}-01`, sizeKb: 300 },
      { id: `tdoc_${index}_2`, name: "Contrat.pdf", type: "contract", uploadedAt: `2024-${hireMonth}-02`, sizeKb: 480 },
    ],
  };
}

export const mockTeachers: Teacher[] = Array.from({ length: 18 }, (_, i) => buildTeacher(i));
