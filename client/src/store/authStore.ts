import { create } from "zustand";

export type UserRole = "CLIENT" | "WORKER";

export interface AuthUser {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
  area: string;
}

interface AuthState {
  user: AuthUser | null;
  setUser: (user: AuthUser | null) => void;
  clearUser: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  clearUser: () => set({ user: null })
}));
