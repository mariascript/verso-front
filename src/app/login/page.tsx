"use client";

import { useMutation } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { loginUsuario } from "@/features/usuario/services/usuarioService";
import { useAuthStore } from "@/features/usuario/store/authStore";

export default function LoginPage() {
  const router = useRouter();
  const setUsuario = useAuthStore((state) => state.setUsuario);
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const login = useMutation({
    mutationFn: loginUsuario,
    onSuccess: (usuario) => {
      setUsuario(usuario);
      router.push("/livros");
    },
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    login.mutate({ email, senha });
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background pt-28 pb-20">
        <div className="mx-auto max-w-md rounded-3xl border border-primary/10 bg-surface p-8">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-secondary">
            Bem-vindo de volta
          </p>
          <h1 className="mt-2 text-3xl font-bold text-primary">Entrar</h1>
          <p className="mt-2 text-sm text-primary/60">
            Acesse sua conta para acompanhar suas leituras.
          </p>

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
              <div className="flex items-center justify-between">
                <Label htmlFor="senha">Senha</Label>
                <Link
                  href="/recuperar-senha"
                  className="text-xs text-secondary transition-colors hover:text-primary"
                >
                  Esqueci minha senha
                </Link>
              </div>
              <Input
                id="senha"
                type="password"
                required
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                placeholder="Sua senha"
              />
            </div>

            {login.error ? (
              <p className="text-xs text-destructive">{login.error.message}</p>
            ) : null}

            <Button type="submit" disabled={login.isPending} className="w-full">
              {login.isPending ? "Entrando..." : "Entrar"}
            </Button>
          </form>

          <p className="mt-6 text-center text-xs text-primary/60">
            Ainda não tem conta?{" "}
            <Link href="/cadastro" className="font-medium text-primary underline hover:text-secondary">
              Criar conta
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}