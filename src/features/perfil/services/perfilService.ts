import axios from "axios";
import api, { temApi } from "@/lib/api";
import type { Perfil, PerfilInput } from "@/features/perfil/types/perfil";
import type { UsuarioLogado } from "@/features/usuario/store/authStore";

const CHAVE_PERFIS = "verso-perfis";

function lerPerfisLocais(): Perfil[] {
  if (typeof window === "undefined") return [];

  const salvo = window.localStorage.getItem(CHAVE_PERFIS);

  if (!salvo) return [];

  try {
    const perfis = JSON.parse(salvo) as Perfil[];
    return Array.isArray(perfis) ? perfis : [];
  } catch {
    return [];
  }
}

function gravarPerfisLocais(perfis: Perfil[]) {
  window.localStorage.setItem(
    CHAVE_PERFIS,
    JSON.stringify(perfis)
  );
}

export async function getMeuPerfil(
  usuario: UsuarioLogado
): Promise<Perfil | null> {
  if (!temApi()) {
    return (
      lerPerfisLocais().find(
        (perfil) => perfil.usuarioId === usuario.id
      ) ?? null
    );
  }

  try {
    const response = await api.get<Perfil>("/perfis/me");
    return response.data;
  } catch (error) {
    if (
      axios.isAxiosError(error) &&
      (error.response?.status === 401 || error.response?.status === 404)
    ) {
      return null;
    }

    throw error;
  }
}

export async function salvarMeuPerfil(
  usuario: UsuarioLogado,
  dados: PerfilInput
): Promise<Perfil> {
  if (!temApi()) {
    const perfis = lerPerfisLocais();

    const existente = perfis.find(
      (perfil) => perfil.usuarioId === usuario.id
    );

    const atualizado: Perfil = {
      id: existente?.id ?? Date.now(),
      usuarioId: usuario.id,
      ...dados,
    };

    gravarPerfisLocais([
      ...perfis.filter(
        (perfil) => perfil.usuarioId !== usuario.id
      ),
      atualizado,
    ]);

    return atualizado;
  }

  const response = await api.put<Perfil>(
    "/perfis/me",
    dados
  );

  return response.data;
}

export async function excluirMeuPerfil(
  usuario: UsuarioLogado
): Promise<void> {
  if (!temApi()) {
    gravarPerfisLocais(
      lerPerfisLocais().filter(
        (perfil) => perfil.usuarioId !== usuario.id
      )
    );

    return;
  }

  await api.delete("/perfis/me");
}