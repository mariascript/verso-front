"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { getLivro } from "@/api";
import { ComentariosDoLivro } from "@/components/comentarios-do-livro";
import { coverClass } from "@/components/cover-class";

export function LivroComComentarios({ bookId }: { bookId: string }) {
  const livro = useQuery({
    queryKey: ["livro", bookId],
    queryFn: () => getLivro(bookId),
  });

  return (
    <div className="mx-auto max-w-3xl px-6 py-16 lg:px-10">
      <Link href="/livros" className="text-sm font-medium text-secondary transition-colors hover:text-primary">
        ← Livros
      </Link>

      {livro.isPending ? <p className="mt-10 text-sm text-primary/60">Carregando...</p> : null}
      {livro.error ? (
        <p className="mt-10 text-sm text-primary/60">Aconteceu um erro: {livro.error.message}</p>
      ) : null}
      {livro.data === null ? <p className="mt-10 text-sm text-primary/60">Livro não encontrado.</p> : null}

      {livro.data ? (
        <>
          <div className="mt-8 flex gap-6">
            <div
              role="img"
              aria-label="Capa do livro"
              className={`aspect-[2/3] w-28 shrink-0 rounded-xl sm:w-36 ${coverClass(livro.data.cover)}`}
            />
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-secondary">{livro.data.author}</p>
              <h1 className="mt-3 text-4xl font-bold text-primary">{livro.data.title}</h1>
              <p className="mt-3 text-sm text-primary/60">
                {livro.data.readers} leitores · nota {livro.data.rating} · {livro.data.reviews} resenhas
              </p>
            </div>
          </div>
          <ComentariosDoLivro bookId={bookId} />
        </>
      ) : null}
    </div>
  );
}
