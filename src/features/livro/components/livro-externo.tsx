"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Heart, Star } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { LivroForm } from "@/features/livro/components/livro-form";
import { criarLivro, getLivros } from "@/features/livro/services/livroService";
import { resenhasFicticias } from "@/features/livro/services/resenhaService";
import type { LivroCard } from "@/features/livro/types/livro";
import { useAuthStore } from "@/features/usuario/store/authStore";
import { coverClass } from "@/features/livro/utils/cover-class";

function iniciais(nome: string) {
  return nome
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0])
    .join("")
    .toUpperCase();
}

export function LivroExterno() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const params = useSearchParams();
  const usuario = useAuthStore((state) => state.usuario);
  const [authPronta, setAuthPronta] = useState(useAuthStore.persist.hasHydrated());
  const [registrando, setRegistrando] = useState(false);
  const [mensagem, setMensagem] = useState("");
  const titulo = params.get("titulo");
  const autor = params.get("autor");
  const capa = params.get("capa");
  const ano = params.get("ano");
  const isbn = params.get("isbn");

  useEffect(() => {
    const unsub = useAuthStore.persist.onFinishHydration(() => setAuthPronta(true));
    if (useAuthStore.persist.hasHydrated()) setAuthPronta(true);
    return unsub;
  }, []);

  const livroCadastro: LivroCard = {
    id: "",
    title: titulo ?? "",
    author: autor ?? "",
    readers: "0",
    rating: "-",
    reviews: "0",
    cover: capa || "empty",
    description: "",
    tags: [],
  };

  const registrar = useMutation({
    mutationFn: async (input: Parameters<typeof criarLivro>[0]) => {
      const livros = await queryClient.fetchQuery({ queryKey: ["livros", "todos"], queryFn: getLivros });
      const existe = livros.some(
        (item) =>
          item.title.trim().toLocaleLowerCase("pt-BR") === input.title.trim().toLocaleLowerCase("pt-BR") &&
          item.author.trim().toLocaleLowerCase("pt-BR") === input.author.trim().toLocaleLowerCase("pt-BR"),
      );
      if (existe) return null;
      return criarLivro(input);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["livros"] });
      setRegistrando(false);
      setMensagem("Leitura registrada com sucesso.");
    },
  });

  if (!titulo) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-16 lg:px-10">
        <p className="text-sm text-muted-foreground">Não foi possível mostrar este livro.</p>
        <Button asChild className="mt-6">
          <Link href="/">Voltar para a home</Link>
        </Button>
      </div>
    );
  }

  const media =
    resenhasFicticias.reduce((total, review) => total + review.rating, 0) / resenhasFicticias.length;
  const mediaFormatada = media.toLocaleString("pt-BR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });

  return (
    <div className="mx-auto max-w-5xl px-6 py-16 lg:px-10">
      <Button asChild variant="link" size="sm" className="h-auto px-0">
        <Link href="/">← Início</Link>
      </Button>

      <div className="mt-8 flex flex-col gap-8 lg:flex-row">
        <div
          className={`aspect-[2/3] w-28 shrink-0 overflow-hidden rounded-xl sm:w-36 ${
            capa ? coverClass("empty") : "bg-muted"
          }`}
        >
          {capa ? (
            <img src={capa} alt={`Capa de ${titulo}`} className="size-full object-cover" />
          ) : (
            <div className="flex size-full items-center justify-center text-3xl font-medium text-muted-foreground">
              {titulo.charAt(0).toUpperCase()}
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          {autor ? (
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-secondary">{autor}</p>
          ) : null}
          <h1 className={`font-serif text-4xl text-primary ${autor ? "mt-3" : ""}`}>{titulo}</h1>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              type="button"
              variant="outline"
              disabled={!authPronta}
              onClick={() => {
                const usuarioAtual = useAuthStore.getState().usuario;
                if (!usuarioAtual) {
                  router.push("/login");
                  return;
                }
                setMensagem("");
                registrar.reset();
                setRegistrando((atual) => !atual);
              }}
            >
              Registrar leitura
            </Button>
            <Button
              type="button"
              disabled={!authPronta}
              onClick={() => {
                const usuarioAtual = useAuthStore.getState().usuario;
                if (!usuarioAtual) {
                  router.push("/login");
                  return;
                }
              }}
            >
              Quero ler
            </Button>
          </div>
          {mensagem ? <p role="status" className="mt-3 text-sm text-primary">{mensagem}</p> : null}
          {registrando ? (
            <div className="mt-6">
              <LivroForm
                livro={livroCadastro}
                mode="registrar"
                onSubmit={(input) => registrar.mutate(input)}
                onCancel={() => {
                  setRegistrando(false);
                  registrar.reset();
                }}
                isPending={registrar.isPending}
                error={registrar.error?.message}
              />
            </div>
          ) : null}
        </div>

        {ano || isbn ? (
          <div className="w-full shrink-0 lg:w-40">
            <dl className="space-y-4 text-sm">
              {ano ? (
                <div>
                  <dt className="text-xs font-medium uppercase tracking-[0.2em] text-secondary">
                    Publicação
                  </dt>
                  <dd className="mt-1 text-primary">{ano}</dd>
                </div>
              ) : null}
              {isbn ? (
                <div>
                  <dt className="text-xs font-medium uppercase tracking-[0.2em] text-secondary">
                    ISBN
                  </dt>
                  <dd className="mt-1 break-all text-primary">{isbn}</dd>
                </div>
              ) : null}
            </dl>
          </div>
        ) : null}
      </div>

      <section className="mt-14">
        <h2 className="text-3xl font-bold text-primary">Resenhas de leitores</h2>
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_auto]">
          <div className="space-y-4">
            {resenhasFicticias.map((review) => (
              <Card key={review.id} size="sm">
                <CardContent>
                  <div className="flex items-center gap-2.5">
                    <Avatar className="size-7">
                      <AvatarFallback className="bg-secondary/20 text-[10px] font-medium text-primary">
                        {iniciais(review.authorName)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium text-primary">{review.authorName}</span>
                    <Badge
                      variant="secondary"
                      className="ml-auto gap-0.5 bg-secondary/15 text-secondary"
                      aria-label={`${review.rating} estrelas`}
                    >
                      {Array.from({ length: review.rating }, (_, index) => (
                        <Star key={index} className="size-3 fill-accent text-accent" aria-hidden="true" />
                      ))}
                    </Badge>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-primary/70">{review.body}</p>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Heart className="size-3.5" aria-hidden="true" />
                    {review.likeCount} curtidas
                  </div>
                </CardContent>
              </Card>
            ))}

            {usuario ? (
              <Card className="[--card-spacing:1.25rem]">
                <CardContent>
                  <Textarea
                    readOnly
                    onClick={() => router.push("/login")}
                    placeholder="Escreva uma resenha"
                    rows={3}
                    className="min-h-24 cursor-pointer rounded-2xl border-primary/10 bg-background px-4 py-3"
                  />
                  <div className="mt-3">
                    <Button type="button" onClick={() => router.push("/login")}>
                      Publicar resenha
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <p className="text-sm text-muted-foreground">
                Entre para escrever uma resenha.{" "}
                <Link href="/login" className="font-medium text-primary underline underline-offset-4">
                  Entrar
                </Link>
              </p>
            )}
          </div>

          <Card className="h-fit [--card-spacing:1.25rem]">
            <CardContent>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-secondary">
                Média das resenhas
              </p>
              <div className="mt-3 flex items-center gap-2">
                <span className="font-serif text-3xl text-primary">{mediaFormatada}</span>
                <Badge
                  variant="secondary"
                  className="gap-0.5 bg-secondary/15 text-secondary"
                  aria-label={`${mediaFormatada} de 5 estrelas`}
                >
                  {Array.from({ length: Math.round(media) }, (_, index) => (
                    <Star key={index} className="size-3 fill-accent text-accent" aria-hidden="true" />
                  ))}
                </Badge>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                {resenhasFicticias.length} resenhas da comunidade
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
