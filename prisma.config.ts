import "dotenv/config";
import path from "node:path";
import { defineConfig } from "prisma/config";

/**
 * Configuration Prisma (v6, prépare la compatibilité v7).
 * Le "import 'dotenv/config'" en haut de ce fichier force le chargement
 * de .env AVANT que Prisma ne tente de résoudre env("DATABASE_URL") dans
 * schema.prisma — corrige les cas où le CLI ne trouve pas la variable
 * selon l'endroit où la commande est lancée.
 */
export default defineConfig({
  schema: path.join("prisma", "schema.prisma"),
  migrations: {
    path: path.join("prisma", "migrations"),
  },
});
