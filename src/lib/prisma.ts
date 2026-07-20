import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

/**
 * Instance unique de PrismaClient, réutilisée entre les rechargements
 * à chaud de Next.js en développement (évite d'ouvrir trop de
 * connexions à PostgreSQL). Utilisée par les futures routes API /
 * Server Actions de l'étape 3 (Backend).
 */
export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
