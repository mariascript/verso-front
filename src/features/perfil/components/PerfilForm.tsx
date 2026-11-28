
"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Avatar,
  AvatarImage,
  AvatarFallback,
} from "@/components/ui/avatar";

import type {
  Perfil,
  PerfilInput,
} from "@/features/perfil/types/perfil";

interface PerfilFormProps {
  perfil: Perfil | null;
  email: string;
  onSalvar: (dados: PerfilInput) => void;
  onCancelar: () => void;
  salvando: boolean;
  erro?: string;
}

export function PerfilForm({
  perfil,
  email,
  onSalvar,
  onCancelar,
  salvando,
  erro,
}: PerfilFormProps) {
  const [nomeExibicao, setNomeExibicao] = useState(
    perfil?.nomeExibicao || email.split("@")[0]
  );

  const [bio, setBio] = useState(perfil?.bio || "");
  const [avatar, setAvatar] = useState(perfil?.avatar || "");

  const iniciais = nomeExibicao
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((parte) => parte.charAt(0))
    .join("")
    .toUpperCase();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!nomeExibicao.trim() || salvando) return;

    onSalvar({
      nomeExibicao: nomeExibicao.trim(),
      bio: bio.trim(),
      avatar: avatar.trim(),
    });
  }

  return (
    <section className="rounded-3xl border border-primary/10 bg-surface p-6 sm:p-8">
      <h2 className="text-2xl font-bold text-primary">
        Editar perfil
      </h2>

      <p className="mt-2 text-sm text-primary/60">
        Personalize seu perfil e compartilhe um pouco
        sobre você.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div className="flex flex-col items-center gap-2">
          <Avatar className="h-24 w-24">
            <AvatarImage
              src={avatar || undefined}
              alt="Prévia da foto de perfil"
            />

            <AvatarFallback className="bg-secondary/20 text-2xl font-semibold text-primary">
              {iniciais || "?"}
            </AvatarFallback>
          </Avatar>

          <span className="text-xs text-primary/60">
            Foto de perfil
          </span>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="nomeExibicao">
            Nome de exibição
          </Label>

          <Input
            id="nomeExibicao"
            value={nomeExibicao}
            onChange={(e) => setNomeExibicao(e.target.value)}
            placeholder="Como deseja ser chamado?"
            required
            disabled={salvando}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="bio">Biografia</Label>

          <Textarea
            id="bio"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Conte um pouco sobre você..."
            rows={4}
            disabled={salvando}
            className="resize-none"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="avatar">
            URL da foto de perfil
          </Label>

          <Input
            id="avatar"
            type="url"
            value={avatar}
            onChange={(e) => setAvatar(e.target.value)}
            placeholder="https://..."
            disabled={salvando}
          />

          <p className="text-xs text-primary/50">
            Adicione o endereço de uma imagem.
          </p>
        </div>

        {erro && (
          <p role="alert" className="text-sm text-destructive">
            {erro}
          </p>
        )}

        <div className="flex flex-wrap justify-end gap-3 border-t border-primary/10 pt-5">
          <Button
            type="button"
            variant="outline"
            onClick={onCancelar}
            disabled={salvando}
            className="rounded-full"
          >
            Cancelar
          </Button>

          <Button
            type="submit"
            disabled={salvando || !nomeExibicao.trim()}
            className="rounded-full"
          >
            {salvando ? "Salvando..." : "Salvar alterações"}
          </Button>
        </div>
      </form>
    </section>
  );
}
