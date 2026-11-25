import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface UsuarioLogado {
  id: number;
  email: string;
  dataCriacao: string;
}

interface AuthState {
  usuario: UsuarioLogado | null;
  setUsuario: (usuario: UsuarioLogado) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      usuario: null,
      setUsuario: (usuario) => set({ usuario }),
      logout: () => set({ usuario: null }),
    }),
    {
      name: "verso-auth-storage",
    }
  )
);