import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type VersoState = {
  ocultarListas: boolean;
  alternarListas: () => void;
};

export const useVersoStore = create<VersoState>()(
  persist(
    (set) => ({
      ocultarListas: false,
      alternarListas: () => set((state) => ({ ocultarListas: !state.ocultarListas })),
    }),
    {
      name: "verso-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
