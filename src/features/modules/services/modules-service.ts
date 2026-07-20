import { simulateApiDelay } from "@/services/mock-client";
import { mockModules } from "../data/mock-modules";
import type { CourseModule, ModuleFormValues } from "../types";

let modulesDb: CourseModule[] = [...mockModules];

export async function getModules(search?: string) {
  let result = modulesDb;
  if (search) {
    const q = search.toLowerCase();
    result = result.filter((m) => m.name.toLowerCase().includes(q) || m.teacherName.toLowerCase().includes(q));
  }
  return simulateApiDelay(result);
}

export async function createModule(values: ModuleFormValues) {
  const newModule: CourseModule = { id: `mod_${Date.now()}`, ...values };
  modulesDb = [newModule, ...modulesDb];
  return simulateApiDelay(newModule);
}

export async function updateModule(id: string, values: ModuleFormValues) {
  modulesDb = modulesDb.map((m) => (m.id === id ? { ...m, ...values } : m));
  return simulateApiDelay(modulesDb.find((m) => m.id === id)!);
}

export async function deleteModule(id: string) {
  modulesDb = modulesDb.filter((m) => m.id !== id);
  return simulateApiDelay({ id });
}
