"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addComentario, deleteComentario, editComentario, getComentarios } from "@/features/comentario/services/comentarioService";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useAuthStore } from "@/features/usuario/store/authStore";
import { temApi } from "@/lib/api";

function iniciais(nome: string) {
  return nome
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0])
    .join("")
    .toUpperCase();
}

export function ComentariosDoLivro({ bookId }: { bookId: string }) {
  const queryClient = useQueryClient();
  const usuario = useAuthStore((state) => state.usuario);
  const [body, setBody] = useState("");
  const [erro, setErro] = useState("");
  const [editandoId, setEditandoId] = useState<string | null>(null);
  const [textoEditado, setTextoEditado] = useState("");

  const comentarios = useQuery({
    queryKey: ["comentarios", bookId],
    queryFn: () => getComentarios(bookId),
  });

  function atualizar() {
    queryClient.invalidateQueries({ queryKey: ["comentarios", bookId] });
  }

  const adicionar = useMutation({
    // O nome exibido é definido pelo perfil no backend; o front só envia o texto.
    mutationFn: () => addComentario(bookId, { authorName: usuario?.email ?? "Leitor", body }),
    onSuccess: () => {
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
      setErro("");
      atualizar();
    },
  });

  const excluir = useMutation({
    mutationFn: deleteComentario,
    onSuccess: atualizar,
  });

  function publicar(event: React.FormEvent) {
    event.preventDefault();
    if (!body.trim()) {
      setErro("Escreva o comentário.");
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
      <p className="mt-2 text-sm text-muted-foreground">Conte o que você achou desta leitura.</p>

      <Card className="mt-6 [--card-spacing:1.25rem]">
        <CardContent>
          <form onSubmit={publicar} className="space-y-3">
            <p className="text-xs text-muted-foreground">
              Publicando como {usuario?.email ?? "Leitor"} — seu nome de perfil é usado na publicação.
            </p>
            <Textarea
              value={body}
              onChange={(event) => setBody(event.target.value)}
              placeholder="Escreva um comentário"
              rows={4}
              maxLength={2000}
              className="min-h-24 rounded-2xl border-primary/10 bg-background px-4 py-3"
            />
            {erro ? <p className="text-sm text-destructive">{erro}</p> : null}
            {adicionar.isError ? (
              <p className="text-sm text-destructive">Aconteceu um erro: {adicionar.error.message}</p>
            ) : null}
            <Button type="submit" disabled={adicionar.isPending}>
              {adicionar.isPending ? "Publicando..." : "Publicar"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="mt-6 space-y-4">
        {comentarios.isPending ? (
          <div className="space-y-4" aria-hidden="true">
            {[0, 1].map((item) => (
              <Card key={item}>
                <CardContent className="space-y-3">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-12 rounded-lg" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : null}
        {comentarios.error ? (
          <p className="text-sm text-destructive">Aconteceu um erro: {comentarios.error.message}</p>
        ) : null}
        {(comentarios.data ?? []).length === 0 && !comentarios.isPending ? (
          <p className="text-sm text-muted-foreground">Nenhum comentário ainda. Seja a primeira pessoa.</p>
        ) : null}
        {(comentarios.data ?? []).map((comentario) => (
          <Card key={comentario.id}>
            <CardContent>
              <div className="flex items-center gap-2.5">
                <Avatar className="size-7">
                  <AvatarFallback className="bg-secondary/20 text-[10px] font-medium text-primary">
                    {iniciais(comentario.authorName)}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium text-primary">{comentario.authorName}</span>
                <time className="ml-auto text-xs text-muted-foreground" dateTime={comentario.createdAt}>
                  {new Date(comentario.createdAt).toLocaleDateString("pt-BR")}
                </time>
              </div>

              {editandoId === comentario.id ? (
                <form onSubmit={salvarEdicao} className="mt-3 space-y-3">
                  <Textarea
                    value={textoEditado}
                    onChange={(event) => setTextoEditado(event.target.value)}
                    rows={3}
                    maxLength={2000}
                    className="min-h-24 rounded-2xl border-primary/10 bg-background px-4 py-3"
                  />
                  <div className="flex items-center gap-2">
                    <Button type="submit" size="sm" disabled={editar.isPending}>
                      Salvar
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setEditandoId(null)}
                    >
                      Cancelar
                    </Button>
                  </div>
                </form>
              ) : (
                <>
                  <p className="mt-3 text-sm leading-6 text-primary/70">{comentario.body}</p>
                  {!temApi() || comentario.minhaPropria ? (
                  <div className="mt-4 flex gap-2">
                    <Button
                      variant="link"
                      size="sm"
                      className="h-auto px-0 text-xs"
                      onClick={() => {
                        setEditandoId(comentario.id);
                        setTextoEditado(comentario.body);
                        setErro("");
                      }}
                    >
                      Editar
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="link" size="sm" className="h-auto px-0 text-xs text-destructive/80">
                          Excluir
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Excluir comentário?</AlertDialogTitle>
                          <AlertDialogDescription>
                            Este comentário será removido definitivamente.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancelar</AlertDialogCancel>
                          <AlertDialogAction
                            variant="destructive"
                            onClick={() => excluir.mutate(comentario.id)}
                          >
                            Excluir
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                  ) : null}
                </>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
