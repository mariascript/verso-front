"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Início", href: "/" },
  { label: "Explorar", href: "#" },
  { label: "Livros", href: "/livros" },
  { label: "Comunidade", href: "#" },
];

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      className="size-4 shrink-0"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" strokeLinecap="round" />
    </svg>
  );
}

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-18 border-b border-primary/10 bg-surface/80 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-8 px-6 lg:px-10">
        <div className="flex items-center gap-8 xl:gap-10">
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/logo.vetor.png"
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

          <nav aria-label="Navegação principal" className="hidden items-center gap-6 md:flex">
            {navLinks.map(({ label, href }) => {
              const active = href === "/" ? pathname === "/" : href !== "#" && pathname.startsWith(href);

              return (
              <Link
                key={label}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`relative whitespace-nowrap text-sm transition-colors after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:bg-secondary ${
                  active
                    ? "font-medium text-primary after:opacity-100"
                    : "text-primary/55 hover:text-primary after:opacity-0"
                }`}
              >
                {label}
              </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <label className="hidden h-9 w-56 items-center gap-2 rounded-full bg-background px-3 text-primary/50 lg:flex">
            <SearchIcon />
            <input
              type="search"
              placeholder="Buscar livros"
              className="min-w-0 flex-1 bg-transparent text-sm text-primary outline-none placeholder:text-primary/40"
            />
            <kbd className="shrink-0 rounded border border-primary/10 bg-surface px-1.5 py-0.5 text-[10px] leading-none text-primary/50">
              ⌘ K
            </kbd>
          </label>

          <a
            href="#"
            className="whitespace-nowrap text-sm font-medium text-primary/70 transition-colors hover:text-primary"
          >
            Entrar
          </a>

          <button
            type="button"
            className="whitespace-nowrap rounded-full bg-primary px-4 py-2 text-sm font-medium text-surface transition-colors hover:bg-secondary"
          >
            Criar conta
          </button>
        </div>
      </div>
    </header>
  );
}
