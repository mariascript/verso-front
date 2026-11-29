"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useBuscaLivros } from "@/features/livro/hooks/useBuscaLivros";
import type { LivroBusca } from "@/features/livro/types/livro";

function Capa({ livro }: { livro: LivroBusca }) {
  if (livro.capa) {
    return (
      <img
        src={livro.capa}
        alt={`Capa de ${livro.titulo}`}
        className="size-11 shrink-0 rounded-md object-cover"
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex size-11 shrink-0 items-center justify-center rounded-md bg-muted text-sm font-medium text-muted-foreground"
    >
      {livro.titulo.charAt(0).toUpperCase()}
    </div>
  );
}

export function LivroBusca() {
  const [texto, setTexto] = useState("");
  const { livros, isCarregando, erro } = useBuscaLivros(texto);

  return (
    <div className="relative hidden w-56 lg:block">
      <label className="flex h-9 items-center gap-2 rounded-full border border-primary/10 bg-background px-3 text-primary/50 transition-colors focus-within:border-secondary">
        <Search className="size-4 shrink-0" aria-hidden="true" />
        <Input
          type="search"
          placeholder="Buscar livros"
          value={texto}
          onChange={(evento) => setTexto(evento.target.value)}
          className="h-8 border-0 bg-transparent px-0 text-sm shadow-none focus-visible:ring-0"
        />
        <Badge
          variant="outline"
          className="h-5 shrink-0 border-primary/10 bg-surface px-1.5 text-[10px] leading-none text-primary/50"
        >
          ⌘ K
        </Badge>
      </label>

      {texto.trim().length >= 2 ? (
        <Card className="absolute left-0 top-full z-10 mt-2 w-80 gap-0 bg-surface p-2 shadow-lg [--card-spacing:0]">
          {erro ? (
            <p role="alert" className="px-1 py-2 text-sm text-destructive">
              Não foi possível buscar livros. Tente novamente.
            </p>
          ) : isCarregando ? (
            <p className="px-1 py-2 text-sm text-muted-foreground">Buscando...</p>
          ) : livros.length === 0 ? (
            <p className="px-1 py-2 text-sm text-muted-foreground">Nenhum livro encontrado</p>
          ) : (
            <ul className="max-h-80 space-y-1 overflow-y-auto">
              {livros.map((livro) => (
                <li
                  key={livro.idExterno}
                  className="flex items-center gap-3 rounded-lg p-1.5 hover:bg-muted/60"
                >
                  <Capa livro={livro} />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-primary">{livro.titulo}</p>
                    <p className="truncate text-xs text-muted-foreground">{livro.autor}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      ) : null}
    </div>
  );
}
