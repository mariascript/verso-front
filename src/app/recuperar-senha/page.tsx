"use client";

import { useMutation } from "@tanstack/react-query";
import Link from "next/link";
import { useState } from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { recuperarSenha } from "@/features/usuario/services/usuarioService";

export default function RecuperarSenhaPage() {
  const [email, setEmail] = useState("");
  const [novaSenha, setNovaSenha] = useState("");

  const recuperacao = useMutation({
    mutationFn: recuperarSenha,
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    recuperacao.mutate({ email, novaSenha });
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background pt-28 pb-20">
        <div className="mx-auto max-w-md rounded-3xl border border-primary/10 bg-surface p-8">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-secondary">
            Segurança
          </p>
          <h1 className="mt-2 text-3xl font-bold text-primary">Recuperar senha</h1>
          <p className="mt-2 text-sm text-primary/60">
            Informe seu e-mail cadastrado e defina uma nova senha.
          </p>

          {recuperacao.isSuccess ? (
            <div className="mt-6 space-y-4">
              <p className="rounded-2xl border border-primary/15 bg-background p-4 text-sm text-primary">
                Senha atualizada com sucesso!
              </p>
              <Button asChild className="w-full">
                <Link href="/login">Ir para o login</Link>
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="email">E-mail</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="voce@email.com"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="novaSenha">Nova senha</Label>
                <Input
                  id="novaSenha"
                  type="password"
                  required
                  minLength={6}
                  value={novaSenha}
                  onChange={(e) => setNovaSenha(e.target.value)}
                  placeholder="Mínimo 6 caracteres"
                />
              </div>

              {recuperacao.error ? (
                <p className="text-xs text-destructive">{recuperacao.error.message}</p>
              ) : null}

              <Button type="submit" disabled={recuperacao.isPending} className="w-full">
                {recuperacao.isPending ? "Salvando..." : "Redefinir senha"}
              </Button>
            </form>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}