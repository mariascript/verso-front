import Image from "next/image";
import Link from "next/link";

const footerLinks = [
  { label: "Explorar", href: "/explorar" },
  { label: "Comunidade", href: "#" },
  { label: "Como funciona", href: "#" },
  { label: "Entrar", href: "/login" },
];

export function Footer() {
  return (
    <footer className="bg-primary text-surface">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="flex flex-col gap-8 py-14 md:flex-row md:items-center md:justify-between md:gap-12">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:gap-10">
            <Link href="/" className="flex items-center">
              <Image
                src="/images/logo.branca.png"
                alt="Verso"
                width={120}
                height={40}
                className="h-8 w-auto object-contain"
              />
            </Link>

            <p className="text-sm leading-6 text-surface">
              Um lugar para as histórias que você lê
              <br />
              e para as pessoas que leem com você.
            </p>
          </div>

          <nav aria-label="Navegação do rodapé" className="flex flex-wrap items-center gap-6">
            {footerLinks.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="whitespace-nowrap text-sm text-secondary transition-colors hover:text-surface"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="border-t border-surface/15 py-6">
          <p className="text-xs text-surface/50">© 2026 Verso · Feito para leitores e por leitores.</p>
        </div>
      </div>
    </footer>
  );
}
