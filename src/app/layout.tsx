import type { Metadata } from "next";
import { Suspense } from "react";
import { Instrument_Serif, Poppins } from "next/font/google";
import Providers from "@/components/shared/Providers";
import { Navbar } from "@/components/layout/Navbar";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Verso | Sua coleção de histórias para assistir e revisitar",
  description: "Sua coleção de histórias para assistir e revisitar.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${poppins.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-primary">
        <Providers>
          <Suspense fallback={<div className="fixed inset-x-0 top-0 z-50 h-18 bg-surface" aria-hidden="true" />}>
            <Navbar />
          </Suspense>
          {children}
        </Providers>
      </body>
    </html>
  );
}
