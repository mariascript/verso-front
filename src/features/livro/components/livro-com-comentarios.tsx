"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { atualizarLivro, criarLivro, excluirLivro, getLivro, getLivros } from "@/features/livro/services/livroService";
import { coverClass, ehUrlCapa } from "@/features/livro/utils/cover-class";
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
import { useAuthStore } from "@/features/usuario/store/authStore";

export function LivroComComentarios({ bookId }: { bookId: string }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [authPronta, setAuthPronta] = useState(() => useAuthStore.persist.hasHydrated());
  const [editando, setEditando] = useState(false);
  const [registrando, setRegistrando] = useState(false);
  const [mensagem, setMensagem] = useState("");
  const livro = useQuery({
    queryKey: ["livro", bookId],
    queryFn: () => getLivro(bookId),
  });

  useEffect(() => useAuthStore.persist.onFinishHydration(() => setAuthPronta(true)), []);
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
  const registrar = useMutation({
    mutationFn: async (input: Parameters<typeof criarLivro>[0]) => {
      const livros = await queryClient.fetchQuery({ queryKey: ["livros", "todos"], queryFn: getLivros });
      const existe = livros.some(
        (item) =>
          item.id === bookId ||
          (item.title.trim().toLocaleLowerCase("pt-BR") === input.title.trim().toLocaleLowerCase("pt-BR") &&
            item.author.trim().toLocaleLowerCase("pt-BR") === input.author.trim().toLocaleLowerCase("pt-BR")),
      );
      if (existe) return null;
      return criarLivro(input);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["livros"] });
      setRegistrando(false);
      setMensagem("Leitura registrada com sucesso.");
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
                {ehUrlCapa(livro.data.cover) ? (
                  // eslint-disable-next-line @next/next/no-img-element -- capas vêm de URLs externas (Open Library).
                  <img
                    src={livro.data.cover}
                    alt={`Capa de ${livro.data.title}`}
                    className="aspect-[2/3] w-28 shrink-0 rounded-xl object-cover sm:w-36"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={`Capa de ${livro.data.title}`}
                    className={`aspect-[2/3] w-28 shrink-0 rounded-xl sm:w-36 ${coverClass(livro.data.cover)}`}
                  />
                )}
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-secondary">{livro.data.author}</p>
                  <h1 className="mt-3 font-serif text-4xl text-primary">{livro.data.title}</h1>
                  {(() => {
                    const partes: string[] = [];
                    if (livro.data.readers && livro.data.readers !== "0") partes.push(`${livro.data.readers} leitores`);
                    if (livro.data.rating && livro.data.rating !== "-" && livro.data.rating !== "0") partes.push(`nota ${livro.data.rating}`);
                    if (livro.data.reviews && livro.data.reviews !== "0") partes.push(`${livro.data.reviews} resenhas`);
                    if (partes.length === 0) return null;
                    return <p className="mt-3 text-sm text-muted-foreground">{partes.join(" · ")}</p>;
                  })()}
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
                  type="button"
                  variant="outline"
                  disabled={!authPronta}
                  onClick={() => {
                    const usuarioAtual = useAuthStore.getState().usuario;
                    if (!usuarioAtual) {
                      router.push("/login");
                      return;
                    }
                    setMensagem("");
                    registrar.reset();
                    setRegistrando((atual) => !atual);
                  }}
                >
                  Registrar leitura
                </Button>
                <Button
                  type="button"
                  disabled={!authPronta}
                  onClick={() => {
                    const usuarioAtual = useAuthStore.getState().usuario;
                    if (!usuarioAtual) {
                      router.push("/login");
                      return;
                    }
                  }}
                >
                  Quero ler
                </Button>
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
              {mensagem ? <p role="status" className="mt-3 text-sm text-primary">{mensagem}</p> : null}
              {registrando ? (
                <div className="mt-6">
                  <LivroForm
                    livro={livro.data}
                    mode="registrar"
                    onSubmit={(input) => registrar.mutate(input)}
                    onCancel={() => {
                      setRegistrando(false);
                      registrar.reset();
                    }}
                    isPending={registrar.isPending}
                    error={registrar.error?.message}
                  />
                </div>
              ) : null}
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
