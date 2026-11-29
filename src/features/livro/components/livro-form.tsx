"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import type { LivroCard, LivroInput } from "@/features/livro/types/livro";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const fieldClassName =
  "h-11 w-full rounded-2xl border-primary/10 bg-background px-4 text-sm placeholder:text-primary/40";

type LivroFormMode = "cadastrar" | "editar" | "registrar";

export function LivroForm({
  livro,
  mode,
  onSubmit,
  onCancel,
  isPending,
  error,
}: {
  livro?: LivroCard;
  mode?: LivroFormMode;
  onSubmit: (input: LivroInput) => void;
  onCancel: () => void;
  isPending: boolean;
  error?: string;
}) {
  const modo: LivroFormMode = mode ?? (livro ? "editar" : "cadastrar");
  const [title, setTitle] = useState(livro?.title ?? "");
  const [author, setAuthor] = useState(livro?.author ?? "");
  const cover = livro?.cover || "empty";
  const [description, setDescription] = useState(livro?.description ?? "");
  const [tags, setTags] = useState((livro?.tags ?? []).join(", "));

  function salvar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit({
      title: title.trim(),
      author: author.trim(),
      cover,
      description: description.trim(),
      tags: [...new Set(tags.split(",").map((tag) => tag.trim()).filter(Boolean))],
    });
  }

  const titulo =
    modo === "registrar" ? "Registrar leitura" : modo === "editar" ? "Editar livro" : "Cadastrar livro";
  const descricao =
    modo === "registrar"
      ? "Confirme as informações do livro para registrar sua leitura."
      : "Preencha as informações para o catálogo.";
  const textoBotao =
    isPending ? "Salvando..." : modo === "registrar" ? "Registrar leitura" : modo === "editar" ? "Salvar alterações" : "Cadastrar livro";

  return (
    <Card className="[--card-spacing:1.25rem] sm:[--card-spacing:1.75rem]">
      <form onSubmit={salvar} className="space-y-4 px-(--card-spacing)">
        <CardHeader className="px-0 pt-0">
          <CardTitle className="text-xl font-semibold">{titulo}</CardTitle>
          <CardDescription className="text-primary/55">{descricao}</CardDescription>
        </CardHeader>

        <div className="grid gap-4 sm:grid-cols-2">
          <Label className="flex-col items-start gap-2">
            Título
            <Input
              required
              maxLength={160}
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className={fieldClassName}
              placeholder="Título do livro"
            />
          </Label>
          <Label className="flex-col items-start gap-2">
            Autor(a)
            <Input
              required
              maxLength={120}
              value={author}
              onChange={(event) => setAuthor(event.target.value)}
              className={fieldClassName}
              placeholder="Nome do(a) autor(a)"
            />
          </Label>
        </div>

        <Label className="flex-col items-start gap-2">
          Descrição
          <Textarea
            maxLength={1000}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows={3}
            className="min-h-24 rounded-2xl border-primary/10 bg-background px-4 py-3 text-sm placeholder:text-primary/40"
            placeholder="Sobre o que é este livro?"
          />
        </Label>

        <Label className="flex-col items-start gap-2">
          Tags
          <Input
            value={tags}
            onChange={(event) => setTags(event.target.value)}
            className={fieldClassName}
            placeholder="Ficção, Romance"
            aria-describedby="livro-tags-ajuda"
          />
          <span id="livro-tags-ajuda" className="block text-xs font-normal text-muted-foreground">
            Separe por vírgulas. A gestão das tags é feita na área correspondente.
          </span>
        </Label>

        {error ? <p role="alert" className="text-sm text-destructive">{error}</p> : null}

        <div className="flex flex-wrap gap-3 pt-1">
          <Button type="submit" disabled={isPending}>
            {textoBotao}
          </Button>
          <Button type="button" variant="outline" onClick={onCancel} disabled={isPending}>
            Cancelar
          </Button>
        </div>
      </form>
    </Card>
  );
}
