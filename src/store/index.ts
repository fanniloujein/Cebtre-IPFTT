"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Role } from "@/constants/roles";

interface UiState {
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  setSidebarCollapsed: (value: boolean) => void;

  mobileSidebarOpen: boolean;
  setMobileSidebarOpen: (value: boolean) => void;
}

/**
 * État d'interface global (sidebar, etc.).
 * Le thème clair/sombre est géré séparément par next-themes (voir providers/).
 */
export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      sidebarCollapsed: false,
      toggleSidebar: () =>
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
      setSidebarCollapsed: (value) => set({ sidebarCollapsed: value }),

      mobileSidebarOpen: false,
      setMobileSidebarOpen: (value) => set({ mobileSidebarOpen: value }),
    }),
    { name: "erp-ui-store" }
  )
);

interface AuthUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: Role;
}

interface AuthState {
  isAuthenticated: boolean;
  currentUser: AuthUser | null;
  login: (user: AuthUser) => void;
  logout: () => void;
}

/**
 * Authentification simulée (mock) tant qu'il n'y a pas de vrai Backend/JWT.
 * currentUser est la SEULE source de vérité pour le rôle actif : se
 * connecter avec un compte "Professeur" donne le rôle ET l'identité
 * (utilisée par ex. pour filtrer l'emploi du temps sur ses propres séances).
 */
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      currentUser: null,
      login: (user) => set({ isAuthenticated: true, currentUser: user }),
      logout: () => set({ isAuthenticated: false, currentUser: null }),
    }),
    { name: "erp-auth-store" }
  )
);
