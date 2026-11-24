import { coverClass } from "@/features/livro/utils/cover-class";
import { Badge } from "@/components/ui/badge";

const covers = ["empty", "sage", "terracotta", "mist"] as const;

export function BookShowcase() {
  return (
    <div className="w-full max-w-xl">
      <div className="flex items-end justify-center lg:justify-end">
        {covers.map((cover, index) => (
          <div
            key={cover + index}
            role="img"
            aria-label="Espaço para capa de livro"
            style={{ zIndex: covers.length - index }}
            className={`relative aspect-[2/3] w-1/4 rounded-xl border-4 border-surface shadow-sm ${coverClass(cover)} ${
              index > 0 ? "-ml-5" : ""
            } ${index % 2 === 1 ? "mb-6" : ""}`}
          />
        ))}
      </div>

      <div className="mt-8 flex justify-center lg:justify-end">
        <Badge
          variant="outline"
          className="h-auto gap-2 rounded-full border-primary/10 bg-surface px-4 py-2 text-xs font-medium text-secondary shadow-sm"
        >
          <span className="size-1.5 rounded-full bg-accent" />
          Avaliações, listas e resenhas da comunidade
        </Badge>
      </div>
    </div>
  );
}
