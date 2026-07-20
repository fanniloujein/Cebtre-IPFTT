"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getRooms, createRoom, updateRoom, deleteRoom } from "../services/rooms-service";
import type { RoomFormValues } from "../types";

export function useRooms(search?: string) {
  return useQuery({ queryKey: ["rooms", search], queryFn: () => getRooms(search) });
}

export function useCreateRoom() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (values: RoomFormValues) => createRoom(values),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["rooms"] }); toast.success("Salle créée"); },
    onError: () => toast.error("Impossible de créer la salle"),
  });
}

export function useUpdateRoom() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, values }: { id: string; values: RoomFormValues }) => updateRoom(id, values),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["rooms"] }); toast.success("Salle modifiée"); },
    onError: () => toast.error("Impossible de modifier la salle"),
  });
}

export function useDeleteRoom() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteRoom(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["rooms"] }); toast.success("Salle supprimée"); },
    onError: () => toast.error("Impossible de supprimer la salle"),
  });
}
