
"use client";

import { Pencil, BookOpen, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Avatar,
  AvatarImage,
  AvatarFallback,
} from "@/components/ui/avatar";
import type { Perfil } from "@/features/perfil/types/perfil";

interface PerfilCardProps {
  perfil: Perfil | null;
  email: string;
  dataCriacao?: string;
  onEditar: () => void;
}

export function PerfilCard({
  perfil,
  email,
  dataCriacao,
  onEditar,
}: PerfilCardProps) {
  const identificacao = email.split("@")[0];
  const nome = perfil?.nomeExibicao || identificacao;

  const iniciais = nome
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((parte) => parte.charAt(0))
    .join("")
    .toUpperCase();

  const dataIngresso = dataCriacao
    ? new Date(dataCriacao)
    : null;

  const ingresso =
    dataIngresso && !Number.isNaN(dataIngresso.getTime())
      ? dataIngresso.toLocaleDateString("pt-BR", {
          month: "long",
          year: "numeric",
        })
      : null;

  return (
    <section className="overflow-hidden rounded-3xl border border-border bg-surface font-sans shadow-sm">

      {/* Banner */}
      <div className="relative h-32 overflow-hidden bg-linear-to-r from-muted to-secondary/50 sm:h-44 md:h-48">
        <div
          className="absolute -right-16 -top-32 h-80 w-80 rounded-full bg-surface/15"
          aria-hidden="true"
        />

        <div
          className="absolute -bottom-40 right-20 h-72 w-72 rounded-full bg-surface/15"
          aria-hidden="true"
        />
      </div>

      {/* Informações do perfil */}
      <div className="relative px-5 pb-6 sm:px-8 sm:pb-8">

        {/* Avatar e botão de edição */}
        <div className="flex flex-wrap items-end justify-between gap-3">
          <Avatar className="-mt-12 size-24 shrink-0 border-4 border-surface bg-muted shadow-sm sm:-mt-16 sm:size-32">
            <AvatarImage
              src={perfil?.avatar || undefined}
              alt={`Foto de perfil de ${nome}`}
              className="object-cover"
            />

            <AvatarFallback className="bg-muted font-sans text-3xl font-semibold text-primary sm:text-4xl">
              {iniciais}
            </AvatarFallback>
          </Avatar>

          <Button
            type="button"
            variant="outline"
            onClick={onEditar}
            className="rounded-full border-primary/20 px-4 font-sans font-medium text-primary hover:bg-muted sm:px-6"
          >
            <Pencil
              className="size-4"
              aria-hidden="true"
            />
            Editar perfil
          </Button>
        </div>

        {/* Nome e identificação */}
        <div className="mt-5">
          <h2 className="break-words font-sans text-2xl font-semibold text-primary sm:text-3xl">
            {nome}
          </h2>

          <p className="mt-1 break-all text-sm font-normal text-muted-foreground">
            @{identificacao}
          </p>
        </div>

        {/* Biografia */}
        <p className="mt-4 whitespace-pre-wrap break-words text-sm font-normal leading-relaxed text-primary/80">
          {perfil?.bio?.trim() ||
            "Conte um pouco sobre você e sua paixão pela leitura."}
        </p>

        {/* Data de ingresso */}
        {ingresso && (
          <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
            <CalendarDays
              className="size-4 shrink-0 text-secondary"
              aria-hidden="true"
            />

            <span>No Verso desde {ingresso}</span>
          </div>
        )}

        {/* Rodapé do card */}
        <div className="mt-6 flex items-center gap-2 border-t border-border pt-5">
          <BookOpen
            className="size-4 text-secondary"
            aria-hidden="true"
          />

          <span className="text-sm text-muted-foreground">
            Minha jornada literária
          </span>
        </div>

      </div>
    </section>
  );
}

