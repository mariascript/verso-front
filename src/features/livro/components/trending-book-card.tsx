import Link from "next/link";
import { MessageCircle, Star, Users } from "lucide-react";
import { coverClass, ehUrlCapa } from "@/features/livro/utils/cover-class";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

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
    <Card className="h-full gap-0 border-0 bg-transparent p-0 shadow-none ring-0 [--card-spacing:0] transition-all hover:-translate-y-1 hover:shadow-lg">
      <Link href={`/livros/${id}`} className="block h-full">
        <CardContent className="p-0">
          {ehUrlCapa(cover) ? (
            // eslint-disable-next-line @next/next/no-img-element -- capas vêm de URLs externas (Open Library).
            <img
              src={cover}
              alt={`Capa de ${title}`}
              className="aspect-[2/3] w-full rounded-xl object-cover"
            />
          ) : (
            <div
              role="img"
              aria-label="Espaço para a capa do livro"
              className={`aspect-[2/3] w-full rounded-xl ${coverClass(cover)}`}
            />
          )}
          <h2 className="mt-3 line-clamp-2 font-serif text-sm text-primary">{title}</h2>
          <p className="mt-1 truncate text-xs text-muted-foreground">{author}</p>
          {(() => {
            const temLeitores = readers && readers !== "0";
            const temNota = rating && rating !== "-" && rating !== "0";
            const temResenhas = reviews && reviews !== "0";
            if (!temLeitores && !temNota && !temResenhas) return null;
            return (
              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
                {temLeitores ? (
                  <span className="inline-flex items-center gap-1">
                    <Users className="size-3" aria-hidden="true" />
                    {readers}
                  </span>
                ) : null}
                {temNota ? (
                  <span className="inline-flex items-center gap-1">
                    <Star className="size-3 fill-accent text-accent" aria-hidden="true" />
                    {rating}
                  </span>
                ) : null}
                {temResenhas ? (
                  <span className="inline-flex items-center gap-1">
                    <MessageCircle className="size-3" aria-hidden="true" />
                    {reviews}
                  </span>
                ) : null}
              </div>
            );
          })()}
          <Badge variant="secondary" className="mt-3 h-auto px-2.5 py-1 text-[11px]">
            Comentários
          </Badge>
        </CardContent>
      </Link>
    </Card>
  );
}
