import api, { temApi } from "@/lib/api";
import { getLivros } from "@/features/livro/services/livroService";
import type { Tag } from "@/features/tag/types/tag";

type TagApi = {
  id?: string | number;
  nome: string;
};

export async function getTags(): Promise<Tag[]> {
  if (temApi()) {
    try {
      const response = await api.get<TagApi[]>("/tags");
      return response.data
        .map((tag) => ({ name: tag.nome }))
        .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
    } catch {
      // Se a API não responder, o filtro continua funcionando com as tags dos livros.
    }
  }

  const livros = await getLivros();
  const nomes = [...new Set(livros.flatMap((livro) => livro.tags ?? []))];

  return nomes
    .sort((a, b) => a.localeCompare(b, "pt-BR"))
    .map((name) => ({ name }));
}
