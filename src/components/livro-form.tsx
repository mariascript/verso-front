"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import type { LivroCard, LivroInput } from "@/features/livro/types/livro";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const fieldClassName =
  "h-11 w-full rounded-2xl border-primary/10 bg-background px-4 text-sm placeholder:text-primary/40";

export function LivroForm({
  livro,
  onSubmit,
  onCancel,
  isPending,
  error,
}: {
  livro?: LivroCard;
  onSubmit: (input: LivroInput) => void;
  onCancel: () => void;
  isPending: boolean;
  error?: string;
}) {
  const [title, setTitle] = useState(livro?.title ?? "");
  const [author, setAuthor] = useState(livro?.author ?? "");
  const [cover, setCover] = useState(livro?.cover ?? "empty");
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

  return (
    <Card className="[--card-spacing:1.25rem] sm:[--card-spacing:1.75rem]">
      <form onSubmit={salvar} className="space-y-4 px-(--card-spacing)">
        <CardHeader className="px-0 pt-0">
          <CardTitle className="text-xl font-semibold">{livro ? "Editar livro" : "Cadastrar livro"}</CardTitle>
          <CardDescription className="text-primary/55">Preencha as informações para o catálogo.</CardDescription>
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

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="livro-capa">Estilo da capa</Label>
            <Select value={cover} onValueChange={setCover}>
              <SelectTrigger id="livro-capa" className={fieldClassName}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="empty">Lavanda clara</SelectItem>
                <SelectItem value="mist">Lavanda suave</SelectItem>
                <SelectItem value="sage">Verde sálvia</SelectItem>
                <SelectItem value="terracotta">Terracota</SelectItem>
              </SelectContent>
            </Select>
          </div>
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
        </div>

        {error ? <p role="alert" className="text-sm text-destructive">{error}</p> : null}

        <div className="flex flex-wrap gap-3 pt-1">
          <Button type="submit" disabled={isPending}>
            {isPending ? "Salvando..." : livro ? "Salvar alterações" : "Cadastrar livro"}
          </Button>
          <Button type="button" variant="outline" onClick={onCancel} disabled={isPending}>
            Cancelar
          </Button>
        </div>
      </form>
    </Card>
  );
}
