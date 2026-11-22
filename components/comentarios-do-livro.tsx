"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addComentario, deleteComentario, editComentario, getComentarios } from "@/api";
import { useState } from "react";

export function ComentariosDoLivro({ bookId }: { bookId: string }) {
  const queryClient = useQueryClient();
  const [authorName, setAuthorName] = useState("");
  const [body, setBody] = useState("");
  const [erro, setErro] = useState("");
  const [editandoId, setEditandoId] = useState<string | null>(null);
  const [textoEditado, setTextoEditado] = useState("");
  const [excluindoId, setExcluindoId] = useState<string | null>(null);

  const comentarios = useQuery({
    queryKey: ["comentarios", bookId],
    queryFn: () => getComentarios(bookId),
  });

  function atualizar() {
    queryClient.invalidateQueries({ queryKey: ["comentarios", bookId] });
  }

  const adicionar = useMutation({
    mutationFn: () => addComentario(bookId, { authorName, body }),
    onSuccess: () => {
      setAuthorName("");
      setBody("");
      setErro("");
      atualizar();
    },
  });

  const editar = useMutation({
    mutationFn: () => editComentario(editandoId ?? "", textoEditado),
    onSuccess: () => {
      setEditandoId(null);
      setTextoEditado("");
      atualizar();
    },
  });

  const excluir = useMutation({
    mutationFn: deleteComentario,
    onSuccess: atualizar,
  });

  function publicar(event: React.FormEvent) {
    event.preventDefault();
    if (!authorName.trim() || !body.trim()) {
      setErro("Preencha seu nome e o comentário.");
      return;
    }

    adicionar.mutate();
  }

  function salvarEdicao(event: React.FormEvent) {
    event.preventDefault();
    if (!textoEditado.trim()) {
      setErro("Escreva o comentário.");
      return;
    }

    editar.mutate();
  }

  return (
    <section className="mt-14">
      <h2 className="text-3xl font-bold text-primary">Comentários</h2>
      <p className="mt-2 text-sm text-primary/60">Conte o que você achou desta leitura.</p>

      <form onSubmit={publicar} className="mt-6 space-y-3 rounded-2xl border border-primary/10 bg-surface p-5">
        <input
          value={authorName}
          onChange={(event) => setAuthorName(event.target.value)}
          placeholder="Seu nome"
          className="w-full rounded-full bg-background px-4 py-3 text-sm text-primary outline-none placeholder:text-primary/40"
        />
        <textarea
          value={body}
          onChange={(event) => setBody(event.target.value)}
          placeholder="Escreva um comentário"
          rows={4}
          className="w-full rounded-2xl bg-background px-4 py-3 text-sm text-primary outline-none placeholder:text-primary/40"
        />
        {erro ? <p className="text-sm text-primary/70">{erro}</p> : null}
        {adicionar.isError ? (
          <p className="text-sm text-primary/70">Aconteceu um erro: {adicionar.error.message}</p>
        ) : null}
        <button
          type="submit"
          disabled={adicionar.isPending}
          className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-surface transition-colors hover:bg-secondary disabled:opacity-60"
        >
          {adicionar.isPending ? "Publicando..." : "Publicar"}
        </button>
      </form>

      <div className="mt-6 space-y-4">
        {comentarios.isPending ? <p className="text-sm text-primary/60">Carregando...</p> : null}
        {comentarios.error ? (
          <p className="text-sm text-primary/60">Aconteceu um erro: {comentarios.error.message}</p>
        ) : null}
        {(comentarios.data ?? []).length === 0 && !comentarios.isPending ? (
          <p className="text-sm text-primary/60">Nenhum comentário ainda. Seja a primeira pessoa.</p>
        ) : null}
        {(comentarios.data ?? []).map((comentario) => (
          <article key={comentario.id} className="rounded-2xl border border-primary/10 bg-surface p-5">
            <div className="flex items-center gap-2.5">
              <span className="size-7 shrink-0 rounded-full bg-secondary/60" aria-hidden="true" />
              <span className="text-sm font-medium text-primary">{comentario.authorName}</span>
              <time className="ml-auto text-xs text-primary/40" dateTime={comentario.createdAt}>
                {new Date(comentario.createdAt).toLocaleDateString("pt-BR")}
              </time>
            </div>

            {editandoId === comentario.id ? (
              <form onSubmit={salvarEdicao} className="mt-3 space-y-3">
                <textarea
                  value={textoEditado}
                  onChange={(event) => setTextoEditado(event.target.value)}
                  rows={3}
                  className="w-full rounded-2xl bg-background px-4 py-3 text-sm text-primary outline-none"
                />
                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-surface"
                  >
                    Salvar
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditandoId(null)}
                    className="text-sm font-medium text-primary/60"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            ) : (
              <>
                <p className="mt-3 text-sm leading-6 text-primary/70">{comentario.body}</p>
                <div className="mt-4 flex gap-4 text-xs font-medium text-secondary">
                  {excluindoId === comentario.id ? (
                    <>
                      <button type="button" onClick={() => excluir.mutate(comentario.id)}>
                        Confirmar exclusão
                      </button>
                      <button type="button" onClick={() => setExcluindoId(null)}>
                        Cancelar
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setEditandoId(comentario.id);
                          setTextoEditado(comentario.body);
                          setExcluindoId(null);
                          setErro("");
                        }}
                      >
                        Editar
                      </button>
                      <button type="button" onClick={() => setExcluindoId(comentario.id)}>
                        Excluir
                      </button>
                    </>
                  )}
                </div>
              </>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
