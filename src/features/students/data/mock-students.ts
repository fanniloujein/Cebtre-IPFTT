import type { Student } from "../types";
import { STUDENT_LEVELS, STUDENT_SPECIALTIES, STUDENT_GROUPS } from "../types";

const FIRST_NAMES_M = [
  "Mohamed Aziz", "Yassine", "Karim", "Wael", "Firas", "Anis", "Bilel",
  "Skander", "Hamza", "Oussama", "Rayen", "Amine",
];
const FIRST_NAMES_F = [
  "Ines", "Sana", "Nadia", "Mariem", "Yasmine", "Rania", "Nour",
  "Ahlem", "Emna", "Salma", "Chaima", "Dorra",
];
const LAST_NAMES = [
  "Chaabane", "Trabelsi", "Ferjani", "Gharbi", "Nefzi", "Bensalah",
  "Jaziri", "Mansouri", "Sassi", "Bouazizi", "Khemiri", "Cherif",
  "Hammami", "Guesmi", "Zouari", "Belhadj", "Rekik", "Ayari",
  "Ben Salah", "Kammoun", "Torkhani", "Souissi", "Larbi", "Dridi",
];

const STATUS_CYCLE: Student["status"][] = ["active", "active", "active", "pending", "inactive"];

function buildStudent(index: number): Student {
  const isMale = index % 2 === 0;
  const firstName = isMale
    ? FIRST_NAMES_M[index % FIRST_NAMES_M.length]
    : FIRST_NAMES_F[index % FIRST_NAMES_F.length];
  const lastName = LAST_NAMES[index % LAST_NAMES.length];
  const level = STUDENT_LEVELS[index % STUDENT_LEVELS.length];
  const specialty = STUDENT_SPECIALTIES[index % STUDENT_SPECIALTIES.length];
  const group = STUDENT_GROUPS[index % STUDENT_GROUPS.length];
  const status = STATUS_CYCLE[index % STATUS_CYCLE.length];
  const birthYear = 1999 + (index % 6);
  const birthMonth = String(1 + (index % 12)).padStart(2, "0");
  const birthDay = String(1 + (index % 27)).padStart(2, "0");
  const enrollMonth = String(1 + ((index + 3) % 12)).padStart(2, "0");
  const slug = `${firstName}.${lastName}`.toLowerCase().replace(/\s+/g, "-");

  return {
    id: `std_${String(index + 1).padStart(3, "0")}`,
    firstName,
    lastName,
    gender: isMale ? "male" : "female",
    birthDate: `${birthYear}-${birthMonth}-${birthDay}`,
    address: `${12 + index} Rue de la Liberté, Tunis`,
    phone: `+216 ${20 + (index % 8)} ${100 + index * 3} ${200 + index}`,
    email: `${slug}@etudiant.ipftt.tn`,
    cin: `${10000000 + index * 137}`,
    level,
    specialty,
    group,
    enrollmentDate: `2025-${enrollMonth}-01`,
    status,
    documents: [
      {
        id: `doc_${index}_1`,
        name: "CIN.pdf",
        type: "cin",
        uploadedAt: `2025-${enrollMonth}-01`,
        sizeKb: 340,
      },
      {
        id: `doc_${index}_2`,
        name: "Diplome_Bac.pdf",
        type: "diploma",
        uploadedAt: `2025-${enrollMonth}-02`,
        sizeKb: 512,
      },
    ],
    history: [
      {
        id: `hist_${index}_1`,
        date: `2025-${enrollMonth}-01`,
        label: "Inscription",
        description: `Inscrit(e) au groupe ${group} en spécialité ${specialty}.`,
      },
      {
        id: `hist_${index}_2`,
        date: `2025-${enrollMonth}-15`,
        label: "Premier paiement",
        description: "Première tranche de paiement enregistrée.",
      },
    ],
  };
}

/**
 * Fiche déterministe pour le compte de démonstration "Étudiant" (voir
 * src/data/demo-accounts.ts). Contrairement aux fiches générées aléatoirement
 * ci-dessous, celle-ci est rattachée volontairement au groupe DWA-3A, dont le
 * professeur est justement le compte de démo "Professeur" (Karim Jaziri).
 * Cela permet de démontrer un cloisonnement des données cohérent de bout en
 * bout : l'étudiant voit son groupe/son professeur, et le professeur voit
 * cet étudiant dans sa liste.
 */
const demoStudentRecord: Student = {
  id: "std_demo_ines",
  firstName: "Ines",
  lastName: "Chaabane",
  gender: "female",
  birthDate: "2003-04-12",
  address: "18 Rue de la Liberté, Tunis",
  phone: "+216 22 145 302",
  email: "ines.chaabane@etudiant.ipftt.tn",
  cin: "10145302",
  level: "Avancé",
  specialty: "Développement Web",
  group: "DWA-3A",
  enrollmentDate: "2025-09-01",
  status: "active",
  documents: [
    { id: "doc_demo_ines_1", name: "CIN.pdf", type: "cin", uploadedAt: "2025-09-01", sizeKb: 340 },
    { id: "doc_demo_ines_2", name: "Diplome_Bac.pdf", type: "diploma", uploadedAt: "2025-09-02", sizeKb: 512 },
  ],
  history: [
    { id: "hist_demo_ines_1", date: "2025-09-01", label: "Inscription", description: "Inscrite au groupe DWA-3A en spécialité Développement Web." },
    { id: "hist_demo_ines_2", date: "2025-09-15", label: "Premier paiement", description: "Première tranche de paiement enregistrée." },
  ],
};

export const mockStudents: Student[] = [
  demoStudentRecord,
  ...Array.from({ length: 27 }, (_, i) => buildStudent(i)),
];
