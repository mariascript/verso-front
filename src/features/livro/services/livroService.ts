import axios from "axios";
import api, { temApi } from "@/lib/api";
import type { LivroBusca, LivroCard, LivroInput } from "@/features/livro/types/livro";

const CHAVE_LIVROS = "verso-livros";

const livrosEmAlta: LivroCard[] = [
  { id: "1", title: "O jardim depois da chuva", author: "Helena Prado", readers: "1,2 mil", rating: "4,5", reviews: "86", cover: "empty", description: "Uma história sobre recomeços, memórias e tudo o que floresce depois de um dia difícil.", tags: ["Ficção", "Drama"] },
  { id: "2", title: "Cartas que não foram enviadas", author: "Tomás Ribeiro", readers: "980", rating: "4,2", reviews: "54", cover: "sage", description: "Cartas guardadas por anos aproximam duas pessoas e revelam uma história de afeto.", tags: ["Romance", "Ficção"] },
  { id: "3", title: "A última estante", author: "Lúcia Mendes", readers: "2,4 mil", rating: "4,8", reviews: "131", cover: "terracotta", description: "Em uma livraria antiga, cada livro guarda uma pista sobre o passado de seus visitantes.", tags: ["Mistério", "Ficção"] },
  { id: "4", title: "Verão na rua estreita", author: "Pedro Nunes", readers: "760", rating: "4,1", reviews: "39", cover: "empty", description: "Um verão na cidade pequena transforma a rotina de quem achava que já conhecia todos os caminhos.", tags: ["Romance", "Drama"] },
  { id: "5", title: "O quarto do fundo", author: "Ana Luz", readers: "1,8 mil", rating: "4,6", reviews: "102", cover: "empty", description: "Uma mudança de casa traz perguntas inesperadas sobre família e pertencimento.", tags: ["Suspense", "Ficção"] },
  { id: "6", title: "Antes do último capítulo", author: "Clara Vasconcelos", readers: "640", rating: "3,9", reviews: "27", cover: "empty", description: "Uma leitora revisita suas escolhas enquanto tenta terminar o livro que a acompanha há anos.", tags: ["Drama", "Literatura"] },
];

function lerLivrosLocais(): LivroCard[] {
  if (typeof window === "undefined") {
    return livrosEmAlta;
  }

  const salvo = window.localStorage.getItem(CHAVE_LIVROS);
  if (!salvo) {
    return livrosEmAlta;
  }

  try {
    const livros = JSON.parse(salvo) as LivroCard[];
    return Array.isArray(livros) ? livros : livrosEmAlta;
  } catch {
    return livrosEmAlta;
  }
}

function gravarLivrosLocais(livros: LivroCard[]) {
  window.localStorage.setItem(CHAVE_LIVROS, JSON.stringify(livros));
}

// O back devolve apenas os dados do catálogo; leitores/avaliações/resenhas são fixos na UI.
type LivroApi = Omit<
  LivroCard,
  "readers" | "rating" | "reviews" | "tags"
> &
  Partial<Pick<LivroCard, "readers" | "rating" | "reviews" | "tags">>;

function normalizarLivro(livro: LivroApi): LivroCard {
  return {
    ...livro,
    readers: livro.readers ?? "0",
    rating: livro.rating ?? "-",
    reviews: livro.reviews ?? "0",
    tags: livro.tags ?? [],
  };
}

export async function getLivrosEmAlta(): Promise<LivroCard[]> {
  if (!temApi()) {
    return lerLivrosLocais();
  }

  const response = await api.get<LivroApi[]>("/api/books");
  return response.data.map(normalizarLivro);
}

export async function getLivros(): Promise<LivroCard[]> {
  if (!temApi()) {
    return lerLivrosLocais();
  }

  const response = await api.get<LivroApi[]>("/api/books");
  return response.data.map(normalizarLivro);
}

export async function getLivro(id: string): Promise<LivroCard | null> {
  if (!temApi()) {
    return lerLivrosLocais().find((livro) => livro.id === id) ?? null;
  }

  try {
    const response = await api.get<LivroApi>(`/api/books/${encodeURIComponent(id)}`);
    return normalizarLivro(response.data);
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return null;
    }

    throw error;
  }
}

export async function criarLivro(livro: LivroInput): Promise<LivroCard> {
  if (!temApi()) {
    const novo: LivroCard = {
      ...livro,
      id: crypto.randomUUID(),
      readers: "0",
      rating: "-",
      reviews: "0",
    };
    gravarLivrosLocais([novo, ...lerLivrosLocais()]);
    return novo;
  }

  const response = await api.post<LivroApi>("/api/books", livro);
  return normalizarLivro(response.data);
}

export async function atualizarLivro(id: string, livro: LivroInput): Promise<LivroCard> {
  if (!temApi()) {
    const livros = lerLivrosLocais();
    const index = livros.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new Error("Livro não encontrado.");
    }

    const atualizado = { ...livros[index], ...livro };
    livros[index] = atualizado;
    gravarLivrosLocais(livros);
    return atualizado;
  }

  const response = await api.put<LivroApi>(`/api/books/${encodeURIComponent(id)}`, livro);
  return normalizarLivro(response.data);
}

export async function importarLivro(livro: LivroBusca): Promise<LivroCard> {
  if (!temApi()) {
    return criarLivro({
      title: livro.titulo,
      author: livro.autor,
      cover: livro.capa ?? "empty",
      description: livro.descricao ?? "",
      tags: livro.categorias ?? [],
    });
  }

  const response = await api.post<LivroApi>("/api/books/importar", {
    idExterno: livro.idExterno,
    titulo: livro.titulo,
    autor: livro.autor,
    descricao: livro.descricao ?? "",
    capa: livro.capa ?? "",
    categorias: livro.categorias ?? [],
    isbn: livro.isbn ?? [],
    anoPublicacao: livro.anoPublicacao ?? null,
  });
  return normalizarLivro(response.data);
}

export async function excluirLivro(id: string): Promise<void> {
  if (!temApi()) {
    const livros = lerLivrosLocais();
    if (!livros.some((livro) => livro.id === id)) {
      throw new Error("Livro não encontrado.");
    }

    gravarLivrosLocais(livros.filter((livro) => livro.id !== id));
    return;
  }

  await api.delete(`/api/books/${encodeURIComponent(id)}`);
}

export async function buscarLivros(q: string, signal?: AbortSignal): Promise<LivroBusca[]> {
  const response = await api.get<LivroBusca[]>("/api/integracoes/open-library", {
    params: { q },
    signal,
    timeout: 15000,
  });
  return response.data;
}
