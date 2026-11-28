
"use client";

import { Pencil, BookOpen } from "lucide-react";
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
  onEditar: () => void;
}

export function PerfilCard({
  perfil,
  email,
  onEditar,
}: PerfilCardProps) {
  const nome =
    perfil?.nomeExibicao || email.split("@")[0];

  const iniciais = nome
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((parte) => parte.charAt(0))
    .join("")
    .toUpperCase();

  return (
    <section className="overflow-hidden rounded-3xl border border-primary/10 bg-surface">
      <div className="relative h-32 overflow-hidden bg-secondary/25 sm:h-44">
        <div className="absolute -right-12 -top-24 h-64 w-64 rounded-full bg-secondary/20" />
        <div className="absolute -bottom-32 left-10 h-64 w-64 rounded-full bg-secondary/20" />
        <div className="absolute -bottom-20 right-20 h-48 w-48 rounded-full bg-accent/20" />

        <BookOpen
          className="absolute right-8 top-8 h-16 w-16 rotate-12 text-primary/10"
          aria-hidden="true"
        />
      </div>

      <div className="relative px-6 pb-8 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Avatar className="-mt-12 h-24 w-24 border-4 border-white sm:-mt-16 sm:h-32 sm:w-32">
            <AvatarImage
              src={perfil?.avatar || undefined}
              alt={`Foto de perfil de ${nome}`}
            />

            <AvatarFallback className="bg-secondary/20 text-3xl font-semibold text-primary">
              {iniciais}
            </AvatarFallback>
          </Avatar>

          <Button
            type="button"
            onClick={onEditar}
            className="rounded-full"
          >
            <Pencil className="mr-2 h-4 w-4" />
            Editar perfil
          </Button>
        </div>

        <div className="mt-5">
          <h2 className="break-words text-2xl font-bold text-primary sm:text-3xl">
            {nome}
          </h2>

          <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-relaxed text-primary/70">
            {perfil?.bio?.trim() ||
              "Conte um pouco sobre você e sua paixão pela leitura."}
          </p>
        </div>

        <div className="mt-6 flex items-center gap-2 border-t border-primary/10 pt-5">
          <BookOpen
            className="h-4 w-4 text-secondary"
            aria-hidden="true"
          />

          <span className="text-sm text-primary/60">
            Minha jornada literária
          </span>
        </div>
      </div>
    </section>
  );
}
