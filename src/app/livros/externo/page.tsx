import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { Skeleton } from "@/components/ui/skeleton";
import { LivroExterno } from "@/features/livro/components/livro-externo";

export default function LivroExternoPage() {
  return (
    <>
      <main className="pt-18">
        <section className="bg-background">
          <Suspense
            fallback={
              <div className="mx-auto max-w-5xl px-6 py-16 lg:px-10" aria-hidden="true">
                <Skeleton className="h-4 w-24" />
                <div className="mt-8 flex gap-6">
                  <Skeleton className="aspect-[2/3] w-28 shrink-0 rounded-xl sm:w-36" />
                  <div className="flex-1 space-y-4">
                    <Skeleton className="h-3 w-32" />
                    <Skeleton className="h-10 w-3/4" />
                    <Skeleton className="h-20 rounded-xl" />
                  </div>
                </div>
              </div>
            }
          >
            <LivroExterno />
          </Suspense>
        </section>
      </main>
      <Footer />
    </>
  );
}
