import { Heart, Star } from "lucide-react";
import { coverClass, ehUrlCapa } from "@/features/livro/utils/cover-class";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useVersoStore } from "@/store/verso-store";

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

function iniciais(nome: string) {
  return nome
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0])
    .join("")
    .toUpperCase();
}

export function ReviewsAndLists({ reviews, lists }: { reviews: Review[]; lists: ReadingList[] }) {
  const ocultarListas = useVersoStore((state) => state.ocultarListas);
  const alternarListas = useVersoStore((state) => state.alternarListas);

  return (
    <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-12">
      <div className="min-w-0">
        <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-secondary">Resenhas</h3>
        <div className="space-y-4">
          {reviews.length === 0 ? (
            <p className="text-sm text-muted-foreground">Ainda não há resenhas para mostrar.</p>
          ) : null}
          {reviews.map((review) => (
            <Card key={review.id} size="sm">
              <CardContent>
                <div className="flex items-center gap-2.5">
                  <Avatar className="size-7">
                    <AvatarFallback className="bg-secondary/20 text-[10px] font-medium text-primary">
                      {iniciais(review.authorName)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium text-primary">{review.authorName}</span>
                  <Badge
                    variant="secondary"
                    className="ml-auto gap-0.5 bg-secondary/15 text-secondary"
                    aria-label={`${review.rating} estrelas`}
                  >
                    {Array.from({ length: review.rating }, (_, index) => (
                      <Star key={index} className="size-3 fill-accent text-accent" aria-hidden="true" />
                    ))}
                  </Badge>
                </div>
                <p className="mt-3 text-sm leading-6 text-primary/70">{review.body}</p>
                <div className="mt-4 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Heart className="size-3.5" aria-hidden="true" />
                  {review.likeCount} curtidas
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="min-w-0">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">Listas</h3>
          <Button variant="link" size="sm" onClick={alternarListas} className="h-auto px-0">
            {ocultarListas ? "Mostrar listas" : "Ocultar listas"}
          </Button>
        </div>
        {ocultarListas ? null : (
          <div className="space-y-4">
            {lists.length === 0 ? (
              <p className="text-sm text-muted-foreground">Ainda não há listas para mostrar.</p>
            ) : null}
            {lists.map((list) => (
              <Card key={list.id} size="sm">
                <CardContent className="flex items-center gap-4">
                  <div className="flex shrink-0 -space-x-3">
                    {list.covers.map((cover, index) => (
                      ehUrlCapa(cover) ? (
                        // eslint-disable-next-line @next/next/no-img-element -- capas vêm de URLs externas (Open Library).
                        <img
                          key={`${list.id}-${index}`}
                          src={cover}
                          alt=""
                          aria-hidden="true"
                          className="size-10 rounded-md border-2 border-surface object-cover"
                        />
                      ) : (
                        <span
                          key={`${list.id}-${index}`}
                          aria-hidden="true"
                          className={`size-10 rounded-md border-2 border-surface ${coverClass(cover)}`}
                        />
                      )
                    ))}
                  </div>
                  <div className="min-w-0">
                    <h4 className="truncate text-sm font-semibold text-primary">{list.title}</h4>
                    <p className="mt-0.5 text-xs text-muted-foreground">{list.bookCount} livros</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
