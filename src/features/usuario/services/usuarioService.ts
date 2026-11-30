import axios from "axios";
import api, { temApi } from "@/lib/api";
import type { UsuarioLogado } from "@/features/usuario/store/authStore";

interface UsuarioLocal extends UsuarioLogado {
  senha: string;
}

const CHAVE_USUARIOS = "verso-usuarios";
const TOKEN_RECUPERACAO_LOCAL = "token-recuperacao-local";

// Necessário apenas no modo local (sem API): guarda o e-mail da etapa 1 para a redefinição.
let emailRecuperacaoPendente: string | null = null;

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
      const mensagem = (error.response.data as { message?: string } | undefined)?.message;
      if (mensagem) {
        throw new Error(mensagem);
      }
      throw new Error("Não foi possível concluir o cadastro. Verifique os dados informados.");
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

/** Confere se a sessão do servidor ainda está válida (perfis/me responde 404 para usuário sem perfil). */
export async function validarSessao(): Promise<boolean> {
  if (!temApi()) {
    return true;
  }

  try {
    await api.get("/perfis/me");
    return true;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 401) {
        return false;
      }
      if (error.response?.status === 404) {
        return true;
      }
    }
    throw error;
  }
}

export async function logoutUsuario(): Promise<void> {
  if (!temApi()) {
    return;
  }

  try {
    await api.post("/usuarios/logout");
  } catch {
    // Mesmo com erro de rede, o logout local do store deve prosseguir.
  }
}

export async function solicitarTokenRecuperacao(email: string): Promise<string> {
  if (!temApi()) {
    const encontrado = lerUsuariosLocais().find((u) => u.email === email);
    if (!encontrado) {
      throw new Error("E-mail não encontrado.");
    }
    emailRecuperacaoPendente = email;
    return TOKEN_RECUPERACAO_LOCAL;
  }

  try {
    const response = await api.post<{ token: string }>("/usuarios/recuperar-senha", {
      email,
    });
    return response.data.token;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      throw new Error("Não foi possível solicitar a recuperação de senha neste ambiente. Tente novamente mais tarde.");
    }
    throw new Error("Não foi possível solicitar a recuperação de senha.");
  }
}

export async function redefinirSenha(
  token: string,
  novaSenha: string
): Promise<void> {
  if (!temApi()) {
    if (
      token !== TOKEN_RECUPERACAO_LOCAL ||
      !emailRecuperacaoPendente
    ) {
      throw new Error("Token inválido ou expirado.");
    }

    const usuarios = lerUsuariosLocais();
    const index = usuarios.findIndex(
      (u) => u.email === emailRecuperacaoPendente
    );
    if (index === -1) {
      emailRecuperacaoPendente = null;
      throw new Error("Token inválido ou expirado.");
    }

    // Fallback local: a senha fica em texto puro no localStorage apenas sem API.
    usuarios[index].senha = novaSenha;
    gravarUsuariosLocais(usuarios);
    emailRecuperacaoPendente = null;
    return;
  }

  try {
    await api.post("/usuarios/redefinir-senha", { token, novaSenha });
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 404) {
        throw new Error("Não foi possível redefinir a senha neste ambiente. Tente novamente mais tarde.");
      }
      if (error.response?.status === 400) {
        throw new Error("Token inválido ou expirado.");
      }
    }
    throw new Error("Não foi possível redefinir a senha.");
  }
}

/** Fluxo antigo em uma etapa; mantido para compatibilidade. */
export async function recuperarSenha(dados: {
  email: string;
  novaSenha: string;
}): Promise<void> {
  const token = await solicitarTokenRecuperacao(dados.email);
  await redefinirSenha(token, dados.novaSenha);
}