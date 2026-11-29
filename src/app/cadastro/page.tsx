"use client";

import { useMutation } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  cadastrarUsuario,
  loginUsuario,
} from "@/features/usuario/services/usuarioService";
import { temApi } from "@/lib/api";
import { useAuthStore } from "@/features/usuario/store/authStore";

export default function CadastroPage() {
  const router = useRouter();
  const setUsuario = useAuthStore((state) => state.setUsuario);
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const cadastro = useMutation({
    mutationFn: async (dados: { email: string; senha: string }) => {
      const criado = await cadastrarUsuario(dados);
      // Com API, o cadastro não cria sessão: entra com as mesmas credenciais.
      return temApi()
        ? loginUsuario({ email: dados.email, senha: dados.senha })
        : criado;
    },
    onSuccess: (usuario) => {
      setUsuario(usuario);
      router.push("/livros");
    },
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    cadastro.mutate({ email, senha });
  }

  return (
    <>
      <main className="min-h-screen bg-background pt-28 pb-20">
        <div className="mx-auto max-w-md rounded-3xl border border-primary/10 bg-surface p-8">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-secondary">
            Nova conta
          </p>
          <h1 className="mt-2 text-3xl font-bold text-primary">Criar conta</h1>
          <p className="mt-2 text-sm text-primary/60">
            Entre para a comunidade literária Verso.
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
              <Label htmlFor="senha">Senha</Label>
              <Input
                id="senha"
                type="password"
                required
                minLength={6}
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                placeholder="Mínimo 6 caracteres"
              />
            </div>

            {cadastro.error ? (
              <p className="text-xs text-destructive">{cadastro.error.message}</p>
            ) : null}

            <Button type="submit" disabled={cadastro.isPending} className="w-full">
              {cadastro.isPending ? "Cadastrando..." : "Cadastrar"}
            </Button>
          </form>

          <p className="mt-6 text-center text-xs text-primary/60">
            Já tem uma conta?{" "}
            <Link href="/login" className="font-medium text-primary underline hover:text-secondary">
              Entrar
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}