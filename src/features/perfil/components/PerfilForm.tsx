
"use client";

import { useState, type FormEvent } from "react";
import { Camera, Trash2 } from "lucide-react";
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
  const [erroLocal, setErroLocal] = useState("");
  const [imagemCarregada, setImagemCarregada] = useState("");
  const [imagemInvalida, setImagemInvalida] = useState("");

  const url = avatar.trim();

  const iniciais = nomeExibicao
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((parte) => parte.charAt(0))
    .join("")
    .toUpperCase();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErroLocal("");

    if (!nomeExibicao.trim()) {
      setErroLocal("Informe seu nome de exibição.");
      return;
    }

    if (bio.length > 500) {
      setErroLocal("A biografia deve ter até 500 caracteres.");
      return;
    }

    if (url) {
      try {
        const endereco = new URL(url);

        if (!["http:", "https:"].includes(endereco.protocol)) {
          throw new Error();
        }
      } catch {
        setErroLocal("Informe uma URL de imagem válida.");
        return;
      }

      if (url.length > 2048) {
        setErroLocal("O endereço da imagem é muito longo.");
        return;
      }

      if (imagemCarregada !== url) {
        setErroLocal(
          "Aguarde o carregamento da foto ou utilize outro endereço de imagem."
        );
        return;
      }
    }

    onSalvar({
      nomeExibicao: nomeExibicao.trim(),
      bio: bio.trim(),
      avatar: url,
    });
  }

  function removerFoto() {
    setAvatar("");
    setImagemCarregada("");
    setImagemInvalida("");
    setErroLocal("");
  }

  return (
    <section className="rounded-3xl border border-border bg-surface p-5 font-sans shadow-sm sm:p-8">
      <header className="mb-6">
        <h2 className="text-xl font-semibold text-primary">
          Editar perfil
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Personalize sua identidade no Verso.
        </p>
      </header>

      <form
        onSubmit={handleSubmit}
        className="space-y-6"
      >
        {/* Foto de perfil */}
        <div className="space-y-3">
          <Label htmlFor="avatar">
            Foto de perfil
          </Label>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Avatar className="size-24 shrink-0 border-4 border-muted bg-muted">
              <AvatarImage
                key={url}
                src={url || undefined}
                alt="Pré-visualização da foto de perfil"
                className="object-cover"
                onLoadingStatusChange={(status) => {
                  if (status === "loaded") {
                    setImagemCarregada(url);
                    setImagemInvalida("");
                  }

                  if (status === "error") {
                    setImagemInvalida(url);
                    setImagemCarregada("");
                  }
                }}
              />

              <AvatarFallback className="bg-muted text-2xl font-semibold text-primary">
                {iniciais || <Camera className="size-7" />}
              </AvatarFallback>
            </Avatar>

            <div className="min-w-0 flex-1 space-y-2">
              <Input
                id="avatar"
                type="url"
                value={avatar}
                maxLength={2048}
                placeholder="https://exemplo.com/foto.jpg"
                disabled={salvando}
                onChange={(event) => {
                  setAvatar(event.target.value);
                  setImagemCarregada("");
                  setImagemInvalida("");
                  setErroLocal("");
                }}
              />

              <p className="text-xs leading-relaxed text-muted-foreground">
                Cole o endereço direto de uma imagem pública.
                Links de páginas do Pinterest não funcionam.
              </p>

              {url && imagemInvalida === url && (
                <p className="text-xs text-destructive">
                  Não foi possível carregar a imagem.
                  Verifique o endereço informado.
                </p>
              )}

              {url && imagemCarregada === url && (
                <p className="text-xs text-primary">
                  Imagem carregada com sucesso.
                </p>
              )}

              {avatar && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  disabled={salvando}
                  onClick={removerFoto}
                  className="px-0 text-destructive hover:text-destructive"
                >
                  <Trash2 className="size-4" />
                  Remover foto
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Nome de exibição */}
        <div className="space-y-2">
          <Label htmlFor="nomeExibicao">
            Nome de exibição
          </Label>

          <Input
            id="nomeExibicao"
            value={nomeExibicao}
            disabled={salvando}
            maxLength={255}
            required
            onChange={(event) =>
              setNomeExibicao(event.target.value)
            }
            placeholder="Como deseja ser chamado?"
          />
        </div>

        {/* Biografia */}
        <div className="space-y-2">
          <Label htmlFor="bio">
            Biografia
          </Label>

          <Textarea
            id="bio"
            value={bio}
            maxLength={500}
            disabled={salvando}
            onChange={(event) =>
              setBio(event.target.value)
            }
            placeholder="Conte um pouco sobre você..."
            className="min-h-28 resize-y"
          />

          <p className="text-right text-xs text-muted-foreground">
            {bio.length}/500 caracteres
          </p>
        </div>

        {/* Mensagens de erro */}
        {(erroLocal || erro) && (
          <p
            role="alert"
            className="rounded-xl bg-destructive/5 p-3 text-sm text-destructive"
          >
            {erroLocal || erro}
          </p>
        )}

        {/* Botões */}
        <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end">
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
            disabled={salvando}
            className="rounded-full"
          >
            {salvando
              ? "Salvando..."
              : "Salvar alterações"}
          </Button>
        </div>
      </form>
    </section>
  );
}
