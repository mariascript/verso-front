import axios from "axios";
import api, { temApi } from "@/api/axios";

export type LivroCard = {
  id: string;
  title: string;
  author: string;
  readers: string;
  rating: string;
  reviews: string;
  cover: string;
};

const livrosEmAlta: LivroCard[] = [
  { id: "1", title: "O jardim depois da chuva", author: "Helena Prado", readers: "1,2 mil", rating: "4,5", reviews: "86", cover: "empty" },
  { id: "2", title: "Cartas que não foram enviadas", author: "Tomás Ribeiro", readers: "980", rating: "4,2", reviews: "54", cover: "sage" },
  { id: "3", title: "A última estante", author: "Lúcia Mendes", readers: "2,4 mil", rating: "4,8", reviews: "131", cover: "terracotta" },
  { id: "4", title: "Verão na rua estreita", author: "Pedro Nunes", readers: "760", rating: "4,1", reviews: "39", cover: "empty" },
  { id: "5", title: "O quarto do fundo", author: "Ana Luz", readers: "1,8 mil", rating: "4,6", reviews: "102", cover: "empty" },
  { id: "6", title: "Antes do último capítulo", author: "Clara Vasconcelos", readers: "640", rating: "3,9", reviews: "27", cover: "empty" },
];

export async function getLivrosEmAlta(): Promise<LivroCard[]> {
  if (!temApi()) {
    return livrosEmAlta;
  }

  const response = await api.get<LivroCard[]>("/api/books", { params: { sort: "trending" } });
  return response.data;
}

export async function getLivros(): Promise<LivroCard[]> {
  if (!temApi()) {
    return livrosEmAlta;
  }

  const response = await api.get<LivroCard[]>("/api/books");
  return response.data;
}

export async function getLivro(id: string): Promise<LivroCard | null> {
  if (!temApi()) {
    return livrosEmAlta.find((livro) => livro.id === id) ?? null;
  }

  try {
    const response = await api.get<LivroCard>(`/api/books/${id}`);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return null;
    }

    throw error;
  }
}
