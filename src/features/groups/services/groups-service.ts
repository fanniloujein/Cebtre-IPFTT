import { simulateApiDelay } from "@/services/mock-client";
import { mockGroups } from "../data/mock-groups";
import type { Group, GroupFormValues } from "../types";

let groupsDb: Group[] = [...mockGroups];

export async function getGroups(search?: string) {
  let result = groupsDb;
  if (search) {
    const q = search.toLowerCase();
    result = result.filter((g) => g.name.toLowerCase().includes(q) || g.specialty.toLowerCase().includes(q));
  }
  return simulateApiDelay(result);
}

export async function getGroupById(id: string) {
  const group = groupsDb.find((g) => g.id === id) ?? null;
  return simulateApiDelay(group);
}

export async function createGroup(values: GroupFormValues) {
  const newGroup: Group = { id: `grp_${Date.now()}`, ...values, studentCount: 0, teacherNames: [] };
  groupsDb = [newGroup, ...groupsDb];
  return simulateApiDelay(newGroup);
}

export async function updateGroup(id: string, values: GroupFormValues) {
  groupsDb = groupsDb.map((g) => (g.id === id ? { ...g, ...values } : g));
  return simulateApiDelay(groupsDb.find((g) => g.id === id)!);
}

export async function deleteGroup(id: string) {
  groupsDb = groupsDb.filter((g) => g.id !== id);
  return simulateApiDelay({ id });
}
