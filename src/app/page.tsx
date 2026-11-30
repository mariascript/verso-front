"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { getLivrosEmAlta } from "@/features/livro/services/livroService";
import { getListas } from "@/features/livro/services/listaService";
import { getResenhas } from "@/features/livro/services/resenhaService";
import { Footer } from "@/components/layout/Footer";
import { BookGridSkeleton } from "@/features/livro/components/book-card-skeleton";
import { ReviewsAndLists } from "@/features/livro/components/reviews-and-lists";
import { TrendingBookCard } from "@/features/livro/components/trending-book-card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`${className} ${visible ? "animate-fade-in-down" : "opacity-0"}`}>
      {children}
    </div>
  );
}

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
  const resenhas = useQuery({ queryKey: ["resenhas"], queryFn: getResenhas, retry: false });
  const listas = useQuery({ queryKey: ["listas"], queryFn: getListas, retry: false });

  const carregandoLivros = livros.isPending;
  const carregandoComunidade = resenhas.isPending || listas.isPending;
  const erroLivros = livros.error;

  return (
    <>

      <main>
        <section className="hero-gradient">
          <div className="mx-auto flex max-w-[900px] flex-col items-center px-6 pb-24 pt-40 text-center lg:px-10 lg:pb-32 lg:pt-52">
            <p className="animate-fade-in-down text-xs font-medium uppercase tracking-[0.2em] text-secondary">
              Sua comunidade literária
            </p>

            <h1 className="animate-fade-in-down delay-1 mt-5 text-5xl leading-[1.05] font-bold text-primary lg:text-6xl">
              Um lugar para as histórias que você lê.
            </h1>

            <p className="animate-fade-in-down delay-2 mt-5 max-w-xl text-lg text-primary/60">
              Descubra livros, compartilhe leituras e encontre pessoas que leem com você.
            </p>

            <div className="animate-fade-in-down delay-3 mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg">
                <Link href="/cadastro">Criar conta</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/explorar">Explorar livros</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="bg-background">
          <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-10 lg:py-24">
            <SectionHeader eyebrow="Nesta semana" title="Em alta esta semana" />
            {erroLivros ? <p className="mt-8 text-sm text-destructive">Aconteceu um erro: {erroLivros.message}</p> : null}
            <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-5">
              {carregandoLivros ? (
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

        <section className="bg-background">
          <div className="mx-auto max-w-[1440px] px-6 pb-20 lg:px-10 lg:pb-24">
            <Reveal>
              <div className="relative flex flex-col items-center overflow-hidden rounded-3xl bg-primary px-6 py-16 text-center lg:px-10 lg:py-24">
                <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-secondary/25 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />

                <div className="relative flex flex-col items-center">
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-secondary">
                    Uma frase para guardar
                  </p>
                  <span aria-hidden="true" className="mt-4 font-serif text-8xl leading-none text-secondary/60">
                    “
                  </span>
                  <blockquote className="-mt-6 max-w-3xl font-serif text-4xl leading-tight text-primary-foreground lg:text-6xl">
                    Só se vê bem com o coração. O essencial é invisível aos olhos.
                  </blockquote>
                  <div className="mt-8 h-px w-12 bg-secondary" />
                  <p className="mt-6 text-sm text-primary-foreground/70">
                    Antoine de Saint-Exupéry, O Pequeno Príncipe
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="bg-surface">
          <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-10 lg:py-24">
            <SectionHeader eyebrow="Da comunidade" title="Resenhas e Listas" />
            {carregandoComunidade ? (
              <ReviewsSkeleton />
            ) : (
              <ReviewsAndLists
                reviews={resenhas.isError ? [] : (resenhas.data ?? [])}
                lists={listas.isError ? [] : (listas.data ?? [])}
              />
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}