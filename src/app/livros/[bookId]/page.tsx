import { Suspense } from "react";
import { LivroComComentarios } from "@/components/livro-com-comentarios";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Skeleton } from "@/components/ui/skeleton";

async function Conteudo({ params }: { params: Promise<{ bookId: string }> }) {
  const { bookId } = await params;

  return <LivroComComentarios bookId={bookId} />;
}

function CarregandoLivro() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 lg:px-10" aria-hidden="true">
      <Skeleton className="h-4 w-20" />
      <div className="mt-8 flex gap-6">
        <Skeleton className="aspect-[2/3] w-28 shrink-0 rounded-xl sm:w-36" />
        <div className="flex-1 space-y-4">
          <Skeleton className="h-3 w-32" />
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-4 w-2/3" />
          <div className="flex gap-2 pt-2">
            <Skeleton className="h-6 w-16 rounded-full" />
            <Skeleton className="h-6 w-20 rounded-full" />
          </div>
        </div>
      </div>
      <Skeleton className="mt-10 h-20 rounded-2xl" />
    </div>
  );
}

export default function PaginaDoLivro({ params }: PageProps<"/livros/[bookId]">) {
  return (
    <>
      <Suspense fallback={<div className="fixed inset-x-0 top-0 z-50 h-18 bg-surface" aria-hidden="true" />}>
        <SiteHeader />
      </Suspense>
      <main className="pt-18">
        <section className="bg-background">
          <Suspense fallback={<CarregandoLivro />}>
            <Conteudo params={params} />
          </Suspense>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
