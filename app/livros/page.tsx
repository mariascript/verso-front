"use client";

import { useQuery } from "@tanstack/react-query";
import { getLivros } from "@/api";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TrendingBookCard } from "@/components/trending-book-card";

export default function Livros() {
  const livros = useQuery({ queryKey: ["livros", "todos"], queryFn: getLivros });

  return (
    <>
      <SiteHeader />
      <main className="pt-18">
        <section className="bg-background">
          <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-10 lg:py-24">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-secondary">Catálogo</p>
            <h1 className="mt-3 text-4xl font-bold text-primary lg:text-5xl">Livros</h1>
            <p className="mt-3 text-sm text-primary/60">Escolha um livro para ver as informações e os comentários.</p>

            {livros.isPending ? <p className="mt-10 text-sm text-primary/60">Carregando...</p> : null}
            {livros.error ? (
              <p className="mt-10 text-sm text-primary/60">Aconteceu um erro: {livros.error.message}</p>
            ) : null}

            <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-5">
              {(livros.data ?? []).map((book) => (
                <TrendingBookCard
                  key={book.id}
                  id={book.id}
                  readers={book.readers}
                  rating={book.rating}
                  reviews={book.reviews}
                  cover={book.cover}
                />
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
