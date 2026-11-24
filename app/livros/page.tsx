"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { criarLivro, getLivros } from "@/api";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TrendingBookCard } from "@/components/trending-book-card";
import { LivroForm } from "@/components/livro-form";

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
      <SiteHeader />
      <main className="pt-18">
        <section className="bg-background">
          <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-10 lg:py-24">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-secondary">Catálogo</p>
            <h1 className="mt-3 text-4xl font-bold text-primary lg:text-5xl">Livros</h1>
            <p className="mt-3 text-sm text-primary/60">Escolha um livro para ver as informações e os comentários.</p>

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
                <button
                  type="button"
                  onClick={() => {
                    criar.reset();
                    setCriando(true);
                  }}
                  className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-surface transition-colors hover:bg-secondary"
                >
                  + Cadastrar livro
                </button>
              )}
            </div>

            {livros.isPending ? <p className="mt-10 text-sm text-primary/60">Carregando...</p> : null}
            {livros.error ? (
              <p className="mt-10 text-sm text-primary/60">Aconteceu um erro: {livros.error.message}</p>
            ) : null}

            <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-5">
              {(livros.data ?? []).map((book) => (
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
              ))}
              {!livros.isPending && !livros.error && (livros.data ?? []).length === 0 ? (
                <p className="mt-10 rounded-2xl border border-primary/10 bg-surface p-6 text-sm text-primary/60">
                  Ainda não há livros no catálogo. Cadastre o primeiro para começar.
                </p>
              ) : null}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
