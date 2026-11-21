const reviews = [
  {
    name: "Marina",
    text: "Uma leitura que fica na cabeça muito depois da última página.",
    likes: 24,
  },
  {
    name: "Lucas",
    text: "Personagens tão reais que parece que a gente esteve lá também.",
    likes: 18,
  },
  {
    name: "Bianca",
    text: "Delicado, triste e bonito do jeito certo. Recomendo demais.",
    likes: 31,
  },
];

const lists = [
  { title: "Livros para ler numa tarde chuvosa", books: 12 },
  { title: "Favoritos da comunidade", books: 28 },
  { title: "Primeiras leituras do ano", books: 9 },
];

const listCovers = ["bg-primary/10", "bg-[#a7b8a9]", "bg-[#c87a58]"];

function StarIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className="size-3 text-accent" aria-hidden="true">
      <path d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.6 1-5.8L1.6 7.7l5.8-.8L10 1.6z" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      className="size-3.5"
      aria-hidden="true"
    >
      <path
        d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 0 0-7.1 7.1L12 21l8.8-8.3a5 5 0 0 0 0-7.1z"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ReviewsAndLists() {
  return (
    <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-12">
      <div>
        <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
          Resenhas
        </h3>
        <div className="space-y-4">
          {reviews.map((review) => (
            <article
              key={review.name}
              className="rounded-2xl border border-primary/10 bg-surface p-5"
            >
              <div className="flex items-center gap-2.5">
                <span className="size-7 shrink-0 rounded-full bg-secondary/60" aria-hidden="true" />
                <span className="text-sm font-medium text-primary">{review.name}</span>
                <span className="ml-auto flex gap-0.5" aria-label="5 estrelas">
                  {Array.from({ length: 5 }, (_, index) => (
                    <StarIcon key={index} />
                  ))}
                </span>
              </div>
              <p className="mt-3 text-sm leading-6 text-primary/70">{review.text}</p>
              <div className="mt-4 inline-flex items-center gap-1.5 text-xs text-primary/50">
                <HeartIcon />
                {review.likes} curtidas
              </div>
            </article>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
          Listas
        </h3>
        <div className="space-y-4">
          {lists.map((list) => (
            <article
              key={list.title}
              className="flex items-center gap-4 rounded-2xl border border-primary/10 bg-surface p-4"
            >
              <div className="flex shrink-0 -space-x-3">
                {listCovers.map((cover, index) => (
                  <span
                    key={index}
                    aria-hidden="true"
                    className={`size-10 rounded-md border-2 border-surface ${cover}`}
                  />
                ))}
              </div>
              <div className="min-w-0">
                <h4 className="truncate text-sm font-semibold text-primary">{list.title}</h4>
                <p className="mt-0.5 text-xs text-primary/50">{list.books} livros</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
