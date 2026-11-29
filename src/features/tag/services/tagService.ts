import { getLivros } from "@/features/livro/services/livroService";
import type { Tag } from "@/features/tag/types/tag";

export async function getTags(): Promise<Tag[]> {
  const livros = await getLivros();
  const nomes = [...new Set(livros.flatMap((livro) => livro.tags ?? []))];

  return nomes
    .sort((a, b) => a.localeCompare(b, "pt-BR"))
    .map((name) => ({ name }));
}
