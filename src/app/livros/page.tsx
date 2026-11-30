"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { criarLivro, getLivros } from "@/features/livro/services/livroService";
import { Footer } from "@/components/layout/Footer";
import { BookGridSkeleton } from "@/features/livro/components/book-card-skeleton";
import { LivroForm } from "@/features/livro/components/livro-form";
import { TrendingBookCard } from "@/features/livro/components/trending-book-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Livros() {
  const queryClient = useQueryClient();
  const [criando, setCriando] = useState(false);
  const livros = useQuery({ queryKey: ["livros", "todos"], queryFn: getLivros });
  const criar = useMutation({
    mutationFn: criarLivro,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["livros"] });
      setCriando(false);
    },
  });

  return (
    <>
      <main className="pt-18">
        <section className="bg-background">
          <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-10 lg:py-24">
            <p className="animate-fade-in-down text-xs font-medium uppercase tracking-[0.2em] text-secondary">Catálogo</p>
            <h1 className="mt-3 animate-fade-in-down text-4xl font-bold text-primary delay-1 lg:text-5xl">Livros</h1>
            <p className="mt-3 animate-fade-in-down text-sm text-primary/60 delay-2">Escolha um livro para ver as informações e os comentários.</p>

            <div className="mt-8">
              {criando ? (
                <LivroForm
                  onSubmit={(input) => criar.mutate(input)}
                  onCancel={() => {
                    setCriando(false);
                    criar.reset();
                  }}
                  isPending={criar.isPending}
                  error={criar.error?.message}
                />
              ) : (
                <Button
                  type="button"
                  onClick={() => {
                    criar.reset();
                    setCriando(true);
                  }}
                >
                  + Cadastrar livro
                </Button>
              )}
            </div>

            {livros.error ? (
              <p className="mt-10 text-sm text-destructive">Aconteceu um erro: {livros.error.message}</p>
            ) : null}

            <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-5">
              {livros.isPending ? (
                <BookGridSkeleton />
              ) : (
                (livros.data ?? []).map((book) => (
                  <TrendingBookCard
                    key={book.id}
                    id={book.id}
                    title={book.title}
                    author={book.author}
                    readers={book.readers}
                    rating={book.rating}
                    reviews={book.reviews}
                    cover={book.cover}
                  />
                ))
              )}
              {!livros.isPending && !livros.error && (livros.data ?? []).length === 0 ? (
                <Card className="col-span-full">
                  <CardContent className="text-sm text-muted-foreground">
                    Ainda não há livros no catálogo. Cadastre o primeiro para começar.
                  </CardContent>
                </Card>
              ) : null}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
