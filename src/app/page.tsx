"use client";

import { useQuery } from "@tanstack/react-query";
import { getLivrosEmAlta } from "@/features/livro/services/livroService";
import { getListas } from "@/features/livro/services/listaService";
import { getResenhas } from "@/features/livro/services/resenhaService";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { BookGridSkeleton } from "@/features/livro/components/book-card-skeleton";
import { BookShowcase } from "@/features/livro/components/book-showcase";
import { ReviewsAndLists } from "@/features/livro/components/reviews-and-lists";
import { TrendingBookCard } from "@/features/livro/components/trending-book-card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";

function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="flex items-end justify-between gap-6">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-secondary">{eyebrow}</p>
        <h2 className="mt-3 text-4xl leading-tight font-bold text-primary lg:text-5xl">{title}</h2>
      </div>
      <Button asChild variant="link" size="sm" className="h-auto shrink-0 px-0">
        <a href="#">Ver todos →</a>
      </Button>
    </div>
  );
}

function ReviewsSkeleton() {
  return (
    <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-12" aria-hidden="true">
      <div className="space-y-4">
        <Skeleton className="h-3 w-24" />
        {[0, 1].map((item) => (
          <Skeleton key={item} className="h-28 rounded-2xl" />
        ))}
      </div>
      <div className="space-y-4">
        <Skeleton className="h-3 w-24" />
        {[0, 1].map((item) => (
          <Skeleton key={item} className="h-20 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const livros = useQuery({ queryKey: ["livros"], queryFn: getLivrosEmAlta });
  const resenhas = useQuery({ queryKey: ["resenhas"], queryFn: getResenhas });
  const listas = useQuery({ queryKey: ["listas"], queryFn: getListas });

  const carregando = livros.isPending || resenhas.isPending || listas.isPending;
  const erro = livros.error || resenhas.error || listas.error;

  return (
    <>
      <Navbar />

      <main className="pt-18">
        <section className="bg-surface">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-14 px-6 py-24 lg:grid-cols-2 lg:items-center lg:gap-24 lg:px-10 lg:py-32">
            <div className="pb-4 lg:pb-8">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-secondary">
                Sua comunidade literária
              </p>
              <h1 className="mt-5 text-5xl leading-[1.05] font-bold text-primary lg:text-6xl">
                Um lugar para as histórias que você lê.
              </h1>
              <p className="mt-5 text-lg text-primary/60">
                Descubra livros, compartilhe leituras e encontre pessoas que leem com você.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link href="/cadastro">Criar conta</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/explorar">Explorar livros</Link>
                </Button>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <BookShowcase />
            </div>
          </div>
        </section>

        <section className="bg-background">
          <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-10 lg:py-24">
            <SectionHeader eyebrow="Nesta semana" title="Em alta esta semana" />
            {erro ? <p className="mt-8 text-sm text-destructive">Aconteceu um erro: {erro.message}</p> : null}
            <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-5">
              {carregando ? (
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
            </div>
          </div>
        </section>

        <section className="bg-surface">
          <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-10 lg:py-24">
            <SectionHeader eyebrow="Da comunidade" title="Resenhas e Listas" />
            {carregando ? (
              <ReviewsSkeleton />
            ) : (
              <ReviewsAndLists reviews={resenhas.data ?? []} lists={listas.data ?? []} />
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
