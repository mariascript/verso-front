"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, Search, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/features/usuario/store/authStore";

const navLinks = [
  { label: "Início", href: "/" },
  { label: "Explorar", href: "/explorar" },
  { label: "Livros", href: "/livros" },
  { label: "Comunidade", href: "#" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { usuario, logout } = useAuthStore();

  function handleLogout() {
    logout();
    router.push("/login");
  }
  return (
    <header className="fixed inset-x-0 top-0 z-50 h-18 border-b border-primary/10 bg-surface/80 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-8 px-6 lg:px-10">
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
            {navLinks.map(({ label, href }) => {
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
          <label className="hidden h-9 w-56 items-center gap-2 rounded-full border border-primary/10 bg-background px-3 text-primary/50 transition-colors focus-within:border-secondary lg:flex">
            <Search className="size-4 shrink-0" aria-hidden="true" />
            <Input
              type="search"
              placeholder="Buscar livros"
              className="h-8 border-0 bg-transparent px-0 text-sm shadow-none focus-visible:ring-0"
            />
            <Badge
              variant="outline"
              className="h-5 shrink-0 border-primary/10 bg-surface px-1.5 text-[10px] leading-none text-primary/50"
            >
              ⌘ K
            </Badge>
          </label>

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
