"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { temApi } from "@/lib/api";
import { useAuthStore } from "@/features/usuario/store/authStore";
import { logoutUsuario, validarSessao } from "@/features/usuario/services/usuarioService";
import { LivroBusca } from "@/features/livro/components/livro-busca";

const navLinks = [
  { label: "Início", href: "/" },
  { label: "Explorar", href: "/explorar" },
  { label: "Livros", href: "/livros" },
  { label: "Comunidade", href: "/comunidade" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { usuario, logout } = useAuthStore();
  const links = usuario ? navLinks : navLinks.filter(({ href }) => href !== "/livros");

  // O store é persistido no navegador; confirme a sessão no servidor antes de confiar nele.
  useEffect(() => {
    if (!temApi() || !usuario) return;

    validarSessao()
      .then((valida) => {
        if (!valida) {
          logout();
          router.push("/login");
        }
      })
      .catch(() => undefined);
  }, [usuario, logout, router]);

  function handleLogout() {
    logoutUsuario()
      .catch(() => undefined)
      .finally(() => {
        logout();
        router.push("/login");
      });
  }
  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4 lg:px-6">
      <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between gap-8 rounded-full border border-primary/10 bg-surface/80 px-5 shadow-sm backdrop-blur-md lg:px-6">
        <div className="flex items-center gap-8 xl:gap-10">
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/images/logo.vetor.png"
              alt=""
              width={36}
              height={31}
              priority
              className="h-8 w-auto object-contain"
            />
            <span className="font-brand text-lg font-semibold lowercase tracking-tight text-primary">
              verso
            </span>
          </Link>

          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-6 md:flex"
          >
            {links.map(({ label, href }) => {
              const active =
                href === "/"
                  ? pathname === "/"
                  : href !== "#" && pathname.startsWith(href);

              return (
                <Link
                  key={label}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative whitespace-nowrap text-sm transition-colors after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:bg-secondary",
                    active
                      ? "font-medium text-primary after:opacity-100"
                      : "text-primary/55 hover:text-primary after:opacity-0",
                  )}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <LivroBusca />

          {usuario ? (
            <div className="flex items-center gap-2">
              <Button asChild variant="ghost" size="sm" className="gap-1.5">
                <Link href="/perfil">
                  <User className="size-4" />
                  <span className="hidden sm:inline">{usuario.email}</span>
                </Link>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="gap-1.5"
              >
                <LogOut className="size-4" />
                <span>Sair</span>
              </Button>
            </div>
          ) : (
            <>
              <Button asChild variant="ghost" size="sm">
                <Link href="/login">Entrar</Link>
              </Button>

              <Button asChild size="sm">
                <Link href="/cadastro">Criar conta</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}