import Link from "next/link";
import { coverClass } from "@/components/cover-class";

function ReadersIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="size-3" aria-hidden="true">
      <circle cx="9" cy="8" r="3" />
      <path d="M3 19c0-3 2.7-5 6-5s6 2 6 5" strokeLinecap="round" />
      <path d="M16 5.5a3 3 0 0 1 0 5.5M18 14c2 .8 3 2.4 3 5" strokeLinecap="round" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className="size-3 text-accent" aria-hidden="true">
      <path d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.6 1-5.8L1.6 7.7l5.8-.8L10 1.6z" />
    </svg>
  );
}

function ReviewsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="size-3" aria-hidden="true">
      <path d="M20 12a8 8 0 0 1-8 8H7l-4 3 1.2-4.5A8 8 0 1 1 20 12z" strokeLinejoin="round" />
    </svg>
  );
}

export function TrendingBookCard({
  id,
  title,
  author,
  readers,
  rating,
  reviews,
  cover,
}: {
  id: string;
  title: string;
  author: string;
  readers: string;
  rating: string;
  reviews: string;
  cover: string;
}) {
  return (
    <article className="min-w-0">
      <Link href={`/livros/${id}`} className="block">
      <div role="img" aria-label="Espaço para a capa do livro" className={`aspect-[2/3] w-full rounded-xl ${coverClass(cover)}`} />
      <h2 className="mt-3 line-clamp-2 text-sm font-semibold text-primary">{title}</h2>
      <p className="mt-1 truncate text-xs text-primary/55">{author}</p>
      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-primary/50">
        <span className="inline-flex items-center gap-1"><ReadersIcon />{readers}</span>
        <span className="inline-flex items-center gap-1"><StarIcon />{rating}</span>
        <span className="inline-flex items-center gap-1"><ReviewsIcon />{reviews}</span>
      </div>
      <span className="mt-2 block text-[11px] font-medium text-secondary">Comentários</span>
      </Link>
    </article>
  );
}