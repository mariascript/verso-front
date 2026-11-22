import { Suspense } from "react";
import { LivroComComentarios } from "@/components/livro-com-comentarios";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

async function Conteudo({ params }: { params: Promise<{ bookId: string }> }) {
  const { bookId } = await params;

  return <LivroComComentarios bookId={bookId} />;
}

export default function PaginaDoLivro({ params }: PageProps<"/livros/[bookId]">) {
  return (
    <>
      <SiteHeader />
      <main className="pt-18">
        <section className="bg-background">
          <Suspense fallback={<p className="mx-auto max-w-3xl px-6 py-16 text-sm text-primary/60">Carregando...</p>}>
            <Conteudo params={params} />
          </Suspense>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
