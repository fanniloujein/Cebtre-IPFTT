import type { Room } from "../types";

export const mockRooms: Room[] = [
  { id: "room_001", name: "Salle 101", capacity: 30, equipment: ["Vidéoprojecteur", "Tableau blanc"], availability: "available" },
  { id: "room_002", name: "Salle 204", capacity: 25, equipment: ["Vidéoprojecteur", "Climatisation"], availability: "occupied" },
  { id: "room_003", name: "Salle 305", capacity: 20, equipment: ["Tableau blanc"], availability: "available" },
  { id: "room_004", name: "Labo 1", capacity: 18, equipment: ["18 postes informatiques", "Vidéoprojecteur"], availability: "occupied" },
  { id: "room_005", name: "Labo 2", capacity: 18, equipment: ["18 postes informatiques", "Serveur local"], availability: "maintenance" },
  { id: "room_006", name: "Amphithéâtre", capacity: 80, equipment: ["Sonorisation", "Vidéoprojecteur", "Scène"], availability: "available" },
];
