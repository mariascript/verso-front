"use client";

import { useMutation } from "@tanstack/react-query";
import Link from "next/link";
import { useState } from "react";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  redefinirSenha,
  solicitarTokenRecuperacao,
} from "@/features/usuario/services/usuarioService";

export default function RecuperarSenhaPage() {
  const [etapa, setEtapa] = useState<1 | 2>(1);
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [tokenSolicitado, setTokenSolicitado] = useState("");
  const [novaSenha, setNovaSenha] = useState("");

  const solicitacao = useMutation({
    mutationFn: solicitarTokenRecuperacao,
    onSuccess: (tokenGerado) => {
      setToken(tokenGerado);
      setTokenSolicitado(tokenGerado);
      setEtapa(2);
    },
  });

  const redefinicao = useMutation({
    mutationFn: (dados: { token: string; novaSenha: string }) =>
      redefinirSenha(dados.token, dados.novaSenha),
  });

  function handleSolicitar(e: React.FormEvent) {
    e.preventDefault();
    solicitacao.mutate(email);
  }

  function handleRedefinir(e: React.FormEvent) {
    e.preventDefault();
    redefinicao.mutate({ token, novaSenha });
  }

  return (
    <>
      <main className="min-h-screen bg-background pt-28 pb-20">
        <div className="mx-auto max-w-md rounded-3xl border border-primary/10 bg-surface p-8">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-secondary">
            Segurança
          </p>
          <h1 className="mt-2 text-3xl font-bold text-primary">Recuperar senha</h1>
          <p className="mt-2 text-sm text-primary/60">
            {etapa === 1
              ? "Informe seu e-mail cadastrado para gerar um token de recuperação."
              : "Use o token gerado e defina uma nova senha."}
          </p>

          {redefinicao.isSuccess ? (
            <div className="mt-6 space-y-4">
              <p className="rounded-2xl border border-primary/15 bg-background p-4 text-sm text-primary">
                Senha atualizada com sucesso!
              </p>
              <Button asChild className="w-full">
                <Link href="/login">Ir para o login</Link>
              </Button>
            </div>
          ) : etapa === 1 ? (
            <form onSubmit={handleSolicitar} className="mt-6 space-y-4">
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

              {solicitacao.error ? (
                <p className="text-xs text-destructive">{solicitacao.error.message}</p>
              ) : null}

              <Button type="submit" disabled={solicitacao.isPending} className="w-full">
                {solicitacao.isPending ? "Gerando token..." : "Gerar token"}
              </Button>
            </form>
          ) : (
            <div className="mt-6 space-y-4">
              <div className="rounded-2xl border border-primary/15 bg-background p-4">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-secondary">
                  Token de recuperação
                </p>
                <p className="mt-2 break-all font-mono text-sm text-primary">
                  {tokenSolicitado}
                </p>
                <p className="mt-2 text-xs text-primary/60">
                  Não enviamos e-mails: copie o token acima para redefinir sua senha.
                </p>
              </div>

              <form onSubmit={handleRedefinir} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="token">Token</Label>
                  <Input
                    id="token"
                    required
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                    placeholder="Cole o token recebido"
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

                {redefinicao.error ? (
                  <p className="text-xs text-destructive">{redefinicao.error.message}</p>
                ) : null}

                <Button type="submit" disabled={redefinicao.isPending} className="w-full">
                  {redefinicao.isPending ? "Salvando..." : "Redefinir senha"}
                </Button>
              </form>

              <button
                type="button"
                onClick={() => {
                  setEtapa(1);
                  setToken("");
                  setTokenSolicitado("");
                  solicitacao.reset();
                }}
                className="text-xs text-primary/60 underline underline-offset-4"
              >
                Usar outro e-mail
              </button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}