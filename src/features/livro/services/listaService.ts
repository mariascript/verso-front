import api, { temApi } from "@/lib/api";

type ListaResposta = {
  id: string;
  title: string;
  bookCount: number;
  covers: string[];
};

const listas: ListaResposta[] = [
  {
    id: "list-rainy",
    title: "Livros para ler numa tarde chuvosa",
    bookCount: 12,
    covers: ["mist", "sage", "terracotta"],
  },
  {
    id: "list-favorites",
    title: "Favoritos da comunidade",
    bookCount: 28,
    covers: ["mist", "sage", "terracotta"],
  },
  {
    id: "list-first",
    title: "Primeiras leituras do ano",
    bookCount: 9,
    covers: ["mist", "sage", "terracotta"],
  },
];

export async function getListas(): Promise<ListaResposta[]> {
  if (!temApi()) {
    return listas;
  }

  const response = await api.get<ListaResposta[]>("/api/lists");
  return response.data;
}
