"use client";

import { TagBadge } from "@/features/tag/components/TagBadge";
import type { Tag } from "@/features/tag/types/tag";

export function TagFilter({
  tags,
  selecionada,
  onSelecionar,
}: {
  tags: Tag[];
  selecionada: string | null;
  onSelecionar: (nome: string | null) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por tag">
      <button
        type="button"
        className="cursor-pointer rounded-full"
        onClick={() => onSelecionar(null)}
        aria-pressed={selecionada === null}
      >
        <TagBadge name="Todas" active={selecionada === null} />
      </button>
      {tags.map((tag) => {
        const ativa = selecionada === tag.name;

        return (
          <button
            key={tag.name}
            type="button"
            className="cursor-pointer rounded-full"
            onClick={() => onSelecionar(ativa ? null : tag.name)}
            aria-pressed={ativa}
          >
            <TagBadge name={tag.name} active={ativa} />
          </button>
        );
      })}
    </div>
  );
}
