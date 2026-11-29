"use client";

import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { BookGridSkeleton } from "@/features/livro/components/book-card-skeleton";
import { TrendingBookCard } from "@/features/livro/components/trending-book-card";
import { getLivros } from "@/features/livro/services/livroService";
import { TagFilter } from "@/features/tag/components/TagFilter";
import { getTags } from "@/features/tag/services/tagService";

function ExplorarConteudo({ q }: { q: string }) {
  const [busca, setBusca] = useState(q);
  const [tag, setTag] = useState<string | null>(null);
  const livros = useQuery({ queryKey: ["livros", "todos"], queryFn: getLivros });
  const tags = useQuery({ queryKey: ["tags"], queryFn: getTags });

  const filtrados = useMemo(() => {
    const termo = busca.trim().toLocaleLowerCase("pt-BR");

    return (livros.data ?? []).filter((livro) => {
      const bateTag = !tag || (livro.tags ?? []).includes(tag);
      const bateBusca =
        !termo ||
        livro.title.toLocaleLowerCase("pt-BR").includes(termo) ||
        livro.author.toLocaleLowerCase("pt-BR").includes(termo);

      return bateTag && bateBusca;
    });
  }, [busca, livros.data, tag]);

  return (
    <>
      <main className="pt-18">
        <section className="bg-background">
          <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-10 lg:py-24">
            <p className="animate-fade-in-down text-xs font-medium uppercase tracking-[0.2em] text-secondary">Descobrir</p>
            <h1 className="mt-3 animate-fade-in-down text-4xl font-bold text-primary delay-1 lg:text-5xl">Explorar</h1>
            <p className="mt-3 animate-fade-in-down text-sm text-primary/60 delay-2">
              Busque por título ou autor e filtre pelas tags dos livros.
            </p>

            <div className="mt-8 max-w-md">
              <Input
                type="search"
                value={busca}
                onChange={(event) => setBusca(event.target.value)}
                placeholder="Buscar por título ou autor"
                aria-label="Buscar por título ou autor"
                className="h-11 rounded-full border-primary/10 bg-surface px-4"
              />
            </div>

            <div className="mt-6">
              <TagFilter tags={tags.data ?? []} selecionada={tag} onSelecionar={setTag} />
            </div>

            {livros.error ? (
              <p className="mt-10 text-sm text-destructive">Aconteceu um erro: {livros.error.message}</p>
            ) : null}

            <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-5">
              {livros.isPending ? (
                <BookGridSkeleton />
              ) : (
                filtrados.map((book) => (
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
              {!livros.isPending && !livros.error && filtrados.length === 0 ? (
                <Card className="col-span-full">
                  <CardContent className="text-sm text-muted-foreground">
                    Nenhum livro encontrado com essa busca.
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

function ExplorarComParametro() {
  const params = useSearchParams();
  const q = params.get("q") ?? "";

  return <ExplorarConteudo key={q} q={q} />;
}

export default function Explorar() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background pt-18" aria-hidden="true" />}>
      <ExplorarComParametro />
    </Suspense>
  );
}
