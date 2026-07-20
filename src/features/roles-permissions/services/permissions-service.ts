import { simulateApiDelay } from "@/services/mock-client";
import { buildDefaultMatrix } from "../data/default-matrix";
import { ROLES, type Role, type PermissionModule } from "@/constants/roles";

let matrixDb = buildDefaultMatrix();

export async function getPermissionMatrix() {
  return simulateApiDelay(matrixDb);
}

export async function togglePermission(role: Role, moduleKey: PermissionModule) {
  if (role === ROLES.ADMIN) {
    // L'administrateur garde toujours accès à tout — non modifiable.
    return simulateApiDelay(matrixDb, 100);
  }
  matrixDb = {
    ...matrixDb,
    [role]: { ...matrixDb[role], [moduleKey]: !matrixDb[role][moduleKey] },
  };
  return simulateApiDelay(matrixDb, 100);
}
