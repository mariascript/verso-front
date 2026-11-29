"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/features/usuario/store/authStore";

type Comentario = {
  id: number;
  autor: string;
  texto: string;
  quando: string;
};

const LIMITE = 280;

const comentariosIniciais: Comentario[] = [
  {
    id: 1,
    autor: "Marina Souza",
    texto: "Terminei Dom Casmurro ontem e ainda estou discutindo comigo mesma se a Capitu traiu ou não. Alguém mais?",
    quando: "há 2 horas",
  },
  {
    id: 2,
    autor: "Lucas Almeida",
    texto: "Reli O Pequeno Príncipe depois de anos e foi uma leitura completamente diferente. Vale muito reler os clássicos.",
    quando: "há 5 horas",
  },
  {
    id: 3,
    autor: "Beatriz Carvalho",
    texto: "Procurando indicações de livros curtos para ler no fim de semana. Aceito sugestões de qualquer gênero!",
    quando: "ontem",
  },
  {
    id: 4,
    autor: "Rafael Menezes",
    texto: "Comecei Fundação por recomendação aqui do Verso. Estou só no começo, mas já gostei muito da ideia.",
    quando: "ontem",
  },
];

function iniciais(nome: string) {
  return nome
    .split(" ")
    .map((parte) => parte[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function Comunidade() {
  const { usuario } = useAuthStore();
  const [comentarios, setComentarios] = useState<Comentario[]>(comentariosIniciais);
  const [texto, setTexto] = useState("");

  function publicar(e: FormEvent) {
    e.preventDefault();
    const conteudo = texto.trim();
    if (!conteudo || !usuario) return;

    const novo: Comentario = {
      id: Date.now(),
      autor: usuario.email.split("@")[0],
      texto: conteudo,
      quando: "agora",
    };

    setComentarios((atuais) => [novo, ...atuais]);
    setTexto("");
  }

  return (
    <>
      <main>
        <section className="bg-primary">
          <div className="mx-auto max-w-[1440px] px-6 pb-20 pt-36 lg:px-10 lg:pb-28 lg:pt-44">
            <p className="animate-fade-in-down text-xs font-medium uppercase tracking-[0.2em] text-secondary">
              Comunidade
            </p>

            <h1 className="animate-fade-in-down delay-1 mt-5 max-w-3xl text-5xl leading-[1.05] font-bold text-primary-foreground lg:text-6xl">
              Leitores que conversam sobre o que leem.
            </h1>

            <p className="animate-fade-in-down delay-2 mt-5 max-w-xl text-lg text-primary-foreground/70">
              Compartilhe o que você está lendo e descubra o que outras pessoas têm a dizer.
            </p>
          </div>
        </section>

        <section className="bg-background">
          <div className="mx-auto grid max-w-[1440px] gap-10 px-6 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)] lg:gap-16 lg:px-10 lg:py-24">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-secondary">Mural</p>
              <h2 className="mt-3 text-4xl leading-tight font-bold text-primary">
                O que está sendo dito
              </h2>
              <p className="mt-4 text-primary/60">
                Um espaço simples para trocar impressões sobre leituras, pedir indicações e conhecer outros leitores.
              </p>

              {usuario ? (
                <form onSubmit={publicar} className="mt-8 rounded-2xl border border-border bg-surface p-5">
                  <label htmlFor="comentario" className="text-sm font-medium text-primary">
                    Deixe seu comentário
                  </label>
                  <textarea
                    id="comentario"
                    value={texto}
                    onChange={(e) => setTexto(e.target.value.slice(0, LIMITE))}
                    rows={4}
                    placeholder="O que você está lendo?"
                    className="mt-3 w-full resize-none rounded-xl border border-input bg-background px-4 py-3 text-sm text-primary outline-none transition-colors placeholder:text-primary/40 focus:border-secondary"
                  />
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs text-primary/50">
                      {texto.length}/{LIMITE}
                    </span>
                    <Button type="submit" size="sm" disabled={!texto.trim()}>
                      Publicar
                    </Button>
                  </div>
                </form>
              ) : (
                <div className="mt-8 rounded-2xl bg-primary p-6">
                  <p className="text-lg font-bold text-primary-foreground">Entre para comentar</p>
                  <p className="mt-2 text-sm text-primary-foreground/70">
                    Faça login para compartilhar suas leituras com a comunidade.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Button asChild size="sm" className="bg-surface text-primary hover:bg-surface/90">
                      <Link href="/login">Entrar</Link>
                    </Button>
                    <Button
                      asChild
                      size="sm"
                      variant="outline"
                      className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                    >
                      <Link href="/cadastro">Criar conta</Link>
                    </Button>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-4">
              {comentarios.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-border bg-surface p-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary/20 text-sm font-bold text-primary">
                      {iniciais(item.autor)}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-primary">{item.autor}</p>
                      <p className="text-xs text-primary/50">{item.quando}</p>
                    </div>
                  </div>
                  <p className="mt-4 leading-relaxed text-primary/80">{item.texto}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
