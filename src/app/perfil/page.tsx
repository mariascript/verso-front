
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  LibraryBig,
  ArrowRight,
  UserRound,
  CheckCircle2,
} from "lucide-react";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

import { PerfilCard } from "@/features/perfil/components/PerfilCard";
import { PerfilForm } from "@/features/perfil/components/PerfilForm";
import { usePerfil } from "@/features/perfil/hooks/usePerfil";
import type { PerfilInput } from "@/features/perfil/types/perfil";

export default function PerfilPage() {
  const [editando, setEditando] = useState(false);
  const [mensagem, setMensagem] = useState("");

  const { usuario, perfil, salvar } = usePerfil();

  function handleEditar() {
    if (editando) return;

    salvar.reset();
    setMensagem("");
    setEditando(true);
  }

  function handleSalvar(dados: PerfilInput) {
    salvar.mutate(dados, {
      onSuccess: () => {
        setEditando(false);
        setMensagem("Perfil atualizado com sucesso!");
      },
    });
  }

  function handleCancelar() {
    salvar.reset();
    setEditando(false);
  }

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-background pb-16 pt-28 font-sans sm:pb-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">

          {/* Cabeçalho da página */}
          <header className="mb-7">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-secondary">
              Seu espaço no Verso
            </p>

            <h1 className="mt-2 text-2xl font-semibold text-primary sm:text-3xl">
              Meu perfil
            </h1>

            <p className="mt-2 text-sm text-muted-foreground">
              Seu espaço no universo literário.
            </p>
          </header>

          {!usuario ? (

            /* Usuário não autenticado */
            <section className="rounded-3xl border border-border bg-surface p-8 text-center shadow-sm">

              <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-muted">
                <UserRound className="size-7 text-secondary" />
              </div>

              <h2 className="text-xl font-semibold text-primary">
                Entre na sua conta
              </h2>

              <p className="mt-2 text-sm text-muted-foreground">
                Acesse sua conta para visualizar e personalizar seu perfil.
              </p>

              <Link
                href="/login"
                className="mt-6 inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Entrar
              </Link>
            </section>

          ) : perfil.isPending ? (

            /* Carregamento do perfil */
            <section
              aria-label="Carregando perfil"
              className="overflow-hidden rounded-3xl border border-border bg-surface"
            >
              <Skeleton className="h-44 w-full rounded-none" />

              <div className="relative space-y-4 p-6">
                <Skeleton className="-mt-16 size-24 rounded-full border-4 border-surface" />
                <Skeleton className="h-7 w-40" />
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            </section>

          ) : perfil.isError ? (

            /* Erro de carregamento */
            <section className="rounded-3xl border border-border bg-surface p-8 text-center">

              <h2 className="text-xl font-semibold text-primary">
                Não foi possível carregar seu perfil
              </h2>

              <p className="mt-2 text-sm text-muted-foreground">
                Verifique sua conexão e tente novamente.
              </p>

              <Button
                type="button"
                onClick={() => perfil.refetch()}
                className="mt-5 rounded-full"
              >
                Tentar novamente
              </Button>
            </section>

          ) : (

            /* Conteúdo do perfil */
            <div className="space-y-6">

              <PerfilCard
                perfil={perfil.data ?? null}
                email={usuario.email}
                dataCriacao={usuario.dataCriacao}
                onEditar={handleEditar}
              />

              {/* Confirmação de alterações */}
              {mensagem && (
                <div
                  role="status"
                  className="flex items-center gap-3 rounded-xl border border-secondary/20 bg-muted px-4 py-3 text-sm text-primary"
                >
                  <CheckCircle2
                    className="size-5 shrink-0 text-primary"
                    aria-hidden="true"
                  />

                  <span>{mensagem}</span>
                </div>
              )}

              {/* Formulário de edição */}
              {editando && (
                <PerfilForm
                  key={usuario.id}
                  perfil={perfil.data ?? null}
                  email={usuario.email}
                  onSalvar={handleSalvar}
                  onCancelar={handleCancelar}
                  salvando={salvar.isPending}
                  erro={
                    salvar.isError
                      ? "Não foi possível salvar as alterações. Tente novamente."
                      : undefined
                  }
                />
              )}

              {/* Acesso ao catálogo de livros */}
              <Link
                href="/livros"
                className="group flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 shadow-sm transition-colors hover:border-secondary sm:p-6"
              >
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-muted sm:size-14">
                  <LibraryBig
                    className="size-6 text-secondary"
                    aria-hidden="true"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <h2 className="text-sm font-semibold text-primary sm:text-base">
                    Encontre sua próxima leitura
                  </h2>

                  <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                    Explore o universo literário do Verso.
                  </p>
                </div>

                <ArrowRight
                  className="size-5 shrink-0 text-primary transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
