"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import type { LivroCard, LivroInput } from "@/api/livros";

const fieldClassName =
  "w-full rounded-2xl border border-primary/10 bg-background px-4 py-3 text-sm text-primary outline-none transition focus:border-secondary";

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
    <form onSubmit={salvar} className="space-y-4 rounded-3xl border border-primary/10 bg-surface p-5 sm:p-7">
      <div>
        <h2 className="text-xl font-semibold text-primary">{livro ? "Editar livro" : "Cadastrar livro"}</h2>
        <p className="mt-1 text-sm text-primary/55">Preencha as informações para o catálogo.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-medium text-primary">
          Título
          <input
            required
            maxLength={160}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className={fieldClassName}
            placeholder="Título do livro"
          />
        </label>
        <label className="space-y-2 text-sm font-medium text-primary">
          Autor(a)
          <input
            required
            maxLength={120}
            value={author}
            onChange={(event) => setAuthor(event.target.value)}
            className={fieldClassName}
            placeholder="Nome do(a) autor(a)"
          />
        </label>
      </div>

      <label className="block space-y-2 text-sm font-medium text-primary">
        Descrição
        <textarea
          maxLength={1000}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          rows={3}
          className={fieldClassName}
          placeholder="Sobre o que é este livro?"
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-medium text-primary">
          Estilo da capa
          <select value={cover} onChange={(event) => setCover(event.target.value)} className={fieldClassName}>
            <option value="empty">Lavanda clara</option>
            <option value="mist">Lavanda suave</option>
            <option value="sage">Verde sálvia</option>
            <option value="terracotta">Terracota</option>
          </select>
        </label>
        <label className="space-y-2 text-sm font-medium text-primary">
          Tags
          <input
            value={tags}
            onChange={(event) => setTags(event.target.value)}
            className={fieldClassName}
            placeholder="Ficção, Romance"
            aria-describedby="livro-tags-ajuda"
          />
          <span id="livro-tags-ajuda" className="block text-xs font-normal text-primary/50">
            Separe por vírgulas. A gestão das tags é feita na área correspondente.
          </span>
        </label>
      </div>

      {error ? <p role="alert" className="text-sm text-red-700">{error}</p> : null}

      <div className="flex flex-wrap gap-3 pt-1">
        <button
          type="submit"
          disabled={isPending}
          className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-surface transition-colors hover:bg-secondary disabled:cursor-wait disabled:opacity-60"
        >
          {isPending ? "Salvando..." : livro ? "Salvar alterações" : "Cadastrar livro"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          disabled={isPending}
          className="rounded-full border border-primary/15 px-5 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-background disabled:opacity-60"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}
