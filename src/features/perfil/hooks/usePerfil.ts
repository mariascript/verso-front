"use client";

import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { useAuthStore } from "@/features/usuario/store/authStore";

import {
  getMeuPerfil,
  salvarMeuPerfil,
  excluirMeuPerfil,
} from "@/features/perfil/services/perfilService";

import type { PerfilInput } from "@/features/perfil/types/perfil";

export function usePerfil() {
  const usuario = useAuthStore((state) => state.usuario);
  const queryClient = useQueryClient();

  const queryKey = ["perfil", usuario?.id];

  const perfil = useQuery({
    queryKey,
    queryFn: () => {
      if (!usuario) {
        throw new Error("Usuário não autenticado.");
      }

      return getMeuPerfil(usuario);
    },
    enabled: Boolean(usuario),
  });

  const salvar = useMutation({
    mutationFn: (dados: PerfilInput) => {
      if (!usuario) {
        throw new Error("Usuário não autenticado.");
      }

      return salvarMeuPerfil(usuario, dados);
    },
    onSuccess: (dados) => {
      queryClient.setQueryData(queryKey, dados);
    },
  });

  const excluir = useMutation({
    mutationFn: () => {
      if (!usuario) {
        throw new Error("Usuário não autenticado.");
      }

      return excluirMeuPerfil(usuario);
    },
    onSuccess: () => {
      queryClient.setQueryData(queryKey, null);
    },
  });

  return {
    usuario,
    perfil,
    salvar,
    excluir,
  };
}