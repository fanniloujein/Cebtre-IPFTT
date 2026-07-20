/**
 * Seed de démonstration — peuple la base avec un jeu de données minimal
 * mais cohérent (mêmes valeurs que les Mock Data du Frontend), pour
 * pouvoir tester l'API sans tout re-saisir à la main.
 *
 * Lancer avec : npm run db:seed
 */
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.centerSettings.upsert({
    where: { id: "singleton" },
    update: {},
    create: {
      id: "singleton",
      name: "IPFTT",
      address: "12 Rue de la Liberté, Tunis",
      phone: "+216 71 000 000",
      email: "contact@ipftt.tn",
      currentSchoolYear: "2025/2026",
    },
  });

  const room = await prisma.room.upsert({
    where: { name: "Salle 204" },
    update: {},
    create: {
      name: "Salle 204",
      capacity: 25,
      equipment: ["Vidéoprojecteur", "Climatisation"],
      availability: "AVAILABLE",
    },
  });

  const group = await prisma.group.upsert({
    where: { name: "DWA-3A" },
    update: {},
    create: {
      name: "DWA-3A",
      level: "Avancé",
      specialty: "Développement Web",
      schoolYear: "2025/2026",
      capacity: 28,
    },
  });

  const teacher = await prisma.teacher.upsert({
    where: { email: "karim.jaziri@ipftt.tn" },
    update: {},
    create: {
      firstName: "Karim",
      lastName: "Jaziri",
      email: "karim.jaziri@ipftt.tn",
      phone: "+216 22 300 400",
      specialty: "Développement Web",
      availability: ["Lundi", "Mardi", "Mercredi"],
      salary: 1850,
      contractType: "CDI",
    },
  });

  const courseModule = await prisma.courseModule.create({
    data: {
      name: "Développement Web Avancé",
      description: "React, Next.js, architecture front-end moderne.",
      hoursVolume: 60,
      teacherId: teacher.id,
      groupId: group.id,
    },
  });

  const student = await prisma.student.upsert({
    where: { email: "ines.chaabane@etudiant.ipftt.tn" },
    update: {},
    create: {
      firstName: "Ines",
      lastName: "Chaabane",
      gender: "FEMALE",
      birthDate: new Date("2001-04-12"),
      address: "12 Rue de la Liberté, Tunis",
      phone: "+216 20 100 200",
      email: "ines.chaabane@etudiant.ipftt.tn",
      cin: "10000001",
      level: "Avancé",
      specialty: "Développement Web",
      groupId: group.id,
    },
  });

  await prisma.scheduleSession.create({
    data: {
      day: "LUNDI",
      startTime: "08:30",
      endTime: "10:30",
      moduleId: courseModule.id,
      teacherId: teacher.id,
      groupId: group.id,
      roomId: room.id,
    },
  });

  await prisma.payment.create({
    data: {
      totalAmount: 1500,
      discount: 0,
      dueDate: new Date("2026-02-15"),
      studentId: student.id,
    },
  });

  console.log("✅ Seed terminé.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
