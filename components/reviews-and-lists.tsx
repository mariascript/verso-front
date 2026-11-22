import { coverClass } from "@/components/cover-class";
import { useVersoStore } from "@/zustand";

function StarIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className="size-3 text-accent" aria-hidden="true">
      <path d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.6 1-5.8L1.6 7.7l5.8-.8L10 1.6z" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="size-3.5" aria-hidden="true">
      <path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 0 0-7.1 7.1L12 21l8.8-8.3a5 5 0 0 0 0-7.1z" strokeLinejoin="round" />
    </svg>
  );
}

type Review = {
  id: string;
  authorName: string;
  body: string;
  rating: number;
  likeCount: number;
};

type ReadingList = {
  id: string;
  title: string;
  bookCount: number;
  covers: string[];
};

export function ReviewsAndLists({ reviews, lists }: { reviews: Review[]; lists: ReadingList[] }) {
  const ocultarListas = useVersoStore((state) => state.ocultarListas);
  const alternarListas = useVersoStore((state) => state.alternarListas);

  return (
    <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-12">
      <div>
        <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-secondary">Resenhas</h3>
        <div className="space-y-4">
          {reviews.map((review) => (
            <article key={review.id} className="rounded-2xl border border-primary/10 bg-surface p-5">
              <div className="flex items-center gap-2.5">
                <span className="size-7 shrink-0 rounded-full bg-secondary/60" aria-hidden="true" />
                <span className="text-sm font-medium text-primary">{review.authorName}</span>
                <span className="ml-auto flex gap-0.5" aria-label={`${review.rating} estrelas`}>
                  {Array.from({ length: review.rating }, (_, index) => (
                    <StarIcon key={index} />
                  ))}
                </span>
              </div>
              <p className="mt-3 text-sm leading-6 text-primary/70">{review.body}</p>
              <div className="mt-4 inline-flex items-center gap-1.5 text-xs text-primary/50">
                <HeartIcon />
                {review.likeCount} curtidas
              </div>
            </article>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-5 flex items-center justify-between gap-4">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">Listas</h3>
          <button type="button" onClick={alternarListas} className="text-sm font-medium text-secondary transition-colors hover:text-primary">
            {ocultarListas ? "Mostrar listas" : "Ocultar listas"}
          </button>
        </div>
        {ocultarListas ? null : (
          <div className="space-y-4">
            {lists.map((list) => (
              <article key={list.id} className="flex items-center gap-4 rounded-2xl border border-primary/10 bg-surface p-4">
                <div className="flex shrink-0 -space-x-3">
                  {list.covers.map((cover, index) => (
                    <span key={`${list.id}-${index}`} aria-hidden="true" className={`size-10 rounded-md border-2 border-surface ${coverClass(cover)}`} />
                  ))}
                </div>
                <div className="min-w-0">
                  <h4 className="truncate text-sm font-semibold text-primary">{list.title}</h4>
                  <p className="mt-0.5 text-xs text-primary/50">{list.bookCount} livros</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}