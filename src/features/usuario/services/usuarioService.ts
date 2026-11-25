import axios from "axios";
import api, { temApi } from "@/lib/api";
import type { UsuarioLogado } from "@/features/usuario/store/authStore";

interface UsuarioLocal extends UsuarioLogado {
  senha: string;
}

const CHAVE_USUARIOS = "verso-usuarios";

function lerUsuariosLocais(): UsuarioLocal[] {
  if (typeof window === "undefined") return [];
  const salvo = window.localStorage.getItem(CHAVE_USUARIOS);
  if (!salvo) return [];
  try {
    const lista = JSON.parse(salvo) as UsuarioLocal[];
    return Array.isArray(lista) ? lista : [];
  } catch {
    return [];
  }
}

function gravarUsuariosLocais(usuarios: UsuarioLocal[]) {
  window.localStorage.setItem(CHAVE_USUARIOS, JSON.stringify(usuarios));
}

export async function cadastrarUsuario(dados: {
  email: string;
  senha: string;
}): Promise<UsuarioLogado> {
  if (!temApi()) {
    const usuarios = lerUsuariosLocais();
    if (usuarios.some((u) => u.email === dados.email)) {
      throw new Error("E-mail já cadastrado.");
    }
    const novo: UsuarioLocal = {
      id: Date.now(),
      email: dados.email,
      senha: dados.senha,
      dataCriacao: new Date().toISOString(),
    };
    gravarUsuariosLocais([...usuarios, novo]);
    return { id: novo.id, email: novo.email, dataCriacao: novo.dataCriacao };
  }

  try {
    const response = await api.post<UsuarioLogado>("/usuarios", dados);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 400) {
      throw new Error("E-mail já cadastrado.");
    }
    throw new Error("Não foi possível concluir o cadastro.");
  }
}

export async function loginUsuario(dados: {
  email: string;
  senha: string;
}): Promise<UsuarioLogado> {
  if (!temApi()) {
    const encontrado = lerUsuariosLocais().find(
      (u) => u.email === dados.email && u.senha === dados.senha
    );
    if (!encontrado) {
      throw new Error("E-mail ou senha inválidos.");
    }
    return {
      id: encontrado.id,
      email: encontrado.email,
      dataCriacao: encontrado.dataCriacao,
    };
  }

  try {
    const response = await api.post<UsuarioLogado>("/usuarios/login", dados);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      throw new Error("E-mail ou senha inválidos.");
    }
    throw new Error("Erro ao tentar entrar. Tente novamente.");
  }
}

export async function recuperarSenha(dados: {
  email: string;
  novaSenha: string;
}): Promise<void> {
  if (!temApi()) {
    const usuarios = lerUsuariosLocais();
    const index = usuarios.findIndex((u) => u.email === dados.email);
    if (index === -1) {
      throw new Error("E-mail não encontrado.");
    }
    usuarios[index].senha = dados.novaSenha;
    gravarUsuariosLocais(usuarios);
    return;
  }

  try {
    await api.post("/usuarios/recuperar-senha", dados);
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      throw new Error("E-mail não encontrado.");
    }
    throw new Error("Não foi possível redefinir a senha.");
  }
}