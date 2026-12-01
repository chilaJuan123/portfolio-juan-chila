"use client";

import { Download, Globe, ShieldCheck } from "lucide-react";
import { Locale, PortfolioContent } from "@/types/portfolio";

interface NavbarProps {
  content: PortfolioContent;
  locale: Locale;
  onToggleLocale: () => void;
}

export function Navbar({ content, locale, onToggleLocale }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#"
          className="flex items-center gap-2 font-mono text-sm font-semibold tracking-tight text-zinc-100"
        >
          <ShieldCheck className="h-5 w-5 text-cyan-400" />
          <span>JChila.dev</span>
        </a>

        <nav className="hidden items-center gap-6 text-sm text-zinc-400 md:flex">
          <a href="#projects" className="transition hover:text-cyan-400">
            {content.nav.projects}
          </a>
          <a href="#experience" className="transition hover:text-cyan-400">
            {content.nav.experience}
          </a>
          <a href="#skills" className="transition hover:text-cyan-400">
            {content.nav.skills}
          </a>
          <a href="#certifications" className="transition hover:text-cyan-400">
            {content.nav.certifications}
          </a>
          <a href="#contact" className="transition hover:text-cyan-400">
            {content.nav.contact}
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label="Cambiar idioma"
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900/90 px-2.5 py-1.5 font-mono text-xs font-medium text-zinc-300 transition hover:border-zinc-700 hover:text-white"
          >
            <Globe className="h-3.5 w-3.5 text-cyan-400" />
            <span>{locale === "es" ? "EN" : "ES"}</span>
          </button>

          <a
            href={content.social.cvPath}
            download
            className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500 px-3.5 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-cyan-400"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{content.nav.downloadCv}</span>
          </a>
        </div>
      </div>
    </header>
  );
}