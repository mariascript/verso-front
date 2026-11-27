"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { atualizarLivro, excluirLivro, getLivro } from "@/features/livro/services/livroService";
import { coverClass } from "@/features/livro/utils/cover-class";
import { ComentariosDoLivro } from "@/features/comentario/components/comentarios-do-livro";
import { LivroForm } from "@/features/livro/components/livro-form";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export function LivroComComentarios({ bookId }: { bookId: string }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [editando, setEditando] = useState(false);
  const livro = useQuery({
    queryKey: ["livro", bookId],
    queryFn: () => getLivro(bookId),
  });
  const atualizar = useMutation({
    mutationFn: (input: Parameters<typeof atualizarLivro>[1]) => atualizarLivro(bookId, input),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["livro", bookId] }),
        queryClient.invalidateQueries({ queryKey: ["livros"] }),
      ]);
      setEditando(false);
    },
  });
  const excluir = useMutation({
    mutationFn: () => excluirLivro(bookId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["livros"] });
      router.push("/livros");
    },
  });

  return (
    <div className="mx-auto max-w-3xl px-6 py-16 lg:px-10">
      <Button asChild variant="link" size="sm" className="h-auto px-0">
        <Link href="/livros">← Livros</Link>
      </Button>

      {livro.isPending ? (
        <div className="mt-10 flex gap-6" aria-hidden="true">
          <Skeleton className="aspect-[2/3] w-28 shrink-0 rounded-xl sm:w-36" />
          <div className="flex-1 space-y-4">
            <Skeleton className="h-3 w-32" />
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        </div>
      ) : null}
      {livro.error ? (
        <p className="mt-10 text-sm text-destructive">Aconteceu um erro: {livro.error.message}</p>
      ) : null}
      {livro.data === null ? <p className="mt-10 text-sm text-muted-foreground">Livro não encontrado.</p> : null}

      {livro.data ? (
        <>
          {editando ? (
            <div className="mt-8">
              <LivroForm
                livro={livro.data}
                onSubmit={(input) => atualizar.mutate(input)}
                onCancel={() => {
                  setEditando(false);
                  atualizar.reset();
                }}
                isPending={atualizar.isPending}
                error={atualizar.error?.message}
              />
            </div>
          ) : (
            <>
              <div className="mt-8 flex gap-6">
                <div
                  role="img"
                  aria-label={`Capa de ${livro.data.title}`}
                  className={`aspect-[2/3] w-28 shrink-0 rounded-xl sm:w-36 ${coverClass(livro.data.cover)}`}
                />
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-secondary">{livro.data.author}</p>
                  <h1 className="mt-3 font-serif text-4xl text-primary">{livro.data.title}</h1>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {livro.data.readers} leitores · nota {livro.data.rating} · {livro.data.reviews} resenhas
                  </p>
                  {livro.data.tags?.length ? (
                    <ul aria-label="Tags do livro" className="mt-4 flex flex-wrap gap-2">
                      {livro.data.tags.map((tag) => (
                        <li key={tag}>
                          <Badge variant="secondary" className="bg-secondary/15 text-secondary">
                            {tag}
                          </Badge>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>

              {livro.data.description ? (
                <p className="mt-8 whitespace-pre-line text-sm leading-7 text-primary/70">{livro.data.description}</p>
              ) : null}

              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  variant="outline"
                  onClick={() => {
                    atualizar.reset();
                    setEditando(true);
                  }}
                >
                  Editar livro
                </Button>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" disabled={excluir.isPending}>
                      {excluir.isPending ? "Excluindo..." : "Excluir livro"}
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Excluir este livro?</AlertDialogTitle>
                      <AlertDialogDescription>
                        O livro será removido do catálogo e não poderá ser recuperado.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancelar</AlertDialogCancel>
                      <AlertDialogAction variant="destructive" onClick={() => excluir.mutate()}>
                        Excluir
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
              {excluir.error ? (
                <p role="alert" className="mt-3 text-sm text-destructive">
                  Não foi possível excluir o livro: {excluir.error.message}
                </p>
              ) : null}
            </>
          )}
          <ComentariosDoLivro bookId={bookId} />
        </>
      ) : null}
    </div>
  );
}
