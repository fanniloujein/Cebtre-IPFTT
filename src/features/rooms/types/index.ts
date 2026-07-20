export type RoomAvailability = "available" | "occupied" | "maintenance";

export interface Room {
  id: string;
  name: string;
  capacity: number;
  equipment: string[];
  availability: RoomAvailability;
}

export interface RoomFormValues {
  name: string;
  capacity: number;
  equipment: string;
  availability: RoomAvailability;
}
