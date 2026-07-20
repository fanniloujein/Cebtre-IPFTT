import { simulateApiDelay } from "@/services/mock-client";
import { mockRooms } from "../data/mock-rooms";
import type { Room, RoomFormValues } from "../types";

let roomsDb: Room[] = [...mockRooms];

function toArray(value: string): string[] {
  return value.split(",").map((v) => v.trim()).filter(Boolean);
}

export async function getRooms(search?: string) {
  let result = roomsDb;
  if (search) {
    const q = search.toLowerCase();
    result = result.filter((r) => r.name.toLowerCase().includes(q));
  }
  return simulateApiDelay(result);
}

export async function createRoom(values: RoomFormValues) {
  const newRoom: Room = { id: `room_${Date.now()}`, name: values.name, capacity: values.capacity, availability: values.availability, equipment: toArray(values.equipment) };
  roomsDb = [newRoom, ...roomsDb];
  return simulateApiDelay(newRoom);
}

export async function updateRoom(id: string, values: RoomFormValues) {
  roomsDb = roomsDb.map((r) => (r.id === id ? { ...r, ...values, equipment: toArray(values.equipment) } : r));
  return simulateApiDelay(roomsDb.find((r) => r.id === id)!);
}

export async function deleteRoom(id: string) {
  roomsDb = roomsDb.filter((r) => r.id !== id);
  return simulateApiDelay({ id });
}
